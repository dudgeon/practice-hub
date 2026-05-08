/* global React, ReactDOM */
const Store = window.PH_Store;

// Mutator aliases used across pages
Object.assign(Store, {
  approveWin(id) {
    Store.approveCluster('win', id);
  },
  approveBlocker(id) {
    Store.approveCluster('blocker', id);
  },
  setWinFeatured(id, on) {
    Store.feature(id, on);
  },
  setWinCluster(id, lifecycle_moment_id) {
    const w = Store.win(id);
    if (!w) return;
    w.cluster_assignments = { ...w.cluster_assignments, lifecycle_moment_id: lifecycle_moment_id || undefined };
    Store.notify();
  },
  setBlockerCluster(id, blocker_category_id) {
    const b = Store.blocker(id);
    if (!b) return;
    b.cluster_assignments = { ...b.cluster_assignments, blocker_category_id: blocker_category_id || undefined };
    Store.notify();
  },
  mergeBlocker(dupId, primaryId) {
    Store.mergeBlockers(primaryId, [dupId]);
  },
});

// Tone class on body driven by route
function applyTone() {
  const path = location.hash.replace(/^#/, '') || '/';
  document.body.classList.toggle('tone-blocker', path.startsWith('/blockers/') || path.startsWith('/submit/blocker'));
}
window.addEventListener('hashchange', applyTone);
applyTone();

// ===== App =====
const { Router, useRoute, Link } = window.PH_Router;
const { Header, Footer } = window.PH_Chrome;
const { HomePage, ClusterPage } = window.PH_Pages_HC;
const { SearchPage, WinDetailPage, BlockerDetailPage } = window.PH_Pages_DET;
const { SubmitStartPage, WinSubmitPage, BlockerSubmitPage, TeamPage, LeaderboardPage } = window.PH_Pages_SUB;
const { CuratorPage } = window.PH_Pages_CUR;

function Routes() {
  const { path } = useRoute();
  const [route, params] = parseRoute(path);
  switch (route) {
    case 'home':       return <HomePage />;
    case 'search':     return <SearchPage />;
    case 'cluster':    return <ClusterPage id={params.id} />;
    case 'win':        return <WinDetailPage id={params.id} />;
    case 'blocker':    return <BlockerDetailPage id={params.id} />;
    case 'submit':     return <SubmitStartPage />;
    case 'submit-win': return <WinSubmitPage />;
    case 'submit-bl':  return <BlockerSubmitPage />;
    case 'team':       return <TeamPage id={params.id} />;
    case 'leader':     return <LeaderboardPage />;
    case 'curator':    return <CuratorPage />;
    default:           return <HomePage />;
  }
}

function parseRoute(p) {
  const [pathname] = p.split('?');
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 0) return ['home', {}];
  if (parts[0] === 'search') return ['search', {}];
  if (parts[0] === 'cluster') return ['cluster', { id: parts[1] }];
  if (parts[0] === 'wins')    return ['win', { id: parts[1] }];
  if (parts[0] === 'blockers') return ['blocker', { id: parts[1] }];
  if (parts[0] === 'submit' && parts[1] === 'win')     return ['submit-win', {}];
  if (parts[0] === 'submit' && parts[1] === 'blocker') return ['submit-bl', {}];
  if (parts[0] === 'submit') return ['submit', {}];
  if (parts[0] === 'teams')   return ['team', { id: parts[1] }];
  if (parts[0] === 'leaderboard') return ['leader', {}];
  if (parts[0] === 'curator') return ['curator', {}];
  return ['home', {}];
}

// ===== Tweaks =====
const { TweaksPanel, TweakSection, TweakRadio, TweakColor, TweakToggle, useTweaks } = window;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#2d6a6a",
  "tone": "warm",
  "density": "regular",
  "curator": true
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty('--accent', t.accent);
    // Derive accent variants
    r.setProperty('--accent-2', shade(t.accent, -0.18));
    r.setProperty('--accent-soft', mixWhite(t.accent, 0.86));
    r.setProperty('--accent-tint', mixWhite(t.accent, 0.7));
    document.body.dataset.tone = t.tone;
    document.body.dataset.density = t.density;
    Store.data.CURRENT_USER.roles = t.curator ? ['contributor','curator'] : ['contributor'];
    Store.notify();
  }, [t.accent, t.tone, t.density, t.curator]);

  return (
    <Router>
      <Header />
      <Routes />
      <Footer />
      <TweaksPanel title="Tweaks">
        <TweakSection label="Accent" />
        <TweakColor label="Accent color" value={t.accent} options={['#2d6a6a','#c4641f','#3b5fa3','#7a3aa0','#1f1f1f']} onChange={v=>setTweak('accent', v)} />
        <TweakSection label="Tone" />
        <TweakRadio label="Page tone" value={t.tone} options={['warm','neutral']} onChange={v=>setTweak('tone', v)} />
        <TweakRadio label="Density" value={t.density} options={['compact','regular','spacious']} onChange={v=>setTweak('density', v)} />
        <TweakSection label="Role" />
        <TweakToggle label="Curator role" value={t.curator} onChange={v=>setTweak('curator', v)} />
      </TweaksPanel>
    </Router>
  );
}

// Color helpers
function hexToRgb(hex) {
  const h = hex.replace('#','');
  return [parseInt(h.slice(0,2),16), parseInt(h.slice(2,4),16), parseInt(h.slice(4,6),16)];
}
function rgbToHex([r,g,b]) {
  return '#' + [r,g,b].map(x => Math.max(0,Math.min(255,Math.round(x))).toString(16).padStart(2,'0')).join('');
}
function shade(hex, amt) { // -1..1 darken/lighten
  const [r,g,b] = hexToRgb(hex);
  const f = amt < 0 ? 1 + amt : 1 - amt;
  if (amt < 0) return rgbToHex([r*f, g*f, b*f]);
  return rgbToHex([r + (255-r)*amt, g + (255-g)*amt, b + (255-b)*amt]);
}
function mixWhite(hex, t) { // 0..1, 1=full white
  const [r,g,b] = hexToRgb(hex);
  return rgbToHex([r + (255-r)*t, g + (255-g)*t, b + (255-b)*t]);
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
