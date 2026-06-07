import { Shield, Sword } from "lucide-react";
import type { ReactNode } from "react";
import { navItems } from "../data/site";
import { cn } from "../lib/cn";

type LayoutProps = {
  children: ReactNode;
};

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-war-gradient text-on-background">
      <header className="sticky top-0 z-30 border-b border-ironwood/70 bg-basement/80 backdrop-blur">
        <div className="mx-auto flex max-w-container-max items-center justify-between px-gutter py-4 lg:px-margin-desktop">
          <a className="flex items-center gap-3 font-display text-headline-md font-black uppercase text-on-surface" href="#">
            <span className="grid size-10 place-items-center border border-aegis bg-abyssal text-aegis shadow-aegis-soft">
              <Shield size={20} />
            </span>
            Ancient Hub
          </a>

          <nav className="hidden items-center gap-gutter md:flex">
            {navItems.map((item) => (
              <a
                className="font-mono text-label-caps uppercase text-on-surface-variant transition hover:text-aegis"
                href={`#${item.toLowerCase()}`}
                key={item}
              >
                {item}
              </a>
            ))}
          </nav>

          <a
            className={cn(
              "hidden items-center gap-2 border border-berserker bg-berserker px-4 py-3 font-display text-label-caps font-bold uppercase text-on-surface transition",
              "hover:border-aegis hover:bg-ember-gradient hover:text-basement hover:shadow-aegis sm:flex",
            )}
            href="#tournaments"
          >
            <Sword size={16} />
            Watch Matches
          </a>
        </div>
      </header>

      <main>{children}</main>
    </div>
  );
};
