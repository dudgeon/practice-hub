/* global React */
const { useState, useMemo } = React;
const Store = window.PH_Store;
const { useStore, Avatar, Pill, StatusPill, ImpactPill, Confidence, FormattedDate, MD, WinCard, BlockerCard } = window.PH_UI;
const { Link, useRoute } = window.PH_Router;

function CuratorPage() {
  useStore();
  const D = Store.data;
  const [tab, setTab] = useState('queue');
  if (!D.CURRENT_USER.roles.includes('curator')) {
    return (
      <main className="container-narrow" style={{padding:'80px 0'}}>
        <h1 style={{fontFamily:'var(--serif)', fontWeight:500, fontSize:36, letterSpacing:'-0.02em'}}>Curator dashboard</h1>
        <p className="dim" style={{marginTop:14}}>Curator role required. Toggle "Curator role" in Tweaks to preview.</p>
      </main>
    );
  }

  return (
    <main className="container" style={{padding:'40px 0 80px'}}>
      <div className="kicker"><Link to="/" className="link">Home</Link> / curator</div>
      <h1 style={{fontFamily:'var(--serif)', fontWeight:500, fontSize:'clamp(32px, 4vw, 48px)', letterSpacing:'-0.02em', marginTop:14}}>Curator dashboard</h1>
      <p style={{color:'var(--ink-3)', fontSize:14, marginBottom:30}}>Approve cluster suggestions, spotlight wins, consolidate blockers, and route ownership.</p>

      <div className="tabs" style={{marginBottom:24}}>
        <button className={tab==='queue'?'active':''} onClick={()=>setTab('queue')}>Queue · {D.WINS.filter(w=>!w.curator_approved).length + D.BLOCKERS.filter(b=>!b.curator_approved && !b.duplicate_of_id).length}</button>
        <button className={tab==='spotlight'?'active':''} onClick={()=>setTab('spotlight')}>Spotlight</button>
        <button className={tab==='consolidate'?'active':''} onClick={()=>setTab('consolidate')}>Blocker consolidation</button>
        <button className={tab==='ownership'?'active':''} onClick={()=>setTab('ownership')}>Ownership</button>
      </div>

      {tab==='queue' && <QueueTab />}
      {tab==='spotlight' && <SpotlightTab />}
      {tab==='consolidate' && <ConsolidateTab />}
      {tab==='ownership' && <OwnershipTab />}
    </main>
  );
}

function QueueTab() {
  useStore();
  const D = Store.data;
  const wins = D.WINS.filter(w => !w.curator_approved);
  const blockers = D.BLOCKERS.filter(b => !b.curator_approved && !b.duplicate_of_id);

  return (
    <div style={{display:'flex', flexDirection:'column', gap:32}}>
      <section>
        <h2 style={{fontFamily:'var(--serif)', fontSize:22, fontWeight:500, marginBottom:14}}>Wins · pending review ({wins.length})</h2>
        {wins.length===0 ? <p className="dim">Queue is clear.</p> : (
          <div style={{display:'flex', flexDirection:'column', gap:10}}>
            {wins.map(w => <QueueWinRow key={w.id} win={w} />)}
          </div>
        )}
      </section>
      <section>
        <h2 style={{fontFamily:'var(--serif)', fontSize:22, fontWeight:500, marginBottom:14}}>Blockers · pending review ({blockers.length})</h2>
        {blockers.length===0 ? <p className="dim">Queue is clear.</p> : (
          <div style={{display:'flex', flexDirection:'column', gap:10}}>
            {blockers.map(b => <QueueBlockerRow key={b.id} blocker={b} />)}
          </div>
        )}
      </section>
    </div>
  );
}

