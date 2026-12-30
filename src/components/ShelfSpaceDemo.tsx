"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Activity, BookOpen, CheckCircle2, Database, Play, RotateCcw, ShieldAlert } from "lucide-react";

interface SimBook {
  title: string;
  author: string;
  isbn: string;
  copiesAvailable: number;
}

const INITIAL_CATALOG: SimBook[] = [
  { title: "Fluent Python", author: "Luciano Ramalho", isbn: "978-1492056355", copiesAvailable: 2 },
  { title: "Python Tricks", author: "Dan Bader", isbn: "978-1775093305", copiesAvailable: 2 },
  { title: "Effective Python", author: "Brett Slatkin", isbn: "978-0134853987", copiesAvailable: 2 },
  { title: "Architecture Patterns with Python", author: "Harry Percival", isbn: "978-1492052203", copiesAvailable: 2 },
  { title: "Python Testing with pytest", author: "Brian Okken", isbn: "978-1680508604", copiesAvailable: 2 },
  { title: "Clean Code", author: "Robert C. Martin", isbn: "978-0132350884", copiesAvailable: 1 },
  { title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", isbn: "978-1449373320", copiesAvailable: 2 },
  { title: "Database Internals", author: "Alex Petrov", isbn: "978-1492040347", copiesAvailable: 2 },
  { title: "Grokking Algorithms", author: "Aditya Bhargava", isbn: "978-1617292231", copiesAvailable: 2 },
];

export function ShelfSpaceDemo() {
  const [books, setBooks] = useState<SimBook[]>(INITIAL_CATALOG);
  const [query, setQuery] = useState("Python");
  const [borrower, setBorrower] = useState("Himansu");
  const [cacheKeys, setCacheKeys] = useState<string[]>([]);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [invalidations, setInvalidations] = useState(0);
  const [checkoutCountWindow, setCheckoutCountWindow] = useState(0);
  const [lastLog, setLastLog] = useState<{
    endpoint: string;
    status: number;
    cacheNote?: string;
    payload: unknown;
  }>({
    endpoint: "GET /health",
    status: 200,
    payload: {
      status: "healthy",
      database: "connected",
      storage_backend: "sqlite",
      cache_size: 0,
    },
  });

  const hitRate = useMemo(() => {
    const total = hits + misses;
    return total === 0 ? 0 : Number((hits / total).toFixed(2));
  }, [hits, misses]);

  function runSearch() {
    const clean = query.trim().toLowerCase();
    if (!clean) return;
    const isHit = cacheKeys.includes(clean);
    const matches = books.filter(
      (b) =>
        b.title.toLowerCase().includes(clean) ||
        b.author.toLowerCase().includes(clean)
    );
    if (isHit) {
      setHits((h) => h + 1);
    } else {
      setMisses((m) => m + 1);
      setCacheKeys((prev) => [...prev.slice(-127), clean]);
    }
    setLastLog({
      endpoint: `GET /books/search?q=${encodeURIComponent(query.trim())}`,
      status: 200,
      cacheNote: isHit ? "LRUCache HIT" : "SQLite query (cache MISS -> stored)",
      payload: matches.map(({ title, author, isbn }) => ({ title, author, isbn })),
    });
  }

  function runCheckout(isbn: string) {
    if (checkoutCountWindow >= 10) {
      setLastLog({
        endpoint: "POST /checkout",
        status: 429,
        cacheNote: "Per-IP TokenBucketRateLimiter (10 req / 60s)",
        payload: { detail: "Checkout rate limit exceeded. Try again shortly." },
      });
      return;
    }
    setCheckoutCountWindow((c) => c + 1);
    const target = books.find((b) => b.isbn === isbn);
    if (!target) return;

    if (target.copiesAvailable <= 0) {
      setLastLog({
        endpoint: "POST /checkout",
        status: 409,
        cacheNote: "SQLite BEGIN IMMEDIATE transaction prevented double checkout",
        payload: { detail: `No available copies for '${target.title}' (ISBN '${isbn}').` },
      });
      return;
    }

    setBooks((prev) =>
      prev.map((b) =>
        b.isbn === isbn ? { ...b, copiesAvailable: b.copiesAvailable - 1 } : b
      )
    );
    setCacheKeys([]);
    setInvalidations((i) => i + 1);

    setLastLog({
      endpoint: "POST /checkout",
      status: 201,
      cacheNote: "BEGIN IMMEDIATE committed · search cache invalidated",
      payload: {
        loan_id: `loan-${104821 + checkoutCountWindow}`,
        isbn: target.isbn,
        book_title: target.title,
        borrower_name: borrower.trim() || "Guest",
        returned: false,
      },
    });
  }

  function runStats() {
    setLastLog({
      endpoint: "GET /stats",
      status: 200,
      payload: {
        storage_backend: "sqlite",
        cache: {
          hits,
          misses,
          size: cacheKeys.length,
          max_size: 128,
          invalidations,
          hit_rate: hitRate,
        },
      },
    });
  }

  function resetDemo() {
    setBooks(INITIAL_CATALOG);
    setCacheKeys([]);
    setHits(0);
    setMisses(0);
    setInvalidations(0);
    setCheckoutCountWindow(0);
    setLastLog({
      endpoint: "GET /health",
      status: 200,
      payload: {
        status: "healthy",
        database: "connected",
        storage_backend: "sqlite",
        cache_size: 0,
      },
    });
  }

  return (
    <div className="space-y-8">
      {/* Interactive Simulator Panel */}
      <div className="rounded-2xl border border-white/10 bg-[#191C23] p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="font-mono text-xs text-[#647FEA]">
              Interactive FastAPI Reference Preview · Client-Side Simulation
            </p>
            <h2 className="mt-1 font-heading text-xl font-semibold">
              Try ShelfSpace Endpoints (Search Cache, Checkout Lock &amp; Rate Limiter)
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={runStats}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#111318] px-3 py-1.5 font-mono text-xs text-[#C8CDD8] hover:border-[#647FEA] hover:text-white"
            >
              <Activity className="h-3.5 w-3.5 text-[#647FEA]" />
              GET /stats
            </button>
            <button
              type="button"
              onClick={resetDemo}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#111318] px-3 py-1.5 font-mono text-xs text-[#C8CDD8] hover:border-white/30 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset State
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Controls */}
          <div className="space-y-5 lg:col-span-6">
            <div className="rounded-xl border border-white/10 bg-[#111318] p-4">
              <label htmlFor="shelf-search" className="block font-mono text-xs text-[#A1A6B3]">
                GET /books/search?q= (repeat same query to observe LRU Cache HIT)
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="shelf-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full rounded-lg border border-white/15 bg-[#191C23] px-3 py-2 text-sm text-white focus:border-[#647FEA] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={runSearch}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#647FEA] px-4 py-2 text-xs font-medium text-white hover:bg-[#526de0]"
                >
                  <Play className="h-3.5 w-3.5" />
                  Search
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-3 font-mono text-[11px] text-[#A1A6B3]">
                <span>Hits: {hits}</span>
                <span>Misses: {misses}</span>
                <span>Cached queries: {cacheKeys.length}</span>
                <span>Checkout bucket: {checkoutCountWindow}/10</span>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#111318] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A6B3]">
                  <BookOpen className="h-3.5 w-3.5 text-[#647FEA]" />
                  Seeded Books (`seed.py` subset)
                </span>
                <input
                  id="shelf-borrower"
                  name="borrowerName"
                  aria-label="Borrower name"
                  type="text"
                  value={borrower}
                  onChange={(e) => setBorrower(e.target.value)}
                  placeholder="Borrower name"
                  className="rounded border border-white/15 bg-[#191C23] px-2.5 py-1 text-xs text-white focus:border-[#647FEA] focus:outline-none"
                />
              </div>

              <ul className="mt-3 max-h-64 space-y-2 overflow-y-auto pr-1">
                {books.map((book) => (
                  <li
                    key={book.isbn}
                    className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#191C23] px-3 py-2 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-white">{book.title}</p>
                      <p className="truncate text-[#A1A6B3]">
                        {book.author} · <span className="font-mono">{book.copiesAvailable} avail</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => runCheckout(book.isbn)}
                      className="shrink-0 rounded border border-[#647FEA]/50 bg-[#647FEA]/15 px-2.5 py-1 font-mono text-[11px] font-medium text-[#98ACFF] hover:bg-[#647FEA] hover:text-white"
                    >
                      POST /checkout
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Live JSON Output */}
          <div className="flex flex-col rounded-xl border border-white/10 bg-[#111318] p-4 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <span className="font-mono text-xs text-white">{lastLog.endpoint}</span>
              <span
                className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-xs font-semibold ${
                  lastLog.status < 300
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-rose-500/15 text-rose-300"
                }`}
              >
                {lastLog.status < 300 ? (
                  <CheckCircle2 className="h-3 w-3" />
                ) : (
                  <ShieldAlert className="h-3 w-3" />
                )}
                HTTP {lastLog.status}
              </span>
            </div>
            {lastLog.cacheNote && (
              <p className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs text-[#98ACFF]">
                <Database className="h-3.5 w-3.5" />
                {lastLog.cacheNote}
              </p>
            )}
            <pre className="mt-3 flex-1 overflow-auto rounded-lg bg-black/40 p-4 font-mono text-xs leading-relaxed text-[#C8CDD8]">
              {JSON.stringify(lastLog.payload, null, 2)}
            </pre>
          </div>
        </div>
      </div>

      {/* Verified Repository Screenshots */}
      <div>
        <h3 className="font-heading text-xl font-semibold text-[#17191E]">
          Verified Production &amp; CI Run Screenshots
        </h3>
        <div className="mt-4 grid gap-5 md:grid-cols-3">
          {[
            {
              src: "/images/projects/shelfspace.webp",
              title: "Bulk Import, /health & Rate Limiter",
            },
            {
              src: "/images/projects/shelfspace-cache.webp",
              title: "SQLite WAL Concurrency & LRU Cache",
            },
            {
              src: "/images/projects/shelfspace-ci.webp",
              title: "49 pytest Cases, Ruff & Strict mypy",
            },
          ].map((shot) => (
            <div
              key={shot.src}
              className="overflow-hidden rounded-xl border border-[#E5E4DF] bg-white"
            >
              <div className="relative aspect-[3/2] w-full bg-[#111318]">
                <Image
                  src={shot.src}
                  alt={shot.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover object-top"
                />
              </div>
              <p className="p-3 text-xs font-medium text-[#17191E]">{shot.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
