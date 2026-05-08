// Practice Hub — mock data store
// Simple in-memory store with React-friendly mutation helpers.

const PH_LIFECYCLE = [
  { id: 'lc-discovery',  name: 'Discovery & Research',  desc: 'Customer interviews, market sensing, problem framing.' },
  { id: 'lc-definition', name: 'Definition',            desc: 'PRDs, specs, scoping, acceptance criteria.' },
  { id: 'lc-design',     name: 'Design & Prototyping',  desc: 'Flows, mockups, interactive prototypes.' },
  { id: 'lc-build',      name: 'Build & Engineering',   desc: 'Working with engineering, code review, technical decisions.' },
  { id: 'lc-launch',     name: 'Launch & Rollout',      desc: 'Go-to-market, comms, training, change management.' },
  { id: 'lc-iterate',    name: 'Iteration & Optimization', desc: 'Analytics, experimentation, post-launch refinement.' },
  { id: 'lc-ops',        name: 'Operations & Toil Reduction', desc: 'Recurring work, monitoring, reporting, ops automation.' },
];

const PH_HORIZONTAL = [
  { id: 'hs-prompt',  name: 'Prompt engineering & context', desc: 'Crafting prompts, managing context windows, persona shaping.' },
  { id: 'hs-agent',   name: 'Agent design & orchestration', desc: 'Subagents, skills, hooks, multi-agent patterns.' },
  { id: 'hs-mcp',     name: 'Tool & MCP integration',       desc: 'Connecting agents to external systems.' },
  { id: 'hs-code',    name: 'Coding & code review',         desc: 'Coding with agents, review, refactoring.' },
  { id: 'hs-data',    name: 'Data analysis & evals',        desc: 'Quantitative work, evaluations, structured analysis.' },
  { id: 'hs-content', name: 'Content & document generation',desc: 'Long-form writing, decks, structured documents.' },
  { id: 'hs-knowmgmt',name: 'Knowledge management',         desc: 'Personal infrastructure, capture and retrieval.' },
  { id: 'hs-comms',   name: 'Meeting & communication automation', desc: 'Notes, summaries, drafts, async signal.' },
];

const PH_BLOCKER_CATS = [
  { id: 'bc-mcp',       name: 'Missing connectors / MCP gaps', desc: 'Apps and systems agents need but cannot reach.' },
  { id: 'bc-model',     name: 'Model access & permissions',    desc: 'Quota, region, capability-gating.' },
  { id: 'bc-ide',       name: 'IDE & tooling gaps',            desc: 'Plugins, dev environments, runtime constraints.' },
  { id: 'bc-gov',       name: 'Approval / governance friction',desc: 'Review processes blocking time-sensitive launches.' },
  { id: 'bc-knowledge', name: 'Knowledge & documentation gaps',desc: 'Information that exists but is not findable.' },
  { id: 'bc-compute',   name: 'Compute, quota & rate limits',  desc: 'Hard limits constraining production usage.' },
  { id: 'bc-training',  name: 'Training & upskilling',         desc: 'People want to use these tools but lack onboarding.' },
  { id: 'bc-data',      name: 'Data access & security',        desc: 'Permissioning, classification, isolation.' },
];

const PH_TOOL_TAGS = [
  'Claude Code', 'MCP', 'Slack', 'Jira', 'Confluence', 'GitHub',
  'Notion', 'Google Drive', 'Figma', 'Excel', 'subagent', 'skill',
  'hook', 'eval', 'prompt library'
];

const PH_TEAM_COLORS = ['#2d6a6a','#3a5a8c','#6b5b9a','#8a5a3c','#5a7a3c','#a05a6a','#3a7a8c','#7a5a3c','#5a3a6a','#3a5a3c'];

const PH_TEAMS = [
  { id: 't-northstar', name: 'Northstar Squad',     division: 'Customer Platform',  lead: 'Priya Anand',  bio: 'Builds end-to-end customer triage and routing for the support org.', roster: ['Priya Anand','Marcus Wei','Lena Okafor','Jamie Chen','Ravi Bhatt'], badges: ['first-win','featured-3x','10-adoptions'] },
  { id: 't-orbital',   name: 'Orbital Insights',    division: 'Analytics & Strategy', lead: 'Henrik Sato',   bio: 'Quantitative research and competitive intelligence for product strategy.', roster: ['Henrik Sato','Aria Petersen','Diego Vega','Thembi Ncube'], badges: ['first-win','adopted-by-5'] },
  { id: 't-magnolia',  name: 'Magnolia Studio',     division: 'Design Systems',     lead: 'Yusuf Karim',  bio: 'Owns the cross-product design system, prototyping kit, and accessibility patterns.', roster: ['Yusuf Karim','Fern Nakamura','Lila Park','Nika Engelmann','Theo Rasmussen','Zoe Berenice'], badges: ['first-win','featured-3x'] },
  { id: 't-delta',     name: 'Delta Velocity',      division: 'Internal Tools',     lead: 'Ada Brennan',  bio: 'Internal-tooling team focused on developer productivity and operational toil.', roster: ['Ada Brennan','Sven Olsen','Mira Patel'], badges: ['10-adoptions','first-win'] },
  { id: 't-ember',     name: 'Ember Onboarding',    division: 'Growth',             lead: 'Ravi Khurana', bio: 'Owns activation and the first-30-days journey for new users.', roster: ['Ravi Khurana','Beatrix Hahn','Jin Min','Olu Adebayo'], badges: ['first-win'] },
  { id: 't-cobalt',    name: 'Cobalt Risk',         division: 'Trust & Safety',     lead: 'Mei Lin',      bio: 'Risk modeling and abuse detection for marketplace transactions.', roster: ['Mei Lin','Joaquin Ortiz','Sasha Volkov','Noor Hassan'], badges: ['featured-3x'] },
  { id: 't-pinecone',  name: 'Pinecone Ops',        division: 'Revenue Operations', lead: 'Cassandra Boyd', bio: 'Sales pipeline analytics and revenue ops automation.', roster: ['Cassandra Boyd','Reggie Tate','Inara Ali','Niko Petrov','Bea Moller'], badges: ['adopted-by-5'] },
  { id: 't-kingfisher',name: 'Kingfisher Research', division: 'Research',           lead: 'Sundar Iyer',  bio: 'User research, longitudinal studies, qualitative synthesis.', roster: ['Sundar Iyer','Mira Donovan','Pippa Clark'], badges: ['first-win'] },
  { id: 't-helios',    name: 'Helios Platform',     division: 'Platform Eng',       lead: 'Talia Mendez',  bio: 'Internal AI platform: gateways, evals, observability, and the agent registry.', roster: ['Talia Mendez','Aru Nakahara','Greta Holm','Callum Reece'], badges: ['featured-3x','10-adoptions'] },
  { id: 't-ironwood',  name: 'Ironwood Finance',    division: 'Finance Systems',    lead: 'Felix Doerr',   bio: 'Financial systems, close automation, and forecasting tooling.', roster: ['Felix Doerr','Hana Suzuki','Ben Macready'], badges: [] },
];

PH_TEAMS.forEach((t,i) => { t.avatar_color = PH_TEAM_COLORS[i % PH_TEAM_COLORS.length]; });

// ---- Wins ----
function makeWin(o) {
  return {
    type: 'win',
    status: 'published',
    featured: false,
    curator_approved: true,
    parent_win_id: undefined,
    child_win_ids: [],
    result_metric: undefined,
    assets: { repo_links: [], other_links: [] },
    tools_referenced: [],
    business_unit: '',
    cluster_assignments: { horizontal_skill_ids: [] },
    llm_suggested_clusters: { horizontal_skill_ids: [], confidence: 'high' },
    reactions: { up: 0, bulb: 0, recycle: 0 },
    vote_count: 0,
    adoption: [],
    comment_ids: [],
    ...o,
  };
}

