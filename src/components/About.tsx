import { Dumbbell, Mountain, Music2, Shirt } from "lucide-react";
import aboutPhoto from "../assets/about.jpg";
import SectionHeading from "./SectionHeading";

const interests = [
  { label: "Powerlifting", icon: Dumbbell },
  { label: "Bouldering", icon: Mountain },
  { label: "Making music", icon: Music2 },
  { label: "Fashion", icon: Shirt },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500";

const AboutSection = () => (
  <section id="about" className="bg-white py-20 md:py-28">
    <div className="mx-auto max-w-6xl px-6 lg:px-8">
      <SectionHeading title="About Me" />

      <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
        <div>
          <p className="max-w-lg text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            From embedded code to{" "}
            <span className="bg-gradient-to-r from-blue-700 to-purple-700 bg-clip-text text-transparent">
              web apps.
            </span>
          </p>
          <p className="mt-5 max-w-prose leading-relaxed text-gray-700">
            I'm a UBC electrical engineering graduate with experience ranging from embedded C and C++ to full-stack development.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#projects"
              className={`inline-flex min-h-11 items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 ${focusRing}`}
            >
              View Projects
            </a>
            <a
              href="/Kerry_Zhang_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-11 items-center justify-center rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-blue-600 hover:text-blue-700 ${focusRing}`}
            >
              View Resume
            </a>
          </div>
        </div>

        <div className="rounded-xl bg-gradient-to-br from-blue-200 via-indigo-100 to-purple-200 p-px">
          <div className="overflow-hidden rounded-[11px] bg-white">
            <div className="flex min-h-11 items-center gap-3 border-b border-gray-100 bg-gray-50 px-4">
              <div aria-hidden="true" className="flex gap-1.5">
                <span className="size-2 rounded-full bg-gray-300" />
                <span className="size-2 rounded-full bg-gray-300" />
                <span className="size-2 rounded-full bg-gray-300" />
              </div>
              <h3 className="text-sm font-medium text-gray-700">
                Outside of code
              </h3>
            </div>
            <div className="aspect-[5/2] bg-gray-100">
              <img
                src={aboutPhoto}
                alt=""
                width={1324}
                height={993}
                loading="lazy"
                className="h-full w-full object-cover object-[50%_72%]"
              />
            </div>
            <ul className="grid grid-cols-2 gap-x-1 gap-y-4 px-3 py-4 min-[400px]:gap-x-2 sm:px-4 lg:gap-x-5 lg:px-5">
              {interests.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="flex flex-col items-start gap-2 text-sm text-gray-700 min-[400px]:flex-row min-[400px]:items-center"
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-md bg-indigo-50 text-indigo-700">
                    <Icon size={15} aria-hidden="true" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
