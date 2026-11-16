import Wrapper from "~/components/wrapper";
import type { Route } from "./+types/home";
import { useContext } from "react";
import { LanguageContext } from "~/contexts/language";

import { FaDocker, FaGithub, FaHandshake, FaReact } from "react-icons/fa";
import { SiElectron, SiExpo, SiGit, SiMongodb, SiMysql } from "react-icons/si";
import { DiNodejsSmall, DiPostgresql, DiRedis } from "react-icons/di";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const language = useContext(LanguageContext)?.langPack;

  const reasons = [
    language?.home.why.optimize,
    language?.home.why.optimize,
    language?.home.why.optimize,
  ];

  const technologies = [
    DiNodejsSmall,
    FaReact,
    SiExpo,
    RiNextjsFill,
    SiElectron,
    SiMysql,
    SiMongodb,
    DiPostgresql,
    FaDocker,
    FaGithub,
    SiGit,
    RiTailwindCssFill,
    DiRedis,
  ];

  return (
    <Wrapper>
      {/* Hero */}
      <section className="w-full max-w-[1600px] min-h-screen flex flex-col justify-center items-center text-black dark:text-white">
        <div className="flex flex-row gap-2 items-center justify-around">
          <div className="flex flex-col justify-center items-center gap-3 text-center z-10 relative">

            <h1 className="font-bold text-5xl">
              {language?.home?.hero.title}
            </h1>

            <h1 className="text-3xl mb-5">
              {language?.home?.hero.name}
            </h1>

            {language?.lang === "fa" && (
              <p>{language?.home?.hero.coder}</p>
            )}

            <h1 className="text-xl font-medium">
              {language?.home?.hero.skills}
            </h1>

            {language?.lang === "eng" && (
              <p>{language?.home?.hero.coder}</p>
            )}
          </div>
          <img src="/avatar.png" alt="" className="h-120 absolute -ml-100 moz rtl:-ml-110 z-0 [@supports(-moz-appearance:none)]:left-[52%]"/>
        </div>


        <div className="flex flex-row items-center gap-2 mt-8">
          <a
            href="#why"
            className="p-2 px-5 rounded-full border border-dark-border cursor-pointer scale-80 font-light"
          >
            {language?.home.hero.whyme}
          </a>

          <a
            href="#call"
            className="p-2 px-8 rounded-full border border-dark-border bg-dark-border text-white cursor-pointer"
          >
            {language?.home.hero.call}
          </a>
        </div>
      </section>

      {/* Why Me */}
      <section
        id="why"
        className="w-full flex flex-col justify-center items-center text-black dark:text-white"
      >
        <h2 className="text-3xl py-8 text-center">
          {language?.home.hero.whyme}
        </h2>

        <div className="w-full flex flex-wrap justify-center items-stretch gap-5">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="w-full sm:w-[45%] xl:w-1/5 flex flex-row items-start border border-dark-border/30 dark:border-gray-100/20 rounded-xl"
            >
              <div className="p-3">
                <FaHandshake size={50} className="dark:text-dark-gray" />
              </div>

              <div className="flex-1 p-3 flex flex-col items-start">
                <h3 className="font-black text-2xl">
                  {reason?.title}
                </h3>

                <p className="mt-2 text-sm text-justify">
                  {reason?.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technologies */}
      <section className="w-full flex flex-col justify-center items-center text-black dark:text-white">
        <h2 className="w-full pt-20 text-center text-2xl">
          {language?.home.technologies.header}
        </h2>

        <div className="w-full flex justify-center items-center py-12">
          <div className="w-full md:w-1/2 flex flex-wrap justify-center items-center gap-10">
            {technologies.map((Icon, index) => (
              <Icon
                key={index}
                size={40}
                className="border border-dark-border/30 dark:border-gray-100/20 rounded-xl dark:text-gray-300 opacity-65 p-2 box-content"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="call"
        className="w-full min-h-screen flex flex-col"
      />
    </Wrapper>
  );
}
