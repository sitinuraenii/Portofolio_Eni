import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, FileText } from "lucide-react";

const groups = [
  {
    id: "edtech",
    title: "Educational Technology",
    projects: [
      {
        name: "Modul Ajar",
        skills: ["Microsoft Word"],
        desc: "Media interaktif untuk melatih berpikir kritis siswa SMK.",
        image: "cover modul ajar.PNG",
        link: "https://drive.google.com/file/d/1IXoh4fWGCK1VLHQ52pVZlORdHGxr-itl/view?usp=sharing",
        cta: "Lihat Dokumen",
      },
      {
        name: "Media pembelajaran",
        skills: ["Microsoft Powerpoint", "Canva", "SlideGo", "Genially"],
        desc: "Alat untuk menyampaikan materi secara visual",
        image: "media ajar.PNG",
        link: "https://view.genially.com/699ab8f9ed6392a7e05c7ae7",
        cta: "Lihat Dokumen",
      },
      {
        name: "Lembar Kerja Peserta Didik (LKPD)",
        skills: ["Microsoft Word", "Website"],
        desc: "Lembar kerja yang dikerjakan siswa untuk mengukur capaian belajar.",
        image: "cover LKPD.PNG",
        link: "https://drive.google.com/file/d/1oeSIHYYK41ikb9nc7jIIqBlhjjgRDSTN/view?usp=sharing",
        cta: "Lihat Dokumen",
      },
      {
        name: "Rubrik Penilaian",
        skills: ["Microsoft Word", "Google Forms", "Quizizz"],
        desc: "Rubrik untuk mengukur capaian belajar.",
        image: "asesmen.PNG",
        link: "https://drive.google.com/file/d/1s3i_tgeD9Ny2DsOA7k3byMrcxllsemxJ/view?usp=sharing",
        cta: "Lihat Dokumen",
      },
    ],
  },
  {
    id: "web",
    title: "Web Development",
    projects: [
      {
        name: "PrimmLearn: Learning Management System",
        role: "Fullstack Developer",
        skills: ["ReactJS", "Laravel", "MySQL", "AI (API Groq dan DeepSeek)", "Pyodide (Python WebAssembly)", "Inertia", "Vite"],
        desc: "PrimmLearn, platform belajar dengan kelas dan penilaian.",
        images: [
          "/Primmlearn.jpg",
          "/lms1.jpg",
          "/lms2.jpg",
          "/lms3.PNG",
        ],
        links: [
          { label: "Open Github", href: "https://github.com/sitinuraenii/primm_learning" },
          { label: "Buka Panduan", href: "https://drive.google.com/file/d/ISI-ID-PANDUAN/view?usp=sharing" },
        ],
      },
      {
        name: "Perpusku",
        role: "Frontend Developer/Tim",
        skills: ["Bootstrap"],
        desc: "Website sekumpulan perpustakaan tempat menyediakan buku di wilayah kota Bandung",
        images: [
          "Perpusku.jpg",
          "/perpusku3.jpg",
          "/perpusku2.jpg",
        ],
        link: "https://github.com/Ersamey/PerpusKu",
        cta: "Open Github",
      },
      {
        name: "Pendaftaran Pasien (Puskesmas-CRUD)",
        role: "Fullstack Developer",
        skills: ["ReactJS", "Golang", "Postman"],
        desc: "Pendaftaran pasien berbasis web dengan fitur CRUD",
        image: "CRUD Puskesmas.jpg",
        link: "https://github.com/sitinuraenii/WebPuskesmas_CRUD",
        cta: "Open Github",
      },
    ],
  },
    {
    id: "design",
    title: "Design",
    type: "gallery",
    projects: [
      {
        name: "Inforgrafis",
        skills: ["Adobe Photoshop"],
        image: "/Infografis.png",
      },
      {
        name: "X Banner",
        skills: ["Figma"],
        image: "/Banner.png",
      },
      {
        name: "Header",
        skills: ["Figma"],
        image: "/Header.png",
      },
      {
        name: "Poster",
        skills: ["Figma"],
        image: "/Poster.png",
      },
    ],
  },
];

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useInView(threshold = 0.2) {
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

const GithubMark = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

function linkMeta(url = "") {
  if (url.includes("github.com")) return { Icon: GithubMark, label: "Open Github" };
  if (url.includes("drive.google.com") || url.includes("docs.google.com"))
    return { Icon: FileText, label: "Lihat Dokumen" };
  return { Icon: ExternalLink, label: "Buka Proyek" };
}

function Thumb({ src, alt, label }) {
  const [failed, setFailed] = useState(!src);
  if (!failed) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className="aspect-16/10 w-full rounded-xl border border-line bg-white object-contain object-top shadow-[0_18px_30px_-18px_rgba(109,26,47,.55)]"
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className="aspect-16/10 w-full overflow-hidden rounded-xl border border-line bg-white shadow-[0_18px_30px_-18px_rgba(109,26,47,.55)]"
    >
      <div className="flex h-5 items-center gap-1 bg-burgundy px-2.5">
        <span className="size-1.5 rounded-full bg-white/60" />
        <span className="size-1.5 rounded-full bg-white/40" />
        <span className="size-1.5 rounded-full bg-white/25" />
      </div>
      <div className="grid h-[calc(100%-1.25rem)] grid-cols-[1.2fr_1fr] items-center gap-3 bg-linear-to-br from-white to-blush p-4">
        <div>
          <p className="font-display text-[.8rem] font-semibold leading-tight text-burgundy">{label}</p>
          <span className="mt-2 block h-1 w-3/4 rounded-full bg-line" />
          <span className="mt-1.5 block h-1 w-1/2 rounded-full bg-line" />
          <span className="mt-3 block h-3 w-12 rounded-full bg-burgundy" />
        </div>
        <div className="grid aspect-square place-items-center rounded-xl bg-rose/40">
          <span className="font-mono text-xs font-semibold text-burgundy">{"</>"}</span>
        </div>
      </div>
    </div>
  );
}

