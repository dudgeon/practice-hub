/* global React */
const { useState, useMemo, useEffect } = React;
const Store = window.PH_Store;
const { useStore, Avatar, Pill, StatusPill, ImpactPill, Confidence, FormattedDate, Reactions, MD, WinCard, BlockerCard } = window.PH_UI;
const { Link, useRoute } = window.PH_Router;

// ============ SEARCH ============
function SearchPage({ query: initialQ }) {
  useStore();
  const D = Store.data;
  const { navigate, path } = useRoute();
  const params = new URLSearchParams((path.split('?')[1]||''));
  const [q, setQ] = useState(initialQ || params.get('q') || '');
  const [tab, setTab] = useState(params.get('tab') || 'wins');
  const [filters, setFilters] = useState({ cluster: null, tools: [], bu: null, impact: null, status: null });

  const ql = q.trim().toLowerCase();
  const matches = (text) => !ql || (text||'').toLowerCase().includes(ql);

  const wins = D.WINS.filter(w => {
    if (!matches(w.title) && !matches(w.problem_statement) && !matches(w.technique_summary) && !matches(w.result_or_impact) && !w.tools_referenced.some(t => matches(t))) return false;
    if (filters.cluster && w.cluster_assignments.lifecycle_moment_id !== filters.cluster && !(w.cluster_assignments.horizontal_skill_ids||[]).includes(filters.cluster)) return false;
    if (filters.tools.length && !filters.tools.every(t => w.tools_referenced.includes(t))) return false;
    if (filters.bu && w.business_unit !== filters.bu) return false;
    if (filters.impact && w.impact_size !== filters.impact) return false;
    return true;
  });
  const blockers = D.BLOCKERS.filter(b => {
    if (b.duplicate_of_id) return false;
    if (!matches(b.title) && !matches(b.use_case_and_business_value) && !matches(b.blocker_description) && !b.tools_referenced.some(t => matches(t))) return false;
    if (filters.cluster && b.cluster_assignments.blocker_category_id !== filters.cluster) return false;
    if (filters.tools.length && !filters.tools.every(t => b.tools_referenced.includes(t))) return false;
    if (filters.status && b.status !== filters.status) return false;
    return true;
  });

  const allBUs = [...new Set(D.WINS.map(w => w.business_unit).filter(Boolean))];

  return (
    <main className="container" style={{padding:'40px 0 80px'}}>
      <div className="kicker"><Link to="/" className="link">Home</Link> / browse</div>
      <h1 style={{fontFamily:'var(--serif)', fontWeight:500, fontSize:'clamp(32px, 4vw, 48px)', letterSpacing:'-0.02em', marginTop:14, marginBottom:18}}>
        Browse the playbook
      </h1>
      <input
        type="text"
        value={q}
        onChange={e=>setQ(e.target.value)}
        placeholder="Search wins and blockers…"
        style={{width:'100%', padding:'12px 16px', fontSize:16, borderRadius:8, border:'1px solid var(--rule-2)', background:'var(--bg-card)', fontFamily:'inherit'}}
      />
      <div className="tabs" style={{marginTop:30}}>
        <button className={tab==='wins'?'active':''} onClick={()=>setTab('wins')}>Wins · {wins.length}</button>
        <button className={tab==='blockers'?'active':''} onClick={()=>setTab('blockers')}>Blockers · {blockers.length}</button>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'220px 1fr', gap:36}}>
        <aside className="filter-side">
          <div className="group">
            <div className="head">{tab==='wins' ? 'Cluster' : 'Category'}</div>
            <label><input type="radio" checked={!filters.cluster} onChange={()=>setFilters(f=>({...f, cluster:null}))} />All</label>
            {(tab==='wins' ? [...D.LIFECYCLE, ...D.HORIZONTAL] : D.BLOCKER_CATS).map(c => (
              <label key={c.id}><input type="radio" checked={filters.cluster===c.id} onChange={()=>setFilters(f=>({...f, cluster:c.id}))} />{c.name}</label>
            ))}
          </div>
          <div className="group">
            <div className="head">Tools / connectors</div>
            <div className="chip-picker">
              {D.TOOL_TAGS.slice(0,10).map(t => (
                <button key={t} className={'chip ' + (filters.tools.includes(t)?'on':'')} onClick={()=>setFilters(f=>({...f, tools: f.tools.includes(t) ? f.tools.filter(x=>x!==t) : [...f.tools, t]}))}>{t}</button>
              ))}
            </div>
          </div>
          {tab==='wins' ? (
            <div className="group">
              <div className="head">Impact size</div>
              {[null,'small','medium','large'].map(s => (
                <label key={s||'all'}><input type="radio" checked={filters.impact===s} onChange={()=>setFilters(f=>({...f, impact:s}))} />{s ? s[0].toUpperCase()+s.slice(1) : 'All'}</label>
              ))}
            </div>
          ) : (
            <div className="group">
              <div className="head">Status</div>
              {[null,'open','acknowledged','in_progress','resolved'].map(s => (
                <label key={s||'all'}><input type="radio" checked={filters.status===s} onChange={()=>setFilters(f=>({...f, status:s}))} />{s ? s.replace('_',' ') : 'All'}</label>
              ))}
            </div>
          )}
          {tab==='wins' && <div className="group">
            <div className="head">Business unit</div>
            <label><input type="radio" checked={!filters.bu} onChange={()=>setFilters(f=>({...f, bu:null}))} />All</label>
            {allBUs.map(b => <label key={b}><input type="radio" checked={filters.bu===b} onChange={()=>setFilters(f=>({...f, bu:b}))} />{b}</label>)}
          </div>}
        </aside>
        <div>
          {tab==='wins' ? (
            wins.length ? (
              <div className="grid grid-2">
                {wins.map(w => <WinCard key={w.id} win={w} onClick={()=>location.hash=`/wins/${w.id}`} />)}
              </div>
            ) : (
              <EmptyState />
            )
          ) : (
            blockers.length ? (
              <div style={{display:'flex', flexDirection:'column', gap:10}}>
                {blockers.map(b => <BlockerCard key={b.id} blocker={b} onClick={()=>location.hash=`/blockers/${b.id}`} />)}
              </div>
            ) : <EmptyState />
          )}
        </div>
      </div>
    </main>
  );
}
function EmptyState() {
  return (
    <div style={{padding:60, textAlign:'center', border:'1px dashed var(--rule-2)', borderRadius:10}}>
      <p style={{fontSize:16, color:'var(--ink-3)'}}>No matches yet — try fewer filters, or</p>
      <div style={{display:'flex', gap:10, justifyContent:'center', marginTop:14}}>
        <Link to="/submit/win" className="btn accent">Share a win</Link>
        <Link to="/submit/blocker" className="btn ghost">Log a blocker</Link>
      </div>
    </div>
  );
}

