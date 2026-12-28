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
                className="font-mono text-[11px] tracking-wider hover:text-primary focus:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded"
                aria-label="PhilPeople"
                title="PhilPeople"
              >
                phil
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
              in Philosophy, where I co-founded the meaning science group. I'm
              the author of more than 40 papers and chapters, co-editor (with
              Derek Ball) of{" "}
              <a
                className="text-primary hover:underline focus:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded"
                href="https://philpapers.org/rec/BALTSO-32"
              >
                <em>The Science of Meaning</em>
              </a>{" "}
              (Oxford University Press, 2018), and co-author (with Ned Hall and
              Wolfgang Schwarz) of the Stanford Encyclopedia of Philosophy entry{" "}
              <a
                className="text-primary hover:underline focus:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded"
                href="https://plato.stanford.edu/entries/lewis-metaphysics/"
              >
                "David Lewis's Metaphysics"
              </a>
              .
            </p>
            <p className="font-sans text-sm sm:text-base leading-relaxed text-base-content/65 m-0 mt-4 text-justify hyphens-auto">
              My current{" "}
              <Link className="text-primary hover:underline focus:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded" to="/research">
                research
              </Link>{" "}
              brings formal semantics, logic, and decision theory to AI
              systems. That includes{" "}
              <a className="text-primary hover:underline focus:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded" href="https://arxiv.org/abs/2602.06533">
                LogicSkills
              </a>
              , a benchmark for formal reasoning in language models (Findings
              of EMNLP 2026, with Philipp Mondorf and Barbara Plank), and work
              in progress on Newcomb's Problem in frontier models. I also work
              as a senior software engineer building AI systems. I'm based in
              Bend, Oregon, and when not in front of a computer I'm usually out
              in the mountains, rivers, and lakes.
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
