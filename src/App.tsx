import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, Menu, X } from 'lucide-react';
import { CustomCursor } from './components/CustomCursor';
import { HeroOrb3D } from './components/HeroOrb3D';
import { ParticleCanvas } from './components/ParticleCanvas';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { SkillBar } from './components/SkillBar';
import { Tilt3D } from './components/Tilt3D';
import { Typewriter } from './components/Typewriter';
import {
  CONTACT_LINKS,
  EDUCATION,
  EXPERIENCE_ITEMS,
  HERO_TAGLINES,
  PROJECTS,
  SKILLS,
  filterProjectsByCategory,
  filterSkillsByCategory,
  type ProjectCategory,
  type ProjectItem,
  type SkillCategory,
} from './data/portfolio';
import {
  resolveActiveWorld,
  type SectionId,
  type VibeMode,
} from './utils/themeEngine';
import { computeExperienceMonths, loadWasm, type WasmExports } from './utils/wasm';

const SECTION_ORDER: SectionId[] = [
  'top',
  'about',
  'skills',
  'experience',
  'projects',
  'education',
  'contact',
];

const NAV_LINKS: { id: SectionId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
];

const VIBE_OPTIONS: { id: VibeMode; label: string }[] = [
  { id: 'adaptive', label: 'Adaptive Scroll' },
  { id: 'aurora', label: 'Emerald' },
  { id: 'solar', label: 'Solar' },
  { id: 'cyber', label: 'Cyber' },
  { id: 'prism', label: 'Violet' },
];

const SKILL_CATEGORIES: SkillCategory[] = [
  'all',
  'Languages & Web',
  'AI & Cloud',
  'Leadership',
];

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'all',
  'AI & Full-Stack',
  'Systems & C',
  'Hardware & Web3',
];

function Stars({ count }: { count: number }) {
  return (
    <span className="portfolio-stars" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < count ? '' : 'portfolio-star-dim'}>
          ★
        </span>
      ))}
    </span>
  );
}

