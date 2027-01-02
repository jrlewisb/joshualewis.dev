import type { Project } from "@/api/contract";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Hero } from "./components/Hero";
import { OpenSource } from "./components/OpenSource";
import { Projects } from "./components/Projects";
import { BitStrip } from "./components/BitStrip";
import { site } from "@/site";
import { about } from "@content/about";

export function Landing({ projects }: { projects: Project[] }) {
  return (
    <>
      <Hero />
      <About />
      <BitStrip text={`${site.name}. ${about.lead}`} accent={site.name.split(" ")[0]} />
      <Projects projects={projects} />
      <OpenSource />
      <Contact />
    </>
  );
}
