import { useQuery } from "@tanstack/react-query";
import {
  ArrowDownRight,
  ArrowUpRight,
  BookOpenText,
  Bot,
  ChevronDown,
  CircleHelp,
  Command,
  FileText,
  FolderOpen,
  LayoutDashboard,
  LifeBuoy,
  LockKeyhole,
  MessageSquareText,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

type Health = { status: string; database?: string; pgvector?: string };
const apiUrl = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

async function readHealth(path: string): Promise<Health> {
  const response = await fetch(`${apiUrl}/api/v1/health${path}`);
  if (!response.ok) throw new Error("Service is unavailable");
  return response.json() as Promise<Health>;
}

const navItems = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "AI assistant", icon: MessageSquareText, badge: "⌘ K" },
  { label: "Knowledge base", icon: BookOpenText },
  { label: "Documents", icon: FolderOpen },
];

const departments = ["Human resources", "Finance", "Information technology", "Engineering"];

function App() {
  const api = useQuery({ queryKey: ["api-health"], queryFn: () => readHealth("") });
  const db = useQuery({ queryKey: ["database-health"], queryFn: () => readHealth("/db") });
  const ready = api.isSuccess && db.isSuccess;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-lockup">
          <div className="brand-mark"><Sparkles size={18} strokeWidth={2.4} /></div>
          <div className="brand-name">northstar<span>WORKSPACE</span></div>
          <button className="icon-button workspace-switch" aria-label="Switch workspace"><ChevronDown size={15} /></button>
        </div>

        <button className="search-control"><Search size={16} /><span>Search anything</span><kbd>⌘ K</kbd></button>

        <div className="nav-label">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map(({ label, icon: Icon, active, badge }) => (
            <button className={`nav-item${active ? " active" : ""}`} key={label}>
              <Icon size={17} strokeWidth={1.8} /><span>{label}</span>{badge && <kbd>{badge}</kbd>}
            </button>
          ))}
        </nav>

        <div className="nav-label department-heading">YOUR DEPARTMENTS <button className="tiny-add" aria-label="Add department"><Plus size={14} /></button></div>
        <nav className="department-nav" aria-label="Departments">
          {departments.map((department, index) => (
            <button className="department-link" key={department}><span className={`dept-dot dot-${index}`} />{department}</button>
          ))}
        </nav>

        <div className="sidebar-spacer" />
        <div className="help-card"><div className="help-icon"><LifeBuoy size={17} /></div><strong>Need a hand?</strong><span>Visit the help center</span><ArrowUpRight size={14} /></div>
        <button className="user-profile"><div className="avatar">JD</div><span className="profile-copy"><strong>Jordan Davis</strong><small>Employee · Engineering</small></span><Settings2 size={16} /></button>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumbs"><span>Workspace</span><span className="crumb-sep">/</span><strong>Overview</strong></div>
          <div className="topbar-actions"><div className={`system-status ${ready ? "online" : "checking"}`}><span />{ready ? "All systems operational" : "Checking systems"}</div><button className="icon-button help-button" aria-label="Help"><CircleHelp size={18} /></button><div className="avatar top-avatar">JD</div></div>
        </header>

        <div className="page-wrap">
          <section className="welcome-row">
            <div><div className="eyebrow"><span className="eyebrow-line" /> MONDAY, NOVEMBER 7, 2026</div><h1>Good morning, Jordan <span className="wave">✳</span></h1><p className="welcome-subtitle">Your company knowledge, ready when you are.</p></div>
            <button className="primary-button"><Plus size={17} /> Upload a document</button>
          </section>

          <section className="hero-card">
            <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
            <div className="hero-copy"><div className="hero-kicker"><Sparkles size={14} /> YOUR AI KNOWLEDGE ASSISTANT</div><h2>What can we help<br />you figure out?</h2><p>Ask a question and get a clear answer from the knowledge your team trusts.</p><button className="hero-button"><span>Ask a question</span><span className="hero-shortcut"><Command size={12} /> K</span></button></div>
            <div className="hero-illustration" aria-hidden="true"><div className="illustration-grid" /><div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit-core"><Bot size={35} strokeWidth={1.5} /></div><div className="orbit-chip chip-a"><FileText size={15} /></div><div className="orbit-chip chip-b"><ShieldCheck size={16} /></div><div className="orbit-chip chip-c"><Sparkles size={14} /></div><div className="floating-note note-a"><span className="mini-dot" /> 4 trusted sources</div><div className="floating-note note-b"><LockKeyhole size={12} /> Private by design</div></div>
          </section>

          <section className="section-heading"><div><h2>Your workspace</h2><p>A quick look at your team's knowledge hub.</p></div><button className="text-button">View activity <ArrowUpRight size={15} /></button></section>
          <section className="stats-grid" aria-label="Workspace statistics">
            <article className="stat-card"><div className="stat-top"><span>Knowledge documents</span><span className="stat-icon icon-blue"><FileText size={17} /></span></div><div className="stat-value">—</div><div className="stat-foot"><span className="neutral-pill">Getting started</span><span className="stat-context">in your workspace</span></div></article>
            <article className="stat-card"><div className="stat-top"><span>Questions answered</span><span className="stat-icon icon-violet"><MessageSquareText size={17} /></span></div><div className="stat-value">—</div><div className="stat-foot"><span className="neutral-pill">Ready when you are</span></div></article>
            <article className="stat-card"><div className="stat-top"><span>Time saved</span><span className="stat-icon icon-green"><ArrowDownRight size={17} /></span></div><div className="stat-value">—</div><div className="stat-foot"><span className="neutral-pill">Your insights start here</span></div></article>
            <article className="stat-card"><div className="stat-top"><span>Team members</span><span className="stat-icon icon-amber"><Users size={17} /></span></div><div className="stat-value">—</div><div className="stat-foot"><span className="neutral-pill">Managed by your admin</span></div></article>
          </section>

          <section className="lower-grid">
            <article className="panel recent-panel"><div className="panel-heading"><div><h3>Recently added</h3><p>The latest in your knowledge base</p></div><button className="subtle-link">Browse all <ArrowUpRight size={14} /></button></div><div className="empty-state"><div className="empty-icon"><FileText size={20} /></div><strong>Your knowledge base is ready</strong><span>Documents your team shares will show up here.</span><button className="outline-button"><Plus size={15} /> Add your first document</button></div></article>
            <article className="panel activity-panel"><div className="panel-heading"><div><h3>Recent conversations</h3><p>Pick up where you left off</p></div><button className="more-button" aria-label="More options">···</button></div><div className="empty-state compact"><div className="empty-icon violet-empty"><MessageSquareText size={19} /></div><strong>No conversations yet</strong><span>Your questions and answers will be saved here.</span><button className="text-button start-link">Start a conversation <ArrowUpRight size={14} /></button></div></article>
          </section>

          <footer className="page-footer"><span><ShieldCheck size={14} /> Your conversations are private to you</span><span><span className="footer-dot" /> Data access follows your company permissions</span></footer>
          <div className="connection-note" aria-live="polite">{api.isError || db.isError ? "API or database connection unavailable — start the local services to connect." : ready ? `Connected · PostgreSQL ${db.data?.pgvector ? `+ pgvector ${db.data.pgvector}` : ""}` : "Connecting to the local API…"}</div>
        </div>
      </main>
    </div>
  );
}

export default App;