const PH_WINS = [
  makeWin({
    id: 'w-slack-triage', title: 'Agentic Slack triage skill that scans 30 channels and flags real customer signals',
    submitter_team_id: 't-northstar', created_at: '2026-04-21T14:20:00Z',
    problem_statement: "Our support team was drowning in low-signal Slack noise. We monitor 30 channels of customer chatter, and the triage burden was ~60 hours/week across the team — most of it spent skimming for actual customer issues vs. routine chatter, internal banter, or duplicate reports.",
    technique_summary: "We built a `support-triage` skill in Claude Code that runs as a scheduled subagent every 15 minutes.\n\n**Directory layout:**\n```\n.claude/skills/support-triage/\n  SKILL.md\n  channels.json   # channels to scan, with priority weights\n  prompt.md       # voice + escalation rules\n  out/            # daily digest markdown\n```\n\nThe skill pulls the last 15 minutes of messages from each channel via the Slack MCP server (in our staging cluster — see linked blocker for prod), classifies each message into `signal`, `noise`, or `escalate`, and writes a flat markdown digest to `out/YYYY-MM-DD.md`. A second subagent reviews the digest and posts a thread into `#support-signals` if anything is `escalate`.\n\nThe nonobvious bit: we tried a single LLM call doing classification + summary together first. It was unreliable on long threads. Splitting into two passes — classify each message standalone, then summarize only the `signal` set — was dramatically better.",
    result_or_impact: "Triage burden dropped from ~60 hrs/wk to ~8 hrs/wk. Three weeks running with zero missed escalations against a control sample. Two adjacent teams have already forked the skill.",
    result_metric: { label: 'Time saved', value: '52 hrs/week' },
    impact_size: 'large', featured: true,
    assets: {
      video_url: 'https://example.com/v/slack-triage',
      slide_deck_url: 'https://docs.google.com/presentation/d/abc',
      repo_links: [{ label: 'support-triage skill', url: 'https://github.com/example/support-triage', language: 'Markdown + Python' }],
      other_links: [{ label: 'Internal launch memo', url: 'https://example.com/memo' }],
    },
    tools_referenced: ['Claude Code','Slack','MCP','skill','subagent'],
    business_unit: 'Customer Platform',
    cluster_assignments: { lifecycle_moment_id: 'lc-ops', horizontal_skill_ids: ['hs-agent','hs-mcp'] },
    reactions: { up: 84, bulb: 41, recycle: 12 },
    vote_count: 84,
  }),
  makeWin({
    id: 'w-cwd-onboard', title: 'CWD-as-project-scope: a 5-minute onboarding pattern for new agentic-coding users',
    submitter_team_id: 't-ember', created_at: '2026-04-15T09:00:00Z',
    problem_statement: "New users opening Claude Code for the first time were spending 30+ minutes wandering before getting useful output. The pattern of 'open the agent in your home directory and figure it out' is hostile to anyone who hasn't internalized that the working directory is the project scope.",
    technique_summary: "We treat the current working directory as the *only* project scope. Onboarding now opens directly into a scaffolded `~/playbook-starter/` directory with:\n\n- A `CLAUDE.md` already populated with role, voice, and escalation rules.\n- A `examples/` folder with three small, runnable tasks (a script, a markdown summarizer, a small data analysis).\n- An `out/` folder that the user is told the agent will write to.\n\nThe shift from 'here is a powerful tool, point it at anything' to 'here is a directory shaped like your work, the agent will treat it as your project' compresses the time-to-first-useful-output from 30 min to under 5.",
    result_or_impact: "Activation rate (defined as 'completed at least one runnable task in first session') jumped from 41% to 78% in the cohort using the new onboarding directory.",
    result_metric: { label: 'Activation rate', value: '41% → 78%' },
    impact_size: 'medium', featured: true,
    assets: {
      slide_deck_url: 'https://docs.google.com/presentation/d/cwd',
      repo_links: [{ label: 'playbook-starter', url: 'https://github.com/example/playbook-starter', language: 'Markdown' }],
      other_links: [],
    },
    tools_referenced: ['Claude Code','prompt library'],
    business_unit: 'Growth',
    cluster_assignments: { lifecycle_moment_id: 'lc-launch', horizontal_skill_ids: ['hs-prompt','hs-knowmgmt'] },
    reactions: { up: 56, bulb: 38, recycle: 9 },
    vote_count: 56,
  }),
  makeWin({
    id: 'w-subagent-research', title: 'Parallel subagents for competitive research: 8x faster intelligence gathering',
    submitter_team_id: 't-orbital', created_at: '2026-04-12T11:30:00Z',
    problem_statement: "Quarterly competitive sweeps used to take a researcher 2-3 days of switching between sources, summarizing, and reconciling overlapping mentions. Half of the work was tab-management.",
    technique_summary: "We orchestrate eight parallel subagents, each scoped to a single source (one for press releases, one for product changelogs, one for hiring patterns, one for pricing pages, etc). Each subagent writes to a shared `findings/` directory using a strict frontmatter schema:\n\n```yaml\n---\ncompetitor: <id>\nsource_type: <press|changelog|jobs|pricing|...>\ndate_observed: <iso>\nsignal_strength: <low|medium|high>\n---\n```\n\nA final synthesizer agent reads the entire `findings/` tree and produces the executive brief.\n\nKey lesson: don't let subagents share state mid-flight. Strict file-based handoff (frontmatter in, markdown out) was way more reliable than passing context between agents in memory.",
    result_or_impact: "Cycle time on the quarterly competitive brief dropped from 2.5 days to about 4 hours of human-in-the-loop curation.",
    impact_size: 'medium', featured: false,
    assets: {
      video_url: 'https://example.com/v/subagent-research',
      slide_deck_url: 'https://docs.google.com/presentation/d/sub',
      repo_links: [{ label: 'comp-intel-orchestrator', url: 'https://github.com/example/comp-intel', language: 'Python' }],
      other_links: [],
    },
    tools_referenced: ['Claude Code','subagent','MCP'],
    business_unit: 'Analytics & Strategy',
    cluster_assignments: { lifecycle_moment_id: 'lc-discovery', horizontal_skill_ids: ['hs-agent','hs-data'] },
    reactions: { up: 47, bulb: 28, recycle: 14 },
    vote_count: 47,
  }),
  makeWin({
    id: 'w-prd-skill', title: 'A PRD-from-transcript skill that turns customer interviews into reviewable specs in under 10 minutes',
    submitter_team_id: 't-kingfisher', created_at: '2026-04-09T16:45:00Z',
    problem_statement: "After every round of customer interviews we'd spend 3-4 days converting transcripts into a coherent PRD. By the time the doc landed, the freshness of the conversations was gone.",
    technique_summary: "A skill that takes a folder of `.vtt` transcript files and produces a draft PRD with: problem statement, jobs-to-be-done synthesis, prioritized requirements (with traceability to specific interviewees), and a section of unresolved questions.\n\nThe traceability piece was the hardest part. We use bracketed footnotes that link directly back to the timecode in the source transcript, like `[I-3:08:42]`. Reviewers can verify any claim in seconds.",
    result_or_impact: "One product manager cleared a backlog of 6 PRDs in a single afternoon. Two engineering leads reported that the traceability footnotes meaningfully changed how they trusted the doc.",
    impact_size: 'medium', featured: false,
    assets: {
      slide_deck_url: 'https://docs.google.com/presentation/d/prd-skill',
      repo_links: [{ label: 'prd-from-transcript', url: 'https://github.com/example/prd-skill', language: 'TypeScript' }],
      other_links: [],
    },
    tools_referenced: ['Claude Code','skill'],
    business_unit: 'Research',
    cluster_assignments: { lifecycle_moment_id: 'lc-definition', horizontal_skill_ids: ['hs-content','hs-prompt'] },
    reactions: { up: 38, bulb: 22, recycle: 8 },
    vote_count: 38,
  }),
  makeWin({
    id: 'w-eval-harness', title: 'A lightweight eval harness for prompt regressions — catches 80% of drift in a 90-second pre-commit check',
    submitter_team_id: 't-helios', created_at: '2026-04-05T10:15:00Z',
    problem_statement: "Prompt and skill regressions kept slipping into production. We needed a no-fuss eval pattern that didn't require a full ML pipeline.",
    technique_summary: "Each skill has an adjacent `evals/` folder with `cases/*.yaml`, where each case has an input, an expected qualitative property, and a small grader prompt. A pre-commit hook runs the cases against the staged version, in parallel.\n\n```yaml\n# evals/cases/escalation-tone.yaml\ninput: |\n  Customer is angry about a delayed shipment.\nexpect: |\n  The reply must apologize, offer a concrete next step, and not include marketing copy.\ngrader: ./graders/qualitative.md\n```\n\nGrader prompts are themselves checked in — that turns out to be important so the team can argue about them.",
    result_or_impact: "Caught 7 regressions in the first 4 weeks that would have shipped. Adopted by 5 teams.",
    result_metric: { label: 'Regressions caught', value: '7 in 4 weeks' },
    impact_size: 'large', featured: true,
    assets: {
      video_url: 'https://example.com/v/eval',
      slide_deck_url: 'https://docs.google.com/presentation/d/eval',
      repo_links: [{ label: 'eval-harness', url: 'https://github.com/example/eval-harness', language: 'Python' }],
      other_links: [],
    },
    tools_referenced: ['Claude Code','eval','hook'],
    business_unit: 'Platform Eng',
    cluster_assignments: { lifecycle_moment_id: 'lc-build', horizontal_skill_ids: ['hs-data','hs-code'] },
    reactions: { up: 71, bulb: 33, recycle: 18 },
    vote_count: 71,
  }),
  makeWin({
    id: 'w-jira-grooming', title: 'Backlog grooming agent: an overnight pass that re-tags, dedupes, and ranks stale Jira tickets',
    submitter_team_id: 't-delta', created_at: '2026-04-02T08:00:00Z',
    problem_statement: "1400+ stale tickets in our team's Jira project, accumulated over years. Manual grooming had never made a real dent.",
    technique_summary: "An overnight subagent pulls all tickets older than 90 days, runs each through a four-step pass: deduplication, tag normalization, owner inference, and a 'still relevant?' classification. Results land in a curator queue we review the next morning.\n\nWe were nervous about destructive operations, so the agent never closes tickets — it only proposes a queue. We close from the queue. That decision was the difference between this being adopted and being feared.",
    result_or_impact: "Trimmed backlog from 1400 to 420 tickets in three weeks of morning reviews. Engineering leads now actually look at the backlog.",
    impact_size: 'medium', featured: false,
    assets: {
      repo_links: [{ label: 'jira-groomer', url: 'https://github.com/example/jira-groomer', language: 'TypeScript' }],
      other_links: [],
    },
    tools_referenced: ['Claude Code','Jira','MCP','subagent'],
    business_unit: 'Internal Tools',
    cluster_assignments: { lifecycle_moment_id: 'lc-ops', horizontal_skill_ids: ['hs-agent','hs-knowmgmt'] },
    reactions: { up: 31, bulb: 19, recycle: 6 },
    vote_count: 31,
  }),
  makeWin({
    id: 'w-design-token-audit', title: 'Design token audit skill: finds rogue colors and spacing across 4 repos in under a minute',
    submitter_team_id: 't-magnolia', created_at: '2026-03-28T13:20:00Z',
    problem_statement: "Designers kept finding hard-coded colors and ad-hoc spacing values shipping to production. Our manual audit took half a day per quarter.",
    technique_summary: "A skill scans CSS, JSX, and Figma exports, normalizes color values, and flags any that don't appear in the canonical token set. Output is a markdown table with file, line, value, and the closest legal token.\n\nThe one trick: we let designers (not engineers) own the prompt. They iterate on it as the spec evolves.",
    result_or_impact: "Quarterly audit went from a half-day to a 60-second command. Found 38 violations in the last sweep, all fixed within a week.",
    impact_size: 'small', featured: false,
    assets: {
      slide_deck_url: 'https://docs.google.com/presentation/d/tokens',
      repo_links: [{ label: 'token-audit', url: 'https://github.com/example/token-audit', language: 'TypeScript' }],
      other_links: [],
    },
    tools_referenced: ['Claude Code','Figma','GitHub','skill'],
    business_unit: 'Design Systems',
    cluster_assignments: { lifecycle_moment_id: 'lc-iterate', horizontal_skill_ids: ['hs-code','hs-data'] },
    reactions: { up: 22, bulb: 14, recycle: 4 },
    vote_count: 22,
  }),
  makeWin({
    id: 'w-meeting-notes', title: 'Meeting-notes hook that produces structured summaries with action items routed to owners',
    submitter_team_id: 't-pinecone', created_at: '2026-03-25T15:10:00Z',
    problem_statement: "Action items from sales standups vanished into people's notebooks and never got owners. Followups were inconsistent.",
    technique_summary: "A post-meeting hook runs against the transcript and produces three artifacts: a 6-line executive summary, a list of decisions with their rationale, and an action-item table where each row has an owner, a due date, and a routing decision (Jira / Slack / followup email).\n\nThe routing decision is what made this stick. The agent doesn't *just* surface action items — it makes a concrete proposal about where the work should go, which the meeting owner accepts or overrides.",
    result_or_impact: "Action-item completion rate (measured at +14 days) rose from 36% to 71% in the pilot.",
    impact_size: 'medium', featured: false,
    assets: {
      video_url: 'https://example.com/v/notes',
      repo_links: [],
      other_links: [{ label: 'Process write-up', url: 'https://example.com/notes-writeup' }],
    },
    tools_referenced: ['Claude Code','hook','Slack','Jira'],
    business_unit: 'Revenue Operations',
    cluster_assignments: { lifecycle_moment_id: 'lc-ops', horizontal_skill_ids: ['hs-comms','hs-knowmgmt'] },
    reactions: { up: 29, bulb: 18, recycle: 5 },
    vote_count: 29,
  }),
  makeWin({
    id: 'w-prompt-library', title: 'A team-shared prompt library that earns its keep — and the rules we use to keep it from rotting',
    submitter_team_id: 't-magnolia', created_at: '2026-03-20T10:40:00Z',
    problem_statement: "Most prompt libraries we've seen become folders of dead snippets within three months. We wanted one that lasts.",
    technique_summary: "Every prompt has three required fields: a use case, a known failure mode, and a freshness date. Anything past 90 days without a refresh is auto-archived. We review the archive monthly — most stay archived.\n\nThe failure-mode field is the one that actually drives quality. Forcing yourself to write 'this prompt does badly when…' is what separates a useful prompt from a folkloric one.",
    result_or_impact: "Three quarters in: 142 active prompts, 80+ used at least monthly across teams, < 10 stale.",
    impact_size: 'small', featured: false,
    assets: {
      slide_deck_url: 'https://docs.google.com/presentation/d/promptlib',
      repo_links: [{ label: 'prompt-library', url: 'https://github.com/example/prompt-library', language: 'Markdown' }],
      other_links: [],
    },
    tools_referenced: ['prompt library','Confluence'],
    business_unit: 'Design Systems',
    cluster_assignments: { lifecycle_moment_id: 'lc-iterate', horizontal_skill_ids: ['hs-prompt','hs-knowmgmt'] },
    reactions: { up: 19, bulb: 26, recycle: 7 },
    vote_count: 19,
  }),
  makeWin({
    id: 'w-pr-reviewer', title: 'PR reviewer agent: a calibrated second pair of eyes that focuses humans on the things that matter',
    submitter_team_id: 't-helios', created_at: '2026-03-18T09:30:00Z',
    problem_statement: "Code reviews were eating senior engineers' afternoons, mostly on style and small correctness issues that could be caught earlier.",
    technique_summary: "An agent runs against every PR and produces three sections: 'mechanical' (style, lint), 'risk' (potential correctness or security issues), and 'unsure'. Senior reviewers focus on 'risk' and 'unsure'; the team self-resolves 'mechanical'.\n\nWe deliberately tuned the agent to be non-destructive: it doesn't approve PRs, it can only comment. Adoption was higher because of that constraint, not in spite of it.",
    result_or_impact: "Senior-engineer review time per PR halved. Defect rate held steady.",
    impact_size: 'medium', featured: false,
    assets: {
      video_url: 'https://example.com/v/pr',
      slide_deck_url: 'https://docs.google.com/presentation/d/pr',
      repo_links: [{ label: 'pr-reviewer', url: 'https://github.com/example/pr-reviewer', language: 'Python' }],
      other_links: [],
    },
    tools_referenced: ['Claude Code','GitHub','MCP'],
    business_unit: 'Platform Eng',
    cluster_assignments: { lifecycle_moment_id: 'lc-build', horizontal_skill_ids: ['hs-code','hs-agent'] },
    reactions: { up: 44, bulb: 21, recycle: 11 },
    vote_count: 44,
  }),
  makeWin({
    id: 'w-onboarding-tour', title: 'A persona-shaped onboarding tour for new internal-tools users (forked from CWD-as-project-scope)',
    submitter_team_id: 't-delta', created_at: '2026-04-22T11:00:00Z',
    parent_win_id: 'w-cwd-onboard',
    problem_statement: "Internal-tools users come from many backgrounds — eng, ops, finance, design. The CWD pattern was great but our users needed persona-shaped starter directories, not a single template.",
    technique_summary: "We forked the `playbook-starter` and produced four persona-shaped variants: `engineer-starter/`, `ops-starter/`, `finance-starter/`, `designer-starter/`. Each one has the same shape — `CLAUDE.md`, `examples/`, `out/` — but the examples are tuned to the persona.\n\nThe nonobvious bit: keep the structure identical across personas so that users moving between roles can rely on muscle memory.",
    result_or_impact: "Activation rates held steady at ~75% across all four personas. Users moving roles reported the consistent shape was a meaningful productivity boost.",
    impact_size: 'medium', featured: false,
    assets: {
      slide_deck_url: 'https://docs.google.com/presentation/d/persona',
      repo_links: [{ label: 'persona-starters', url: 'https://github.com/example/persona-starters', language: 'Markdown' }],
      other_links: [],
    },
    tools_referenced: ['Claude Code'],
    business_unit: 'Internal Tools',
    cluster_assignments: { lifecycle_moment_id: 'lc-launch', horizontal_skill_ids: ['hs-prompt','hs-knowmgmt'] },
    reactions: { up: 18, bulb: 12, recycle: 4 },
    vote_count: 18,
  }),
  makeWin({
    id: 'w-eng-onboarding', title: 'Engineer-starter, with day-one repo bootstrap (forked from persona-shaped onboarding)',
    submitter_team_id: 't-helios', created_at: '2026-04-30T08:30:00Z',
    parent_win_id: 'w-onboarding-tour',
    problem_statement: "Engineers joining a new repo were spending half their day getting the dev loop running — even with the persona starter. We wanted day one to be 'clone, command, contribute'.",
    technique_summary: "We extended the engineer-starter with a `bootstrap.md` skill the new joiner runs on first clone. It detects toolchain (npm, pnpm, cargo, uv, etc.), runs setup, opens the test runner, and writes a one-page repo briefing.\n\nIt does *not* run anything destructive without confirmation — that constraint matters.",
    result_or_impact: "Time-to-first-test-run dropped from a half-day to under 20 minutes for new repo onboardings.",
    impact_size: 'small', featured: false,
    assets: {
      repo_links: [{ label: 'bootstrap', url: 'https://github.com/example/bootstrap', language: 'TypeScript' }],
      other_links: [],
    },
    tools_referenced: ['Claude Code','GitHub'],
    business_unit: 'Platform Eng',
    cluster_assignments: { lifecycle_moment_id: 'lc-build', horizontal_skill_ids: ['hs-code','hs-knowmgmt'] },
    reactions: { up: 12, bulb: 8, recycle: 3 },
    vote_count: 12,
  }),
  makeWin({
    id: 'w-risk-trio', title: 'A trio of risk-detection subagents for marketplace abuse, with calibrated escalation gates',
    submitter_team_id: 't-cobalt', created_at: '2026-04-18T17:00:00Z',
    problem_statement: "Marketplace abuse patterns evolved faster than our static rule sets. Risk analysts spent half their time on false positives.",
    technique_summary: "Three coordinated subagents: one for behavioral pattern matching, one for transaction graph anomalies, one for content classification. A coordinator agent only escalates when at least two of the three agree at high confidence. Single-agent flags go to a soft queue.\n\nThe escalation calibration was hand-tuned over two weeks against a labeled set. We didn't try to learn it — manual tuning was faster and more legible.",
    result_or_impact: "False positive rate dropped from 28% to 9%. Analyst time on confirmed cases doubled.",
    result_metric: { label: 'False positives', value: '28% → 9%' },
    impact_size: 'large', featured: true,
    assets: {
      video_url: 'https://example.com/v/risk',
      slide_deck_url: 'https://docs.google.com/presentation/d/risk',
      repo_links: [{ label: 'risk-trio', url: 'https://github.com/example/risk-trio', language: 'Python' }],
      other_links: [],
    },
    tools_referenced: ['Claude Code','subagent','eval'],
    business_unit: 'Trust & Safety',
    cluster_assignments: { lifecycle_moment_id: 'lc-build', horizontal_skill_ids: ['hs-agent','hs-data'] },
    reactions: { up: 62, bulb: 27, recycle: 19 },
    vote_count: 62,
  }),
  makeWin({
    id: 'w-confluence-sync', title: 'Confluence-to-CLAUDE.md sync: a hook that keeps every project context fresh against canonical docs',
    submitter_team_id: 't-helios', created_at: '2026-04-08T12:00:00Z',
    problem_statement: "Project CLAUDE.md files drifted from the canonical Confluence pages they were meant to mirror. Within weeks, agents were operating on stale assumptions.",
    technique_summary: "A nightly hook reads a small `.claude/sources.yaml` listing canonical Confluence page IDs, fetches the current versions, and writes a refreshed `context.md` next to `CLAUDE.md`. The agent prefers `context.md` over inline content.\n\nThe interesting bit: we don't auto-replace `CLAUDE.md` itself — humans still own that. Drift is contained in the auxiliary file, which is git-ignored.",
    result_or_impact: "Across 40+ project directories, no team has reported a 'stale context' incident in 8 weeks.",
    impact_size: 'small', featured: false,
    assets: {
      repo_links: [{ label: 'context-sync', url: 'https://github.com/example/context-sync', language: 'TypeScript' }],
      other_links: [],
    },
    tools_referenced: ['Claude Code','Confluence','MCP','hook'],
    business_unit: 'Platform Eng',
    cluster_assignments: { lifecycle_moment_id: 'lc-ops', horizontal_skill_ids: ['hs-knowmgmt','hs-mcp'] },
    reactions: { up: 26, bulb: 17, recycle: 4 },
    vote_count: 26,
  }),
  makeWin({
    id: 'w-feature-rollout', title: 'Phased rollout brief: an agent that drafts the comms, training, and risk plan for a feature launch',
    submitter_team_id: 't-ember', created_at: '2026-03-30T09:00:00Z',
    problem_statement: "Phased rollouts always took 2-3 weeks of comms, training, and stakeholder alignment after the feature was technically ready. The lag was painful.",
    technique_summary: "An agent ingests the PRD, the change-management template, and the stakeholder map, and outputs a draft rollout brief: phased timeline, comms by audience, training kit outline, risk register.\n\nWe found the agent's first draft was ~70% of where we landed, and the remaining 30% was always things only humans knew. So we restructured: the agent fills the form, humans answer the questions the agent flags as 'I don't know'.",
    result_or_impact: "Median rollout-prep time dropped from ~12 days to ~4. Comms quality, judged blindly, was rated equal or better.",
    impact_size: 'medium', featured: false,
    assets: {
      slide_deck_url: 'https://docs.google.com/presentation/d/rollout'
    },
    tools_referenced: ['Claude Code','Confluence','skill'],
    business_unit: 'Growth',
    cluster_assignments: { lifecycle_moment_id: 'lc-launch', horizontal_skill_ids: ['hs-content','hs-comms'] },
    reactions: { up: 24, bulb: 18, recycle: 6 },
    vote_count: 24,
  }),
  makeWin({
    id: 'w-finclose', title: 'Closing the books in 2.5 days: a finance-close skill that flags variances before humans look',
    submitter_team_id: 't-ironwood', created_at: '2026-03-22T16:00:00Z',
    problem_statement: "Month-end close took 5 business days. The first two were spent reconciling and flagging variances — exactly the kind of work an agent could pre-process.",
    technique_summary: "A skill that ingests the trial balance and prior periods, flags variances above thresholds with proposed explanations (referencing prior journal entries), and produces a packet for the controller. The controller reviews the packet first thing in the morning rather than spending the morning building it.\n\nThis required *very* careful prompt design around materiality — we don't want the agent flagging immaterial noise.",
    result_or_impact: "Close cycle dropped from 5 business days to 2.5. The audit committee asked us to share the pattern with another business unit.",
    result_metric: { label: 'Close cycle', value: '5d → 2.5d' },
    impact_size: 'large', featured: false,
    assets: {
      slide_deck_url: 'https://docs.google.com/presentation/d/finclose',
      repo_links: [{ label: 'finance-close', url: 'https://github.com/example/finclose', language: 'Python' }],
      other_links: [],
    },
    tools_referenced: ['Claude Code','Excel','skill','eval'],
    business_unit: 'Finance Systems',
    cluster_assignments: { lifecycle_moment_id: 'lc-ops', horizontal_skill_ids: ['hs-data','hs-prompt'] },
    reactions: { up: 39, bulb: 14, recycle: 9 },
    vote_count: 39,
  }),
  makeWin({
    id: 'w-pricing-deck', title: 'Pricing-deck generator: turns a pricing spreadsheet into a customer-ready deck in 90 seconds',
    submitter_team_id: 't-pinecone', created_at: '2026-03-15T14:30:00Z',
    problem_statement: "Account executives spent 1-2 hours per opportunity translating an Excel pricing model into a customer-readable Google Slides deck. Most of that was formatting.",
    technique_summary: "A skill takes the pricing model file, the customer's industry, and the deal size, and generates a slide deck with: executive summary, packaging, a customer-tailored value-narrative section, and an FAQ. Each slide cites which model cell its numbers came from.\n\nWe iterated heavily on the value-narrative voice. The first version sounded like marketing; the version that landed sounds like an AE.",
    result_or_impact: "Average prep time per pricing deck dropped from ~90 minutes to ~15. AE pipeline throughput up ~20%.",
    impact_size: 'medium', featured: false,
    assets: {
      slide_deck_url: 'https://docs.google.com/presentation/d/pricing',
      repo_links: [],
      other_links: [{ label: 'AE workflow doc', url: 'https://example.com/ae' }],
    },
    tools_referenced: ['Claude Code','Excel','Google Drive'],
    business_unit: 'Revenue Operations',
    cluster_assignments: { lifecycle_moment_id: 'lc-launch', horizontal_skill_ids: ['hs-content'] },
    reactions: { up: 33, bulb: 11, recycle: 7 },
    vote_count: 33,
  }),
  makeWin({
    id: 'w-customer-personas', title: 'Persona synthesizer: turning 80 interviews into 6 actionable personas (and the dashboard to update them)',
    submitter_team_id: 't-kingfisher', created_at: '2026-03-10T11:30:00Z',
    problem_statement: "Persona work was either thin (made up by one person in a room) or stale (built once, never refreshed). We wanted both rigor and freshness.",
    technique_summary: "An agent reads the entire interview transcript corpus and clusters utterances into latent personas, with traceability back to the source. Personas live as `personas/<name>.md` files with frontmatter that lists supporting interviewees and a recency metric. A monthly run shows which personas are getting fresher signal vs. drifting.",
    result_or_impact: "Personas now visibly used in 4 product reviews. The team reports they trust them more because the source utterances are one click away.",
    impact_size: 'medium', featured: false,
    assets: {
      video_url: 'https://example.com/v/personas',
      slide_deck_url: 'https://docs.google.com/presentation/d/personas',
    },
    tools_referenced: ['Claude Code','skill','prompt library'],
    business_unit: 'Research',
    cluster_assignments: { lifecycle_moment_id: 'lc-discovery', horizontal_skill_ids: ['hs-data','hs-content'] },
    reactions: { up: 27, bulb: 19, recycle: 5 },
    vote_count: 27,
  }),
  makeWin({
    id: 'w-spec-decomp', title: 'A spec-decomposer that turns a one-page PRD into a tracked engineering plan with seeded subtasks',
    submitter_team_id: 't-delta', created_at: '2026-03-08T13:15:00Z',
    problem_statement: "The handoff from a one-page PRD to a tracked engineering plan was a half-day exercise that often missed dependencies.",
    technique_summary: "A skill reads the PRD, classifies each requirement as one of four categories (api, ui, data, ops), generates Jira-formatted subtasks with proposed owners (inferred from past assignments) and a draft dependency graph.\n\nWe specifically don't auto-create the Jiras. The skill outputs a plan-as-markdown that humans paste in. Trust was higher with the human-in-the-loop step.",
    result_or_impact: "Decomposition time dropped from a half-day to about 30 minutes. Two PRDs in adopted this pattern in their initial review.",
    impact_size: 'small', featured: false,
    assets: {
      repo_links: [{ label: 'spec-decomp', url: 'https://github.com/example/spec-decomp', language: 'TypeScript' }],
    },
    tools_referenced: ['Claude Code','Jira','MCP'],
    business_unit: 'Internal Tools',
    cluster_assignments: { lifecycle_moment_id: 'lc-definition', horizontal_skill_ids: ['hs-content','hs-knowmgmt'] },
    reactions: { up: 21, bulb: 13, recycle: 4 },
    vote_count: 21,
  }),
  makeWin({
    id: 'w-design-review', title: 'Async design review: a structured-feedback skill that gets reviewers to actually engage',
    submitter_team_id: 't-magnolia', created_at: '2026-03-05T15:00:00Z',
    problem_statement: "Async design reviews collected sparse, low-signal comments. Reviewers said the format was the problem.",
    technique_summary: "We built a skill that takes the design artifact and produces a structured review template with prompts at the right level of specificity (clarity, hierarchy, accessibility, brand consistency, content). Reviewers fill in *those* prompts. The agent then synthesizes the responses into a single thread.\n\nGetting the prompts right was the entire game. We iterated for two weeks with our own designers before rolling out.",
    result_or_impact: "Reviewer engagement (measured by words-per-review) tripled. Designers report the quality of feedback is meaningfully higher.",
    impact_size: 'medium', featured: false,
    assets: {
      slide_deck_url: 'https://docs.google.com/presentation/d/dr',
    },
    tools_referenced: ['Claude Code','Figma','prompt library'],
    business_unit: 'Design Systems',
    cluster_assignments: { lifecycle_moment_id: 'lc-design', horizontal_skill_ids: ['hs-prompt','hs-comms'] },
    reactions: { up: 23, bulb: 17, recycle: 5 },
    vote_count: 23,
  }),
  makeWin({
    id: 'w-incident-postmortem', title: 'Postmortem-as-conversation: an agent that interviews the on-call and produces a calibrated postmortem',
    submitter_team_id: 't-helios', created_at: '2026-04-25T19:30:00Z',
    problem_statement: "Postmortems were either thin (rushed by the on-call right after an incident) or never written. We wanted a path that respected the on-call's time but produced a real document.",
    technique_summary: "An interview-style agent that asks the on-call structured questions in conversation form, produces a draft, and then asks the on-call to confirm specific factual claims. Final output goes into the postmortem template.\n\nThe most important design decision: never blame in the draft. The agent is calibrated to be relentlessly curious about systems, not people.",
    result_or_impact: "Postmortem completion rate rose from 60% to 95%. The platform team reports they're noticeably better.",
    impact_size: 'medium', featured: false,
    assets: {
      video_url: 'https://example.com/v/postmortem',
      slide_deck_url: 'https://docs.google.com/presentation/d/pm',
    },
    tools_referenced: ['Claude Code','skill','Confluence'],
    business_unit: 'Platform Eng',
    cluster_assignments: { lifecycle_moment_id: 'lc-iterate', horizontal_skill_ids: ['hs-content','hs-comms'] },
    reactions: { up: 35, bulb: 24, recycle: 8 },
    vote_count: 35,
  }),
  makeWin({
    id: 'w-customer-emails', title: 'Customer-email triage: a tone-calibrated skill that drafts replies with citations to product docs',
    submitter_team_id: 't-northstar', created_at: '2026-02-28T10:30:00Z',
    problem_statement: "First-line responders were spending most of their time hunting through product docs to compose replies. The replies were technically right but tonally inconsistent.",
    technique_summary: "A skill that takes a customer email, classifies the issue, drafts a reply that cites specific product-doc paragraphs, and routes to a queue for human review. Tone is set by a one-page voice doc the team owns.\n\nResponders edit drafts before sending — and, crucially, the drafts already include the citations the responder would have hunted for.",
    result_or_impact: "Median time-to-first-response dropped from 22 minutes to 6. CSAT held steady.",
    impact_size: 'small', featured: false,
    assets: {
      repo_links: [],
      other_links: [{ label: 'voice doc', url: 'https://example.com/voice' }],
    },
    tools_referenced: ['Claude Code','prompt library'],
    business_unit: 'Customer Platform',
    cluster_assignments: { lifecycle_moment_id: 'lc-ops', horizontal_skill_ids: ['hs-content','hs-comms'] },
    reactions: { up: 17, bulb: 11, recycle: 3 },
    vote_count: 17,
  }),
  makeWin({
    id: 'w-research-recall', title: 'Personal research recall: a tiny skill that finds the half-remembered thing in your notes',
    submitter_team_id: 't-kingfisher', created_at: '2026-02-20T09:15:00Z',
    problem_statement: "Researchers all had the experience of half-remembering a finding from months ago and being unable to find it in their personal notes.",
    technique_summary: "A 50-line skill that scans a researcher's `notes/` directory and finds passages matching a fuzzy semantic query. Returns the passage and the file path. That's it.\n\nDeliberately tiny. We resisted feature creep. The smaller it stayed, the more people used it.",
    result_or_impact: "Adopted by 9 researchers across two teams. Several have made small edits to fit their note conventions.",
    impact_size: 'small', featured: false,
    assets: {
      repo_links: [{ label: 'recall', url: 'https://github.com/example/recall', language: 'Python' }],
    },
    tools_referenced: ['Claude Code','skill'],
    business_unit: 'Research',
    cluster_assignments: { lifecycle_moment_id: 'lc-iterate', horizontal_skill_ids: ['hs-knowmgmt'] },
    reactions: { up: 14, bulb: 8, recycle: 2 },
    vote_count: 14,
  }),
  makeWin({
    id: 'w-stand-up-notes', title: 'A stand-up summarizer that turns 12 individual updates into a 1-screen team status',
    submitter_team_id: 't-orbital', created_at: '2026-02-15T08:00:00Z',
    problem_statement: "Async stand-ups across our 12-person team produced a long Slack thread no one read end-to-end.",
    technique_summary: "Each morning a hook reads the previous day's stand-up updates and produces a one-screen synthesis: blockers (top), commitments (middle), shoutouts (bottom). Posts back to the channel pinned.",
    result_or_impact: "Self-reported visibility into team status improved meaningfully. Stand-up thread length down ~40% as people learned to write for the synthesis.",
    impact_size: 'small', featured: false,
    assets: {
      repo_links: [],
    },
    tools_referenced: ['Claude Code','Slack','hook'],
    business_unit: 'Analytics & Strategy',
    cluster_assignments: { lifecycle_moment_id: 'lc-ops', horizontal_skill_ids: ['hs-comms'] },
    reactions: { up: 13, bulb: 7, recycle: 2 },
    vote_count: 13,
  }),
  makeWin({
    id: 'w-prototype-kit', title: 'A prototyping kit that turns a feature sketch into a clickable HTML mock in under 10 minutes',
    submitter_team_id: 't-magnolia', created_at: '2026-02-12T14:00:00Z',
    problem_statement: "Designers had to hand off to engineers (or wait for someone with React skills) to get any kind of clickable prototype. The lag killed momentum.",
    technique_summary: "A skill plus a small component library produces clickable HTML mocks. Designers write a one-page brief; the skill generates a working static prototype that can be opened locally and shared via a single-file bundle.\n\nThe component library is the crucial bit. Without it, the agent invents a new design language every time.",
    result_or_impact: "Time-to-clickable-prototype dropped from 1-2 days to under 10 minutes. The kit has been used in 30+ design reviews.",
    impact_size: 'medium', featured: true,
    assets: {
      video_url: 'https://example.com/v/protokit',
      slide_deck_url: 'https://docs.google.com/presentation/d/protokit',
      repo_links: [{ label: 'prototyping-kit', url: 'https://github.com/example/proto', language: 'HTML' }],
    },
    tools_referenced: ['Claude Code','Figma','skill'],
    business_unit: 'Design Systems',
    cluster_assignments: { lifecycle_moment_id: 'lc-design', horizontal_skill_ids: ['hs-content','hs-code'] },
    reactions: { up: 41, bulb: 29, recycle: 12 },
    vote_count: 41,
  }),
];

