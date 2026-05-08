/* global React */
// Practice Hub — shared store, hooks, components

const { useState, useEffect, useMemo, useRef, useCallback, createContext, useContext } = React;

// ---------- Store ----------
// In-memory mutable store with React subscription.
const Store = (() => {
  const D = window.PH_DATA;
  const listeners = new Set();
  function notify() { listeners.forEach(l => l()); }
  return {
    data: D,
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    notify,

    // Getters
    team(id) { return D.TEAMS.find(t => t.id === id); },
    win(id)  { return D.WINS.find(w => w.id === id); },
    blocker(id) { return D.BLOCKERS.find(b => b.id === id); },
    comment(id) { return D.COMMENTS.find(c => c.id === id); },
    cluster(id) {
      return D.LIFECYCLE.find(c => c.id === id)
          || D.HORIZONTAL.find(c => c.id === id)
          || D.BLOCKER_CATS.find(c => c.id === id);
    },
    clusterType(id) {
      if (D.LIFECYCLE.find(c => c.id === id)) return 'lifecycle_moment';
      if (D.HORIZONTAL.find(c => c.id === id)) return 'horizontal_skill';
      if (D.BLOCKER_CATS.find(c => c.id === id)) return 'blocker_category';
      return null;
    },
    winsInCluster(id) { return D.WINS.filter(w => w.cluster_assignments.lifecycle_moment_id === id || (w.cluster_assignments.horizontal_skill_ids||[]).includes(id)); },
    blockersInCluster(id) { return D.BLOCKERS.filter(b => b.cluster_assignments.blocker_category_id === id && !b.duplicate_of_id); },
    teamWins(team_id) { return D.WINS.filter(w => w.submitter_team_id === team_id); },
    teamBlockers(team_id) { return D.BLOCKERS.filter(b => b.submitter_team_id === team_id); },
    teamForks(team_id) { return D.WINS.filter(w => w.submitter_team_id === team_id && w.parent_win_id); },
    teamAdoptions(team_id) { let n = 0; D.WINS.forEach(w => w.adoption.forEach(a => { if (a.team_id === team_id) n++; })); return n; },

    // Mutators
    react(itemType, itemId, kind) {
      const item = itemType === 'win' ? this.win(itemId) : this.blocker(itemId);
      if (!item) return;
      item.reactions = { ...item.reactions, [kind]: (item.reactions[kind]||0) + 1 };
      if (kind === 'up') item.vote_count = (item.vote_count||0) + 1;
      notify();
    },
    reactComment(id, kind) {
      const c = this.comment(id);
      if (!c) return;
      c.reactions = { ...c.reactions, [kind]: (c.reactions[kind]||0) + 1 };
      notify();
    },
    addAdoption(winId, outcome) {
      const w = this.win(winId);
      if (!w) return;
      w.adoption.push({ team_id: D.CURRENT_USER.team_id, outcome, created_at: new Date().toISOString() });
      notify();
    },
    voteAffected(blockerId) {
      const b = this.blocker(blockerId);
      if (!b) return;
      b.teams_affected_ids = [...b.teams_affected_ids, D.CURRENT_USER.team_id];
      notify();
    },
    addComment(itemType, itemId, body) {
      const id = 'c-' + (D.COMMENTS.length + 1);
      const cur = D.CURRENT_USER;
      const c = { id, item_id: itemId, item_type: itemType, author_team_id: cur.team_id, author_name: cur.name, body, created_at: new Date().toISOString(), reactions: { up:0, bulb:0, recycle:0 } };
      D.COMMENTS.push(c);
      const item = itemType === 'win' ? this.win(itemId) : this.blocker(itemId);
      if (item) item.comment_ids.push(id);
      notify();
    },
    submitWin(o) {
      const id = 'w-new-' + Date.now();
      const w = {
        id, type:'win', status:'published', featured: false, curator_approved: false,
        submitter_team_id: o.submitter_team_id || D.CURRENT_USER.team_id,
        created_at: new Date().toISOString(),
        problem_statement: o.problem_statement, technique_summary: o.technique_summary,
        result_or_impact: o.result_or_impact, impact_size: o.impact_size, title: o.title,
        assets: o.assets || { repo_links: [], other_links: [] },
        tools_referenced: o.tools_referenced || [],
        business_unit: o.business_unit || '',
        cluster_assignments: o.cluster_assignments || { horizontal_skill_ids: [] },
        llm_suggested_clusters: o.llm_suggested_clusters || { horizontal_skill_ids: ['hs-prompt'], lifecycle_moment_id: 'lc-iterate', confidence: 'medium' },
        parent_win_id: o.parent_win_id, child_win_ids: [],
        reactions: { up:0, bulb:0, recycle:0 }, vote_count: 0, adoption: [], comment_ids: [],
      };
      D.WINS.unshift(w);
      if (o.parent_win_id) {
        const p = this.win(o.parent_win_id);
        if (p) p.child_win_ids.push(id);
      }
      notify();
      return id;
    },
    submitBlocker(o) {
      const id = 'b-new-' + Date.now();
      const b = {
        id, type:'blocker', status:'open', curator_approved: false,
        submitter_team_id: o.submitter_team_id || D.CURRENT_USER.team_id,
        created_at: new Date().toISOString(),
        title: o.title,
        use_case_and_business_value: o.use_case_and_business_value,
        blocker_description: o.blocker_description,
        proposed_resolution: o.proposed_resolution,
        cluster_assignments: o.cluster_assignments || {},
        llm_suggested_clusters: o.llm_suggested_clusters || { blocker_category_id: 'bc-mcp', confidence: 'medium' },
        tools_referenced: o.tools_referenced || [],
        teams_affected_ids: [], linked_would_be_win_ids: [],
        reactions: { up:0, bulb:0, recycle:0 }, comment_ids: [],
        activity_log: [{ ts: new Date().toISOString(), actor_team_id: o.submitter_team_id || D.CURRENT_USER.team_id, action: 'submitted' }],
      };
      D.BLOCKERS.unshift(b);
      notify();
      return id;
    },
    approveCluster(itemType, itemId) {
      const item = itemType === 'win' ? this.win(itemId) : this.blocker(itemId);
      if (!item) return;
      item.curator_approved = true;
      // Apply suggestions
      if (itemType === 'win') {
        item.cluster_assignments = {
          lifecycle_moment_id: item.llm_suggested_clusters.lifecycle_moment_id || item.cluster_assignments.lifecycle_moment_id,
          horizontal_skill_ids: item.llm_suggested_clusters.horizontal_skill_ids || item.cluster_assignments.horizontal_skill_ids || [],
        };
      } else {
        item.cluster_assignments = {
          blocker_category_id: item.llm_suggested_clusters.blocker_category_id || item.cluster_assignments.blocker_category_id,
          sub_category_id: item.llm_suggested_clusters.sub_category_id,
        };
      }
      notify();
    },
    feature(winId, on) {
      const w = this.win(winId);
      if (!w) return;
      w.featured = !!on;
      if (on && !D.SPOTLIGHT_ORDER.includes(winId)) D.SPOTLIGHT_ORDER.push(winId);
      if (!on) {
        const i = D.SPOTLIGHT_ORDER.indexOf(winId);
        if (i >= 0) D.SPOTLIGHT_ORDER.splice(i, 1);
      }
      notify();
    },
    moveSpotlight(idx, dir) {
      const arr = D.SPOTLIGHT_ORDER;
      const j = idx + dir;
      if (j < 0 || j >= arr.length) return;
      [arr[idx], arr[j]] = [arr[j], arr[idx]];
      notify();
    },
    setBlockerStatus(id, status) {
      const b = this.blocker(id);
      if (!b) return;
      b.status = status;
      b.activity_log.push({ ts: new Date().toISOString(), actor_team_id: D.CURRENT_USER.team_id, action: status });
      notify();
    },
    setBlockerOwner(id, team_id) {
      const b = this.blocker(id);
      if (!b) return;
      b.owner_team_id = team_id;
      b.activity_log.push({ ts: new Date().toISOString(), actor_team_id: D.CURRENT_USER.team_id, action: 'owner_assigned', note: this.team(team_id)?.name });
      notify();
    },
    mergeBlockers(primaryId, dupeIds) {
      const primary = this.blocker(primaryId);
      if (!primary) return;
      dupeIds.forEach(id => {
        const dupe = this.blocker(id);
        if (!dupe) return;
        dupe.duplicate_of_id = primaryId;
        // roll up affected teams
        primary.teams_affected_ids = [...new Set([...primary.teams_affected_ids, ...dupe.teams_affected_ids])];
      });
      primary.activity_log.push({ ts: new Date().toISOString(), actor_team_id: D.CURRENT_USER.team_id, action: 'merged', note: `${dupeIds.length} duplicates merged` });
      notify();
    },
    initials(name) {
      return (name || '').split(' ').filter(Boolean).slice(0,2).map(s => s[0]).join('').toUpperCase();
    },
  };
})();

