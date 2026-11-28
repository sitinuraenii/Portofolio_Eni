import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";

const LinkedinMark = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

const WhatsappMark = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.05 21.78h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 7c0 5.45-4.44 9.89-9.89 9.89ZM20.52 3.45A11.8 11.8 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.41Z" />
  </svg>
);

const GithubMark = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

const contacts = [
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/siti-nuraeni2/",
    href: "https://linkedin.com/in/siti-nuraeni2/",
    icon: LinkedinMark,
    external: true,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "+62 822-9523-3362",
    href: "https://wa.me/6282295233362?text=Halo%20Siti%2C%20saya%20melihat%20portofolio%20Anda.",
    icon: WhatsappMark,
    external: true,
    copy: "+6282295233362",
  },
  {
    id: "email",
    label: "Email",
    value: "sitinuraeni8754@gmail.com",
    href: "mailto:sitinuraeni8754@gmail.com",
    icon: Mail,
    copy: "sitinuraeni8754@gmail.com",
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/sitinuraenii",
    href: "https://github.com/sitinuraenii",
    icon: GithubMark,
    external: true,
  },
];

const photos = [
  { src: "/kegiatan1.jpeg", alt: "Suasana kelas saat mengajar" },
  { src: "/kegiatan2.jpeg", alt: "Mendampingi siswa di laboratorium komputer" },
  { src: "/kegiatan3.jpeg", alt: "Foto bersama siswa" },
  { src: "/kegiatan4.jpeg", alt: "Membimbing siswa mengerjakan proyek" },
  { src: "/kegiatan6.jpeg", alt: "Praktik di laboratorium komputer" },
  { src: "/kegiatan7.jpeg", alt: "Berdiskusi bersama siswa" },
];

const tilts = [
  "-rotate-6",
  "rotate-3",
  "-rotate-3",
  "rotate-6",
  "-rotate-2",
  "rotate-4",
];

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useInView(threshold = 0.15) {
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

function Photo({ src, alt }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="grid aspect-4/3 w-full place-items-center bg-linear-to-br from-white to-rose/40"
      >
        <span className="px-3 text-center text-xs font-semibold text-burgundy/60">Foto kegiatan</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className="aspect-4/3 w-full object-cover"
    />
  );
}

const Contact = () => {
  const [ref, seen] = useInView();
  const [copied, setCopied] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(null), 1800);
    } catch {
    }
  };

  const reveal = (n) => ({
    className: seen ? "animate-rise" : "opacity-0",
    style: { animationDelay: `${n * 0.12}s` },
  });

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden bg-white pb-10 pt-28">
      {/* hiasan latar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 size-150 animate-float rounded-full bg-blush blur-2xl motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 size-125 animate-float rounded-full bg-rose/30 blur-2xl [animation-delay:-2.5s] motion-reduce:animate-none"
      />

      <div className="relative mx-auto max-w-300 px-7">
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1fr]">
          <div>
            <div style={reveal(0).style} className={`${reveal(0).className} mb-6 flex items-center gap-4`}>
              <span className="h-0.5 w-10 bg-burgundy" />
              <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-burgundy">
                Contact
              </h2>
            </div>

            <h3
              style={reveal(1).style}
              className={`${reveal(1).className} font-display text-2xl font-semibold uppercase leading-[1.02] tracking-tight text-burgundy sm:text-5xl`}
            >
              Terima kasih
            </h3>
            <p style={reveal(2).style} className={`${reveal(2).className} mt-4 max-w-[44ch] text-muted`}>
              Terima kasih sudah melihat portofolio saya. Klik salah satu kontak di bawah untuk langsung terhubung!
            </p>

            <ul className="mt-9 grid gap-3.5">
              {contacts.map((c, i) => {
                const Icon = c.icon;
                const done = copied === c.id;
                return (
                  <li
                    key={c.id}
                    style={{ transitionDelay: seen ? `${300 + i * 110}ms` : "0ms" }}
                    className={`flex items-stretch gap-2 transition-all duration-700 ease-out motion-reduce:transition-none ${
                      seen ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
                    }`}
                  >
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      aria-label={`${c.label}: ${c.value}${c.external ? " (buka di tab baru)" : ""}`}
                      className="group flex min-w-0 flex-1 items-center gap-4 rounded-2xl border border-line bg-white p-3.5 pr-4 transition duration-300 hover:-translate-y-0.5 hover:border-burgundy hover:bg-burgundy hover:shadow-[0_20px_32px_-22px_rgba(109,26,47,.7)]"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-burgundy text-white transition duration-300 group-hover:bg-white group-hover:text-burgundy">
                        <Icon className="size-5.5" strokeWidth={2} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted transition-colors group-hover:text-rose">
                          {c.label}
                        </span>
                        <span className="block truncate font-medium text-ink transition-colors group-hover:text-white">
                          {c.value}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={18}
                        className="shrink-0 text-burgundy transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      />
                    </a>

                    {c.copy && (
                      <button
                        type="button"
                        onClick={() => copy(c.id, c.copy)}
                        aria-label={done ? `${c.label} sudah disalin` : `Salin ${c.label}`}
                        className={`grid w-12 shrink-0 place-items-center rounded-2xl border transition duration-200 ${
                          done
                            ? "border-burgundy bg-burgundy text-white"
                            : "border-line bg-white text-burgundy hover:border-burgundy hover:bg-blush"
                        }`}
                      >
                        {done ? <Check size={18} /> : <Copy size={18} />}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
            <p role="status" className="mt-3 h-5 text-sm font-medium text-burgundy">
              {copied ? "Tersalin ke papan klip." : ""}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5 px-2 sm:gap-7">
            {[0, 1].map((col) => (
              <div key={col} className={`grid content-start gap-5 sm:gap-7 ${col === 1 ? "mt-10 sm:mt-14" : ""}`}>
                {photos.slice(col * 3, col * 3 + 3).map((p, k) => {
                  const idx = col * 3 + k;
                  return (
                    <div
                      key={p.src}
                      style={{ transitionDelay: seen ? `${200 + idx * 120}ms` : "0ms" }}
                      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
                        seen ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
                      }`}
                    >
                      <figure
                        style={{ animationDelay: `${-idx * 0.9}s` }}
                        className={`${tilts[idx]} animate-float overflow-hidden rounded-xl border-4 border-white bg-white shadow-[0_22px_34px_-20px_rgba(109,26,47,.55)] transition duration-300 hover:z-10 hover:rotate-0 hover:scale-105 motion-reduce:animate-none`}
                      >
                        <Photo src={p.src} alt={p.alt} />
                      </figure>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <p className="mt-20 border-t border-line pt-6 text-center text-sm text-muted">
          &copy; 2026 Siti Nuraeni
        </p>
      </div>
    </section>
  );
};

export default Contact;