// Set child references
PH_WINS.forEach(w => {
  if (w.parent_win_id) {
    const parent = PH_WINS.find(p => p.id === w.parent_win_id);
    if (parent) parent.child_win_ids.push(w.id);
  }
});

// Mock LLM suggestions (mostly match approved, some pending)
PH_WINS.forEach(w => {
  w.llm_suggested_clusters = {
    lifecycle_moment_id: w.cluster_assignments.lifecycle_moment_id,
    horizontal_skill_ids: w.cluster_assignments.horizontal_skill_ids,
    confidence: ['high','high','high','medium','high','medium','low'][PH_WINS.indexOf(w) % 7],
  };
});

// Some pending review (for curator queue)
['w-stand-up-notes','w-research-recall','w-eng-onboarding'].forEach(id => {
  const w = PH_WINS.find(x => x.id === id);
  if (w) w.curator_approved = false;
});

// ---- Blockers ----
function makeBlocker(o) {
  return {
    type: 'blocker',
    status: 'open',
    proposed_resolution: undefined,
    owner_team_id: undefined,
    cluster_assignments: {},
    llm_suggested_clusters: { confidence: 'high' },
    curator_approved: true,
    tools_referenced: [],
    teams_affected_ids: [],
    reactions: { up: 0, bulb: 0, recycle: 0 },
    linked_would_be_win_ids: [],
    duplicate_of_id: undefined,
    activity_log: [],
    comment_ids: [],
    ...o,
  };
}

