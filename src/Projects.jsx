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
    schematic: true,
  },
];

// Simplified Flyback schematic (primary with RCD clamp and switch Q1,
// isolated secondary with diode D1, output capacitor and load).
function FlybackSchematic() {
  const coil = (x, sweep) =>
    `M${x} 40` + ` a6.25 6.25 0 0 ${sweep} 0 12.5`.repeat(4);
  return (
    <svg
      viewBox="0 0 320 145"
      role="img"
      aria-label="Simplified flyback converter schematic"
      className="h-auto w-full"
      fill="none"
      stroke="#5b9dff"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* input source and primary rails */}
      <circle cx="20" cy="79" r="10" />
      <path d="M20 69V30H110M20 89V128H110" />
      {/* RCD clamp */}
      <path d="M110 100H70V88M70 80V66M60 66H80M60 34H80M70 34V30" />
      <path d="M64 88H76L70 80Z" fill="#5b9dff" />
      <path d="M64 80H76" />
      <path d="M60 66V60l-4-2 8-4-8-4 8-4-4-2V34" />
      <path d="M80 66V52M74 52H86M74 48H86M80 48V34" />
      {/* primary winding, transformer core, secondary winding */}
      <path d="M110 30V40" />
      <path d={coil(110, 1)} stroke="#34d399" />
      <path d="M110 90V106H104M104 118H110V128" />
      <path d="M104 102V122M100 104V120M92 112H100" />
      <path d="M128 38V92M132 38V92" stroke="#93a0b3" />
      <path d={coil(150, 0)} stroke="#34d399" />
      <path d="M150 90V128H275" />
      <circle cx="118" cy="40" r="2" fill="#34d399" stroke="none" />
      <circle cx="142" cy="90" r="2" fill="#34d399" stroke="none" />
      {/* output diode, capacitor and load */}
      <path d="M150 30V40" />
      <path d="M150 30H178M190 30H275" />
      <path d="M178 24V36L190 30Z" fill="#5b9dff" />
      <path d="M190 24V36" />
      <path d="M225 30V74M215 74H235M215 80H235M225 80V128" />
      <path d="M275 30V55l-5 2.5 10 5-10 5 10 5-10 5 10 5-10 5 5 2.5V128" />
      <g fill="#8190a5" stroke="none" fontFamily="ui-monospace, monospace" fontSize="9">
        <text x="16" y="82" fontSize="8">+</text>
        <text x="34" y="96">380 V</text>
        <text x="70" y="20" textAnchor="middle">clamp</text>
        <text x="90" y="125" textAnchor="end">Q1</text>
        <text x="184" y="18" textAnchor="middle">D1</text>
        <text x="240" y="70">Cout</text>
        <text x="284" y="76">Load</text>
        <text x="284" y="88" fill="#34d399">12 V</text>
      </g>
    </svg>
  );
}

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

      {project.schematic && (
        <div className="rounded-xl border border-white/[0.07] bg-[#0a0d12]/60 p-4">
          <FlybackSchematic />
        </div>
      )}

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