export default function App() {
  const [wasm, setWasm] = useState<WasmExports | null>(null);
  const [months, setMonths] = useState(9);
  const [skillScores, setSkillScores] = useState<Record<string, number>>({});
  const [stars906, setStars906] = useState(5);

  const [activeSection, setActiveSection] = useState<SectionId>('top');
  const [vibeMode, setVibeMode] = useState<VibeMode>('adaptive');
  const [skillFilter, setSkillFilter] = useState<SkillCategory>('all');
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const activeWorld = useMemo(
    () => resolveActiveWorld(activeSection, vibeMode),
    [activeSection, vibeMode]
  );

  useEffect(() => {
    let mounted = true;
    loadWasm().then((w) => {
      if (!mounted) return;
      setWasm(w);
      setMonths(computeExperienceMonths(w, 2026, 3));
      const scores: Record<string, number> = {};
      for (const s of SKILLS) {
        scores[s.name] = w.skill_score(s.seed, s.base);
      }
      setSkillScores(scores);
      setStars906(w.grade_stars(906));
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--active-primary', activeWorld.primary);
    root.style.setProperty('--active-secondary', activeWorld.secondary);
    root.style.setProperty('--active-tertiary', activeWorld.tertiary);
    root.style.setProperty('--active-tint', activeWorld.surfaceTint);
  }, [activeWorld]);

  useEffect(() => {
    const handleScroll = () => {
      const mid = window.innerHeight * 0.38;
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= mid && rect.bottom > mid) {
          setActiveSection(id);
          break;
        }
      }
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
      document.documentElement.style.setProperty('--scroll-progress', `${progress.toFixed(1)}%`);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const visibleSkills = useMemo(
    () => filterSkillsByCategory(SKILLS, skillFilter),
    [skillFilter]
  );

  const visibleProjects = useMemo(
    () => filterProjectsByCategory(PROJECTS, projectFilter),
    [projectFilter]
  );

  const handleCycleVibe = () => {
    const order: VibeMode[] = ['adaptive', 'aurora', 'solar', 'cyber', 'prism'];
    const idx = order.indexOf(vibeMode);
    setVibeMode(order[(idx + 1) % order.length]);
  };

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    }
  };

  return (
    <div
      className="portfolio-shell"
      data-active-section={activeSection}
      data-vibe-mode={vibeMode}
    >
      <CustomCursor />
      <ParticleCanvas wasm={wasm} activeWorld={activeWorld} />
      <div className="ambient-aura" aria-hidden="true" />

      {/* TOP BAR CONTRACT: 3 zones */}
      <header className="portfolio-header">
        <a href="#top" className="portfolio-brand whitespace-nowrap shrink-0">
          K Raj Shekar
        </a>

        <nav className="portfolio-nav-desktop" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`portfolio-nav-link whitespace-nowrap shrink-0 ${
                activeSection === item.id ? 'is-active' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="portfolio-header-actions shrink-0">
          <a href="#contact" className="portfolio-nav-cta whitespace-nowrap shrink-0">
            Contact
          </a>
          <button
            type="button"
            className="portfolio-burger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="portfolio-mobile-drawer" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? 'is-active' : ''}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </nav>
        )}
        <div className="scroll-spectrum-bar" aria-hidden="true" />
      </header>

      <main className="portfolio-main">
        {/* HERO */}
        <section id="top" className="portfolio-section-wrap portfolio-hero-section" data-world="top">
          <div className="portfolio-hero-split">
            <div className="portfolio-hero-copy">
              <p className="portfolio-kicker">
                CSE (AI &amp; ML) · REVA University · Bengaluru
              </p>
              <h1 className="portfolio-hero-title">
                Building tactile <span className="portfolio-grad-text">3D systems</span> and AI
                experiences.
              </h1>
              <p className="portfolio-hero-sub">
                <Typewriter texts={HERO_TAGLINES} />
              </p>
              <p className="portfolio-hero-lead">
                I&apos;m <strong>K Raj Shekar</strong>, a second-year Computer Science student
                crafting interactive web applications like <strong>GYANOMIRAI</strong>, OCR AI
                pipelines, C systems utilities, and PR &amp; marketing for{' '}
                <strong>GDG on Campus REVA</strong>.
              </p>

              <div className="portfolio-hero-cta">
                <a href="#projects" className="portfolio-btn-primary">
                  <span>Explore Projects</span>
                  <ArrowUpRight size={16} />
                </a>
                <a
                  href="https://gyanomirai.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="portfolio-btn-ghost"
                >
                  <span>Visit GYANOMIRAI</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>

              <div className="vibe-bar" role="group" aria-label="Dynamic color world switcher">
                <span className="vibe-bar-label">Color World:</span>
                <div className="vibe-bar-buttons">
                  {VIBE_OPTIONS.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setVibeMode(v.id)}
                      className={`vibe-btn ${vibeMode === v.id ? 'is-active' : ''}`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="portfolio-hero-visual">
              <HeroOrb3D
                activeWorld={activeWorld}
                projectCount={PROJECTS.length}
                onPulseVibe={handleCycleVibe}
              />
            </div>
          </div>

          {/* 4-column metrics strip below split */}
          <div className="portfolio-metrics-strip">
            {[
              { n: '2029', l: 'Expected Graduation · B.Tech' },
              { n: `${PROJECTS.length}`, l: 'Shipped & GitHub Projects' },
              { n: `${months} mo`, l: 'Community PR · GDG & AWS' },
              { n: '90.6%', l: 'ICSE Grade 10 Score' },
            ].map((m) => (
              <Tilt3D key={m.l} className="metric-card-3d" intensity={9}>
                <div className="metric-num tabular-nums">{m.n}</div>
                <div className="metric-label">{m.l}</div>
              </Tilt3D>
            ))}
          </div>
        </section>

        {/* MARQUEE DIVIDER */}
        <div className="section-ribbon" aria-hidden="true">
          <div className="section-ribbon-track">
            <span>GDG REVA BANGALORE · GYANOMIRAI · LEGALENS OCR · IPL BOOKING · VIBEKIT · C GRAPHICS · ATLAS AI · </span>
            <span>GDG REVA BANGALORE · GYANOMIRAI · LEGALENS OCR · IPL BOOKING · VIBEKIT · C GRAPHICS · ATLAS AI · </span>
          </div>
        </div>

        {/* ABOUT */}
        <section id="about" className="portfolio-section-wrap" data-world="about">
          <p className="portfolio-section-kicker">01. About</p>
          <h2 className="portfolio-section-title">Hands-on engineering meets campus leadership</h2>

          <div className="portfolio-about-grid">
            <Tilt3D className="about-card-3d" intensity={6}>
              <p>
                I&apos;m <strong>K Raj Shekar</strong> (19, he/him), a second-year Computer Science
                &amp; Engineering student specialising in <strong>Artificial Intelligence &amp; Machine
                Learning</strong> at <strong>REVA University, Bengaluru</strong>.
              </p>
              <p>
                I learn by shipping real software and taking systems apart to understand how they
                work — spanning 3D career platforms (<strong>GYANOMIRAI</strong>), Smart India
                Hackathon OCR compliance pipelines (<strong>LEGALENS</strong>), and low-level C
                graphics and civic CLI tools.
              </p>
              <p>
                Outside code, I recently joined the{' '}
                <strong>PR &amp; Marketing Team at Google Developer Group (GDG) REVA</strong> in
                Bengaluru, building on 9 months of PR and sponsorship outreach with{' '}
                <strong>AWS Cloud Club REVA</strong>.
              </p>
            </Tilt3D>

            <div className="about-pillars-grid">
              {[
                {
                  title: 'Tactile 3D Web Engineering',
                  body: 'Designing responsive, 60fps pointer-reactive 3D React experiences backed by Supabase and Vercel.',
                },
                {
                  title: 'Applied AI & OCR Systems',
                  body: 'Integrating generative AI models and optical character recognition into practical Python applications.',
                },
                {
                  title: 'Systems & C Foundations',
                  body: 'Writing deterministic C algorithms, CLI schedulers, and browser-compiled WebAssembly modules.',
                },
                {
                  title: 'Marketing & Sponsorships',
                  body: 'Connecting student builders, technical sponsors, and campus communities through clear storytelling.',
                },
              ].map((pillar) => (
                <Tilt3D key={pillar.title} className="pillar-card-3d" intensity={8}>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                </Tilt3D>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="portfolio-section-wrap" data-world="skills">
          <div className="section-head-row">
            <div>
              <p className="portfolio-section-kicker">02. Skills</p>
              <h2 className="portfolio-section-title">Technical &amp; leadership stack</h2>
            </div>

            <div className="filter-tabs" role="group" aria-label="Filter skills by category">
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSkillFilter(cat)}
                  className={`filter-tab ${skillFilter === cat ? 'is-active' : ''}`}
                >
                  {cat === 'all' ? 'All Skills' : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="skills-grid-3d">
            {visibleSkills.map((skill, idx) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                category={skill.cat}
                context={skill.context}
                pct={skillScores[skill.name] ?? skill.base}
                delay={idx * 55}
              />
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="portfolio-section-wrap" data-world="experience">
          <p className="portfolio-section-kicker">03. Experience</p>
          <h2 className="portfolio-section-title">Community leadership &amp; PR</h2>

          <div className="portfolio-experience-grid">
            {EXPERIENCE_ITEMS.map((item) => (
              <Tilt3D
                key={item.id}
                className={`experience-card-3d ${item.current ? 'experience-card-current' : ''}`}
                intensity={6}
              >
                <div className="experience-meta">
                  <span>{item.status}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.location}</span>
                </div>
                <h3 className="experience-role">{item.role}</h3>
                <p className="experience-org">{item.organization}</p>
                <p className="experience-desc">{item.summary}</p>
                <p className="experience-tags">{item.highlights.join(' · ')}</p>
              </Tilt3D>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="portfolio-section-wrap" data-world="projects">
          <div className="section-head-row">
            <div>
              <p className="portfolio-section-kicker">04. Projects</p>
              <h2 className="portfolio-section-title">Featured builds &amp; repositories</h2>
            </div>

            <div className="filter-tabs" role="group" aria-label="Filter projects by category">
              {PROJECT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setProjectFilter(cat)}
                  className={`filter-tab ${projectFilter === cat ? 'is-active' : ''}`}
                >
                  {cat === 'all' ? 'All Projects' : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="portfolio-projects-grid">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onInspect={setSelectedProject}
              />
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="portfolio-section-wrap" data-world="education">
          <p className="portfolio-section-kicker">05. Education</p>
          <h2 className="portfolio-section-title">Academic background</h2>

          <div className="portfolio-edu-grid">
            {EDUCATION.map((item) => (
              <Tilt3D key={item.school} className="portfolio-edu-card" intensity={8}>
                <div className="edu-meta">
                  <span>{item.years}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.location}</span>
                </div>
                <h3 className="portfolio-edu-deg">{item.degree}</h3>
                <p className="portfolio-edu-school">{item.school}</p>
                <p className="portfolio-edu-detail">{item.detail}</p>
                {item.score && (
                  <div className="edu-score-row">
                    <Stars count={stars906} />
                    <span className="edu-score-val tabular-nums">{item.score / 10}% ICSE</span>
                  </div>
                )}
              </Tilt3D>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="portfolio-section-wrap" data-world="contact">
          <p className="portfolio-section-kicker">06. Contact</p>
          <h2 className="portfolio-section-title">Let&apos;s build something together</h2>
          <p className="portfolio-contact-sub">
            Open to internships, collaborative software builds, hackathons, and sponsorship
            outreach.
          </p>

          <div className="portfolio-contact-grid">
            {CONTACT_LINKS.map((item) => (
              <Tilt3D key={item.id} className="contact-card-3d" intensity={8}>
                <div className="contact-card-head">
                  <span className="contact-card-label">{item.label}</span>
                  {item.copyable && (
                    <button
                      type="button"
                      className="contact-copy-btn"
                      onClick={() => handleCopy(item.id, item.val)}
                      aria-label={`Copy ${item.label}`}
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check size={13} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                <a
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="contact-card-link"
                >
                  <span>{item.val}</span>
                  {item.href !== '#contact' && <ArrowUpRight size={15} aria-hidden="true" />}
                </a>
              </Tilt3D>
            ))}
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">
        <span>© 2026 K Raj Shekar · Bengaluru, India</span>
        <div className="portfolio-footer-links">
          <a href="#top">Top</a>
          <a href="#projects">Projects</a>
          <a href="https://github.com/rajshekarsachin9-svg" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/k-raj-shekar-a6b519352"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