// ============ WIN DETAIL ============
function WinDetailPage({ id }) {
  useStore();
  const w = Store.win(id);
  const [showAdopt, setShowAdopt] = useState(false);
  const [comment, setComment] = useState('');
  const { navigate } = useRoute();
  if (!w) return <div className="container" style={{padding:60}}>Win not found.</div>;
  const team = Store.team(w.submitter_team_id);
  const lc = Store.cluster(w.cluster_assignments.lifecycle_moment_id);
  const skills = (w.cluster_assignments.horizontal_skill_ids||[]).map(id => Store.cluster(id)).filter(Boolean);
  const parent = w.parent_win_id ? Store.win(w.parent_win_id) : null;
  const children = (w.child_win_ids||[]).map(id => Store.win(id)).filter(Boolean);
  const adopt = w.adoption;
  const worked = adopt.filter(a => a.outcome==='worked').length;
  const mixed = adopt.filter(a => a.outcome==='mixed').length;
  const na = adopt.filter(a => a.outcome==='didnt_apply').length;
  const comments = w.comment_ids.map(cid => Store.comment(cid)).filter(Boolean);

  return (
    <main className="detail-shell">
      <div className="container-narrow">
        <div className="kicker"><Link to="/" className="link">Home</Link> / <Link to={`/cluster/${lc?.id}`} className="link">{lc?.name}</Link> / win</div>
        {!w.curator_approved && (
          <div className="banner muted" style={{marginTop:18}}>
            <span style={{fontFamily:'var(--mono)', fontSize:11, textTransform:'uppercase', letterSpacing:'0.1em', color:'var(--ink-3)'}}>Posted</span>
            <span>Cluster suggestions will be reviewed shortly.</span>
          </div>
        )}
        {parent && (
          <div className="banner fork" style={{marginTop:14}}>
            <span style={{fontFamily:'var(--mono)', fontSize:11, textTransform:'uppercase', letterSpacing:'0.1em'}}>Forked from</span>
            <Link to={`/wins/${parent.id}`} className="link" style={{fontWeight:500}}>{parent.title}</Link>
            <span className="kicker" style={{color:'inherit', opacity:0.7}}>by {Store.team(parent.submitter_team_id)?.name}</span>
          </div>
        )}

        <div className="detail-hero" style={{marginTop:32}}>
          <div className="meta-row">
            {w.featured && <Pill kind="featured">★ Endorsed</Pill>}
            <ImpactPill size={w.impact_size} />
            {lc && <Pill>{lc.name}</Pill>}
            {skills.map(s => <Pill key={s.id}>{s.name}</Pill>)}
          </div>
          <h1>{w.title}</h1>
          <div style={{display:'flex', gap:14, alignItems:'center', flexWrap:'wrap'}}>
            <Link to={`/teams/${team.id}`} style={{display:'flex', alignItems:'center', gap:10}}>
              <Avatar team={team} size="lg" />
              <span style={{display:'flex', flexDirection:'column'}}>
                <span style={{fontWeight:500}}>{team.name}</span>
                <span className="kicker">{team.division} · led by {team.lead}</span>
              </span>
            </Link>
            <span className="dim" style={{fontFamily:'var(--mono)', fontSize:12}}>·</span>
            <span className="kicker"><FormattedDate iso={w.created_at} relative={false} /></span>
          </div>
        </div>

        {w.featured && (
          <div className="banner" style={{marginTop:20}}>
            <strong style={{color:'inherit'}}>★ Endorsed by curators</strong>
            <span>This pattern has been reviewed and recommended for replication across teams.</span>
          </div>
        )}

        <section className="detail-section">
          <h2>Problem</h2>
          <MD text={w.problem_statement} />
        </section>

        <section className="detail-section">
          <h2>Technique</h2>
          <MD text={w.technique_summary} />
        </section>

        {(w.assets.video_url || w.assets.slide_deck_url || (w.assets.repo_links||[]).length || (w.assets.other_links||[]).length) ? (
          <section className="detail-section">
            <h2>Assets</h2>
            <div className="asset-grid">
              {w.assets.video_url && (
                <a href={w.assets.video_url} target="_blank" rel="noopener" className="asset-card video">
                  <div className="play">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                  </div>
                  <span className="kind" style={{color:'rgba(255,255,255,0.7)'}}>Walkthrough</span>
                  <div className="label" style={{color:'#fff'}}>Watch the technique demo</div>
                </a>
              )}
              {w.assets.slide_deck_url && (
                <a href={w.assets.slide_deck_url} target="_blank" rel="noopener" className="asset-card deck">
                  <div style={{flex:1, display:'flex', alignItems:'center', justifyContent:'center'}}>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{color:'var(--ink-2)'}}>
                      <rect x="3" y="4" width="18" height="14" rx="1.5"/>
                      <path d="M3 9h18M8 18v3M16 18v3"/>
                    </svg>
                  </div>
                  <span className="kind">Slide deck</span>
                  <div className="label">Open in Google Slides ↗</div>
                </a>
              )}
              {(w.assets.repo_links||[]).map((r,i) => (
                <a key={i} href={r.url} target="_blank" rel="noopener" className="asset-card">
                  <span className="kind">Repo · {r.language||'mixed'}</span>
                  <div className="label">{r.label}</div>
                  <div className="url">{r.url.replace(/^https?:\/\//,'')}</div>
                </a>
              ))}
              {(w.assets.other_links||[]).map((r,i) => (
                <a key={i} href={r.url} target="_blank" rel="noopener" className="asset-card">
                  <span className="kind">Link</span>
                  <div className="label">{r.label}</div>
                  <div className="url">{r.url.replace(/^https?:\/\//,'')}</div>
                </a>
              ))}
            </div>
          </section>
        ) : null}

        <section className="detail-section">
          <h2>Result &amp; impact</h2>
          {w.result_metric && (
            <div className="metric-callout">
              <span className="label">{w.result_metric.label}</span>
              <span className="value">{w.result_metric.value}</span>
            </div>
          )}
          <MD text={w.result_or_impact} />
        </section>

        {/* Engagement bar */}
        <div className="engagement-bar">
          <Reactions value={w.reactions} onReact={(k) => Store.react('win', w.id, k)} />
          <span className="divider"></span>
          <button className="btn accent sm" onClick={() => setShowAdopt(true)}>I tried this</button>
          <span className="stat">{adopt.length} teams · {worked} worked, {mixed} mixed{na?`, ${na} n/a`:''}</span>
          <span className="divider"></span>
          <button className="btn sm" onClick={() => location.hash = `/submit/win?fork=${w.id}`}>Fork this win</button>
        </div>

        {(parent || children.length>0) && (
          <section className="detail-section">
            <h2>Lineage</h2>
            <div className="lineage">
              {parent && (
                <>
                  <div className="node"><span className="dot"></span><Link to={`/wins/${parent.id}`} className="link">{parent.title}</Link><span className="dim" style={{fontSize:11, marginLeft:6}}>· {Store.team(parent.submitter_team_id)?.name}</span></div>
                  <div className="indent">
                    <div className="node self"><span className="dot"></span>{w.title} <span className="dim" style={{fontSize:11, marginLeft:6}}>· you are here</span></div>
                    {children.map(c => (
                      <div key={c.id} className="indent">
                        <div className="node"><span className="dot"></span><Link to={`/wins/${c.id}`} className="link">{c.title}</Link><span className="dim" style={{fontSize:11, marginLeft:6}}>· {Store.team(c.submitter_team_id)?.name}</span></div>
                      </div>
                    ))}
                  </div>
                </>
              )}
              {!parent && children.length>0 && (
                <>
                  <div className="node self"><span className="dot"></span>{w.title} <span className="dim" style={{fontSize:11, marginLeft:6}}>· this win</span></div>
                  {children.map(c => (
                    <div key={c.id} className="indent">
                      <div className="node"><span className="dot"></span><Link to={`/wins/${c.id}`} className="link">{c.title}</Link><span className="dim" style={{fontSize:11, marginLeft:6}}>· {Store.team(c.submitter_team_id)?.name}</span></div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </section>
        )}

        <section className="detail-section">
          <h2>Comments · {comments.length}</h2>
          <div>
            {comments.map(c => <CommentItem key={c.id} c={c} />)}
          </div>
          <div className="comment-form">
            <Avatar team={Store.team(Store.data.CURRENT_USER.team_id)} size="sm" />
            <div style={{flex:1}}>
              <textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="Share what you tried, ask a question, or thank the team…" style={{width:'100%', border:'1px solid var(--rule-2)', borderRadius:6, padding:10, fontFamily:'inherit', fontSize:14}} />
              <div style={{display:'flex', justifyContent:'flex-end', marginTop:8}}>
                <button className="btn sm" disabled={!comment.trim()} onClick={()=>{Store.addComment('win', w.id, comment.trim()); setComment('');}}>Post comment</button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {showAdopt && <AdoptionModal winId={w.id} onClose={()=>setShowAdopt(false)} />}
    </main>
  );
}

function AdoptionModal({ winId, onClose }) {
  return (
    <div className="modal-scrim" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <h3>Did it work for your team?</h3>
        <p className="dim">No required note. Just letting other teams know whether the technique replicated.</p>
        <div style={{display:'flex', flexDirection:'column', gap:8}}>
          <button className="btn ghost" style={{justifyContent:'flex-start'}} onClick={()=>{Store.addAdoption(winId,'worked'); onClose();}}>✓ It worked for us</button>
          <button className="btn ghost" style={{justifyContent:'flex-start'}} onClick={()=>{Store.addAdoption(winId,'mixed'); onClose();}}>~ Mixed results</button>
          <button className="btn ghost" style={{justifyContent:'flex-start'}} onClick={()=>{Store.addAdoption(winId,'didnt_apply'); onClose();}}>— Didn't apply to our context</button>
        </div>
      </div>
    </div>
  );
}

function CommentItem({ c }) {
  const team = Store.team(c.author_team_id);
  return (
    <div className="comment">
      <Avatar team={team} />
      <div style={{flex:1}}>
        <div className="meta">
          <span className="who">{c.author_name}</span>
          <span className="dim">· {team?.name}</span>
          <span className="when">· <FormattedDate iso={c.created_at} /></span>
        </div>
        <div className="body">{c.body}</div>
        <Reactions value={c.reactions} onReact={k => Store.reactComment(c.id, k)} />
      </div>
    </div>
  );
}

// ============ BLOCKER DETAIL ============
function BlockerDetailPage({ id }) {
  useStore();
  const D = Store.data;
  const b = Store.blocker(id);
  const [comment, setComment] = useState('');
  if (!b) return <div className="container" style={{padding:60}}>Blocker not found.</div>;
  if (b.duplicate_of_id) {
    // Redirect to primary
    useEffect(()=>{ location.hash = '/blockers/' + b.duplicate_of_id; }, [b.duplicate_of_id]);
    return null;
  }
  const team = Store.team(b.submitter_team_id);
  const cat = Store.cluster(b.cluster_assignments.blocker_category_id);
  const owner = b.owner_team_id ? Store.team(b.owner_team_id) : null;
  const wins = (b.linked_would_be_win_ids||[]).map(wid => Store.win(wid)).filter(Boolean);
  const comments = b.comment_ids.map(cid => Store.comment(cid)).filter(Boolean);
  const isCurator = D.CURRENT_USER.roles.includes('curator');

  // Find blockers that were merged into this
  const merged = D.BLOCKERS.filter(x => x.duplicate_of_id === b.id);

  return (
    <main className="detail-shell tone-restrained" data-tone="restrained">
      <div className="container-narrow">
        <div className="kicker"><Link to="/" className="link">Home</Link> / <Link to={`/cluster/${cat?.id}`} className="link">{cat?.name}</Link> / blocker</div>
        {merged.length>0 && (
          <div className="banner muted" style={{marginTop:18}}>
            <span className="kicker">Merged from {merged.length} similar blocker{merged.length===1?'':'s'}</span>
          </div>
        )}
        <div className="detail-hero" style={{marginTop:24}}>
          <div className="meta-row">
            <StatusPill status={b.status} />
            {cat && <Pill>{cat.name}</Pill>}
            {b.cluster_assignments.sub_category_id && <Pill>{b.cluster_assignments.sub_category_id}</Pill>}
            {owner && <Pill>Owner: {owner.name}</Pill>}
          </div>
          <h1 style={{fontWeight:500}}>{b.title}</h1>
          <div style={{display:'flex', gap:14, alignItems:'center', flexWrap:'wrap'}}>
            <Link to={`/teams/${team.id}`} style={{display:'flex', alignItems:'center', gap:10}}>
              <Avatar team={team} />
              <span><span style={{fontWeight:500}}>{team.name}</span> <span className="kicker">· {team.division}</span></span>
            </Link>
            <span className="kicker">· <FormattedDate iso={b.created_at} relative={false} /></span>
          </div>
        </div>

        <section className="detail-section">
          <h2>Use case &amp; business value</h2>
          <MD text={b.use_case_and_business_value} />
        </section>

        <section className="detail-section">
          <h2>The blocker</h2>
          <MD text={b.blocker_description} />
        </section>

        {b.proposed_resolution && (
          <section className="detail-section">
            <h2>Proposed resolution</h2>
            <MD text={b.proposed_resolution} />
          </section>
        )}

        {/* Engagement bar (restrained) */}
        <div className="engagement-bar" style={{background:'var(--ink)'}}>
          <Reactions value={b.reactions} onReact={k => Store.react('blocker', b.id, k)} />
          <span className="divider"></span>
          <button className="btn sm" onClick={() => Store.voteAffected(b.id)}>+ Our team is affected too</button>
          <span className="stat"><strong style={{color:'#fff'}}>{b.teams_affected_ids.length}</strong> teams affected</span>
        </div>

        {wins.length>0 && (
          <section className="detail-section">
            <h2>Linked would-be wins</h2>
            <p className="dim" style={{marginBottom:14, fontSize:14}}>Wins that this blocker is keeping from full deployment.</p>
            <div style={{display:'flex', flexDirection:'column', gap:8}}>
              {wins.map(w => (
                <Link key={w.id} to={`/wins/${w.id}`} className="card flat hover">
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', gap:14}}>
                    <span style={{fontWeight:500}}>{w.title}</span>
                    <span className="kicker">{Store.team(w.submitter_team_id)?.name}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="detail-section">
          <h2>Activity log</h2>
          <div className="activity-log">
            {b.activity_log.map((e,i) => {
              const t = Store.team(e.actor_team_id);
              return (
                <div key={i} className="entry">
                  <div className="when"><FormattedDate iso={e.ts} relative={false} /></div>
                  <div><strong>{t?.name}</strong> · {e.action}{e.note ? ` — ${e.note}` : ''}</div>
                </div>
              );
            })}
          </div>
          {isCurator && (
            <div style={{marginTop:14, padding:14, background:'var(--bg-elev)', borderRadius:8, border:'1px dashed var(--rule-2)'}}>
              <div className="kicker" style={{marginBottom:8}}>curator controls</div>
              <div style={{display:'flex', gap:10, flexWrap:'wrap', alignItems:'center'}}>
                <span className="kicker">Status</span>
                <select value={b.status} onChange={e => Store.setBlockerStatus(b.id, e.target.value)} style={{padding:'4px 8px', borderRadius:6, border:'1px solid var(--rule-2)'}}>
                  <option value="open">open</option>
                  <option value="acknowledged">acknowledged</option>
                  <option value="in_progress">in progress</option>
                  <option value="resolved">resolved</option>
                </select>
                <span className="kicker">Owner</span>
                <select value={b.owner_team_id||''} onChange={e => Store.setBlockerOwner(b.id, e.target.value || null)} style={{padding:'4px 8px', borderRadius:6, border:'1px solid var(--rule-2)'}}>
                  <option value="">— unassigned —</option>
                  {D.TEAMS.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </div>
            </div>
          )}
        </section>

        <section className="detail-section">
          <h2>Comments · {comments.length}</h2>
          <div>{comments.map(c => <CommentItem key={c.id} c={c} />)}</div>
          <div className="comment-form">
            <Avatar team={Store.team(Store.data.CURRENT_USER.team_id)} size="sm" />
            <div style={{flex:1}}>
              <textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="Add context, status, or signal…" style={{width:'100%', border:'1px solid var(--rule-2)', borderRadius:6, padding:10, fontFamily:'inherit', fontSize:14}} />
              <div style={{display:'flex', justifyContent:'flex-end', marginTop:8}}>
                <button className="btn sm" disabled={!comment.trim()} onClick={()=>{Store.addComment('blocker', b.id, comment.trim()); setComment('');}}>Post comment</button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

window.PH_Pages_DET = { SearchPage, WinDetailPage, BlockerDetailPage };
