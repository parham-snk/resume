
import { useEffect, useState } from "react";
import { BiQuestionMark } from "react-icons/bi";
import { type IconType } from "react-icons";
import { IoCall } from "react-icons/io5";

const links: { id: string; Icon: IconType }[] = [
  { id: "why", Icon: BiQuestionMark },
  { id: "call", Icon: IoCall },
];

const A = ({
  id,
  Icon,
  active,
}: {
  id: string;
  Icon: IconType;
  active: boolean;
}) => {
  const [top, setTop] = useState(0);

  useEffect(() => {
    const updatePosition = () => {
      const element = document.getElementById(id);
      if (!element) return;

      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const offsetTop =
        element.getBoundingClientRect().top + window.scrollY;

      const progress =
        scrollableHeight > 0
          ? (offsetTop / scrollableHeight) * 100
          : 0;

      setTop(Math.min(100, Math.max(0, progress)));
    };

    updatePosition();

    window.addEventListener("resize", updatePosition);

    return () => {
      window.removeEventListener("resize", updatePosition);
    };
  }, [id]);

  return (
    <a
      id={`${id}-btn`}
      href={`#${id}`}
      aria-label={`Go to ${id} section`}
      className={`absolute left-1/2 -translate-x-1/2 z-10
        w-fit h-fit border rounded-full box-content -mt-4
        border-dark-border/80 transition-all
        ${active
          ? "bg-black text-white dark:bg-white dark:text-black"
          : "bg-white text-black dark:bg-dark-background dark:text-white"
        }`}
      style={{ top: `${top}%` }}
    >
      <Icon size={33} className="p-1" />
    </a>
  );
};

const Scroll = () => {
  const [scroll, setScroll] = useState(0);
  const [passedSections, setPassedSections] = useState<string[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        scrollableHeight > 0
          ? (window.scrollY / scrollableHeight) * 100
          : 0;

      setScroll(progress);

      const passed = links
        .filter(({ id }) => {
          const element = document.getElementById(id);
          if (!element) return false;

          const sectionTop =
            element.getBoundingClientRect().top + window.scrollY;

          return window.scrollY >= sectionTop;
        })
        .map(({ id }) => id);

      setPassedSections(passed);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <div
      className="w-2 h-1/2 fixed bottom-0 md:top-1/4 right-3  md:right-5 z-40
      bg-white dark:bg-dark-background
      border border-dark-border/50 rounded-full scale-80 md:scale-100 "
    >
      <div
        className="w-full bg-dark-border dark:bg-white rounded-full"
        style={{ height: `${scroll}%` }}
      />

      <div className="absolute inset-0">
        {links.map(({ id, Icon }) => (
          <A
            key={id}
            id={id}
            Icon={Icon}
            active={passedSections.includes(id)}
          />
        ))}
      </div>

    </div>
  );
};

export default Scroll;
