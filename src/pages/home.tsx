import { About } from "./sections/about";
import { Contact } from "./sections/contact";
import { Education } from "./sections/education";
import { Experience } from "./sections/experience";
import { GitHubActivity } from "./sections/github";
import { Projects } from "./sections/projects";
import { Stack } from "./sections/stack";

export const Home = () => {
  return (
    <div className="flex flex-col">
      <About />

      <Experience />

      <Projects />

      <Stack />

      <Education />

      <GitHubActivity />

      <Contact />
    </div>
  );
};
