import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const certificates = [
{
    title: "Berinovasi dengan AI",
    issuer: "KEMENFORA",
    year: "Mar 2026",
    image: "AI.jpg",
  },
  {
    title: "Junior Web Developer",
    issuer: "BNSP",
    year: "Okt 2024 - Okt 2027",
    image: "jwd.jpg",
  },
  {
    title: "Introduction Fullstack Javascript",
    issuer: "Phincon Academy",
    year: "Jul 2024",
    image: "Intro Fullstack.jpg",
  },
  {
    title: "Workhsop React Native",
    issuer: "Dunia Coding",
    year: "Jul 2024",
    image: "Native.jpg",
  },
  {
    title: "Kelas Online Belajar Dasar HTML",
    issuer: "CODEPOLITAN",
    year: "Jan 2024",
    image: "html.jpg",
  },
  {
    title: "Kelas Online Belajar Dasar CSS",
    issuer: "CODEPOLITAN",
    year: "Jan 2024",
    image: "CSS.jpg",
  },
];

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(prefersReduced());
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen, threshold]);
  return [ref, seen];
}

function CertImage({ src, title, className }) {
  const [failed, setFailed] = useState(!src);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={`Sertifikat ${title}`}
        className={`grid aspect-4/3 place-items-center bg-linear-to-br from-white to-blush ${className}`}
      >
        <span className="px-4 text-center font-display text-sm font-semibold text-burgundy/60">
          {title}
        </span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={`Sertifikat ${title}`}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

const Achievements = () => {
  const [ref, seen] = useInView();
  const [openIdx, setOpenIdx] = useState(null);
  const closeRef = useRef(null);
  const triggerRef = useRef(null);

  const open = openIdx !== null;
  const current = open ? certificates[openIdx] : null;

  const move = (dir) =>
    setOpenIdx((i) => (i + dir + certificates.length) % certificates.length);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpenIdx(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      triggerRef.current?.focus();
    };
  }, [open]);

  const reveal = (n) => ({
    className: seen ? "animate-rise" : "opacity-0",
    style: { animationDelay: `${n * 0.12}s` },
  });

  return (
    <section id="achieve" ref={ref} className="relative overflow-hidden bg-white py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 size-150 animate-float rounded-full bg-blush blur-2xl motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-10 hidden size-72 animate-orbit rounded-full border-[1.5px] border-dashed border-burgundy/20 motion-reduce:animate-none lg:block"
      />

      <div className="relative mx-auto max-w-300 px-7">
        <div className="mb-14">
          <div style={reveal(0).style} className={`${reveal(0).className} mb-6 flex items-center gap-4`}>
            <span className="h-0.5 w-10 bg-burgundy" />
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-burgundy">
              Achievements
            </h2>
          </div>
          <h3
            style={reveal(1).style}
            className={`${reveal(1).className} max-w-[18ch] font-display text-3xl font-semibold leading-[1.05] tracking-tight text-burgundy sm:text-4xl`}
          >
            Sertifikat &amp; Pelatihan
          </h3>
          <p style={reveal(2).style} className={`${reveal(2).className} mt-4 max-w-[52ch] text-muted`}>
            Bukti proses belajar yang terus berjalan. Klik sertifikat untuk melihat lebih jelas.
          </p>
        </div>

        <ul className="mx-auto max-w-6xl columns-2 gap-5 md:columns-4">
          {certificates.map((c, i) => (
            <li
              key={c.title}
              style={{ transitionDelay: seen ? `${i * 100}ms` : "0ms" }}
              className={`mb-8 break-inside-avoid transition-all duration-700 ease-out motion-reduce:transition-none ${
                seen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              <button
                type="button"
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setOpenIdx(i);
                }}
                aria-label={`Perbesar sertifikat ${c.title}`}
                className="group block w-full text-left"
              >
                <div className="overflow-hidden rounded-xl border border-line bg-white shadow-[0_18px_28px_-22px_rgba(109,26,47,.45)] transition duration-300 group-hover:-translate-y-1.5 group-hover:border-burgundy/40 group-hover:shadow-[0_26px_36px_-24px_rgba(109,26,47,.6)]">
                  <CertImage
                    src={c.image}
                    title={c.title}
                    className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <p className="mt-2.5 text-[.85rem] font-semibold leading-snug text-burgundy">
                  {c.title}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  {c.issuer} &middot; {c.year}
                </p>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Sertifikat: ${current.title}`}
          onClick={() => setOpenIdx(null)}
          className="fixed inset-0 z-100 grid animate-rise place-items-center bg-burgundy-deep/80 p-4 backdrop-blur-sm motion-reduce:animate-none sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-2xl bg-white p-3 shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)] sm:p-4"
          >
            <CertImage
              key={openIdx}
              src={current.image}
              title={current.title}
              className="max-h-[70vh] w-full rounded-xl object-contain"
            />
            <div className="px-1 pb-1 pt-3">
              <p className="text-sm font-semibold text-burgundy">{current.title}</p>
              <p className="text-xs text-muted">
                {current.issuer} &middot; {current.year}
              </p>
            </div>

            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpenIdx(null)}
              aria-label="Tutup"
              className="absolute -right-3 -top-3 grid size-10 place-items-center rounded-full bg-burgundy text-white shadow-lg transition hover:bg-burgundy-deep"
            >
              <X size={18} />
            </button>
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Sertifikat sebelumnya"
              className="absolute left-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-burgundy shadow-md transition hover:bg-burgundy hover:text-white sm:-left-5"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Sertifikat berikutnya"
              className="absolute right-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-burgundy shadow-md transition hover:bg-burgundy hover:text-white sm:-right-5"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Achievements;