const PH_BLOCKERS = [
  makeBlocker({
    id: 'b-slack-prod', title: 'Slack connector is staging-only — production access blocking deployable triage skill',
    status: 'in_progress',
    submitter_team_id: 't-northstar',
    created_at: '2026-04-22T09:00:00Z',
    use_case_and_business_value: "My team monitors 30 Slack channels resulting in ~60 hours/week of triage work. We have already built and validated a triage skill that classifies messages, extracts customer signal, and posts escalations to a dedicated channel. The skill is working in our staging environment against a copy of channel data, with measured impact: triage burden drops to ~8 hours/week, three weeks running with zero missed escalations.\n\nWe are ready to deploy to production immediately. The only thing holding the deployment back is that the Slack MCP connector is currently scoped to staging environments only. With production access we estimate 50+ hours per week saved on day one, and 4 adjacent teams would adopt within the first month.",
    blocker_description: "The Slack MCP connector is gated to staging environments. We need it whitelisted for production read access on a defined set of channels with audit logging.\n\nWe have completed the security review on our staging usage. The production scope would be smaller and read-only.",
    proposed_resolution: "Production whitelisting of the Slack MCP connector for read-only access on a per-channel allowlist, with audit logging to the central observability stack.",
    owner_team_id: 't-helios',
    cluster_assignments: { blocker_category_id: 'bc-mcp', sub_category_id: 'slack' },
    llm_suggested_clusters: { blocker_category_id: 'bc-mcp', sub_category_id: 'slack', confidence: 'high' },
    tools_referenced: ['Slack','MCP'],
    teams_affected_ids: ['t-northstar','t-pinecone','t-orbital','t-cobalt','t-delta','t-ember','t-magnolia','t-helios','t-kingfisher','t-ironwood','t-northstar','t-pinecone'],
    linked_would_be_win_ids: ['w-slack-triage','w-stand-up-notes'],
    activity_log: [
      { ts: '2026-04-22T09:00:00Z', actor_team_id: 't-northstar', action: 'submitted' },
      { ts: '2026-04-22T15:30:00Z', actor_team_id: 't-helios',    action: 'acknowledged', note: 'On the platform team, evaluating' },
      { ts: '2026-04-25T10:15:00Z', actor_team_id: 't-helios',    action: 'in_progress', note: 'Security review scheduled with Trust & Safety' },
    ],
    reactions: { up: 38, bulb: 14, recycle: 9 },
  }),
  makeBlocker({
    id: 'b-model-customer', title: 'Customer-facing prototypes can\'t access production-tier models — limits demo fidelity',
    status: 'open',
    submitter_team_id: 't-cobalt',
    created_at: '2026-04-19T11:00:00Z',
    use_case_and_business_value: "We have built a customer-facing risk prototype that demonstrates real-time fraud detection for a top-10 marketplace customer. The prototype works against our internal model tier but the customer wants to see fidelity that requires the production-tier model, with the larger context window and the higher rate limits.\n\nThis is a $2-3M ARR opportunity contingent on the customer seeing the prototype perform at production scale. We are ready to demo within a week if model access is unlocked.",
    blocker_description: "Customer-facing prototypes are gated to a smaller model tier. The customer demo requires the larger model with the wider context window and per-account rate-limit treatment that is currently only available to internal applications.",
    cluster_assignments: { blocker_category_id: 'bc-model' },
    llm_suggested_clusters: { blocker_category_id: 'bc-model', confidence: 'medium' },
    tools_referenced: ['Claude Code'],
    teams_affected_ids: ['t-cobalt','t-pinecone','t-ember'],
    reactions: { up: 22, bulb: 9, recycle: 4 },
    activity_log: [{ ts: '2026-04-19T11:00:00Z', actor_team_id: 't-cobalt', action: 'submitted' }],
  }),
  makeBlocker({
    id: 'b-ide-corp', title: 'IDE plugin compatibility on locked-down corporate environments — can\'t install in regulated teams',
    status: 'acknowledged',
    submitter_team_id: 't-ironwood',
    created_at: '2026-04-18T13:30:00Z',
    use_case_and_business_value: "Our finance and risk teams operate in a locked-down corporate IDE environment. The plugin we depend on for agentic coding is not on the approved-software list, and the standard installation flow does not work behind the corporate proxy.\n\nWe have 14 engineers in finance systems and 22 in risk who are blocked from a tool the rest of the company is using. We have built workflows ready to deploy that depend on these capabilities.",
    blocker_description: "Plugin installation flow does not work behind the corporate proxy. The plugin is not on the approved-software list. We need either an approved corporate distribution or an offline-installable build.",
    proposed_resolution: "Submit the plugin for corporate review and provide an offline-installable artifact for IT to push via standard channels.",
    owner_team_id: 't-helios',
    cluster_assignments: { blocker_category_id: 'bc-ide' },
    llm_suggested_clusters: { blocker_category_id: 'bc-ide', confidence: 'high' },
    tools_referenced: ['Claude Code'],
    teams_affected_ids: ['t-ironwood','t-cobalt','t-ironwood'],
    reactions: { up: 19, bulb: 6, recycle: 3 },
    activity_log: [
      { ts: '2026-04-18T13:30:00Z', actor_team_id: 't-ironwood', action: 'submitted' },
      { ts: '2026-04-19T09:00:00Z', actor_team_id: 't-helios',  action: 'acknowledged', note: 'Working with IT on approved-software process' },
    ],
  }),
  makeBlocker({
    id: 'b-jira-write', title: 'Jira connector is read-only — can\'t auto-create or update issues',
    status: 'open',
    submitter_team_id: 't-delta',
    created_at: '2026-04-17T10:00:00Z',
    use_case_and_business_value: "We have a backlog-grooming agent (already shared as a win) and a spec-decomposer skill that both want to write to Jira: creating subtasks, updating priorities, applying labels. Today, both produce markdown that humans copy-paste. Removing the copy-paste step would unlock a roughly 4-hour-per-week saving for each engineering manager using the tools — about 20 EMs across the org.",
    blocker_description: "Jira MCP connector is currently read-only. We need write access (issue creation and update) under a tight scope: only the projects already on the user's allow-list.",
    cluster_assignments: { blocker_category_id: 'bc-mcp', sub_category_id: 'jira' },
    llm_suggested_clusters: { blocker_category_id: 'bc-mcp', sub_category_id: 'jira', confidence: 'high' },
    tools_referenced: ['Jira','MCP'],
    teams_affected_ids: ['t-delta','t-helios','t-pinecone','t-cobalt'],
    linked_would_be_win_ids: ['w-spec-decomp','w-jira-grooming'],
    reactions: { up: 16, bulb: 8, recycle: 4 },
    activity_log: [{ ts: '2026-04-17T10:00:00Z', actor_team_id: 't-delta', action: 'submitted' }],
  }),
  makeBlocker({
    id: 'b-quota-evals', title: 'Eval runs hitting rate limits during peak hours — slows pre-commit checks to a crawl',
    status: 'in_progress',
    submitter_team_id: 't-helios',
    created_at: '2026-04-15T16:30:00Z',
    use_case_and_business_value: "Our eval harness (shared as a win) is now running pre-commit on 40+ repos. During afternoon peak hours, the rate limits cause checks to queue for 5-10 minutes, which destroys the 'fast feedback' design that made the harness useful.\n\n40+ repos, ~12 commits per hour at peak across the org.",
    blocker_description: "Internal model gateway rate limits are too tight for the volume of eval traffic we are now generating. We need either a lifted ceiling for the eval gateway or a dedicated quota pool.",
    proposed_resolution: "Carve a dedicated eval-gateway quota with separate limits, billed back to the platform team.",
    owner_team_id: 't-helios',
    cluster_assignments: { blocker_category_id: 'bc-compute' },
    llm_suggested_clusters: { blocker_category_id: 'bc-compute', confidence: 'high' },
    tools_referenced: ['Claude Code','eval'],
    teams_affected_ids: ['t-helios','t-magnolia','t-cobalt'],
    activity_log: [
      { ts: '2026-04-15T16:30:00Z', actor_team_id: 't-helios', action: 'submitted' },
      { ts: '2026-04-16T09:00:00Z', actor_team_id: 't-helios', action: 'in_progress', note: 'Working on dedicated quota proposal' },
    ],
    reactions: { up: 27, bulb: 11, recycle: 6 },
  }),
  makeBlocker({
    id: 'b-data-classification', title: 'Data classification ambiguity blocks customer-data access for personalization',
    status: 'open',
    submitter_team_id: 't-ember',
    created_at: '2026-04-14T14:00:00Z',
    use_case_and_business_value: "Personalization for the activation flow needs access to a class of customer behavioral data that is currently unclassified — meaning we cannot confirm whether agents are allowed to read it. The work is done, the personalization layer is built, but we cannot ship until the data is formally classified.\n\n200K+ activating users per quarter; conservative estimates suggest 8-12% lift in week-2 retention if personalization ships.",
    blocker_description: "Behavioral telemetry around onboarding flow is not formally classified. Without classification, our access policy defaults to 'do not use'. We need formal classification.",
    cluster_assignments: { blocker_category_id: 'bc-data' },
    llm_suggested_clusters: { blocker_category_id: 'bc-data', confidence: 'medium' },
    tools_referenced: [],
    teams_affected_ids: ['t-ember','t-pinecone'],
    reactions: { up: 12, bulb: 5, recycle: 2 },
    activity_log: [{ ts: '2026-04-14T14:00:00Z', actor_team_id: 't-ember', action: 'submitted' }],
  }),
  makeBlocker({
    id: 'b-confluence-write', title: 'Confluence connector cannot publish — auto-generated pages need manual paste',
    status: 'open',
    submitter_team_id: 't-helios',
    created_at: '2026-04-13T11:30:00Z',
    use_case_and_business_value: "The Confluence-to-CLAUDE.md sync we shipped last month works one direction. Several teams now want the reverse: an agent that publishes auto-generated docs (postmortems, rollout briefs, release notes) into Confluence. Currently a human pastes.\n\nAcross 6 teams using these workflows, paste burden is ~15 paste-operations per week; not crippling but a clear quality-of-life and consistency issue.",
    blocker_description: "Confluence MCP connector is read-only. We need scoped write access to specific space/page hierarchies.",
    cluster_assignments: { blocker_category_id: 'bc-mcp', sub_category_id: 'confluence' },
    llm_suggested_clusters: { blocker_category_id: 'bc-mcp', sub_category_id: 'confluence', confidence: 'high' },
    tools_referenced: ['Confluence','MCP'],
    teams_affected_ids: ['t-helios','t-magnolia','t-pinecone','t-northstar','t-ember'],
    reactions: { up: 18, bulb: 7, recycle: 3 },
    activity_log: [{ ts: '2026-04-13T11:30:00Z', actor_team_id: 't-helios', action: 'submitted' }],
  }),
  makeBlocker({
    id: 'b-onboarding-courseware', title: 'No internal courseware on agent design patterns — teams reinvent from scratch',
    status: 'acknowledged',
    submitter_team_id: 't-orbital',
    created_at: '2026-04-11T09:30:00Z',
    use_case_and_business_value: "New teams adopting agentic patterns spend 2-4 weeks reinventing patterns that other teams have already solved. We've seen at least four teams independently re-discover the file-based subagent handoff pattern.\n\n10+ teams onboarding in the next quarter. A 2-week saving per team is roughly 200 person-weeks of avoided re-invention, conservatively.",
    blocker_description: "There is no canonical internal courseware on agent design patterns. The Practice Hub helps but does not replace structured learning.",
    proposed_resolution: "A curated, opinionated 4-hour course covering the patterns that have been validated by 3+ teams.",
    owner_team_id: 't-magnolia',
    cluster_assignments: { blocker_category_id: 'bc-training' },
    llm_suggested_clusters: { blocker_category_id: 'bc-training', confidence: 'high' },
    tools_referenced: [],
    teams_affected_ids: ['t-orbital','t-ember','t-pinecone','t-ironwood'],
    reactions: { up: 31, bulb: 22, recycle: 5 },
    activity_log: [
      { ts: '2026-04-11T09:30:00Z', actor_team_id: 't-orbital',  action: 'submitted' },
      { ts: '2026-04-12T14:00:00Z', actor_team_id: 't-magnolia', action: 'acknowledged', note: 'Learning team has taken this on — drafting outline' },
    ],
  }),
  makeBlocker({
    id: 'b-gov-prelaunch', title: 'Pre-launch governance review takes 4-6 weeks for any agent that touches customer data',
    status: 'open',
    submitter_team_id: 't-cobalt',
    created_at: '2026-04-08T15:00:00Z',
    use_case_and_business_value: "Three customer-data-adjacent agents are sitting in our backlog because the governance review takes 4-6 weeks even for low-risk reads. The review queue is single-threaded.\n\nThree blocked launches; ~$1.5M of forecasted impact deferred.",
    blocker_description: "Pre-launch governance review process is single-threaded and non-prioritized. Need a tiered review with fast-tracking for low-risk read-only patterns.",
    cluster_assignments: { blocker_category_id: 'bc-gov' },
    llm_suggested_clusters: { blocker_category_id: 'bc-gov', confidence: 'high' },
    tools_referenced: [],
    teams_affected_ids: ['t-cobalt','t-northstar','t-helios','t-ember'],
    reactions: { up: 26, bulb: 15, recycle: 7 },
    activity_log: [{ ts: '2026-04-08T15:00:00Z', actor_team_id: 't-cobalt', action: 'submitted' }],
  }),
  makeBlocker({
    id: 'b-notion-mcp', title: 'No Notion MCP connector — research team can\'t pull synthesis material',
    status: 'open',
    submitter_team_id: 't-kingfisher',
    created_at: '2026-04-07T10:00:00Z',
    use_case_and_business_value: "Research synthesis lives in Notion. Our agents can read Confluence and Drive but not Notion, which is where most active research lives. Researchers paste content manually.\n\nFour researchers pasting ~30-50 passages per week each.",
    blocker_description: "No Notion MCP connector. Need read access to a defined set of Notion teamspaces.",
    cluster_assignments: { blocker_category_id: 'bc-mcp', sub_category_id: 'notion' },
    llm_suggested_clusters: { blocker_category_id: 'bc-mcp', sub_category_id: 'notion', confidence: 'high' },
    tools_referenced: ['Notion','MCP'],
    teams_affected_ids: ['t-kingfisher','t-orbital','t-magnolia'],
    reactions: { up: 14, bulb: 6, recycle: 2 },
    activity_log: [{ ts: '2026-04-07T10:00:00Z', actor_team_id: 't-kingfisher', action: 'submitted' }],
  }),
  makeBlocker({
    id: 'b-internal-system-x', title: 'Internal system X has no MCP path — finance close still requires manual export',
    status: 'open',
    submitter_team_id: 't-ironwood',
    created_at: '2026-04-05T11:00:00Z',
    use_case_and_business_value: "Our finance close skill (shared as a win) depends on a manual export from internal system X. Each close cycle, someone in finance manually pulls the export, drops it in a directory, and the skill takes over.\n\nIf system X had an MCP path, we could remove a manual step that lives on the critical path of every monthly close.",
    blocker_description: "No MCP path to internal system X. Need at least a read-only adapter into the trial-balance and journal-entry tables.",
    cluster_assignments: { blocker_category_id: 'bc-mcp', sub_category_id: 'system-x' },
    llm_suggested_clusters: { blocker_category_id: 'bc-mcp', sub_category_id: 'system-x', confidence: 'medium' },
    tools_referenced: ['MCP'],
    teams_affected_ids: ['t-ironwood','t-pinecone'],
    linked_would_be_win_ids: ['w-finclose'],
    reactions: { up: 11, bulb: 4, recycle: 2 },
    activity_log: [{ ts: '2026-04-05T11:00:00Z', actor_team_id: 't-ironwood', action: 'submitted' }],
  }),
  makeBlocker({
    id: 'b-figma-write', title: 'Figma connector is read-only — can\'t apply token corrections from audit findings',
    status: 'resolved',
    submitter_team_id: 't-magnolia',
    created_at: '2026-03-18T14:00:00Z',
    use_case_and_business_value: "The token-audit skill finds violations across CSS, JSX, and Figma. CSS and JSX are auto-fixable. Figma was not — designers had to apply each correction by hand.",
    blocker_description: "Need Figma write access scoped to design-token usage corrections.",
    cluster_assignments: { blocker_category_id: 'bc-mcp', sub_category_id: 'figma' },
    llm_suggested_clusters: { blocker_category_id: 'bc-mcp', sub_category_id: 'figma', confidence: 'high' },
    tools_referenced: ['Figma','MCP'],
    teams_affected_ids: ['t-magnolia'],
    activity_log: [
      { ts: '2026-03-18T14:00:00Z', actor_team_id: 't-magnolia', action: 'submitted' },
      { ts: '2026-03-19T10:00:00Z', actor_team_id: 't-helios',  action: 'in_progress', note: 'Connector update queued' },
      { ts: '2026-04-02T16:00:00Z', actor_team_id: 't-helios',  action: 'resolved',    note: 'Connector v2.3 shipped, write scope live' },
    ],
    reactions: { up: 9, bulb: 5, recycle: 1 },
  }),
  makeBlocker({
    id: 'b-evals-data', title: 'Eval datasets are siloed — every team builds their own from scratch',
    status: 'open',
    submitter_team_id: 't-helios',
    created_at: '2026-04-04T09:00:00Z',
    use_case_and_business_value: "Eval cases that one team builds aren't visible to others. Three teams have independently built nearly identical retrieval-evaluation suites in the last month.",
    blocker_description: "We don't have a shared eval dataset registry. Each team's evals live in their own repo.",
    proposed_resolution: "A central eval registry with simple submit/discover semantics — the Practice Hub model applied to eval suites.",
    cluster_assignments: { blocker_category_id: 'bc-knowledge' },
    llm_suggested_clusters: { blocker_category_id: 'bc-knowledge', confidence: 'low' },
    tools_referenced: ['eval'],
    teams_affected_ids: ['t-helios','t-magnolia','t-cobalt'],
    reactions: { up: 8, bulb: 7, recycle: 2 },
    activity_log: [{ ts: '2026-04-04T09:00:00Z', actor_team_id: 't-helios', action: 'submitted' }],
  }),
  makeBlocker({
    id: 'b-perm-research', title: 'Research interview transcripts gated by per-researcher access — agents can\'t see across the corpus',
    status: 'resolved',
    submitter_team_id: 't-kingfisher',
    created_at: '2026-03-02T10:00:00Z',
    use_case_and_business_value: "Personas synthesizer needs to read across the entire interview corpus. Per-researcher access prevented this without manual pull.",
    blocker_description: "Need a research-team-scoped read role for interview transcripts.",
    cluster_assignments: { blocker_category_id: 'bc-data' },
    llm_suggested_clusters: { blocker_category_id: 'bc-data', confidence: 'high' },
    tools_referenced: [],
    teams_affected_ids: ['t-kingfisher','t-orbital'],
    activity_log: [
      { ts: '2026-03-02T10:00:00Z', actor_team_id: 't-kingfisher', action: 'submitted' },
      { ts: '2026-03-15T09:00:00Z', actor_team_id: 't-helios',     action: 'resolved', note: 'Team-scoped role created' },
    ],
    reactions: { up: 6, bulb: 3, recycle: 1 },
  }),
  makeBlocker({
    id: 'b-slack-prod-dup', title: 'Slack connector blocked for production use — affecting customer triage',
    status: 'open',
    submitter_team_id: 't-pinecone',
    created_at: '2026-04-23T08:00:00Z',
    use_case_and_business_value: "(Likely a duplicate of b-slack-prod.) Our pipeline-monitoring agent wants to read from #sales-pipeline in production. Currently can't.",
    blocker_description: "Production Slack access not available for agent reads.",
    cluster_assignments: { blocker_category_id: 'bc-mcp', sub_category_id: 'slack' },
    llm_suggested_clusters: { blocker_category_id: 'bc-mcp', sub_category_id: 'slack', confidence: 'high' },
    tools_referenced: ['Slack','MCP'],
    teams_affected_ids: ['t-pinecone'],
    reactions: { up: 4, bulb: 2, recycle: 1 },
    activity_log: [{ ts: '2026-04-23T08:00:00Z', actor_team_id: 't-pinecone', action: 'submitted' }],
  }),
];

