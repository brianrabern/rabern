import { AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import { SiGooglescholar } from "react-icons/si";
import { Link } from "react-router-dom";
import bdr21a from "./bdr21a.jpeg";
import ActivityPanel from "../components/ActivityPanel.jsx";

export default function Home() {
  return (
    <main className="pb-12" lang="en">
      <div className="text-left pt-2 pb-6">
        <h1 className="font-mono text-2xl uppercase tracking-[0.1em] mb-0 text-primary">
          Brian Rabern
        </h1>
      </div>

      <div className="console-panel overflow-hidden max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-[11rem_minmax(0,1fr)]">
          <aside className="flex flex-row md:flex-col border-b md:border-b-0 md:border-r border-base-300 bg-base-200/25 shrink-0">
            <img
              src={bdr21a}
              alt="Brian Rabern"
              className="h-44 w-44 shrink-0 object-cover object-top md:h-auto md:w-full md:aspect-square"
            />
            <div className="flex flex-1 flex-row flex-wrap items-center justify-center gap-5 border-l border-base-300 px-4 py-3 text-2xl text-base-content/55 md:border-l-0 md:border-t md:px-3 md:py-3">
              <a
                href="https://github.com/brianrabern"
                className="hover:text-secondary focus:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded"
                aria-label="GitHub"
              >
                <AiFillGithub />
              </a>
              <a
                href="https://linkedin.com/in/brian-rabern"
                className="hover:text-primary focus:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded"
                aria-label="LinkedIn"
              >
                <AiFillLinkedin />
              </a>
              <a
                href="https://scholar.google.com/citations?user=vzRA2EMAAAAJ&hl=en"
                className="hover:text-success focus:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded"
                aria-label="Google Scholar"
              >
                <SiGooglescholar />
              </a>
              <a
                href="https://philpeople.org/profiles/brian-rabern"
                className="hover:text-primary focus:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded"
                aria-label="PhilPeople"
                title="PhilPeople"
              >
                <svg
                height="1em"
                viewBox="0 0 512 512"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
                
                aria-hidden="true"
              >
                <path
                  d="m281.1554 248.03682a68.31745 68.310912 0 0 0 28.96139-16.22382c19.80361-17.99355 29.70388-41.9537 29.70388-71.87698a117.70966 117.69839 0 0 0 -8.65195-45.64664 84.382038 84.373965 0 0 0 -24.70979-33.82228 78.394491 78.386985 0 0 0 -33.56475-16.467103h-67.72504v188.417963h29.70392c20.03854.0128 35.46585-1.44813 46.28279-4.3807zm68.33935-184.017582a104.474 104.464 0 0 1 20.68219 12.529589c28.71464 21.830411 43.07125 50.943873 43.07125 87.340863 0 37.00339-14.56143 64.09299-43.68424 81.27056-15.16131 8.89745-33.55994 14.25597-55.19425 16.07509-6.8808.60638-23.45971.90869-49.73588.90869h-59.40908v108.87378c0 20.61764 1.1634 35.93281 3.48982 45.9441a51.32811 51.323197 0 0 0 12.88432 24.70742 53.281079 53.275981 0 0 0 7.33363 6.3298h219.06749v-383.979892h-98.5057zm-220.75727 20.419027a49.650794 49.646039 0 0 0 -20.01319-18.043397 55.334247 55.328956 0 0 0 -5.73664-2.376053h-38.987647v383.981185h51.054657a53.251111 53.246016 0 0 0 7.33363-6.32981 49.087893 49.083199 0 0 0 12.99502-24.55993c2.22754-9.90063 3.34109-25.26388 3.34109-46.09289v-223.50113a269.16148 269.13573 0 0 0 -2.28355-40.1888 62.108937 62.102992 0 0 0 -7.70292-22.889594z"
                  strokeWidth=".067527"
                  fill="currentColor"
                />
              </svg>
              </a>
            </div>
          </aside>
          <div className="min-w-0 p-4 sm:p-6">
            <p className="font-sans text-sm sm:text-base leading-relaxed text-base-content/65 m-0 text-justify hyphens-auto">
              I'm a philosopher of language and logic. I took my PhD at the
              Australian National University, supervised by David Chalmers,
              and spent a decade at the University of Edinburgh, most recently
              as{" "}
              <a
                className="text-primary hover:underline focus:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded"
                href="https://en.wikipedia.org/wiki/Reader_(academic_rank)"
              >
                Reader
              </a>{" "}
              in Philosophy. I'm the author of more than 40 research articles
              and chapters and co-editor of{" "}
              <a className="text-primary hover:underline focus:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded" href="https://global.oup.com/academic/product/the-science-of-meaning-9780198739548">
                <em>The Science of Meaning</em>
              </a>{" "}
              (Oxford University Press, 2018). My{" "}
              <Link className="text-primary hover:underline focus:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded" to="/research">
                current research
              </Link>{" "}
              brings formal semantics, logic, and decision theory to AI
              systems, and I also build AI systems as a software engineer. I'm
              slowly working on a book about my favorite puzzles and paradoxes.
              I'm based in Bend, Oregon, and when not in front of a computer
              I'm usually out in the mountains, rivers, and lakes.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-left">
              <Link
                to="/cv"
                aria-label="CV"
                className="font-mono text-[11px] normal-case tracking-normal px-3 py-2 rounded border border-base-300 text-base-content/80 hover:border-primary/50 hover:text-primary focus:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              >
                cv
              </Link>
              <Link
                to="/resume"
                aria-label="Resume"
                className="font-mono text-[11px] normal-case tracking-normal px-3 py-2 rounded border border-base-300 text-base-content/80 hover:border-secondary/50 hover:text-secondary focus:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              >
                resume
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 max-w-7xl">
        <ActivityPanel />
      </div>
    </main>
  );
}
