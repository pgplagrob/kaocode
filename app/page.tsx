import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SiteNavigation } from "@/components/site-navigation";
import { ScrollEffects } from "@/components/scroll-effects";
import { TypedRole } from "@/components/typed-role";

const stack = ["NEXT.JS", "REACT", "TYPESCRIPT", "NODE.JS", "EXPRESS", "BUN", "MYSQL", "PRISMA", "TAILWIND CSS"];
const capabilities = [
  { number: "01", title: <>Frontend<br />systems</>, description: "Responsive interfaces with React, Next.js, shadcn/ui and Tailwind CSS." },
  { number: "02", title: <>Backend<br />foundations</>, description: "APIs and application logic powered by Node.js, Express and Bun." },
  { number: "03", title: <>Connected<br />data</>, description: "Practical MySQL and Prisma data layers shaped around the product." },
];
const projects = [
  {
    number: "01", category: "FULL-STACK PLATFORM", visual: "excel" as const,
    name: <>Excel Data<br /><em>Standardization</em><br />&amp; Validation</>,
    description: "Transforms varied asset spreadsheets into organization-standard workbooks. It detects structures, maps columns, validates data and lets users correct issues before export.",
    highlights: ["Automatic worksheet detection and safe column mapping", "In-app correction without changing the source file", "Versioned Excel templates with rollback support"],
    technologies: "NEXT.JS 16 · REACT 19 · TYPESCRIPT · PYTHON · EXCELJS · OPENPYXL",
    source: "https://github.com/pgplagrob/excel-converter",
  },
  {
    number: "02", category: "OPERATIONS ERP", visual: "erp" as const,
    name: <>Pocky ERP<br /><em>Workforce &amp;</em><br />Contracts</>,
    description: "A multi-role platform that brings employee onboarding, attendance, replacement staffing, client contracts and payroll into one connected system.",
    highlights: ["Role-based workspaces with OTP-secured authentication", "Attendance, absence and replacement staffing workflows", "Contract, payroll and employee document management"],
    technologies: "NEXT.JS 16 · TYPESCRIPT · BUN · ELYSIA · PRISMA · MYSQL · PYTHON OCR",
    source: null,
  },
];
const manifesto = "I build complete web products — from the first click to the database.".split(" ");

function ProjectVisual({ kind, number }: { kind: "excel" | "erp"; number: string }) {
  return <div className={`project-visual ${kind === "excel" ? "visual-green" : "visual-blue"} relative flex items-center justify-center overflow-hidden`}>
    <div className="project-index">{number}</div>
    {kind === "excel" ? <div className="browser-frame">
      <div className="browser-bar"><i /><i /><i /><span>excel-converter / review</span></div>
      <Image src="/assets/excel-platform.png" alt="Excel standardization platform review overview" width={1200} height={720} sizes="(max-width: 900px) 80vw, 40vw" />
    </div> : <div className="erp-window">
      <div className="erp-top"><span>POCKY / OPERATIONS</span><b>CONNECTED</b></div>
      <div className="erp-grid">
        <div><small>PEOPLE</small><strong>Employee<br />operations</strong></div>
        <div><small>TIME</small><strong>Attendance<br />&amp; coverage</strong></div>
        <div><small>CONTRACTS</small><strong>Client<br />contracts</strong></div>
        <div><small>PAYROLL</small><strong>Payroll<br />workflows</strong></div>
      </div>
    </div>}
    <div className="project-stamp">{kind === "excel" ? <>67 TESTS<br />PASSING</> : <>PRIVATE<br />SYSTEM</>}</div>
  </div>;
}

