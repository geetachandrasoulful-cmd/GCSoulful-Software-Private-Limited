"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Search, SlidersHorizontal, Briefcase } from "lucide-react";
import { jobs, departments, experienceLevels } from "@/content/jobs";

export function CareersList() {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All");
  const [level, setLevel] = useState("All");
  const [mode, setMode] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.skills.some((skill) => skill.toLowerCase().includes(q)) ||
        job.summary.toLowerCase().includes(q);
      const matchesDepartment = department === "All" || job.department === department;
      const matchesLevel = level === "All" || job.experienceLevel === level;
      const matchesMode = mode === "All" || job.mode === mode;
      return matchesQuery && matchesDepartment && matchesLevel && matchesMode;
    });
  }, [query, department, level, mode]);

  return (
    <div>
      <div className="rounded-2xl border border-line bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-soft/50" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by role or skill — e.g. RAG, SAP, Kubernetes"
              aria-label="Search roles"
              className="w-full rounded-xl border border-line bg-cream-50 py-2.5 pl-10 pr-4 text-[13px] text-forest-950 placeholder:text-ink-soft/45 focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-600/15"
            />
          </div>
          <div className="grid gap-2 sm:grid-cols-3">
            <select
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
              aria-label="Filter by department"
              className="rounded-xl border border-line bg-cream-50 px-3 py-2.5 text-[12.5px] text-forest-900 focus:border-forest-600 focus:outline-none"
            >
              <option value="All">All departments</option>
              {departments.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <select
              value={level}
              onChange={(event) => setLevel(event.target.value)}
              aria-label="Filter by experience level"
              className="rounded-xl border border-line bg-cream-50 px-3 py-2.5 text-[12.5px] text-forest-900 focus:border-forest-600 focus:outline-none"
            >
              <option value="All">All experience levels</option>
              {experienceLevels.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <select
              value={mode}
              onChange={(event) => setMode(event.target.value)}
              aria-label="Filter by work mode"
              className="rounded-xl border border-line bg-cream-50 px-3 py-2.5 text-[12.5px] text-forest-900 focus:border-forest-600 focus:outline-none"
            >
              <option value="All">All work modes</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="On-site">On-site</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="flex items-center gap-2 text-[12.5px] text-ink-soft">
          <SlidersHorizontal className="size-3.5 text-gold-600" />
          <span className="font-semibold text-forest-900">{filtered.length}</span> open
          {filtered.length === 1 ? " role" : " roles"}
        </p>
        {(query || department !== "All" || level !== "All" || mode !== "All") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setDepartment("All");
              setLevel("All");
              setMode("All");
            }}
            className="text-[12px] font-medium text-forest-800 underline decoration-gold-500 underline-offset-2 hover:text-gold-600"
          >
            Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-line bg-cream-50 p-10 text-center">
          <Briefcase className="mx-auto size-8 text-ink-soft/40" />
          <p className="mt-3 font-display text-[15px] font-semibold text-forest-950">No roles match those filters.</p>
          <p className="mt-1.5 text-[12.5px] text-ink-soft">
            Send us your profile anyway — we keep strong candidates on file for upcoming requirements.
          </p>
          <a
            href="#apply"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-forest-800 px-4 py-2 text-[12.5px] font-medium text-cream-50 hover:bg-forest-700"
          >
            Submit your resume <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      ) : (
        <ul className="mt-4 space-y-3">
          {filtered.map((job) => (
            <li key={job.slug}>
              <Link
                href={`/careers/${job.slug}`}
                className="group flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-soft sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-forest-800/[0.06] px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-forest-700">
                      {job.department}
                    </span>
                    <span className="rounded-full border border-line px-2.5 py-1 text-[10.5px] text-ink-soft">
                      {job.type}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-[16px] font-semibold text-forest-950 transition-colors group-hover:text-forest-800">
                    {job.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px] text-ink-soft">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="size-3.5 text-gold-600" /> {job.location}
                    </span>
                    <span>{job.mode}</span>
                    <span>{job.experience}</span>
                  </div>
                </div>
                <span className="flex shrink-0 items-center gap-2 self-start rounded-full border border-line px-4 py-2 text-[12px] font-semibold text-forest-800 transition-colors group-hover:border-forest-800 group-hover:bg-forest-800 group-hover:text-cream-50 sm:self-auto">
                  View role <ArrowUpRight className="size-3.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