function QueueWinRow({ win }) {
  const D = Store.data;
  const team = Store.team(win.submitter_team_id);
  const sug = win.llm_suggested_clusters || {};
  const lcSug = Store.cluster(sug.lifecycle_moment_id);
  const lc = Store.cluster(win.cluster_assignments.lifecycle_moment_id);
  return (
    <div className="card flat" style={{padding:18, display:'grid', gridTemplateColumns:'1fr auto', gap:18}}>
      <div>
        <Link to={`/wins/${win.id}`} className="link" style={{fontWeight:500, fontSize:16}}>{win.title}</Link>
        <div className="kicker" style={{marginTop:4}}>{team?.name} · <FormattedDate iso={win.created_at} /></div>
        <div style={{marginTop:10, display:'flex', gap:8, flexWrap:'wrap', alignItems:'center'}}>
          <span className="kicker">Suggested cluster</span>
          {lcSug && <Pill>{lcSug.name}</Pill>}
          <Confidence level={sug.confidence||'medium'} />
          <span className="kicker">·</span>
          <span className="kicker">Currently</span>
          <select value={win.cluster_assignments.lifecycle_moment_id||''} onChange={e=>Store.setWinCluster(win.id, e.target.value)} style={{padding:'3px 6px', borderRadius:5, border:'1px solid var(--rule-2)', fontSize:12}}>
            <option value="">— none —</option>
            {D.LIFECYCLE.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
      </div>
      <div style={{display:'flex', gap:8, alignItems:'center'}}>
        <button className="btn ghost sm" onClick={()=>Store.setWinFeatured(win.id, !win.featured)}>{win.featured ? '★ Endorsed' : '☆ Endorse'}</button>
        <button className="btn accent sm" onClick={()=>Store.approveWin(win.id)}>Approve</button>
      </div>
    </div>
  );
}

function QueueBlockerRow({ blocker }) {
  const D = Store.data;
  const team = Store.team(blocker.submitter_team_id);
  const sug = blocker.llm_suggested_clusters || {};
  const catSug = Store.cluster(sug.blocker_category_id);
  return (
    <div className="card flat" style={{padding:18, display:'grid', gridTemplateColumns:'1fr auto', gap:18}}>
      <div>
        <Link to={`/blockers/${blocker.id}`} className="link" style={{fontWeight:500, fontSize:16}}>{blocker.title}</Link>
        <div className="kicker" style={{marginTop:4}}>{team?.name} · <FormattedDate iso={blocker.created_at} /> · {blocker.teams_affected_ids.length} teams affected</div>
        <div style={{marginTop:10, display:'flex', gap:8, flexWrap:'wrap', alignItems:'center'}}>
          <span className="kicker">Suggested category</span>
          {catSug && <Pill>{catSug.name}</Pill>}
          <Confidence level={sug.confidence||'medium'} />
          <span className="kicker">·</span>
          <select value={blocker.cluster_assignments.blocker_category_id||''} onChange={e=>Store.setBlockerCluster(blocker.id, e.target.value)} style={{padding:'3px 6px', borderRadius:5, border:'1px solid var(--rule-2)', fontSize:12}}>
            <option value="">— none —</option>
            {D.BLOCKER_CATS.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
      </div>
      <div style={{display:'flex', gap:8, alignItems:'center'}}>
        <button className="btn accent sm" onClick={()=>Store.approveBlocker(blocker.id)}>Approve</button>
      </div>
    </div>
  );
}

function SpotlightTab() {
  useStore();
  const D = Store.data;
  const featured = D.WINS.filter(w => w.featured);
  const candidates = D.WINS.filter(w => !w.featured && w.curator_approved).sort((a,b) => b.adoption.length - a.adoption.length);
  return (
    <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:30}}>
      <div>
        <h2 style={{fontFamily:'var(--serif)', fontSize:22, fontWeight:500, marginBottom:14}}>Currently spotlighted ({featured.length})</h2>
        <div style={{display:'flex', flexDirection:'column', gap:10}}>
          {featured.map(w => (
            <div key={w.id} className="card flat" style={{padding:14, display:'flex', justifyContent:'space-between', alignItems:'center', gap:14}}>
              <Link to={`/wins/${w.id}`} className="link" style={{fontWeight:500}}>★ {w.title}</Link>
              <button className="btn ghost xs" onClick={()=>Store.setWinFeatured(w.id, false)}>Remove</button>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h2 style={{fontFamily:'var(--serif)', fontSize:22, fontWeight:500, marginBottom:14}}>Top candidates by adoption</h2>
        <div style={{display:'flex', flexDirection:'column', gap:10}}>
          {candidates.slice(0,8).map(w => (
            <div key={w.id} className="card flat" style={{padding:14, display:'flex', justifyContent:'space-between', alignItems:'center', gap:14}}>
              <div>
                <Link to={`/wins/${w.id}`} className="link" style={{fontWeight:500}}>{w.title}</Link>
                <div className="kicker" style={{marginTop:2}}>{w.adoption.length} adoptions · {Store.team(w.submitter_team_id)?.name}</div>
              </div>
              <button className="btn sm" onClick={()=>Store.setWinFeatured(w.id, true)}>★ Endorse</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ConsolidateTab() {
  useStore();
  const D = Store.data;
  const [primaryId, setPrimaryId] = useState(null);
  const [selected, setSelected] = useState([]);

  const open = D.BLOCKERS.filter(b => !b.duplicate_of_id);
  // Group by category for display
  const byCategory = {};
  open.forEach(b => {
    const k = b.cluster_assignments.blocker_category_id || 'unassigned';
    if (!byCategory[k]) byCategory[k] = [];
    byCategory[k].push(b);
  });

  function doMerge() {
    if (!primaryId || selected.length===0) return;
    selected.forEach(id => Store.mergeBlocker(id, primaryId));
    setSelected([]);
    setPrimaryId(null);
  }

  return (
    <div>
      <p style={{color:'var(--ink-3)', fontSize:14, marginBottom:18}}>Pick a primary blocker, then check the duplicates that should merge into it. Merging combines affected-team counts and locks the duplicate as a redirect.</p>
      <div style={{display:'flex', gap:14, alignItems:'center', marginBottom:16, padding:14, background:'var(--bg-elev)', borderRadius:8, border:'1px dashed var(--rule-2)'}}>
        <span className="kicker">Primary</span>
        <span style={{fontWeight:500}}>{primaryId ? Store.blocker(primaryId)?.title : '— click "Set as primary" on a row —'}</span>
        <span style={{flex:1}}></span>
        <span className="kicker">{selected.length} selected to merge</span>
        <button className="btn accent sm" disabled={!primaryId || !selected.length} onClick={doMerge}>Merge {selected.length} into primary</button>
      </div>
      {Object.entries(byCategory).map(([cat, list]) => (
        <div key={cat} style={{marginBottom:24}}>
          <h3 className="kicker" style={{marginBottom:8}}>{Store.cluster(cat)?.name || 'Unassigned'} ({list.length})</h3>
          <div style={{display:'flex', flexDirection:'column', gap:6}}>
            {list.map(b => {
              const isPrimary = primaryId === b.id;
              const isSelected = selected.includes(b.id);
              return (
                <div key={b.id} className={'card flat ' + (isPrimary ? 'primary-row' : '')} style={{padding:12, display:'grid', gridTemplateColumns:'auto 1fr auto', gap:12, alignItems:'center', borderColor: isPrimary ? 'var(--accent)' : undefined, background: isPrimary ? 'var(--accent-soft)' : undefined}}>
                  <input type="checkbox" disabled={isPrimary} checked={isSelected} onChange={()=>setSelected(s => s.includes(b.id) ? s.filter(x=>x!==b.id) : [...s, b.id])} />
                  <div>
                    <Link to={`/blockers/${b.id}`} className="link" style={{fontWeight:500, fontSize:14}}>{b.title}</Link>
                    <div className="kicker" style={{marginTop:2}}>{Store.team(b.submitter_team_id)?.name} · {b.teams_affected_ids.length} affected</div>
                  </div>
                  <button className="btn ghost xs" onClick={()=>{setPrimaryId(b.id); setSelected(selected.filter(x => x!==b.id));}}>{isPrimary ? '✓ Primary' : 'Set as primary'}</button>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function OwnershipTab() {
  useStore();
  const D = Store.data;
  const open = D.BLOCKERS.filter(b => !b.duplicate_of_id);
  return (
    <div>
      <p style={{color:'var(--ink-3)', fontSize:14, marginBottom:18}}>Route blockers to the team that should own resolution. Common owners: Connector Platform, Eval Platform, Security &amp; Compliance.</p>
      <table className="table">
        <thead><tr><th>Blocker</th><th>Status</th><th>Owner</th><th className="narrow">Affected</th></tr></thead>
        <tbody>
          {open.map(b => (
            <tr key={b.id}>
              <td>
                <Link to={`/blockers/${b.id}`} className="link" style={{fontWeight:500}}>{b.title}</Link>
                <div className="kicker">{Store.cluster(b.cluster_assignments.blocker_category_id)?.name||'—'}</div>
              </td>
              <td>
                <select value={b.status} onChange={e=>Store.setBlockerStatus(b.id, e.target.value)} style={{padding:'3px 6px', borderRadius:5, border:'1px solid var(--rule-2)', fontSize:12}}>
                  <option>open</option><option>acknowledged</option><option value="in_progress">in progress</option><option>resolved</option>
                </select>
              </td>
              <td>
                <select value={b.owner_team_id||''} onChange={e=>Store.setBlockerOwner(b.id, e.target.value || null)} style={{padding:'3px 6px', borderRadius:5, border:'1px solid var(--rule-2)', fontSize:12}}>
                  <option value="">— unassigned —</option>
                  {D.TEAMS.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </td>
              <td className="narrow" style={{fontFamily:'var(--mono)'}}>{b.teams_affected_ids.length}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

window.PH_Pages_CUR = { CuratorPage };
