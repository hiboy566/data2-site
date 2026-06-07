import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Layout } from "./components/Layout";
import { TournamentSection } from "./components/TournamentSection";

export const App = () => {
  return (
    <Layout>
      <Hero />
      <TournamentSection />
      <Footer />
    </Layout>
  );
};
