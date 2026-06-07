import { navItems } from "../data/site";

export const Footer = () => {
  return (
    <footer className="bg-basement">
      <div className="mx-auto grid max-w-container-max gap-gutter px-gutter py-10 lg:grid-cols-[1fr_auto] lg:px-margin-desktop">
        <div>
          <p className="font-display text-headline-md font-black uppercase text-on-surface">Ancient Hub</p>
          <p className="mt-2 max-w-xl text-body-md text-on-surface-variant">
            Heroes, tournaments, patches, and the pressure points that decide Dota 2 matches.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-4">
          {navItems.map((item) => (
            <a className="font-mono text-label-caps uppercase text-on-surface-variant hover:text-aegis" href={`#${item.toLowerCase()}`} key={item}>
              {item}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
};
