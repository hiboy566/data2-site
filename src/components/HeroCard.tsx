import { ChevronRight } from "lucide-react";
import { featuredHeroes } from "../data/site";
import { cn } from "../lib/cn";

type HeroCardProps = {
  className?: string;
};

export const HeroCard = ({ className }: HeroCardProps) => {
  return (
    <aside
      className={cn(
        "border-2 border-ironwood bg-abyssal shadow-ember transition hover:shadow-aegis",
        className,
      )}
    >
      <div className="h-1 bg-berserker" />
      <div className="p-gutter">
        <div className="mb-gutter flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-label-caps uppercase text-aegis">Featured Heroes</p>
            <h2 className="mt-2 font-display text-headline-lg font-black uppercase text-on-surface">
              Draft Board
            </h2>
          </div>
          <span className="border border-ironwood bg-surface-container px-3 py-2 font-mono text-label-caps uppercase text-on-surface-variant">
            Live Pool
          </span>
        </div>

        <div className="grid gap-4">
          {featuredHeroes.map((hero) => (
            <article
              className="group grid grid-cols-[112px_1fr] overflow-hidden border border-ironwood bg-surface-container-low transition hover:border-aegis hover:shadow-aegis sm:grid-cols-[156px_1fr]"
              key={hero.name}
            >
              <div className="relative min-h-36 bg-basement">
                <img
                  alt={hero.name}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                  src={hero.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-abyssal via-transparent to-transparent" />
              </div>

              <div className="flex min-w-0 flex-col justify-between p-4">
                <div>
                  <p className="font-mono text-label-caps uppercase text-tertiary">{hero.attribute}</p>
                  <h3 className="mt-1 font-display text-headline-md font-bold uppercase text-on-surface">
                    {hero.name}
                  </h3>
                  <p className="mt-1 text-body-md text-on-surface-variant">{hero.role}</p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {hero.tags.map((tag) => (
                    <span
                      className="border border-ironwood bg-tertiary/20 px-2 py-1 font-mono text-label-caps uppercase text-on-surface"
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <a
          className="mt-gutter inline-flex items-center gap-2 border border-ironwood px-4 py-3 font-display text-label-caps font-bold uppercase text-on-surface transition hover:border-aegis hover:text-aegis"
          href="#heroes"
        >
          Open Hero Gallery
          <ChevronRight size={16} />
        </a>
      </div>
    </aside>
  );
};