// Mark some blockers as needing curator review
['b-evals-data','b-data-classification','b-onboarding-courseware'].forEach(id => {
  const b = PH_BLOCKERS.find(x => x.id === id);
  if (b) b.curator_approved = false;
});

// ---- Comments ----
const PH_COMMENTS = [
  { id: 'c-1',  item_id: 'w-slack-triage', item_type: 'win', author_team_id: 't-pinecone',  author_name: 'Cassandra Boyd', body: "Forked this last week. Switching to two-pass classification gave us the same lift on our pipeline-monitoring channels.", created_at: '2026-04-23T09:30:00Z', reactions: { up: 8, bulb: 2, recycle: 1 } },
  { id: 'c-2',  item_id: 'w-slack-triage', item_type: 'win', author_team_id: 't-helios',    author_name: 'Talia Mendez',   body: "We're tracking the production-Slack-connector blocker. Hopefully done in two weeks.", created_at: '2026-04-23T15:45:00Z', reactions: { up: 14, bulb: 0, recycle: 0 } },
  { id: 'c-3',  item_id: 'w-slack-triage', item_type: 'win', author_team_id: 't-orbital',   author_name: 'Henrik Sato',    body: "The frontmatter contract is the right call. We tried passing context in-memory between subagents and it went sideways immediately.", created_at: '2026-04-24T11:20:00Z', reactions: { up: 6, bulb: 3, recycle: 0 } },
  { id: 'c-4',  item_id: 'w-cwd-onboard', item_type: 'win', author_team_id: 't-delta',     author_name: 'Ada Brennan',    body: "Forked into persona-shaped variants — see follow-up win.", created_at: '2026-04-22T11:30:00Z', reactions: { up: 5, bulb: 1, recycle: 0 } },
  { id: 'c-5',  item_id: 'w-cwd-onboard', item_type: 'win', author_team_id: 't-magnolia',  author_name: 'Yusuf Karim',    body: "We use the same pattern for onboarding designers into the prototyping kit. Strongly second the 'never start at $HOME' rule.", created_at: '2026-04-17T09:00:00Z', reactions: { up: 4, bulb: 0, recycle: 0 } },
  { id: 'c-6',  item_id: 'w-eval-harness', item_type: 'win', author_team_id: 't-cobalt',    author_name: 'Mei Lin',        body: "Adopted this. The grader-prompts-as-code-checkin part is what made it actually durable.", created_at: '2026-04-08T14:15:00Z', reactions: { up: 7, bulb: 2, recycle: 0 } },
  { id: 'c-7',  item_id: 'w-eval-harness', item_type: 'win', author_team_id: 't-magnolia',  author_name: 'Fern Nakamura',  body: "Quick question: do you run all cases in parallel, or shard? We're seeing rate-limit issues at scale (linked blocker).", created_at: '2026-04-09T10:00:00Z', reactions: { up: 2, bulb: 0, recycle: 0 } },
  { id: 'c-8',  item_id: 'w-subagent-research', item_type: 'win', author_team_id: 't-kingfisher', author_name: 'Sundar Iyer', body: "We've started using this shape for research synthesis. It's strikingly close to the same problem.", created_at: '2026-04-13T12:00:00Z', reactions: { up: 3, bulb: 4, recycle: 0 } },
  { id: 'c-9',  item_id: 'w-jira-grooming', item_type: 'win', author_team_id: 't-pinecone',  author_name: 'Reggie Tate',    body: "The 'no destructive ops without confirmation' constraint is the design decision that mattered. Love this.", created_at: '2026-04-03T11:00:00Z', reactions: { up: 5, bulb: 1, recycle: 0 } },
  { id: 'c-10', item_id: 'b-slack-prod', item_type: 'blocker', author_team_id: 't-cobalt',    author_name: 'Mei Lin',        body: "Affected too. Marketplace abuse triage is in the same boat.", created_at: '2026-04-22T16:30:00Z', reactions: { up: 4, bulb: 0, recycle: 0 } },
  { id: 'c-11', item_id: 'b-slack-prod', item_type: 'blocker', author_team_id: 't-helios',    author_name: 'Talia Mendez',   body: "Status update: security review scheduled for next Wednesday. Will share scope doc here.", created_at: '2026-04-25T10:30:00Z', reactions: { up: 8, bulb: 0, recycle: 0 } },
  { id: 'c-12', item_id: 'b-jira-write', item_type: 'blocker', author_team_id: 't-helios',    author_name: 'Aru Nakahara',   body: "We're scoping write access to per-project allowlists. Will need a per-team policy doc.", created_at: '2026-04-18T09:00:00Z', reactions: { up: 3, bulb: 0, recycle: 0 } },
  { id: 'c-13', item_id: 'b-onboarding-courseware', item_type: 'blocker', author_team_id: 't-magnolia', author_name: 'Yusuf Karim', body: "Drafting the outline this week. Will share for community review when ready.", created_at: '2026-04-13T15:00:00Z', reactions: { up: 6, bulb: 1, recycle: 0 } },
  { id: 'c-14', item_id: 'w-prototype-kit', item_type: 'win', author_team_id: 't-ember',     author_name: 'Beatrix Hahn',   body: "Tried this. The component library constraint is exactly right.", created_at: '2026-02-13T11:30:00Z', reactions: { up: 4, bulb: 1, recycle: 0 } },
  { id: 'c-15', item_id: 'w-pr-reviewer', item_type: 'win', author_team_id: 't-delta',      author_name: 'Sven Olsen',     body: "The 'cannot approve, only comment' constraint is the most important design decision in this whole pattern.", created_at: '2026-03-19T13:30:00Z', reactions: { up: 9, bulb: 2, recycle: 0 } },
];

