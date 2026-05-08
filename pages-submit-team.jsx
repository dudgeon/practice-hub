/* global React */
const { useState, useMemo, useEffect } = React;
const Store = window.PH_Store;
const { useStore, Avatar, Pill, StatusPill, ImpactPill, Confidence, FormattedDate, MD, WinCard, BlockerCard } = window.PH_UI;
const { Link, useRoute } = window.PH_Router;

// ============ SUBMIT START ============
function SubmitStartPage() {
  return (
    <main className="container" style={{padding:'60px 0 80px', maxWidth:980}}>
      <div className="kicker"><Link to="/" className="link">Home</Link> / submit</div>
      <h1 style={{fontFamily:'var(--serif)', fontWeight:500, fontSize:'clamp(34px, 4.5vw, 52px)', letterSpacing:'-0.025em', marginTop:18, marginBottom:14, textWrap:'balance'}}>
        What are you sharing?
      </h1>
      <p style={{fontSize:17, color:'var(--ink-2)', maxWidth:'56ch', marginBottom:36}}>
        Wins are techniques your team has built that drove value. Blockers are infrastructure or tooling gaps holding deployable work back.
      </p>
      <div className="grid grid-2">
        <Link to="/submit/win" className="card hover" style={{padding:32, display:'flex', flexDirection:'column', gap:14, minHeight:300, background:'linear-gradient(135deg, var(--accent-soft) 0%, var(--bg-card) 70%)', borderColor:'var(--accent-tint)'}}>
          <div style={{width:48, height:48, borderRadius:8, background:'var(--accent)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff'}}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.5.4.8.9.8 1.5V18h6.4v-1.8c0-.6.3-1.1.8-1.5A7 7 0 0 0 12 2Z"/></svg>
          </div>
          <h2 style={{fontFamily:'var(--serif)', fontSize:30, fontWeight:500, letterSpacing:'-0.01em'}}>Share a win</h2>
          <p style={{fontSize:15, color:'var(--ink-2)', maxWidth:'40ch'}}>A technique your team built that drove value.</p>
          <span className="kicker" style={{marginTop:'auto', color:'var(--accent-2)'}}>Wins of any size are welcome — small velocity unlocks count. →</span>
        </Link>
        <Link to="/submit/blocker" className="card hover" style={{padding:32, display:'flex', flexDirection:'column', gap:14, minHeight:300}}>
          <div style={{width:48, height:48, borderRadius:8, background:'var(--ink)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff'}}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M5.5 5.5l13 13"/></svg>
          </div>
          <h2 style={{fontFamily:'var(--serif)', fontSize:30, fontWeight:500, letterSpacing:'-0.01em'}}>Log a blocker</h2>
          <p style={{fontSize:15, color:'var(--ink-2)', maxWidth:'40ch'}}>An infrastructure or tooling gap that's holding deployable work back.</p>
          <span className="kicker" style={{marginTop:'auto'}}>Describe the use case being held back, not just the missing thing. →</span>
        </Link>
      </div>
    </main>
  );
}

