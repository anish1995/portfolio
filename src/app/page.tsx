import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Stats } from "@/components/Stats";
import { portfolio } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <Header name={portfolio.name} navLinks={portfolio.navLinks} />
      <main className="relative">
        <Hero
          name={portfolio.name}
          title={portfolio.title}
          tagline={portfolio.tagline}
          location={portfolio.location}
          socialLinks={portfolio.socialLinks}
          skills={portfolio.skills}
        />
        <Stats stats={portfolio.stats} />
        <About paragraphs={portfolio.about} />
        <Skills skills={portfolio.skills} />
        <Projects projects={portfolio.projects} />
        <Experience experience={portfolio.experience} />
        <Contact
          email={portfolio.email}
          phone={portfolio.phone}
          location={portfolio.location}
          socialMedia={portfolio.socialMedia}
          contact={portfolio.contact}
          currentRole={portfolio.experience[0]}
        />
      </main>
      <Footer name={portfolio.name} />
    </>
  );
}
