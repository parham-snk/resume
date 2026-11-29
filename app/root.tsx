import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";

import Navbar from "./components/navbar/navbar";

import Lenis from "lenis";
import { useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import Scroll from "./components/scroll/scroll";
import Cursor from "./components/cursor/cursor";
import useTheme from "./contexts/theme";
import useLang from "./contexts/language";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {

  const { isDark, setIsDark } = useTheme()
  const { setLanguage } = useLang()
  function getLang(): "fa" | "eng" {
    const localS = localStorage.getItem("language")
    if (localS && localS == "fa") {
      return "fa"
    } else if (localS && localS == "eng") {
      return "eng"
    } else if (navigator.language.split("-")[0] == "en") {
      return "eng"
    } else if (navigator.language.split("-")[0] == "fa") {
      return "fa"
    } else {
      return "eng"
    }
  }
  useEffect(() => {
    setLanguage(getLang())
  }, [])
  useEffect(() => {

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.2,
    });

    return () => lenis.destroy();
  }, []);






  // theme-state-init
  // check theme from localStorage
  useEffect(() => {
    const theme: "light" | "dark" | null | "undefined" | any = localStorage.getItem("theme")!

    if (theme != "undefined") {
      if (theme == "dark") return setIsDark(true);
      setIsDark(false)
    } else {
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      if (media.matches) {
        setIsDark(true)
      } else {
        setIsDark(false)
      }
    }
  }, [])

  useEffect(() => {
    if (isDark != null) {
      if (isDark) {
        localStorage.setItem("theme", "dark")
        document.body.style.background = "#09090B"
      } else {
        localStorage.setItem("theme", "light")
        document.body.style.background = "white"
      }

    }
  }, [isDark])
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className={isDark ? "dark" : ""}>




        <div className=" antialiased   w-screen flex justify-center items-center max-w-[1600px] relative">
          <Cursor />
          <Scroll />

          <Navbar />
          {children}
          <ScrollRestoration />
          <Scripts />
        </div>


      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto ">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