// ============ WIN FORM ============
function WinSubmitPage() {
  useStore();
  const D = Store.data;
  const { path, navigate } = useRoute();
  const params = new URLSearchParams((path.split('?')[1]||''));
  const forkId = params.get('fork');
  const parent = forkId ? Store.win(forkId) : null;

  const [v, setV] = useState(() => parent ? {
    title: parent.title + ' (forked)',
    submitter_team_id: D.CURRENT_USER.team_id,
    problem_statement: parent.problem_statement,
    technique_summary: parent.technique_summary,
    result_or_impact: '',
    impact_size: 'medium',
    tools_referenced: [...parent.tools_referenced],
    lifecycle_moment_id: parent.cluster_assignments.lifecycle_moment_id,
    horizontal_skill_ids: [...(parent.cluster_assignments.horizontal_skill_ids||[])],
    video_url: '', deck_url: '', repo_links: [], other_links: [],
  } : {
    title: '', submitter_team_id: D.CURRENT_USER.team_id,
    problem_statement: '', technique_summary: '', result_or_impact: '',
    impact_size: 'medium',
    tools_referenced: [], lifecycle_moment_id: '', horizontal_skill_ids: [],
    video_url: '', deck_url: '', repo_links: [], other_links: [],
  });

  const set = (k, val) => setV(s => ({...s, [k]: val}));

  function submit() {
    if (!v.title || !v.problem_statement || !v.technique_summary || !v.result_or_impact) {
      alert('Please fill in title, problem, technique, and result.');
      return;
    }
    const id = Store.submitWin({
      title: v.title,
      submitter_team_id: v.submitter_team_id,
      problem_statement: v.problem_statement,
      technique_summary: v.technique_summary,
      result_or_impact: v.result_or_impact,
      impact_size: v.impact_size,
      assets: {
        video_url: v.video_url || undefined,
        slide_deck_url: v.deck_url || undefined,
        repo_links: v.repo_links,
        other_links: v.other_links,
      },
      tools_referenced: v.tools_referenced,
      cluster_assignments: { lifecycle_moment_id: v.lifecycle_moment_id || undefined, horizontal_skill_ids: v.horizontal_skill_ids },
      llm_suggested_clusters: {
        lifecycle_moment_id: v.lifecycle_moment_id || 'lc-iterate',
        horizontal_skill_ids: v.horizontal_skill_ids.length ? v.horizontal_skill_ids : ['hs-prompt'],
        confidence: 'medium',
      },
      parent_win_id: forkId || undefined,
    });
    navigate('/wins/' + id);
  }

  return (
    <main className="container-narrow" style={{padding:'40px 0 100px'}}>
      <div className="kicker"><Link to="/" className="link">Home</Link> / <Link to="/submit" className="link">Submit</Link> / share a win</div>
      <h1 style={{fontFamily:'var(--serif)', fontWeight:500, fontSize:'clamp(32px, 4vw, 48px)', letterSpacing:'-0.025em', marginTop:14, marginBottom:8}}>
        Share a win
      </h1>
      {parent && (
        <div className="banner fork" style={{marginBottom:18}}>
          <span style={{fontFamily:'var(--mono)', fontSize:11, textTransform:'uppercase', letterSpacing:'0.1em'}}>Forked from</span>
          <span style={{fontWeight:500}}>{parent.title}</span>
          <span className="kicker" style={{color:'inherit', opacity:0.7}}>by {Store.team(parent.submitter_team_id)?.name} — adapt to your context before publishing.</span>
        </div>
      )}
      <p style={{color:'var(--ink-3)', fontSize:14, marginBottom:30}}>The technique summary is the most important section — it's what other teams will study to decide whether to replicate.</p>

      <div style={{display:'flex', flexDirection:'column', gap:24}}>
        <div className="field">
          <label>Title <span className="req">·</span></label>
          <input type="text" placeholder="A short, scannable name for the technique." value={v.title} onChange={e=>set('title', e.target.value)} />
        </div>

        <div className="field">
          <label>Submitter team <span className="req">·</span></label>
          <select value={v.submitter_team_id} onChange={e=>set('submitter_team_id', e.target.value)}>
            {D.TEAMS.map(t => <option key={t.id} value={t.id}>{t.name} — {t.division}</option>)}
          </select>
        </div>

        <div className="field">
          <label>Problem statement <span className="req">·</span></label>
          <span className="hint">What were you trying to solve, and for whom?</span>
          <textarea value={v.problem_statement} onChange={e=>set('problem_statement', e.target.value)} rows={4} />
        </div>

        <div className="field">
          <label>Technique summary <span className="req">·</span></label>
          <span className="hint">Be specific about the nonobvious details. What does the prompt look like? What's the directory structure? What did you try first that didn't work? The more replicable, the better. Markdown supported.</span>
          <textarea value={v.technique_summary} onChange={e=>set('technique_summary', e.target.value)} rows={9} style={{fontFamily:'var(--mono)', fontSize:13.5}} />
        </div>

        <div className="field">
          <label>Assets</label>
          <span className="hint">Optional. Add a video walkthrough, a slide deck, repo links, or other supporting links.</span>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginTop:6}}>
            <input type="url" placeholder="Video walkthrough URL" value={v.video_url} onChange={e=>set('video_url', e.target.value)} />
            <input type="url" placeholder="Google Slides URL" value={v.deck_url} onChange={e=>set('deck_url', e.target.value)} />
          </div>
          <RepeaterLinks label="Repo link" items={v.repo_links} onChange={list => set('repo_links', list)} hasLanguage />
          <RepeaterLinks label="Other link" items={v.other_links} onChange={list => set('other_links', list)} />
        </div>

        <div className="field">
          <label>Result &amp; impact <span className="req">·</span></label>
          <span className="hint">What changed for the business, the team, or the user experience? Be specific where you can.</span>
          <textarea value={v.result_or_impact} onChange={e=>set('result_or_impact', e.target.value)} rows={4} />
        </div>

        <div className="field">
          <label>Impact size <span className="req">·</span></label>
          <div className="radio-group" style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8}}>
            {[
              ['small','Small','Velocity unlock or time savings for an individual or small team.'],
              ['medium','Medium','Team-level capability change or measurable workflow improvement.'],
              ['large','Large','Business-level outcome — revenue, risk, customer experience, or organizational change.'],
            ].map(([id, lbl, desc]) => (
              <label key={id} className={'radio-row ' + (v.impact_size===id?'on':'')}>
                <input type="radio" checked={v.impact_size===id} onChange={()=>set('impact_size', id)} />
                <span>
                  <div className="lbl">{lbl}</div>
                  <div className="desc">{desc}</div>
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="field">
          <label>Tools / connectors used</label>
          <span className="hint">Optional but encouraged.</span>
          <div className="chip-picker">
            {D.TOOL_TAGS.map(t => (
              <button key={t} className={'chip ' + (v.tools_referenced.includes(t)?'on':'')} onClick={()=>set('tools_referenced', v.tools_referenced.includes(t) ? v.tools_referenced.filter(x=>x!==t) : [...v.tools_referenced, t])}>{t}</button>
            ))}
          </div>
        </div>

        <div className="field">
          <label>Lifecycle moment</label>
          <span className="hint">Optional. We'll suggest one if you leave it blank.</span>
          <select value={v.lifecycle_moment_id} onChange={e=>set('lifecycle_moment_id', e.target.value)}>
            <option value="">— let the system suggest —</option>
            {D.LIFECYCLE.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>

        <div className="field">
          <label>Horizontal skills</label>
          <span className="hint">Optional. Multi-select.</span>
          <div className="chip-picker">
            {D.HORIZONTAL.map(c => (
              <button key={c.id} className={'chip ' + (v.horizontal_skill_ids.includes(c.id)?'on':'')} onClick={()=>set('horizontal_skill_ids', v.horizontal_skill_ids.includes(c.id) ? v.horizontal_skill_ids.filter(x=>x!==c.id) : [...v.horizontal_skill_ids, c.id])}>{c.name}</button>
            ))}
          </div>
        </div>

        <div style={{display:'flex', gap:10, justifyContent:'flex-end', paddingTop:16, borderTop:'1px solid var(--rule)'}}>
          <button className="btn ghost" onClick={()=>alert('Drafts are not persisted in the prototype.')}>Save draft</button>
          <button className="btn accent" onClick={submit}>Submit win</button>
        </div>
      </div>
    </main>
  );
}

function RepeaterLinks({ label, items, onChange, hasLanguage }) {
  const add = () => onChange([...items, hasLanguage ? { label:'', url:'', language:'' } : { label:'', url:'' }]);
  const update = (i, k, val) => onChange(items.map((x,j) => j===i ? {...x, [k]:val} : x));
  const remove = (i) => onChange(items.filter((_,j)=>j!==i));
  return (
    <div style={{display:'flex', flexDirection:'column', gap:6, marginTop:8}}>
      {items.map((it, i) => (
        <div key={i} style={{display:'grid', gridTemplateColumns: hasLanguage ? '1.2fr 2fr 0.8fr auto' : '1fr 2fr auto', gap:6}}>
          <input type="text" placeholder="Label" value={it.label} onChange={e=>update(i,'label',e.target.value)} />
          <input type="url" placeholder="https://…" value={it.url} onChange={e=>update(i,'url',e.target.value)} />
          {hasLanguage && <input type="text" placeholder="lang" value={it.language||''} onChange={e=>update(i,'language',e.target.value)} />}
          <button className="btn ghost xs" onClick={()=>remove(i)}>×</button>
        </div>
      ))}
      <button className="btn ghost xs" style={{alignSelf:'flex-start'}} onClick={add}>+ {label}</button>
    </div>
  );
}

// ============ BLOCKER FORM ============
function BlockerSubmitPage() {
  useStore();
  const D = Store.data;
  const { navigate } = useRoute();
  const [v, setV] = useState({
    title:'', submitter_team_id: D.CURRENT_USER.team_id,
    use_case_and_business_value:'', blocker_description:'', proposed_resolution:'',
    blocker_category_id:'', sub_category_id:'', tools_referenced: [],
  });
  const set = (k, val) => setV(s => ({...s, [k]: val}));
  function submit() {
    if (!v.title || !v.use_case_and_business_value || !v.blocker_description) {
      alert('Please fill in title, use case, and the blocker description.');
      return;
    }
    const id = Store.submitBlocker({
      title: v.title,
      submitter_team_id: v.submitter_team_id,
      use_case_and_business_value: v.use_case_and_business_value,
      blocker_description: v.blocker_description,
      proposed_resolution: v.proposed_resolution || undefined,
      cluster_assignments: { blocker_category_id: v.blocker_category_id || undefined, sub_category_id: v.sub_category_id || undefined },
      llm_suggested_clusters: { blocker_category_id: v.blocker_category_id || 'bc-mcp', sub_category_id: v.sub_category_id || undefined, confidence: 'medium' },
      tools_referenced: v.tools_referenced,
    });
    navigate('/blockers/' + id);
  }

  return (
    <main className="container-narrow tone-restrained" style={{padding:'40px 0 100px'}}>
      <div className="kicker"><Link to="/" className="link">Home</Link> / <Link to="/submit" className="link">Submit</Link> / log a blocker</div>
      <h1 style={{fontFamily:'var(--serif)', fontWeight:500, fontSize:'clamp(32px, 4vw, 48px)', letterSpacing:'-0.025em', marginTop:14, marginBottom:8}}>
        Log a blocker
      </h1>
      <p style={{color:'var(--ink-3)', fontSize:14, marginBottom:30}}>Describe the use case being held back — including scale and what your team has already built that's ready to deploy.</p>

      <div style={{display:'flex', flexDirection:'column', gap:24}}>
        <div className="field">
          <label>Title <span className="req">·</span></label>
          <input type="text" placeholder="A short, scannable name for the blocker." value={v.title} onChange={e=>set('title', e.target.value)} />
        </div>
        <div className="field">
          <label>Submitter team <span className="req">·</span></label>
          <select value={v.submitter_team_id} onChange={e=>set('submitter_team_id', e.target.value)}>
            {D.TEAMS.map(t => <option key={t.id} value={t.id}>{t.name} — {t.division}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Use case &amp; business value <span className="req">·</span></label>
          <span className="hint">Describe what your team is trying to do, the scale of impact (hours, channels, customers, dollars), and what you have already built that is ready to deploy if this is resolved.<br/><em>Example: "We need to monitor 30 Slack channels resulting in ~60 hours/week of triage. We have already built a skill that would automate this — we're ready to deploy as soon as a Slack connector is available."</em></span>
          <textarea value={v.use_case_and_business_value} onChange={e=>set('use_case_and_business_value', e.target.value)} rows={8} />
        </div>
        <div className="field">
          <label>The blocker <span className="req">·</span></label>
          <span className="hint">What specifically is missing, broken, or restricted?</span>
          <textarea value={v.blocker_description} onChange={e=>set('blocker_description', e.target.value)} rows={4} />
        </div>
        <div className="field">
          <label>Proposed resolution</label>
          <span className="hint">Optional.</span>
          <textarea value={v.proposed_resolution} onChange={e=>set('proposed_resolution', e.target.value)} rows={3} />
        </div>
        <div className="field">
          <label>Blocker category</label>
          <select value={v.blocker_category_id} onChange={e=>set('blocker_category_id', e.target.value)}>
            <option value="">— let the system suggest —</option>
            {D.BLOCKER_CATS.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Sub-category</label>
          <span className="hint">Optional. e.g. specific connector or system name.</span>
          <input type="text" placeholder="slack, jira, system-x…" value={v.sub_category_id} onChange={e=>set('sub_category_id', e.target.value)} />
        </div>
        <div className="field">
          <label>Tools / connectors referenced</label>
          <div className="chip-picker">
            {D.TOOL_TAGS.map(t => (
              <button key={t} className={'chip ' + (v.tools_referenced.includes(t)?'on':'')} onClick={()=>set('tools_referenced', v.tools_referenced.includes(t) ? v.tools_referenced.filter(x=>x!==t) : [...v.tools_referenced, t])}>{t}</button>
            ))}
          </div>
        </div>
        <div style={{display:'flex', gap:10, justifyContent:'flex-end', paddingTop:16, borderTop:'1px solid var(--rule)'}}>
          <button className="btn ghost" onClick={()=>alert('Drafts are not persisted in the prototype.')}>Save draft</button>
          <button className="btn" onClick={submit}>Log blocker</button>
        </div>
      </div>
    </main>
  );
}

// ============ TEAM ============
function TeamPage({ id }) {
  useStore();
  const t = Store.team(id);
  const [tab, setTab] = useState('wins');
  if (!t) return <div className="container" style={{padding:60}}>Team not found.</div>;
  const wins = Store.teamWins(id);
  const blockers = Store.teamBlockers(id);
  const forks = Store.teamForks(id);
  const adoptionsCount = Store.teamAdoptions(id);
  const featuredCount = wins.filter(w => w.featured).length;

  const BADGE_DEFS = {
    'first-win': { name: 'First win', desc: 'Submitted their first win.' },
    'featured-3x': { name: 'Featured 3×', desc: 'Has had 3+ wins endorsed.' },
    '10-adoptions': { name: '10 adoptions', desc: '10+ teams have tried their wins.' },
    'adopted-by-5': { name: 'Adopted by 5', desc: '5 teams have replicated their work.' },
  };

  return (
    <main className="container" style={{padding:'40px 0 80px'}}>
      <div className="kicker"><Link to="/" className="link">Home</Link> / team</div>
      <div style={{display:'flex', gap:24, alignItems:'center', marginTop:18, marginBottom:30}}>
        <Avatar team={t} size="xl" />
        <div>
          <h1 style={{fontFamily:'var(--serif)', fontWeight:500, fontSize:'clamp(32px, 4vw, 48px)', letterSpacing:'-0.02em'}}>{t.name}</h1>
          <p style={{color:'var(--ink-3)', fontSize:15, marginTop:6}}>{t.division} · led by {t.lead}</p>
        </div>
      </div>
      <p style={{fontSize:16, color:'var(--ink-2)', maxWidth:'70ch', marginBottom:24}}>{t.bio}</p>

      <div className="stat-strip" style={{borderRadius:10, marginBottom:30}}>
        <div className="stat"><div className="v">{wins.length}</div><div className="l">Wins shared</div></div>
        <div className="stat"><div className="v">{blockers.filter(b => !b.duplicate_of_id).length}</div><div className="l">Blockers logged</div></div>
        <div className="stat"><div className="v">{adoptionsCount}</div><div className="l">Adoptions of their wins</div></div>
        <div className="stat"><div className="v">{featuredCount}</div><div className="l">Featured count</div></div>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1fr 240px', gap:36, alignItems:'start'}}>
        <div>
          <div className="tabs">
            <button className={tab==='wins'?'active':''} onClick={()=>setTab('wins')}>Wins · {wins.length}</button>
            <button className={tab==='blockers'?'active':''} onClick={()=>setTab('blockers')}>Blockers · {blockers.filter(b=>!b.duplicate_of_id).length}</button>
            <button className={tab==='forks'?'active':''} onClick={()=>setTab('forks')}>Forks made · {forks.length}</button>
            <button className={tab==='adoptions'?'active':''} onClick={()=>setTab('adoptions')}>Adoptions · {adoptionsCount}</button>
          </div>
          {tab==='wins' && (
            wins.length ? <div className="grid grid-2">{wins.map(w => <WinCard key={w.id} win={w} onClick={()=>location.hash=`/wins/${w.id}`} />)}</div>
            : <p className="dim">No wins yet.</p>
          )}
          {tab==='blockers' && (
            blockers.filter(b=>!b.duplicate_of_id).length ?
              <div style={{display:'flex', flexDirection:'column', gap:10}}>
                {blockers.filter(b=>!b.duplicate_of_id).map(b => <BlockerCard key={b.id} blocker={b} onClick={()=>location.hash=`/blockers/${b.id}`} />)}
              </div> : <p className="dim">No blockers logged.</p>
          )}
          {tab==='forks' && (
            forks.length ? <div className="grid grid-2">{forks.map(w => <WinCard key={w.id} win={w} onClick={()=>location.hash=`/wins/${w.id}`} />)}</div>
            : <p className="dim">No forks yet.</p>
          )}
          {tab==='adoptions' && (
            <div style={{display:'flex', flexDirection:'column', gap:8}}>
              {Store.data.WINS.flatMap(w => w.adoption.filter(a => a.team_id===id).map(a => ({ w, a }))).map(({w,a}, i) => (
                <Link key={i} to={`/wins/${w.id}`} className="card flat hover" style={{display:'flex', justifyContent:'space-between', gap:14}}>
                  <span>{w.title}</span>
                  <span className="kicker" style={{whiteSpace:'nowrap'}}>{a.outcome.replace('_',' ')} · <FormattedDate iso={a.created_at} /></span>
                </Link>
              ))}
              {adoptionsCount===0 && <p className="dim">No adoptions yet.</p>}
            </div>
          )}
        </div>
        <aside style={{display:'flex', flexDirection:'column', gap:18}}>
          <div>
            <div className="kicker" style={{marginBottom:10}}>Roster</div>
            <div style={{display:'flex', flexDirection:'column', gap:8}}>
              {t.roster.map(r => (
                <div key={r} style={{display:'flex', gap:10, alignItems:'center'}}>
                  <Avatar subject={r} size="sm" team={{ avatar_color: t.avatar_color, name: r }} />
                  <span style={{fontSize:13.5}}>{r}{r===t.lead && <span className="kicker"> · lead</span>}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="kicker" style={{marginBottom:10}}>Badges</div>
            {t.badges.length ? (
              <div style={{display:'flex', flexDirection:'column', gap:8}}>
                {t.badges.map(b => (
                  <div key={b} style={{display:'flex', gap:10, padding:8, background:'var(--bg-elev)', borderRadius:8}}>
                    <div style={{width:32, height:32, borderRadius:'50%', background:'var(--accent)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:14}}>★</div>
                    <div>
                      <div style={{fontWeight:500, fontSize:13}}>{BADGE_DEFS[b]?.name||b}</div>
                      <div className="kicker" style={{textTransform:'none', letterSpacing:0, fontSize:11}}>{BADGE_DEFS[b]?.desc||''}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : <p className="dim" style={{fontSize:12}}>No badges yet.</p>}
          </div>
        </aside>
      </div>
    </main>
  );
}

// ============ LEADERBOARD ============
function LeaderboardPage() {
  useStore();
  const D = Store.data;
  const [window_, setWindow] = useState('quarter');
  const teams = D.TEAMS.map(t => {
    const wins = Store.teamWins(t.id);
    const blockers = Store.teamBlockers(t.id);
    const adoptions = Store.teamAdoptions(t.id);
    const featured = wins.filter(w => w.featured).length;
    return { t, wins: wins.length, blockers: blockers.filter(b=>!b.duplicate_of_id).length, adoptions, featured, score: wins.length * 10 + adoptions * 3 + featured * 5 };
  }).sort((a,b) => b.score - a.score);

  const wins = [...D.WINS].sort((a,b) => b.adoption.length - a.adoption.length).slice(0, 10);

  return (
    <main className="container" style={{padding:'40px 0 80px'}}>
      <div className="kicker"><Link to="/" className="link">Home</Link> / leaderboard</div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginTop:14, marginBottom:32, gap:14, flexWrap:'wrap'}}>
        <h1 style={{fontFamily:'var(--serif)', fontWeight:500, fontSize:'clamp(34px, 4.5vw, 54px)', letterSpacing:'-0.025em'}}>Leaderboard</h1>
        <div style={{display:'flex', gap:6}}>
          {[['week','This week'],['month','This month'],['quarter','This quarter'],['all','All time']].map(([k, lbl]) => (
            <button key={k} className={'chip ' + (window_===k?'on':'')} onClick={()=>setWindow(k)}>{lbl}</button>
          ))}
        </div>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:36}}>
        <div>
          <h2 style={{fontFamily:'var(--serif)', fontSize:24, fontWeight:500, marginBottom:14}}>Top contributing teams</h2>
          <table className="table">
            <thead>
              <tr><th>#</th><th>Team</th><th className="narrow">Wins</th><th className="narrow">Blockers</th><th className="narrow">Adoptions</th><th className="narrow">Featured</th></tr>
            </thead>
            <tbody>
              {teams.map((row, i) => (
                <tr key={row.t.id} className="clickable" onClick={()=>location.hash=`/teams/${row.t.id}`}>
                  <td style={{fontFamily:'var(--mono)', color:'var(--ink-3)'}}>{String(i+1).padStart(2,'0')}</td>
                  <td>
                    <div style={{display:'flex', gap:10, alignItems:'center'}}>
                      <Avatar team={row.t} />
                      <div>
                        <div style={{fontWeight:500}}>{row.t.name}</div>
                        <div className="kicker">{row.t.division}</div>
                      </div>
                    </div>
                  </td>
                  <td className="narrow">{row.wins}</td>
                  <td className="narrow">{row.blockers}</td>
                  <td className="narrow">{row.adoptions}</td>
                  <td className="narrow">{row.featured}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <h2 style={{fontFamily:'var(--serif)', fontSize:24, fontWeight:500, marginBottom:14}}>Most-adopted wins</h2>
          <table className="table">
            <thead>
              <tr><th>#</th><th>Win</th><th className="narrow">Tried</th><th className="narrow">Size</th></tr>
            </thead>
            <tbody>
              {wins.map((w, i) => (
                <tr key={w.id} className="clickable" onClick={()=>location.hash=`/wins/${w.id}`}>
                  <td style={{fontFamily:'var(--mono)', color:'var(--ink-3)'}}>{String(i+1).padStart(2,'0')}</td>
                  <td>
                    <div style={{fontWeight:500, fontSize:13.5}}>{w.title}</div>
                    <div className="kicker">{Store.team(w.submitter_team_id)?.name}</div>
                  </td>
                  <td className="narrow" style={{fontFamily:'var(--mono)'}}>{w.adoption.length}</td>
                  <td className="narrow"><ImpactPill size={w.impact_size} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}

window.PH_Pages_SUB = { SubmitStartPage, WinSubmitPage, BlockerSubmitPage, TeamPage, LeaderboardPage };
