import { CalendarDays, ScrollText } from "lucide-react";
import { patchNotes, tournamentCards } from "../data/site";

export const TournamentSection = () => {
  return (
    <section
      className="border-y border-ironwood bg-surface-container-lowest/80"
      id="tournaments"
    >
      <div className="mx-auto max-w-container-max px-gutter py-16 lg:px-margin-desktop lg:py-24">
        <div className="grid gap-gutter lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-label-caps uppercase text-aegis">Tournament Section</p>
            <h2 className="mt-3 font-display text-headline-lg font-black uppercase text-on-surface">
              The road to the Aegis is won before the throne falls.
            </h2>
          </div>
          <p className="text-body-lg text-on-surface-variant lg:col-span-7 lg:col-start-6">
            Read the tournament layer like a captain: opening drafts, Roshan control, smoke timing,
            ward discipline, and the late-game buyback math that turns a single fight into a title run.
          </p>
        </div>

        <div className="mt-margin-desktop grid gap-gutter md:grid-cols-3">
          {tournamentCards.map((card) => (
            <article
              className="border-2 border-ironwood bg-abyssal transition hover:border-aegis hover:shadow-aegis"
              key={card.title}
            >
              <div className="h-1 bg-berserker" />
              <div className="p-gutter">
                <div className="mb-8 flex items-center justify-between gap-3">
                  <p className="font-mono text-label-caps uppercase text-aegis">{card.eyebrow}</p>
                  <span className="border border-ironwood bg-tertiary/20 px-3 py-2 font-mono text-label-caps uppercase text-on-surface">
                    {card.metric}
                  </span>
                </div>
                <h3 className="font-display text-headline-md font-bold uppercase text-on-surface">
                  {card.title}
                </h3>
                <p className="mt-4 text-body-md text-on-surface-variant">{card.body}</p>
                <div className="mt-8 inline-flex items-center gap-2 border border-ironwood bg-surface-container px-3 py-2 font-mono text-label-caps uppercase text-on-surface-variant">
                  <CalendarDays size={14} />
                  {card.meta}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-gutter grid gap-gutter border border-ironwood bg-surface-container p-gutter shadow-ember lg:grid-cols-[320px_1fr]">
          <div>
            <p className="font-mono text-label-caps uppercase text-aegis">Patches & News</p>
            <h3 className="mt-3 font-display text-headline-md font-bold uppercase text-on-surface">
              Meta signals
            </h3>
          </div>
          <ul className="grid gap-3">
            {patchNotes.map((note) => (
              <li className="flex gap-3 text-body-md text-on-surface-variant" key={note}>
                <ScrollText className="mt-1 shrink-0 text-berserker" size={18} />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