function SlideImage({ src, alt }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="grid size-full place-items-center bg-linear-to-br from-white to-blush"
      >
        <span className="px-4 text-center font-display text-sm font-semibold text-burgundy/60">{alt}</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      draggable={false}
      onError={() => setFailed(true)}
      className="size-full object-contain object-top"
    />
  );
}

function ProjectSlider({ images, name }) {
  const [idx, setIdx] = useState(0);
  const startX = useRef(null);
  const count = images.length;

  const go = (d) => setIdx((i) => (i + d + count) % count);

  const onPointerUp = (e) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  const arrow =
    "absolute top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-burgundy shadow-md transition duration-200 hover:bg-burgundy hover:text-white focus-visible:opacity-100 md:opacity-0 md:group-hover/slider:opacity-100";

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={`Foto proyek ${name}`}
      tabIndex={count > 1 ? 0 : -1}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (startX.current = null)}
      style={{ touchAction: "pan-y" }}
      className="group/slider relative aspect-16/10 w-full select-none overflow-hidden rounded-xl border border-line bg-white outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
    >
      <div
        className="flex size-full transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${idx * 100}%)` }}
      >
        {images.map((src, k) => (
          <div key={src} aria-hidden={k !== idx} className="size-full shrink-0">
            <SlideImage src={src} alt={`${name}, foto ${k + 1} dari ${count}`} />
          </div>
        ))}
      </div>

      {count > 1 && (
        <>
          <span className="absolute right-2.5 top-2.5 rounded-full bg-burgundy-deep/70 px-2 py-0.5 text-[.7rem] font-semibold text-white backdrop-blur-sm">
            {idx + 1} / {count}
          </span>

          <button type="button" onClick={() => go(-1)} aria-label="Foto sebelumnya" className={`${arrow} left-2`}>
            <ChevronLeft size={16} />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Foto berikutnya" className={`${arrow} right-2`}>
            <ChevronRight size={16} />
          </button>

          <div className="absolute inset-x-0 bottom-1 flex justify-center">
            {images.map((src, k) => (
              <button
                key={src}
                type="button"
                onClick={() => setIdx(k)}
                aria-label={`Ke foto ${k + 1}`}
                aria-current={k === idx}
                className="p-1.5"
              >
                <span
                  className={`block h-1.5 rounded-full shadow-sm transition-all duration-300 ${
                    k === idx ? "w-5 bg-burgundy" : "w-1.5 bg-burgundy/35"
                  }`}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

const tilts = ["-rotate-3", "rotate-2", "-rotate-2"];

function ProjectCard({ p, i, seen }) {
  const ref = useRef(null);

  const onMove = (e) => {
    if (prefersReduced() || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
    ref.current.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
  };
  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.setProperty("--rx", "0deg");
    ref.current.style.setProperty("--ry", "0deg");
  };

  return (
    <li
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ transitionDelay: seen ? `${i * 130}ms` : "0ms" }}
      className={`group/card py-3 transition-all duration-700 ease-out motion-reduce:transition-none ${
        seen ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      }`}
    >

      <article
        className={`${tilts[i % tilts.length]} flex h-full flex-col rounded-3xl border border-line bg-white p-4 shadow-[0_24px_40px_-30px_rgba(109,26,47,.45)] transition-all duration-300 ease-out [transform:perspective(900px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] group-hover/card:-translate-y-2 group-hover/card:rotate-0 group-hover/card:border-burgundy/40 group-hover/card:shadow-[0_34px_50px_-32px_rgba(109,26,47,.6)]`}
      >
        {(() => {
          const imgs = p.images ?? (p.image ? [p.image] : []);
          return imgs.length > 0 ? (
            <ProjectSlider images={imgs} name={p.name} />
          ) : (
            <Thumb src={null} alt={`Tampilan proyek ${p.name}`} label={p.name} />
          );
        })()}

        <div className="mt-5 flex flex-1 flex-col">
          <h4 className="font-display text-xl font-semibold leading-snug text-burgundy">{p.name}</h4>
          {p.role && <p className="mt-1 font-medium text-ink">{p.role}</p>}
          <p className="mt-2 text-sm leading-relaxed text-muted">{p.desc}</p>

          <ul aria-label="Keterampilan teknis" className="mt-4 flex flex-wrap gap-2">
            {p.skills.map((s) => (
              <li
                key={s}
                className="rounded-full bg-burgundy px-3.5 py-1.5 text-[.82rem] font-semibold text-white shadow-[0_10px_18px_-10px_rgba(109,26,47,.8)]"
              >
                {s}
              </li>
            ))}
          </ul>

          {(() => {
            const links = p.links ?? (p.link ? [{ href: p.link, label: p.cta }] : []);
            const valid = links.filter((l) => l.href);
            if (!valid.length) return null;
            return (
              <div
                className={`mt-auto flex flex-wrap gap-2 mb-3 pt-6 ${
                  valid.length > 1 ? "justify-between" : "justify-center"
                }`}
              >
                {valid.map((l) => {
                  const { Icon, label } = linkMeta(l.href);
                  const text = l.label ?? label;
                  return (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${text}: ${p.name} (buka di tab baru)`}
                      className="inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-line bg-white px-3.5 py-2 text-[.8rem] font-semibold text-muted transition duration-200 hover:border-burgundy hover:bg-burgundy hover:text-white"
                    >
                      <Icon className="size-4" />
                      {text}
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-200 group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5"
                      />
                    </a>
                  );
                })}
              </div>
            );
          })()}
        </div>
      </article>
    </li>
  );
}

function DesignItem({ p, i, seen }) {
  const [failed, setFailed] = useState(!p.image);

  return (
    <li
      style={{ transitionDelay: seen ? `${i * 130}ms` : "0ms" }}
      className={`group/design mb-5 break-inside-avoid transition-all duration-700 ease-out motion-reduce:transition-none ${
        seen ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      }`}
    >
      <figure>
        <div className="overflow-hidden border border-line bg-white shadow-[0_24px_40px_-30px_rgba(109,26,47,.45)] transition duration-300 group-hover/design:-translate-y-1.5 group-hover/design:border-burgundy/40 group-hover/design:shadow-[0_34px_50px_-32px_rgba(109,26,47,.6)]">
          {failed ? (
            <div
              role="img"
              aria-label={`Karya desain ${p.name}`}
              className="grid aspect-4/3 w-full place-items-center bg-linear-to-br from-white to-blush"
            >
              <span className="font-display text-sm font-semibold text-burgundy/60">{p.name}</span>
            </div>
          ) : (
            <img
              src={p.image}
              alt={`Karya desain: ${p.name}`}
              loading="lazy"
              onError={() => setFailed(true)}
              className="block h-auto w-full transition-transform duration-500 ease-out group-hover/design:scale-105"
            />
          )}
        </div>

        <figcaption className="mt-2 px-0.5">
          <h4 className="font-display text-[.8rem] font-semibold leading-snug text-burgundy">{p.name}</h4>
          <ul aria-label="Keterampilan teknis" className="mt-1.5 flex flex-wrap gap-1">
            {p.skills.map((s) => (
              <li
                key={s}
                className="rounded-full bg-burgundy px-2 py-0.5 text-[.65rem] font-semibold text-white"
              >
                {s}
              </li>
            ))}
          </ul>
        </figcaption>
      </figure>
    </li>
  );
}

function Panel({ group, index, total, active, onActive, onNext }) {
  const [ref, seen] = useInView(0.2);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && onActive(index),
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, index, onActive]);

  const reveal = (n) => ({
    className: seen ? "animate-rise" : "opacity-0",
    style: { animationDelay: `${n * 0.12}s` },
  });
  const last = index === total - 1;

  return (
    <div
      id={`projects-${group.id}`}
      ref={ref}
      data-active={active}
      className={`relative flex min-h-screen items-center overflow-hidden py-24 ${
        index % 2 === 1 ? "bg-blush/70" : "bg-white"
      }`}
    >

      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-96 animate-orbit rounded-full border-[1.5px] border-dashed border-burgundy/20 motion-reduce:animate-none"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 left-[4%] hidden size-4 animate-float rounded-full bg-rose [animation-delay:-1.5s] motion-reduce:animate-none lg:block"
      />

      <div className="relative mx-auto w-full max-w-300 px-7">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div style={reveal(0).style} className={`${reveal(0).className} mb-5 flex items-center gap-4`}>
              <span className="h-0.5 w-10 bg-burgundy" />
              <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-burgundy">
                Proyek
              </h2>
            </div>
            <h5
              style={reveal(1).style}
              className={`${reveal(1).className} font-display text-3xl font-semibold leading-[1.05] tracking-tight text-burgundy sm:text-4xl`}
            >
              {group.title}
            </h5>
            <p style={reveal(2).style} className={`${reveal(2).className} mt-4 max-w-[48ch] text-muted`}>
              {group.blurb}
            </p>
          </div>

        </div>

        {group.type === "gallery" ? (
          <ul className="mx-auto max-w-5xl columns-2 gap-4 lg:columns-3">
            {group.projects.map((p, i) => (
              <DesignItem key={p.name} p={p} i={i} seen={seen} />
            ))}
          </ul>
        ) : (
          <ul className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {group.projects.map((p, i) => (
              <ProjectCard key={p.name} p={p} i={i} seen={seen} />
            ))}
          </ul>
        )}

        {!last && (
          <div className="mt-13 flex justify-center">
            <button
              type="button"
              onClick={onNext}
              className="group inline-flex items-center gap-3 rounded-full border-[1.5px] border-burgundy px-6 py-3 text-sm font-semibold text-burgundy transition hover:bg-burgundy hover:text-white"
            >
              Lanjut: {groups[index + 1].title}
              <ArrowDown size={16} className="animate-bounce motion-reduce:animate-none" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const Projects = () => {
  const [active, setActive] = useState(0);

  const goTo = (i) =>
    document
      .getElementById(`projects-${groups[i].id}`)
      ?.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth", block: "start" });

  return (
    <section id="projects" className="relative">

      {groups.map((g, i) => (
        <Panel
          key={g.id}
          group={g}
          index={i}
          total={groups.length}
          active={active === i}
          onActive={setActive}
          onNext={() => goTo(i + 1)}
        />
      ))}
    </section>
  );
};

export default Projects;