export default function Home() {
  return <>
    <ScrollEffects />
    <div className="progress" aria-hidden="true"><span /></div>
    <SiteNavigation />
    <main>
      <section className="hero relative grid min-h-svh items-center" id="home">
        <div className="hero-copy reveal">
          <div className="social-row flex items-center" aria-label="Contact links">
            <a href="https://github.com/pgplagrob" target="_blank" rel="noopener noreferrer" aria-label="GitHub">GH</a>
            <a href="mailto:pgplagrob@gmail.com" aria-label="Email">EM</a>
          </div>
          <p className="eyebrow">FULL-STACK DEVELOPER · 2026</p>
          <h1>Hi, I’m <em>Weraphat.</em></h1>
          <TypedRole />
          <Button asChild size="lg" className="pill dark h-auto rounded-full px-6 py-4 text-[10px] tracking-[.14em] hover:bg-zinc-800">
            <a href="#work">EXPLORE WORK <ArrowDownRight className="size-4" aria-hidden="true" /></a>
          </Button>
        </div>
        <div className="portrait-wrap reveal delay-1">
          <div className="portrait-card relative overflow-hidden">
            <span className="code-art" aria-hidden="true">&lt;/&gt;</span>
            <Image src="/assets/weraphat-portrait.jpg" alt="Portrait of Weraphat Pankab" fill priority sizes="(max-width: 900px) 88vw, 490px" className="object-cover grayscale" />
            <div className="portrait-status"><strong>@WERAPHAT</strong><span>Open to thoughtful collaborations</span><i aria-hidden="true" /></div>
          </div>
          <div className="orbit-label">DESIGN · DEVELOP · DELIVER ·</div>
        </div>
        <a className="scroll-cue" href="#about"><span />SCROLL DOWN</a>
      </section>

      <section className="manifesto" id="about">
        <p className="section-tag reveal">01 / ABOUT</p>
        <h2 className="word-reveal" aria-label="I build complete web products — from the first click to the database.">
          {manifesto.map((word, index) => <span key={index}>{word}{index < manifesto.length - 1 ? " " : ""}</span>)}
        </h2>
        <div className="about-notes reveal">
          <p>I’m Weraphat, a full-stack developer who connects clean interfaces, solid application logic and practical data systems.</p>
          <p>My work spans frontend, backend and data layers—so every experience stays coherent from concept through production.</p>
        </div>
      </section>

      <section className="marquee" aria-label="Technology stack"><div className="marquee-track">
        {[0, 1].map(repeat => <span key={repeat} aria-hidden={repeat === 1}>{stack.join(" ✦ ")} ✦</span>)}
      </div></section>

      <section className="capabilities">
        <p className="section-tag reveal">02 / CAPABILITIES</p>
        <div className="cap-grid grid">{capabilities.map((capability, index) => <article key={capability.number} className={`cap reveal ${index ? `delay-${index}` : ""}`}>
          <span>{capability.number}</span><h3>{capability.title}</h3><p>{capability.description}</p>
        </article>)}</div>
      </section>

      <section className="work" id="work">
        <div className="work-heading reveal">
          <p className="section-tag">03 / SELECTED WORK</p>
          <h2>Systems built<br />for <em>real operations.</em></h2>
          <p>Two ongoing full-stack products designed around complex workflows, useful automation and maintainable systems.</p>
        </div>
        {projects.map((project, index) => <article key={project.number} className={`project reveal ${project.visual === "excel" ? `grid ${index ? "project-reverse" : ""}` : "project-single"}`}>
          {project.visual === "excel" && <ProjectVisual kind={project.visual} number={project.number} />}
          <div className="project-info">
            <div className="meta flex flex-wrap items-center">
              <Badge variant="outline" className="border-white/20 bg-transparent px-3 py-1.5 font-mono text-[9px] tracking-widest text-zinc-400">{project.category}</Badge>
              <span>IN DEVELOPMENT</span>
            </div>
            <h3>{project.name}</h3><p>{project.description}</p>
            <ol>{project.highlights.map((highlight, i) => <li key={highlight}><b>{String(i + 1).padStart(2, "0")}</b>{highlight}</li>)}</ol>
            <div className="tags">{project.technologies}</div>
            {project.source && <a className="text-link" href={project.source} target="_blank" rel="noopener noreferrer">VIEW SOURCE <ArrowUpRight className="size-4" aria-hidden="true" /></a>}
          </div>
        </article>)}
      </section>

      <section className="contact" id="contact">
        <div className="contact-top reveal"><p className="section-tag">04 / GET IN TOUCH</p><p>Have an idea worth building?</p></div>
        <h2 className="reveal">LET’S<br /><em>WORK</em><br />TOGETHER</h2>
        <div className="contact-bottom reveal">
          <a href="mailto:pgplagrob@gmail.com">PGPLAGROB@GMAIL.COM <ArrowUpRight className="inline size-4" aria-hidden="true" /></a>
          <a href="https://github.com/pgplagrob" target="_blank" rel="noopener noreferrer">GITHUB <ArrowUpRight className="inline size-4" aria-hidden="true" /></a>
        </div>
        <footer><span>© 2026 WERAPHAT PANKAB</span><a href="#home">BACK TO TOP ↑</a></footer>
      </section>
    </main>
  </>;
}