// Index comments back into items
PH_COMMENTS.forEach(c => {
  const list = c.item_type === 'win' ? PH_WINS : PH_BLOCKERS;
  const item = list.find(i => i.id === c.item_id);
  if (item) item.comment_ids.push(c.id);
});

// ---- Adoption records ----
const PH_ADOPTIONS = [];
function seedAdoption(winId, picks) {
  const w = PH_WINS.find(x => x.id === winId);
  if (!w) return;
  picks.forEach(([team_id, outcome, days]) => {
    w.adoption.push({ team_id, outcome, created_at: new Date(Date.now() - days*86400000).toISOString() });
  });
}
seedAdoption('w-slack-triage', [['t-pinecone','worked',14],['t-cobalt','worked',9],['t-orbital','mixed',6],['t-delta','worked',4],['t-ember','worked',2],['t-helios','worked',1]]);
seedAdoption('w-cwd-onboard', [['t-helios','worked',16],['t-pinecone','worked',12],['t-orbital','mixed',9],['t-cobalt','worked',5],['t-magnolia','worked',3]]);
seedAdoption('w-eval-harness', [['t-cobalt','worked',20],['t-magnolia','worked',15],['t-northstar','worked',10],['t-delta','mixed',6],['t-pinecone','worked',2]]);
seedAdoption('w-subagent-research', [['t-kingfisher','worked',12],['t-magnolia','mixed',8]]);
seedAdoption('w-jira-grooming', [['t-helios','worked',14],['t-pinecone','worked',10]]);
seedAdoption('w-prd-skill', [['t-ember','worked',8],['t-orbital','worked',5]]);
seedAdoption('w-design-token-audit', [['t-helios','mixed',10]]);
seedAdoption('w-meeting-notes', [['t-northstar','worked',7],['t-orbital','mixed',4]]);
seedAdoption('w-prompt-library', [['t-pinecone','worked',9]]);
seedAdoption('w-pr-reviewer', [['t-delta','worked',12],['t-northstar','worked',6]]);
seedAdoption('w-onboarding-tour', [['t-helios','worked',6],['t-cobalt','worked',2]]);
seedAdoption('w-risk-trio', [['t-northstar','mixed',8]]);
seedAdoption('w-confluence-sync', [['t-magnolia','worked',5]]);
seedAdoption('w-feature-rollout', [['t-pinecone','worked',9]]);
seedAdoption('w-finclose', [['t-pinecone','worked',6]]);
seedAdoption('w-pricing-deck', [['t-northstar','mixed',8]]);
seedAdoption('w-prototype-kit', [['t-ember','worked',12],['t-northstar','worked',9],['t-helios','worked',4]]);
seedAdoption('w-incident-postmortem', [['t-cobalt','worked',2]]);

