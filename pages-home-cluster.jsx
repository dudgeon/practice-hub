/* global React, PH_Store, PH_UI, PH_Router */
const { useState, useMemo, useEffect } = React;
const Store = window.PH_Store;
const { useStore, Avatar, Pill, StatusPill, ImpactPill, Confidence, FormattedDate, Reactions, MD, WinCard, BlockerCard } = window.PH_UI;
const { Link, useRoute } = window.PH_Router;

// ============ HOME ============
function HomePage() {
  useStore();
  const D = Store.data;
  const featured = D.SPOTLIGHT_ORDER.map(id => Store.win(id)).filter(Boolean);
  const recent = [...D.WINS, ...D.BLOCKERS]
    .filter(i => !i.duplicate_of_id)
    .sort((a,b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 12);
  const lifecycleClusters = D.LIFECYCLE.map(c => ({...c, items: Store.winsInCluster(c.id).sort((a,b)=>b.vote_count-a.vote_count)}));
  const horizontalClusters = D.HORIZONTAL.map(c => ({...c, items: Store.winsInCluster(c.id).sort((a,b)=>b.vote_count-a.vote_count)}));
  const topBlockers = D.BLOCKERS.filter(b => !b.duplicate_of_id && b.status !== 'resolved').sort((a,b) => b.teams_affected_ids.length - a.teams_affected_ids.length).slice(0, 5);
  const winsCount = D.WINS.length;
  const blockersCount = D.BLOCKERS.filter(b => !b.duplicate_of_id).length;
  const teamsCount = new Set(D.WINS.map(w => w.submitter_team_id)).size + 2;
  const totalAdoption = D.WINS.reduce((s,w) => s + w.adoption.length, 0);
  return (
    <main>
      {/* Hero strip */}
      <section className="container" style={{padding: '52px 0 16px'}}>
        <div style={{display:'grid', gridTemplateColumns:'1fr auto', gap:32, alignItems:'end'}}>
          <div>
            <div className="eyebrow" style={{marginBottom:14}}>The community playbook</div>
            <h1 style={{fontFamily:'var(--serif)', fontWeight:500, fontSize:'clamp(40px, 6vw, 76px)', lineHeight:1.02, letterSpacing:'-0.03em', marginBottom:16, textWrap:'balance'}}>
              How teams are <em style={{fontStyle:'italic', color:'var(--accent)'}}>actually</em><br/> moving with agents.
            </h1>
            <p style={{fontSize:18, color:'var(--ink-2)', maxWidth: '60ch', lineHeight:1.5}}>
              A growing record of techniques teams have built in the field, and the structural blockers we're working to clear together.
            </p>
          </div>
          <div style={{display:'flex', gap:10}}>
            <Link to="/submit" className="btn accent">Share a win</Link>
            <Link to="/submit/blocker" className="btn ghost">Log a blocker</Link>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="container" style={{padding: '36px 0'}}>
        <div className="section-head">
          <h2 style={{fontFamily:'var(--serif)', fontWeight:500, fontSize:28}}>Featured this week</h2>
          <Link to="/curator/spotlight" className="kicker">curator-managed →</Link>
        </div>
        <div className="featured-strip">
          {featured.slice(0,5).map(w => (
            <Link key={w.id} to={`/wins/${w.id}`} className="featured-card win">
              <span className="corner-mark">★ Featured</span>
              <div className="kicker"><Avatar team={Store.team(w.submitter_team_id)} size="sm" /> {Store.team(w.submitter_team_id)?.name}</div>
              <h3>{w.title}</h3>
              <div style={{display:'flex', gap:8, marginTop:'auto'}}>
                <Pill kind="accent">{Store.cluster(w.cluster_assignments.lifecycle_moment_id)?.name}</Pill>
                <span className="kicker">{w.adoption.length} tried</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent activity rail */}
      <section className="container" style={{padding:'12px 0 32px'}}>
        <div className="section-head">
          <h2 style={{fontFamily:'var(--serif)', fontWeight:500, fontSize:24}}>Just shared</h2>
          <span className="kicker">last 7 days</span>
        </div>
        <div className="h-scroller">
          {recent.map(item => (
            <Link key={item.id} to={item.type === 'win' ? `/wins/${item.id}` : `/blockers/${item.id}`} className="activity-item">
              <div className="meta">
                {item.type === 'win' ? <Pill kind="accent">Win</Pill> : <Pill>Blocker</Pill>}
                <span>· <FormattedDate iso={item.created_at} /></span>
              </div>
              <div className="title">{item.title}</div>
              <div className="kicker"><Avatar team={Store.team(item.submitter_team_id)} size="sm" /> {Store.team(item.submitter_team_id)?.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Lifecycle moments grid */}
      <section className="container" style={{padding:'48px 0 24px'}}>
        <div className="section-head">
          <div>
            <div className="eyebrow" style={{marginBottom:6}}>Wins · by lifecycle moment</div>
            <h2 style={{fontFamily:'var(--serif)', fontWeight:500, fontSize:34}}>Where in the work, are people winning?</h2>
          </div>
          <Link to="/search?tab=wins" className="kicker">browse all →</Link>
        </div>
        <div className="grid grid-3">
          {lifecycleClusters.map(c => (
            <Link key={c.id} to={`/cluster/${c.id}`} className="card hover cluster-card">
              <div className="num">{String(D.LIFECYCLE.indexOf(D.LIFECYCLE.find(x=>x.id===c.id))+1).padStart(2,'0')} · {c.items.length} {c.items.length===1?'win':'wins'}</div>
              <div>
                <div className="name">{c.name}</div>
                <div className="desc" style={{marginTop:6}}>{c.desc}</div>
              </div>
              <div className="top-items">
                {c.items.slice(0,3).map(w => (
                  <div key={w.id} className="item">
                    <span className="v">{w.vote_count}</span>
                    <span style={{textOverflow:'ellipsis', overflow:'hidden', whiteSpace:'nowrap'}}>{w.title}</span>
                  </div>
                ))}
                {c.items.length === 0 && <div className="dim" style={{fontSize:12, fontStyle:'italic'}}>Nothing here yet.</div>}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Horizontal skills grid */}
      <section className="container" style={{padding:'48px 0 24px'}}>
        <div className="section-head">
          <div>
            <div className="eyebrow" style={{marginBottom:6}}>Wins · by horizontal skill</div>
            <h2 style={{fontFamily:'var(--serif)', fontWeight:500, fontSize:34}}>The patterns that travel.</h2>
          </div>
          <Link to="/search?tab=wins" className="kicker">browse all →</Link>
        </div>
        <div className="grid grid-4">
          {horizontalClusters.map(c => (
            <Link key={c.id} to={`/cluster/${c.id}`} className="card hover cluster-card" style={{minHeight: 200}}>
              <div className="num">{c.items.length} {c.items.length===1?'win':'wins'}</div>
              <div>
                <div className="name" style={{fontSize:18}}>{c.name}</div>
                <div className="desc" style={{marginTop:6, fontSize:12.5}}>{c.desc}</div>
              </div>
              <div className="top-items">
                {c.items.slice(0,2).map(w => (
                  <div key={w.id} className="item">
                    <span className="v">{w.vote_count}</span>
                    <span style={{textOverflow:'ellipsis', overflow:'hidden', whiteSpace:'nowrap', fontSize:12}}>{w.title}</span>
                  </div>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Top blockers panel */}
      <section className="container" style={{padding:'48px 0 24px'}}>
        <div className="section-head">
          <div>
            <div className="eyebrow" style={{marginBottom:6}}>Blockers · ranked by teams affected</div>
            <h2 style={{fontFamily:'var(--serif)', fontWeight:500, fontSize:34}}>What's holding the work back.</h2>
          </div>
          <Link to="/search?tab=blockers" className="kicker">all blockers →</Link>
        </div>
        <div style={{display:'flex', flexDirection:'column', gap:10}}>
          {topBlockers.map((b,i) => {
            const cat = Store.cluster(b.cluster_assignments.blocker_category_id);
            return (
              <Link key={b.id} to={`/blockers/${b.id}`} className={'blocker-card status-' + b.status}>
                <div style={{display:'flex', gap:14, alignItems:'baseline'}}>
                  <span style={{fontFamily:'var(--mono)', fontSize:11, color:'var(--ink-4)', minWidth:24}}>{String(i+1).padStart(2,'0')}</span>
                  <div style={{flex:1}}>
                    <div style={{display:'flex', justifyContent:'space-between', gap:10, alignItems:'flex-start'}}>
                      <div className="title">{b.title}</div>
                      <StatusPill status={b.status} />
                    </div>
                    <div className="meta" style={{marginTop:4}}>
                      <span><strong style={{color:'var(--ink)'}}>{b.teams_affected_ids.length}</strong> teams affected</span>
                      <span>·</span>
                      <span>{Store.team(b.submitter_team_id)?.name}</span>
                      {cat && <><span>·</span><span>{cat.name}</span></>}
                      {b.linked_would_be_win_ids.length>0 && <><span>·</span><span>unlocks {b.linked_would_be_win_ids.length} win{b.linked_would_be_win_ids.length===1?'':'s'}</span></>}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Stat strip */}
      <section className="container" style={{padding:'48px 0'}}>
        <div className="stat-strip">
          <div className="stat"><div className="v">{winsCount}</div><div className="l">Wins shared</div></div>
          <div className="stat"><div className="v">{blockersCount}</div><div className="l">Blockers logged</div></div>
          <div className="stat"><div className="v">{teamsCount}</div><div className="l">Teams contributing</div></div>
          <div className="stat"><div className="v">{totalAdoption}</div><div className="l">"I tried this" reports</div></div>
        </div>
      </section>
    </main>
  );
}

// ============ CLUSTER ============
function ClusterPage({ id }) {
  useStore();
  const cluster = Store.cluster(id);
  const type = Store.clusterType(id);
  const [sort, setSort] = useState('upvoted');
  if (!cluster) return <div className="container" style={{padding:60}}>Cluster not found.</div>;
  let items;
  if (type === 'blocker_category') items = Store.blockersInCluster(id);
  else items = Store.winsInCluster(id);
  if (sort === 'recent') items = [...items].sort((a,b) => new Date(b.created_at) - new Date(a.created_at));
  else if (sort === 'featured') items = [...items].sort((a,b) => (b.featured?1:0) - (a.featured?1:0));
  else items = [...items].sort((a,b) => (b.vote_count||0) - (a.vote_count||0));

  return (
    <main className="container" style={{padding: '40px 0 80px'}}>
      <div className="kicker">
        <Link to="/" className="link">Home</Link> / cluster
      </div>
      <h1 style={{fontFamily:'var(--serif)', fontWeight:500, fontSize:'clamp(34px, 4.5vw, 54px)', lineHeight:1.05, marginTop:16, letterSpacing:'-0.025em', textWrap:'balance'}}>
        {cluster.name}
      </h1>
      <p style={{fontSize:17, color:'var(--ink-2)', maxWidth:'60ch', marginTop:14}}>{cluster.desc}</p>
      <div style={{display:'flex', gap:14, alignItems:'center', marginTop:30, paddingBottom:20, borderBottom:'1px solid var(--rule)'}}>
        <span className="kicker">{items.length} item{items.length===1?'':'s'}</span>
        <span style={{flex:1}}></span>
        <span className="kicker" style={{marginRight:6}}>Sort</span>
        <div style={{display:'flex', gap:6}}>
          {['upvoted','recent','featured'].map(s => (
            <button key={s} className={'chip ' + (sort===s?'on':'')} onClick={()=>setSort(s)}>{s}</button>
          ))}
        </div>
      </div>
      {items.length === 0 ? (
        <div style={{padding:'60px 0', textAlign:'center'}}>
          <p style={{fontSize:17, color:'var(--ink-3)'}}>Nothing here yet. Be the first team to share a win in this area.</p>
          <Link to="/submit" className="btn accent" style={{marginTop:16}}>Share a win</Link>
        </div>
      ) : (
        <div style={{marginTop:24}}>
          {type === 'blocker_category' ? (
            <div style={{display:'flex', flexDirection:'column', gap:10}}>
              {items.map(b => <BlockerCard key={b.id} blocker={b} onClick={()=>location.hash=`/blockers/${b.id}`} />)}
            </div>
          ) : (
            <div className="grid grid-3">
              {items.map(w => <WinCard key={w.id} win={w} onClick={()=>location.hash=`/wins/${w.id}`} />)}
            </div>
          )}
        </div>
      )}
    </main>
  );
}

window.PH_Pages_HC = { HomePage, ClusterPage };
