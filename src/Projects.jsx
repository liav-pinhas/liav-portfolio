import { Plus, Zap } from "lucide-react";

// Same design tokens as Hero.jsx / CV.jsx.
// Each project is one entry in PROJECTS below. To add a project, copy an
// entry and change its text. The dashed "coming soon" tile stays at the end
// as a placeholder for the next one.

const PROJECTS = [
  {
    title: "Flyback DCM Converter Design",
    spec: "380 V → 12 V · 20–50 W",
    context: "Switching Converters course · Ariel University · 2026",
    status: "In progress",
    summary:
      "An isolated flyback converter in discontinuous conduction mode. I calculated the duty cycle, turns ratio, magnetizing inductance and clamp from first principles, then built and verified the circuit in PSIM.",
    metrics: [
      { value: "12.03 V", label: "Output (12 V spec)" },
      { value: "≈93%", label: "Efficiency" },
      { value: "20–50 W", label: "Load range" },
    ],
    highlights: [
      "Verified the design with a real diode model and measured the loss in each component",
      "Compared DCM, boundary and CCM operation, and checked a soft-start with no overshoot",
      "Closed the loop with a PI controller that holds 11.97–11.99 V from 20 W to 50 W",
    ],
    tags: ["PSIM", "Power Electronics", "Flyback / DCM", "PI Control"],
  },
];

function Tag({ children }) {
  return (
    <span className="inline-flex items-center whitespace-nowrap rounded-full border border-[rgba(91,157,255,0.35)] bg-[rgba(91,157,255,0.08)] px-3 py-1 font-mono text-[0.72rem] text-[#5b9dff]">
      {children}
    </span>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="flex flex-col gap-5 rounded-[1.25rem] border border-white/[0.09] bg-white/[0.045] p-6 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-white/[0.16] sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.09] bg-[rgba(91,157,255,0.1)]">
            <Zap className="h-5 w-5 text-[#5b9dff]" />
          </span>
          <div className="flex flex-col">
            <h3 className="text-[1.2rem] font-bold tracking-tight text-[#edf1f6]">{project.title}</h3>
            <span className="font-mono text-[0.8rem] text-[#5b9dff]">{project.spec}</span>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[rgba(52,211,153,0.3)] bg-[rgba(52,211,153,0.08)] px-3 py-1 text-[0.72rem] font-medium text-[#34d399]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#34d399]" />
          {project.status}
        </span>
      </div>

      <span className="text-[0.8rem] uppercase tracking-wide text-[#8190a5]">{project.context}</span>

      <p className="text-[0.98rem] leading-[1.7] text-[#93a0b3]">{project.summary}</p>

      <div className="grid grid-cols-3 gap-3">
        {project.metrics.map((m) => (
          <div key={m.label} className="flex flex-col gap-1 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
            <span className="bg-gradient-to-br from-[#5b9dff] to-[#34d399] bg-clip-text text-[clamp(1rem,3.6vw,1.35rem)] font-extrabold tracking-tight text-transparent [font-variant-numeric:tabular-nums]">
              {m.value}
            </span>
            <span className="text-[0.7rem] uppercase tracking-wide text-[#8190a5]">{m.label}</span>
          </div>
        ))}
      </div>

      <ul className="flex flex-col gap-2.5">
        {project.highlights.map((h) => (
          <li key={h} className="flex gap-2.5 text-[0.92rem] leading-[1.6] text-[#c4ccd8]">
            <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#34d399]" />
            {h}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2 pt-1">
        {project.tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 pb-20 pt-16 sm:pb-32 sm:pt-28">
      <div className="mx-auto flex max-w-4xl flex-col gap-12">
        <div className="flex max-w-xl flex-col items-start gap-3.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.045] px-3.5 py-1.5 font-mono text-[0.78rem] tracking-wide text-[#5b9dff] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34d399] shadow-[0_0_8px_#34d399]" />
            PROJECTS
          </span>
          <h2 className="text-balance text-[clamp(1.8rem,4vw,2.6rem)] font-extrabold tracking-tight">
            Selected Work
          </h2>
          <p className="text-[1.05rem] leading-[1.7] text-[#93a0b3]">
            Engineering projects I've designed, simulated and documented.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}

          <div className="flex flex-col items-center justify-center gap-2.5 rounded-[1.25rem] border border-dashed border-white/[0.09] px-8 py-10 text-center text-[#8190a5]">
            <Plus className="h-6 w-6 text-[#5b9dff] opacity-70" />
            <span className="text-[0.98rem] font-semibold text-[#edf1f6]">More Projects Coming Soon</span>
          </div>
        </div>
      </div>
    </section>
  );
}
