import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { Skills } from "@/components/Skills";
import { Stats } from "@/components/Stats";
import { WhyWorkWithMe } from "@/components/WhyWorkWithMe";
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
        <WhyWorkWithMe valueProposition={portfolio.valueProposition} />
        <Skills skills={portfolio.skills} />
        <Services services={portfolio.services} />
        <Process process={portfolio.process} />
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