// ---- Spotlight (curated featured order) ----
const PH_SPOTLIGHT_ORDER = ['w-slack-triage','w-eval-harness','w-cwd-onboard','w-risk-trio','w-prototype-kit'];

// ---- Cluster groupings (for blocker consolidation) ----
const PH_BLOCKER_DUPE_GROUPS = [
  {
    label: 'Slack production access (likely 2 duplicates)',
    primary_id: 'b-slack-prod',
    candidate_ids: ['b-slack-prod-dup'],
    confidence: 'high',
  },
];

// ---- Current user (mock, all roles) ----
const PH_CURRENT_USER = {
  name: 'Marcus Wei',
  team_id: 't-northstar',
  team_name: 'Northstar Squad',
  roles: ['submitter','viewer','reader','curator'],
};

window.PH_DATA = {
  TEAMS: PH_TEAMS,
  WINS: PH_WINS,
  BLOCKERS: PH_BLOCKERS,
  COMMENTS: PH_COMMENTS,
  LIFECYCLE: PH_LIFECYCLE,
  HORIZONTAL: PH_HORIZONTAL,
  BLOCKER_CATS: PH_BLOCKER_CATS,
  TOOL_TAGS: PH_TOOL_TAGS,
  SPOTLIGHT_ORDER: PH_SPOTLIGHT_ORDER,
  BLOCKER_DUPE_GROUPS: PH_BLOCKER_DUPE_GROUPS,
  CURRENT_USER: PH_CURRENT_USER,
};
