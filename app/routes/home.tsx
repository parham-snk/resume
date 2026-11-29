import Wrapper from "~/components/wrapper";
import type { Route } from "./+types/home";
import useLang from "~/contexts/language";

import {
  FaDocker, FaGithub, FaHandshake, FaReact, FaLaptopCode, FaMobileAlt,
  FaServer, FaDesktop, FaTelegramPlane, FaLinkedin, FaEnvelope,
} from "react-icons/fa";
import { SiElectron, SiExpo, SiGit, SiMongodb, SiMysql } from "react-icons/si";
import { DiNodejsSmall, DiPostgresql, DiRedis } from "react-icons/di";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";




export function meta({ }: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

/* داده‌های غیرزبانی (آیکن، لینک، تگ). متن‌ها همه از language.json میان.
   ترتیب آرایه‌ها باید با ترتیب items در فایل زبان یکی باشه. */
const serviceIcons = [FaLaptopCode, FaMobileAlt, FaDesktop, FaServer];

const projectMeta = [
  { tags: ["React", "Node.js", "PostgreSQL"], href: "#" },
  { tags: ["Expo", "MongoDB"], href: "#" },
  { tags: ["Electron", "MySQL"], href: "#" },
];

// TODO: با اطلاعات واقعی عوض کن
const contactLinks = [
  { icon: FaEnvelope, label: "Email", href: "mailto:you@example.com" },
  { icon: FaTelegramPlane, label: "Telegram", href: "https://t.me/your_id" },
  { icon: FaGithub, label: "GitHub", href: "https://github.com/your_id" },
  { icon: FaLinkedin, label: "LinkedIn", href: "https://linkedin.com/in/your_id" },
];

const card = "border border-dark-border/30 dark:border-gray-100/20 rounded-xl";

export default function Home() {






  const language = useLang(state => state.langPack);
  const home = language?.home;

  const reasons = [home?.why.optimize, home?.why.optimize, home?.why.optimize];

  const technologies = [
    DiNodejsSmall, FaReact, SiExpo, RiNextjsFill, SiElectron, SiMysql, SiMongodb,
    DiPostgresql, FaDocker, FaGithub, SiGit, RiTailwindCssFill, DiRedis,
  ];

  return (
    <Wrapper>
      {/* Hero */}
      <section className="w-full max-w-[1600px] min-h-screen flex flex-col justify-center items-center text-black dark:text-white scale-70 md:scale-100 perspective-dramatic md:perspective-none">
        <div className="flex flex-row gap-2 items-center justify-around perspective-dramatic md:perspective-none">
          <div className="flex flex-col justify-center items-center gap-3 text-center z-10 relative -rotate-y-8 md:-rotate-y-0">
            <h1 className="font-bold text-5xl">{home?.hero.title}</h1>
            <h1 className="text-3xl mb-5">{home?.hero.name}</h1>
            {language?.lang === "fa" && <p>{home?.hero.coder}</p>}
            <h1 className="text-xl font-medium">{home?.hero.skills}</h1>
            {language?.lang === "eng" && <p>{home?.hero.coder}</p>}
          </div>
          <img src="/avatar.png" alt="" className="h-120 absolute -ml-100 moz rtl:-ml-110 z-0 [@supports(-moz-appearance:none)]:left-[52%] rotate-y-5 md:rotate-y-0" />
        </div>

        <div className="flex flex-row items-center gap-2 mt-8 -rotate-y-8 md:rotate-y-0">
          <a href="#why" className="p-2 px-5 rounded-full border border-dark-border cursor-pointer scale-80 font-light -rotate-y-12 ">
            {home?.hero.whyme}
          </a>
          <a href="#call" className="p-2 px-8 rounded-full border border-dark-border bg-dark-border text-white cursor-pointer ">
            {home?.hero.call}
          </a>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="w-full flex flex-col justify-center items-center text-black dark:text-white">
        <h2 className="text-3xl py-8 text-center">{home?.services.header}</h2>
        <div className="w-full flex flex-wrap justify-center items-stretch gap-5">
          {home?.services.items.map((item, i) => {
            const Icon = serviceIcons[i] ?? FaLaptopCode;
            return (
              <div key={item.title} className={`w-full sm:w-[45%] xl:w-[22%] p-5 flex flex-col gap-3 ${card}`}>
                <Icon size={32} className="dark:text-dark-gray" />
                <h3 className="font-black text-xl">{item.title}</h3>
                <p className="text-sm opacity-80">{item.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Me */}
      <section id="why" className="w-full flex flex-col justify-center items-center text-black dark:text-white pt-20">
        <h2 className="text-3xl py-8 text-center">{home?.hero.whyme}</h2>
        <div className="w-full flex flex-wrap justify-center items-stretch gap-5">
          {reasons.map((reason, index) => (
            <div key={index} className={`w-full sm:w-[45%] xl:w-1/5 flex flex-row items-start ${card}`}>
              <div className="p-3">
                <FaHandshake size={50} className="dark:text-dark-gray" />
              </div>
              <div className="flex-1 p-3 flex flex-col items-start">
                <h3 className="font-black text-2xl">{reason?.title}</h3>
                <p className="mt-2 text-sm text-justify opacity-80">{reason?.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technologies */}
      <section className="w-full flex flex-col justify-center items-center text-black dark:text-white">
        <h2 className="w-full pt-20 text-center  md:text-2xl">{home?.technologies.header}</h2>
        <div className="w-full flex justify-center items-center py-12">
          <div className="w-full md:w-1/2 flex flex-wrap justify-center items-center gap-10">
            {technologies.map((Icon, index) => (
              <Icon key={index} size={40} className={`${card} dark:text-gray-300 opacity-65 p-2 box-content`} />
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="w-full flex flex-col justify-center items-center text-black dark:text-white pt-12">
        <h2 className="text-3xl py-8 text-center">{home?.projects.header}</h2>
        {!home?.projects.items.length ? (
          <p className="opacity-70">{home?.projects.empty}</p>
        ) : (
          <div className="w-full flex flex-wrap justify-center items-stretch gap-5">
            {home.projects.items.map((project, i) => {
              const meta = projectMeta[i];
              return (
                <a
                  key={project.title}
                  href={meta?.href ?? "#"}
                  className={`group w-full sm:w-[45%] xl:w-[30%] p-5 flex flex-col gap-3 transition-colors hover:bg-dark-border/5 dark:hover:bg-white/5 ${card}`}
                >
                  <h3 className="font-black text-xl">{project.title}</h3>
                  <p className="text-sm opacity-80 flex-1">{project.body}</p>
                  <ul className="flex flex-wrap gap-2">
                    {meta?.tags.map((tag) => (
                      <li key={tag} className="text-xs px-3 py-1 rounded-full border border-dark-border/30 dark:border-gray-100/20">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <span className="text-sm font-medium underline-offset-4 group-hover:underline">
                    {home.projects.view}
                  </span>
                </a>
              );
            })}
          </div>
        )}
      </section>

      {/* Process */}
      <section id="process" className="w-full flex flex-col justify-center items-center text-black dark:text-white pt-20">
        <h2 className="text-3xl py-8 text-center">{home?.process.header}</h2>
        <ol className="w-full max-w-3xl flex flex-col gap-4">
          {home?.process.steps.map((step, index) => (
            <li key={step.title} className={`flex items-start gap-4 p-4 ${card}`}>
              <span className="shrink-0 w-10 h-10 flex items-center justify-center rounded-full border border-dark-border bg-dark-border text-white font-bold">
                {index + 1}
              </span>
              <div>
                <h3 className="font-black text-xl">{step.title}</h3>
                <p className="mt-1 text-sm opacity-80">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section id="faq" className="w-full flex flex-col justify-center items-center text-black dark:text-white pt-20">
        <h2 className="text-3xl py-8 text-center">{home?.faq.header}</h2>
        <div className="w-full max-w-3xl flex flex-col gap-3">
          {home?.faq.items.map((item) => (
            <details key={item.q} className={`group p-4 ${card}`}>
              <summary className="cursor-pointer font-medium list-none flex items-center justify-between gap-4">
                {item.q}
                <span className="transition-transform group-open:rotate-45 text-xl leading-none">+</span>
              </summary>
              <p className="mt-3 text-sm opacity-80">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="call" className="w-full min-h-screen flex flex-col justify-center items-center gap-6 text-center text-black dark:text-white">
        <h2 className="text-4xl font-bold">{home?.contact.header}</h2>
        <p className="max-w-md opacity-80">{home?.contact.body}</p>
        <div className="flex flex-wrap justify-center gap-4 mt-2">
          {contactLinks.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="flex items-center gap-2 p-2 px-5 rounded-full border border-dark-border hover:bg-dark-border hover:text-white transition-colors"
            >
              <Icon size={18} />
              {label}
            </a>
          ))}
        </div>
      </section>
    </Wrapper>
  );
}
