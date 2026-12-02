"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  ExternalLink,
  FolderOpen,
  Sparkles,
  Star,
} from "lucide-react";
import { useEffect, useState } from "react";
import { FiGithub } from "react-icons/fi";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

type Repo = {
  id: number;
  name: string;
  description: string;
  stargazers_count: number;
  html_url: string;
  homepage: string;
  topics: string[];
  pushed_at: string;
  created_at: string;
};

function Project() {
  const [repos, setRepos] = useState<Repo[]>([]);

  const fetchRepos = async () => {
    const response = await fetch("https://api.github.com/users/veloxium/repos");
    const data = await response.json();
    const filteredData = data.filter((repo: Repo) => repo.stargazers_count > 0);
    const newFirst = filteredData.sort(
      (a: Repo, b: Repo) =>
        new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
    );
    setRepos(newFirst);
  };

  useEffect(() => {
    fetchRepos();
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-white px-5 py-20 md:px-8 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-28 h-80 w-80 rounded-full bg-zsecondary/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 bottom-10 h-96 w-96 rounded-full bg-zprimary/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mb-9"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-zprimary/15 bg-[#f4f6ff] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-zprimary">
            <Sparkles size={13} className="text-zsecondary" aria-hidden="true" />
            Selected work
          </div>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-chonburi text-4xl text-zprimary sm:text-5xl">
                Projects<span className="text-zsecondary">.</span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-zprimary/70 md:text-base">
                Some of my coolest builds—crafted with code and a bit of magic.
              </p>
            </div>
            <p className="flex items-center gap-2 text-xs font-semibold text-zprimary/55 md:pb-1">
              <span className="h-px w-8 bg-zsecondary" />
              Made with curiosity and a lot of coffee
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {repos.length !== 0 ? (
            repos.map((repo, index) => (
              <motion.article
                key={repo.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min((index % 3) * 0.07, 0.14),
                  ease: "easeOut",
                }}
                whileHover={{ y: -5 }}
                className="group relative flex h-full min-h-[330px] flex-col overflow-hidden rounded-xl border-2 border-b-4 border-r-4 border-zprimary bg-white p-5 shadow-[0_8px_24px_rgba(20,30,70,0.06)] transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(20,30,70,0.16)]"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-4 top-0 h-1 origin-left scale-x-0 rounded-full bg-zsecondary transition-transform duration-300 group-hover:scale-x-100"
                />

                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-zprimary/10 bg-[#f3f5ff] text-zprimary transition-colors duration-300 group-hover:border-zsecondary/30 group-hover:bg-zsecondary/10 group-hover:text-zsecondary">
                    <FolderOpen size={22} aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700">
                    <Star size={13} fill="currentColor" aria-hidden="true" />
                    {repo.stargazers_count.toLocaleString()}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="truncate font-chonburi text-xl capitalize text-zprimary">
                    {repo.name}
                  </h3>
                  <p className="mt-2 min-h-[3rem] text-sm leading-6 text-zprimary/70 line-clamp-3">
                    {repo.description || "A project built with care and curiosity."}
                  </p>
                </div>

                {repo.topics.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {repo.topics.slice(0, 4).map((topic) => (
                      <span
                        key={topic}
                        className="max-w-full truncate rounded-md border border-zprimary/10 bg-[#f7f8ff] px-2.5 py-1 text-[11px] font-semibold text-zprimary/75 transition-colors group-hover:border-zsecondary/25"
                      >
                        {topic}
                      </span>
                    ))}
                    {repo.topics.length > 4 && (
                      <span className="rounded-md bg-zprimary/5 px-2.5 py-1 text-[11px] font-semibold text-zprimary/60">
                        +{repo.topics.length - 4}
                      </span>
                    )}
                  </div>
                )}

                <div className="mt-auto">
                  <div className="mt-5 flex items-center gap-2 border-t border-zprimary/10 pt-4 text-[11px] text-zprimary/55">
                    <CalendarDays size={14} aria-hidden="true" />
                    <span>
                      Updated{" "}
                      {new Date(repo.pushed_at).toLocaleDateString("en-US", {
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md border-2 border-b-4 border-r-4 border-zprimary bg-white px-3 py-2 text-xs font-bold text-zprimary transition-all hover:-translate-y-0.5 hover:bg-zprimary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zsecondary"
                    >
                      <FiGithub size={16} aria-hidden="true" />
                      Source
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md border-2 border-b-4 border-r-4 border-zprimary bg-zsecondary px-3 py-2 text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-zprimary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zsecondary"
                      >
                        <ExternalLink size={15} aria-hidden="true" />
                        Live demo
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))
          ) : (
            [0, 1, 2].map((item) => (
              <div
                key={item}
                className="flex min-h-[330px] flex-col rounded-xl border-2 border-b-4 border-r-4 border-zprimary bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <Skeleton height={48} width={48} borderRadius={10} />
                  <Skeleton height={24} width={56} borderRadius={14} />
                </div>
                <div className="mt-5">
                  <Skeleton height={24} width="62%" />
                  <div className="mt-2">
                    <Skeleton count={2} />
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Skeleton height={25} width={70} borderRadius={6} />
                  <Skeleton height={25} width={82} borderRadius={6} />
                  <Skeleton height={25} width={62} borderRadius={6} />
                </div>
                <div className="mt-auto pt-5">
                  <Skeleton height={1} />
                  <div className="mt-4 flex gap-2">
                    <Skeleton height={42} className="flex-1" />
                    <Skeleton height={42} className="flex-1" />
                  </div>
                </div>
              </div>
            ))
          )}

          {repos.length !== 0 && (
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: 0.12, ease: "easeOut" }}
              className="flex min-h-[330px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-zprimary/25 bg-[#f7f8ff] p-6 text-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-zprimary/10 bg-white text-zsecondary shadow-sm">
                <Sparkles size={24} aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-chonburi text-lg text-zprimary">
                More on the way
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-zprimary/65">
                I&apos;m always building something new. Check back soon for the
                next project.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Project;
