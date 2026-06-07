import { Play, Trophy } from "lucide-react";
import { heroStats } from "../data/site";
import { HeroCard } from "./HeroCard";

export const Hero = () => {
  return (
    <section className="mx-auto grid max-w-container-max gap-margin-desktop px-gutter py-16 lg:grid-cols-12 lg:px-margin-desktop lg:py-24">
      <div className="flex flex-col justify-center lg:col-span-7">
        <p className="font-mono text-label-caps uppercase text-aegis">Welcome to the Ancients</p>
        <h1 className="mt-4 max-w-4xl font-display text-[48px] font-black uppercase leading-[56px] text-on-surface md:text-display-hero">
          Every draft has a cost. Every fight decides the map.
        </h1>
        <p className="mt-gutter max-w-2xl text-body-lg text-on-surface-variant">
          Dota 2 is a competitive arena of heroes, items, timing, and teamfight execution. Enter
          the Ancient Hub for tournament watchlines, hero reads, and patch-aware strategy.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            className="inline-flex items-center justify-center gap-2 border border-berserker bg-berserker px-6 py-4 font-display text-label-caps font-bold uppercase text-on-surface transition hover:border-aegis hover:bg-ember-gradient hover:text-basement hover:shadow-aegis"
            href="#tournaments"
          >
            <Play size={16} />
            Follow The International
          </a>
          <a
            className="inline-flex items-center justify-center gap-2 border border-ironwood bg-abyssal px-6 py-4 font-display text-label-caps font-bold uppercase text-on-surface transition hover:border-aegis hover:text-aegis hover:shadow-aegis"
            href="#heroes"
          >
            <Trophy size={16} />
            Study Hero Pools
          </a>
        </div>

        <dl className="mt-margin-desktop grid gap-3 sm:grid-cols-3">
          {heroStats.map((stat) => (
            <div className="border border-ironwood bg-surface-container-low p-4 shadow-ember" key={stat.label}>
              <dt className="font-mono text-label-caps uppercase text-on-surface-variant">{stat.label}</dt>
              <dd className="mt-2 font-display text-headline-md font-bold uppercase text-on-surface">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <HeroCard className="lg:col-span-5" />
    </section>
  );
};
