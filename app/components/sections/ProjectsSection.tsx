import EntryMarker from "../ui/EntryMarker";

const projects = [
  {
    id: 1,
    name: "Beacon",
    subtitle: "Policy search for the Ministry of Education",
    desc: "Beacon searches, compares and audits 1,000+ verified government policy documents. Caching and indexing reduced query latency by 35%.",
    tech: ["FastAPI", "React", "LangChain", "LangGraph", "PostgreSQL"],
    github: "https://github.com/7parth/beacon-2.git",
    live: null,
  },
  {
    id: 2,
    name: "PathGenie",
    subtitle: "Personalized learning paths",
    desc: "PathGenie builds learning paths from structured topic breakdowns. A FastAPI service analyzes resumes and scores them for applicant tracking systems using MongoDB Atlas Vector Database.",
    tech: ["MERN", "LangGraph", "Python", "FastAPI", "MongoDB"],
    github: "https://github.com/7parth/PathGenie",
    live: null,
  },
  {
    id: 3,
    name: "CiteMind",
    subtitle: "Research answers with citations",
    desc: "CiteMind combines search results with reciprocal rank fusion and reranks passages with a cross-encoder. NVIDIA NIM generates answers with citations, and Ragas evaluates them.",
    tech: ["FastAPI", "LangChain", "Next.js", "pgvector", "Supabase"],
    github: "https://github.com/7parth/CiteMind",
    live: null,
  },
  {
    id: 4,
    name: "FitGenius",
    subtitle: "Workouts and live form feedback",
    desc: "FitGenius adjusts workouts to training history, equipment and recovery. MediaPipe counts reps and checks form in the browser, so camera footage stays on the device.",
    tech: ["React", "FastAPI", "MediaPipe", "scikit-learn", "PostgreSQL"],
    github: "https://github.com/7parth/FitGenius",
    live: null,
  },
  {
    id: 5,
    name: "MealMate AI",
    subtitle: "Voice ordering in English, Hindi and Marathi",
    desc: "Students can browse menus and campus meal plans by voice. MealMate checks what it heard against the menu to catch misheard dish names before confirming a demo order.",
    tech: ["FastAPI", "LangGraph", "Web Speech API", "PostgreSQL", "pgvector"],
    github: "https://github.com/7parth/mealMate",
    live: null,
  },
  {
    id: 6,
    name: "ML-SageMaker",
    subtitle: "Matching business records across datasets",
    desc: "A single business can appear under different names or addresses. This pipeline scores possible matches across three datasets with XGBoost, using a threshold tuned for precision.",
    tech: ["Python", "Amazon SageMaker", "XGBoost", "Jupyter"],
    github: "https://github.com/7parth/ML-sagemaker",
    live: null,
  },
] as const;

const sourceLink = "inline-flex min-h-11 min-w-11 items-center justify-center gap-1 px-1 text-sm text-icy-cyan underline underline-offset-4 decoration-current/50 hover:text-frost-white active:text-muted-gold";

export default function ProjectsSection() {
  return (
    <ul className="divide-y divide-faded-bronze/40">
      {projects.map((project) => (
        <li key={project.id} className="py-4 first:pt-0 last:pb-0">
          <div className="flex flex-wrap items-center justify-between gap-x-2">
            <h3 className="flex items-center font-[family-name:var(--font-cinzel)] text-base lg:text-lg font-semibold text-muted-gold engraved-text">
              <EntryMarker />
              {project.name}
            </h3>
            <div className="flex gap-2">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.name} on GitHub`}
                className={sourceLink}
              >
                GitHub
              </a>
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Live demo of ${project.name}`}
                  className={sourceLink}
                >
                  Live demo
                </a>
              )}
            </div>
          </div>
          <p className="text-sm font-medium text-frost-white">{project.subtitle}</p>
          <p className="mt-1 max-w-[76ch] text-sm leading-relaxed text-on-surface">
            {project.desc}
          </p>
          <p className="mt-2 text-[0.8125rem] leading-relaxed text-on-surface-variant">
            {project.tech.join(", ")}
          </p>
        </li>
      ))}
    </ul>
  );
}
