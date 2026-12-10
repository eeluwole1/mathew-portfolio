import type { Project } from "../../types/Project";

type Props = { p: Project };

const MAX_STACK_TAGS = 5;

export default function ProjectCard({ p }: Props) {
  const visibleStack = p.stack.slice(0, MAX_STACK_TAGS);
  const hiddenStackCount = p.stack.length - visibleStack.length;

  return (
    <article
      className="
        h-full bg-[#f6faff] border border-[#4A90E2]/15 rounded-2xl
        shadow-sm hover:shadow-md transition
        hover:-translate-y-0.5 will-change-transform overflow-hidden flex flex-col justify-between
      "
    >
      {p.image && (
        <img
          src={`${import.meta.env.BASE_URL}${p.image.src}`}
          alt={p.image.alt}
          width={720}
          height={450}
          loading="lazy"
          className="w-full aspect-[16/10] object-cover object-top border-b border-[#4A90E2]/15"
        />
      )}
      <div className="p-5 pb-0">
        {/* Title + status */}
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-[#0f2236]">{p.title}</h3>

          <span
            className={[
              "text-xs px-3 py-1 rounded-full border",
              p.status === "completed"
                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                : "bg-amber-50 text-amber-800 border-amber-200"
            ].join(" ")}
          >
            {p.status === "completed" ? "Completed" : "In Progress"}
          </span>
        </div>

        <p className="text-sm text-[#334155] mb-3">{p.tagline}</p>

        {/* tech chips */}
        <div className="flex flex-wrap gap-2 mb-4">
          {visibleStack.map((tech) => (
            <span
              key={tech}
              className="text-xs px-2 py-1 rounded-full
                         bg-[#eaf2fe] text-[#1f3b5b] border border-[#4A90E2]/25"
            >
              {tech}
            </span>
          ))}
          {hiddenStackCount > 0 && (
            <span
              className="text-xs px-2 py-1 rounded-full
                         bg-white text-[#1f3b5b]/70 border border-[#4A90E2]/25"
            >
              +{hiddenStackCount}
            </span>
          )}
        </div>

        {/* highlights */}
        {p.highlights && (
          <ul className="text-sm text-[#334155] space-y-1 list-disc list-inside">
            {p.highlights.slice(0, 3).map((point, i) => (
              <li key={i} className="line-clamp-2">{point}</li>
            ))}
          </ul>
        )}
      </div>

      {/* actions: live site first, then code */}
      <div className="p-5 pt-0">
        <div className="flex gap-2 mt-5">
        {p.links.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={[
              "flex-1 min-w-0 text-center rounded-xl text-sm font-medium py-2 px-2 whitespace-nowrap transition",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A90E2]",
              link.kind === "demo"
                ? "border border-[#4A90E2] text-[#1f3b5b] hover:bg-[#eaf2fe]"
                : "bg-[#2f6fb8] text-white hover:bg-[#245a96] shadow-[0_3px_10px_rgba(74,144,226,0.25)]"
            ].join(" ")}
          >
            {link.label}
          </a>
        ))}
        </div>
        {p.note && <p className="mt-3 text-xs text-[#475569]">{p.note}</p>}
      </div>
    </article>
  );
}
