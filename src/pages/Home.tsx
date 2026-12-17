import { Hero } from '../sections/Hero';
import { Highlights } from '../sections/Highlights';
import { About } from '../sections/About';
import { Education } from '../sections/Education';
import { SelectedWork } from '../sections/SelectedWork';
import { Expertise } from '../sections/Expertise';
import { Experience } from '../sections/Experience';
import { ResearchInterests } from '../sections/ResearchInterests';
import { Contact } from '../sections/Contact';

export function Home() {
  return (
    <>
      <div className="flex min-h-[calc(100svh-3.5rem)] flex-col">
        <Hero />
        <Highlights />
      </div>
      <About />
      <Education />
      <SelectedWork />
      <Expertise />
      <Experience />
      <div className="flex min-h-[calc(100svh-8.5rem)] flex-col">
        <ResearchInterests />
        <Contact />
      </div>
    </>
  );
}
