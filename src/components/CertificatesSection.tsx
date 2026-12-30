"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderOpen,
  Maximize2,
  Search,
  X,
} from "lucide-react";
import { FloatingTechBackground } from "@/components/FloatingTechBackground";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import {
  CERTIFICATES,
  type CertificateCategory,
  type CertificateItem,
} from "@/data/certificates";

const CATEGORIES: CertificateCategory[] = [
  "All",
  "Simulations & Hackathons",
  "Web & Full Stack",
  "Cloud, AI & Python",
];

export function CertificatesSection() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CertificateCategory>("All");
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  const visualCertificates = useMemo(
    () => CERTIFICATES.filter((c) => Boolean(c.image)),
    []
  );
  const pendingCertificates = useMemo(
    () => CERTIFICATES.filter((c) => !c.image),
    []
  );

  const filteredVisual = useMemo(() => {
    const q = query.trim().toLowerCase();
    return visualCertificates.filter((cert) => {
      const matchesCategory =
        category === "All" || cert.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        cert.title.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q) ||
        (cert.credentialId?.toLowerCase().includes(q) ?? false) ||
        cert.issueDate.toLowerCase().includes(q)
      );
    });
  }, [category, query, visualCertificates]);

  const activeIndex = activeCert
    ? filteredVisual.findIndex((c) => c.id === activeCert.id)
    : -1;

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveCert(null);
      } else if (e.key === "ArrowRight" && filteredVisual.length > 1) {
        const next =
          filteredVisual[(activeIndex + 1) % filteredVisual.length] ?? null;
        setActiveCert(next);
      } else if (e.key === "ArrowLeft" && filteredVisual.length > 1) {
        const prev =
          filteredVisual[
            (activeIndex - 1 + filteredVisual.length) % filteredVisual.length
          ] ?? null;
        setActiveCert(prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCert, activeIndex, filteredVisual]);

  return (
    <section
      id="certificates"
      className="relative overflow-hidden border-b border-[#E5E4DF] bg-white py-20 sm:py-24"
    >
      <FloatingTechBackground variant="light" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeader
              index="08"
              label="Certificates"
              title="Verified credentials, job simulations, and coursework."
              description="Search or filter through 20 archived certificate documents and additional CV credentials."
            />
          </Reveal>

          <a
            href="https://drive.google.com/drive/folders/1suLH5X9grYBqIW2CHJq6h3No2tVfKdW_?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-[#E5E4DF] bg-[#F7F6F2] px-4 py-2.5 text-sm font-medium text-[#17191E] transition-colors hover:border-[#647FEA] hover:text-[#647FEA] lg:self-end"
          >
            <FolderOpen className="h-4 w-4 text-[#647FEA]" />
            Drive Archive
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Search + Category Filter Controls */}
        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#737780]"
              aria-hidden="true"
            />
            <input
              id="certificate-search"
              name="certificateSearch"
              type="text"
              role="searchbox"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search certificate, issuer, or ID..."
              aria-label="Search certificates"
              className="w-full rounded-lg border border-[#E5E4DF] bg-[#F7F6F2]/70 py-2.5 pr-9 pl-10 text-sm text-[#17191E] placeholder:text-[#737780] focus:border-[#647FEA] focus:bg-white focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear certificate search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#737780] hover:text-[#17191E]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Filter certificates by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                    active
                      ? "border-[#17191E] bg-[#17191E] text-white"
                      : "border-[#E5E4DF] bg-[#F7F6F2] text-[#737780] hover:border-[#647FEA] hover:text-[#17191E]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Certificate Grid */}
        {filteredVisual.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#E5E4DF] bg-[#F7F6F2]/60 p-10 text-center">
            <p className="text-sm font-medium text-[#17191E]">
              No certificates match &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
              className="mt-3 text-sm font-medium text-[#647FEA] hover:underline"
            >
              Reset search and filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredVisual.map((cert) => (
              <article
                key={cert.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#E5E4DF] bg-[#F7F6F2]/50 transition-colors hover:border-[#647FEA]/60"
              >
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="relative aspect-[16/11] w-full overflow-hidden border-b border-[#E5E4DF] bg-white p-2 text-left focus-visible:outline-none"
                  aria-label={`Preview ${cert.title} certificate`}
                >
                  {cert.image && (
                    <Image
                      src={cert.image}
                      alt={`${cert.title} issued by ${cert.issuer}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                      className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  )}
                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md border border-[#E5E4DF] bg-white/95 px-2 py-1 text-[11px] font-medium text-[#17191E] shadow-sm">
                    <Maximize2 className="h-3 w-3 text-[#647FEA]" />
                    Preview
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#737780]">
                      <span className="font-medium text-[#647FEA]">
                        {cert.issuer}
                      </span>
                      <span className="font-mono">{cert.issueDate}</span>
                    </div>

                    <h3 className="mt-2 font-heading text-base font-semibold leading-snug text-[#17191E]">
                      {cert.title}
                    </h3>

                    {cert.details && (
                      <p className="mt-2 text-xs leading-relaxed text-[#737780]">
                        {cert.details}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E4DF] pt-3 text-xs">
                    {cert.credentialId ? (
                      <span className="font-mono text-[#737780]">
                        ID: {cert.credentialId}
                      </span>
                    ) : (
                      <span className="text-[#737780]">{cert.category}</span>
                    )}

                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#647FEA] hover:underline"
                      >
                        Verify
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Additional CV-listed credentials without uploaded files */}
        {pendingCertificates.length > 0 && (
          <div className="mt-12 rounded-xl border border-[#E5E4DF] bg-[#F7F6F2]/70 p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 font-heading text-base font-semibold text-[#17191E]">
                <Award className="h-4 w-4 text-[#8974C9]" />
                Additional CV Credentials
              </h3>
              <span className="text-xs text-[#737780]">
                Recorded on CV · image uploads pending
              </span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {pendingCertificates.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-lg border border-[#E5E4DF] bg-white p-4"
                >
                  <p className="text-xs font-medium text-[#647FEA]">
                    {cert.issuer}
                  </p>
                  <p className="mt-1 font-heading text-sm font-semibold text-[#17191E]">
                    {cert.title}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#737780]">
                    {cert.issueDate}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Accessible Lightbox Modal */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCert.title} certificate preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111318]/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#E5E4DF] px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate font-heading text-base font-semibold text-[#17191E]">
                  {activeCert.title}
                </p>
                <p className="truncate text-xs text-[#737780]">
                  {activeCert.issuer} · {activeCert.issueDate}
                  {activeCert.credentialId
                    ? ` · ID: ${activeCert.credentialId}`
                    : ""}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {activeCert.verifyUrl && (
                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-[#E5E4DF] px-2.5 py-1 text-xs font-medium text-[#647FEA] hover:border-[#647FEA]"
                  >
                    Verify
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate preview"
                  className="rounded-md border border-[#E5E4DF] p-1.5 text-[#17191E] hover:bg-[#F7F6F2]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-[#F7F6F2] p-4">
              <div className="relative mx-auto aspect-[16/11] max-h-[68vh] w-full">
                {activeCert.image && (
                  <Image
                    src={activeCert.image}
                    alt={`${activeCert.title} certificate`}
                    fill
                    sizes="(max-width: 1024px) 95vw, 880px"
                    className="object-contain"
                  />
                )}
              </div>
            </div>

            {filteredVisual.length > 1 && (
              <div className="flex items-center justify-between border-t border-[#E5E4DF] bg-white px-5 py-2.5 text-xs text-[#737780]">
                <button
                  type="button"
                  onClick={() =>
                    setActiveCert(
                      filteredVisual[
                        (activeIndex - 1 + filteredVisual.length) %
                          filteredVisual.length
                      ] ?? null
                    )
                  }
                  className="inline-flex items-center gap-1 font-medium text-[#17191E] hover:text-[#647FEA]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>
                <span className="font-mono">
                  {activeIndex + 1} / {filteredVisual.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveCert(
                      filteredVisual[
                        (activeIndex + 1) % filteredVisual.length
                      ] ?? null
                    )
                  }
                  className="inline-flex items-center gap-1 font-medium text-[#17191E] hover:text-[#647FEA]"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
