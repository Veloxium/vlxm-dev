"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { CiLinkedin } from "react-icons/ci";
import { FiGithub } from "react-icons/fi";

function ZFooter() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative isolate overflow-hidden bg-zprimary text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full bg-zsecondary/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-[26rem] w-[26rem] rounded-full bg-zsecondary/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-7 pt-20 md:px-8 md:pt-28">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/80">
              <Sparkles
                size={13}
                className="text-zsecondary"
                aria-hidden="true"
              />
              A final note
            </div>
            <h2 className="mt-6 font-chonburi text-4xl leading-tight sm:text-5xl md:text-6xl">
              Stay hungry,
              <br />
              stay foolish<span className="text-zsecondary">.</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-white/70 md:text-base">
              Thanks for exploring my work. Have an idea or want to build
              something together?
            </p>
          </div>

          <a
            href="mailto:mochammadfernanda.09@gmail.com"
            className="inline-flex w-fit items-center gap-2 rounded-md border-2 border-b-4 border-r-4 border-white/80 bg-zsecondary px-5 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white hover:text-zprimary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Let&apos;s connect
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/15 pt-5 text-sm text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="font-chonburi text-base text-white">
            VLXM.DEV<span className="text-zsecondary">.</span>
          </Link>

          <p>
            © {year ?? ""} Veloxium
            <span className="mx-2 text-zsecondary">·</span>
            Built with care
          </p>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Veloxium"
              target="_blank"
              rel="noreferrer"
              aria-label="Veloxium on GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-white/20 text-white transition-colors hover:border-zsecondary hover:bg-zsecondary"
            >
              <FiGithub size={17} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/mochammad-fernanda/"
              target="_blank"
              rel="noreferrer"
              aria-label="Mochammad Fernanda on LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-white/20 text-white transition-colors hover:border-zsecondary hover:bg-zsecondary"
            >
              <CiLinkedin size={19} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default ZFooter;