window.PH_Store = Store;

// ---------- Hook to subscribe to store ----------
function useStore() {
  const [, force] = useState(0);
  useEffect(() => Store.subscribe(() => force(x => x + 1)), []);
  return Store;
}

// ---------- Router (hash-based) ----------
const RouterCtx = createContext({ path: '/', navigate: () => {} });

function Router({ children }) {
  const [path, setPath] = useState(() => normalizeHash(location.hash));
  useEffect(() => {
    const onHash = () => { setPath(normalizeHash(location.hash)); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const navigate = useCallback((to) => {
    if (to.startsWith('#')) location.hash = to;
    else location.hash = '#' + to;
  }, []);
  return <RouterCtx.Provider value={{ path, navigate }}>{children}</RouterCtx.Provider>;
}
function normalizeHash(h) {
  if (!h || h === '#' || h === '#!' ) return '/';
  let s = h.startsWith('#') ? h.slice(1) : h;
  if (!s.startsWith('/')) s = '/' + s;
  return s;
}
function useRoute() { return useContext(RouterCtx); }
function Link({ to, children, className, ...rest }) {
  const { navigate, path } = useRoute();
  return <a href={'#' + to} className={className} onClick={(e)=>{ e.preventDefault(); navigate(to); }} {...rest}>{children}</a>;
}

window.PH_Router = { Router, useRoute, Link };

// ---------- Atoms ----------
function Avatar({ team, size='', subject }) {
  const t = team || (subject ? Store.team(subject) : null);
  const color = t?.avatar_color || '#888';
  const initials = Store.initials(t?.name || subject || '?');
  return <span className={'avatar ' + size} style={{ background: color }}>{initials}</span>;
}

function Pill({ children, kind, dot, className='' }) {
  return <span className={`pill ${kind||''} ${dot?'dot':''} ${className}`}>{children}</span>;
}

function StatusPill({ status }) {
  const labels = { open: 'Open', acknowledged: 'Acknowledged', in_progress: 'In Progress', resolved: 'Resolved' };
  return <span className={'status-pill ' + status}>{labels[status]||status}</span>;
}

function ImpactPill({ size }) {
  return <span className={'pill ' + (size==='large'?'accent':'')}>{size === 'small' ? 'Small impact' : size === 'medium' ? 'Medium impact' : 'Large impact'}</span>;
}

function Confidence({ level }) {
  return (
    <span className={'confidence ' + level}>
      <span className="bars"><span className="b"></span><span className="b"></span><span className="b"></span></span>
      {level}
    </span>
  );
}

function FormattedDate({ iso, relative=true }) {
  if (!iso) return null;
  const d = new Date(iso);
  if (relative) {
    const diff = (Date.now() - d.getTime()) / 1000;
    if (diff < 60) return <span>just now</span>;
    if (diff < 3600) return <span>{Math.round(diff/60)}m ago</span>;
    if (diff < 86400) return <span>{Math.round(diff/3600)}h ago</span>;
    if (diff < 86400*30) return <span>{Math.round(diff/86400)}d ago</span>;
    return <span>{d.toLocaleDateString(undefined, { month:'short', day:'numeric' })}</span>;
  }
  return <span>{d.toLocaleDateString(undefined, { year:'numeric', month:'short', day:'numeric' })}</span>;
}

function Reactions({ value, onReact, dark }) {
  const [popped, setPopped] = useState({});
  const click = (k) => {
    setPopped(p => ({...p, [k]: true}));
    setTimeout(() => setPopped(p => ({...p, [k]: false})), 320);
    onReact(k);
  };
  const items = [['up','👍'],['bulb','💡'],['recycle','🔁']];
  return (
    <span className="reactions">
      {items.map(([k, glyph]) => (
        <button key={k} className={'reaction ' + (popped[k] ? 'popped' : '')} onClick={() => click(k)}>
          <span className="glyph">{glyph}</span>{value[k]||0}
        </button>
      ))}
    </span>
  );
}

// Mini markdown renderer
function MD({ text }) {
  if (!text) return null;
  const html = renderMarkdown(text);
  return <div className="detail-prose" dangerouslySetInnerHTML={{ __html: html }} />;
}
function renderMarkdown(src) {
  let s = src;
  // escape
  const esc = (str) => str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  // code fences
  const blocks = [];
  s = s.replace(/```([\s\S]*?)```/g, (_, code) => { blocks.push(code); return `\u0000B${blocks.length-1}\u0000`; });
  s = esc(s);
  // restore code blocks
  s = s.replace(/\u0000B(\d+)\u0000/g, (_, i) => `<pre><code>${esc(blocks[+i])}</code></pre>`);
  // inline code
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  // bold
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // italic
  s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  // headers
  s = s.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  s = s.replace(/^## (.+)$/gm, '<h2>$1</h2>');
  // blockquote
  s = s.replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>');
  // bullets
  s = s.replace(/(^- .+(?:\n- .+)*)/gm, (m) => '<ul>' + m.split('\n').map(l => '<li>' + l.replace(/^- /,'') + '</li>').join('') + '</ul>');
  // paragraphs from double newlines
  s = s.split(/\n{2,}/).map(p => {
    if (/^<(h\d|ul|ol|pre|blockquote)/.test(p.trim())) return p;
    return '<p>' + p.replace(/\n/g, '<br/>') + '</p>';
  }).join('\n');
  return s;
}

// ---------- Cards ----------
function WinCard({ win, onClick }) {
  const team = Store.team(win.submitter_team_id);
  const adopted = win.adoption.length;
  const lc = Store.cluster(win.cluster_assignments.lifecycle_moment_id);
  return (
    <div className="card hover win-card" onClick={onClick}>
      <div className="meta">
        <Avatar team={team} size="sm" />
        <span>{team?.name}</span>
        <span>·</span>
        <FormattedDate iso={win.created_at} />
      </div>
      <div className="title">{win.title}</div>
      <div style={{display:'flex', gap:6, flexWrap:'wrap'}}>
        {win.featured && <Pill kind="featured">★ Featured</Pill>}
        <ImpactPill size={win.impact_size} />
        {lc && <Pill>{lc.name}</Pill>}
      </div>
      <div className="footer">
        <span>👍 {win.reactions.up}</span>
        <span>💡 {win.reactions.bulb}</span>
        <span>{adopted} tried</span>
        {win.parent_win_id && <span>· forked</span>}
      </div>
    </div>
  );
}

function BlockerCard({ blocker, onClick }) {
  const team = Store.team(blocker.submitter_team_id);
  const cat = Store.cluster(blocker.cluster_assignments.blocker_category_id);
  return (
    <div className={'blocker-card status-' + blocker.status} onClick={onClick}>
      <div style={{display:'flex', justifyContent:'space-between', gap:10, alignItems:'flex-start'}}>
        <div className="title">{blocker.title}</div>
        <StatusPill status={blocker.status} />
      </div>
      <div className="meta">
        <span>{team?.name}</span>
        <span>·</span>
        <FormattedDate iso={blocker.created_at} />
        <span>·</span>
        <span>{blocker.teams_affected_ids.length} teams affected</span>
        {cat && <><span>·</span><span>{cat.name}</span></>}
      </div>
    </div>
  );
}

window.PH_UI = {
  useStore, Avatar, Pill, StatusPill, ImpactPill, Confidence, FormattedDate, Reactions, MD,
  WinCard, BlockerCard,
};

// ---------- Header ----------
function Header() {
  const { path, navigate } = useRoute();
  const [q, setQ] = useState('');
  const cur = Store.data.CURRENT_USER;
  const team = Store.team(cur.team_id);
  function onSubmitSearch(e) {
    e.preventDefault();
    if (q.trim()) navigate('/search?q=' + encodeURIComponent(q.trim()));
  }
  const isActive = (p) => path === p || (p !== '/' && path.startsWith(p));
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <span className="brand-mark"></span>
          <span>Practice Hub</span>
        </Link>
        <nav className="nav">
          <Link to="/" className={isActive('/') && path === '/' ? 'active' : ''}>Home</Link>
          <Link to="/search" className={isActive('/search') ? 'active' : ''}>Browse</Link>
          <Link to="/leaderboard" className={isActive('/leaderboard') ? 'active' : ''}>Leaderboard</Link>
          <Link to="/submit" className={isActive('/submit') ? 'active' : ''}>Submit</Link>
          <Link to="/curator" className={'curator-link ' + (isActive('/curator') ? 'active' : '')}>Curator</Link>
        </nav>
        <form onSubmit={onSubmitSearch} className="searchbox" role="search">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
          <input
            placeholder="Search wins and blockers…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </form>
        <div className="user-chip">
          <Avatar team={team} size="sm" />
          <span style={{display:'flex', flexDirection:'column', lineHeight:1.1}}>
            <span style={{fontWeight:500, color:'var(--ink)'}}>{cur.name}</span>
            <span className="kicker" style={{fontSize:11}}>{team?.name}</span>
          </span>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:12}}>
        <span>Practice Hub · prototype build</span>
        <span>{Store.data.WINS.length} wins · {Store.data.BLOCKERS.filter(b => !b.duplicate_of_id).length} blockers · {Store.data.TEAMS.length} teams</span>
      </div>
    </footer>
  );
}

window.PH_Chrome = { Header, Footer };
