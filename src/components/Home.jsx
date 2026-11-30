import { useEffect, useRef, useState } from "react";
import { ArrowDown} from "lucide-react";

const roles = [
  "Digital Learning Developer",
  "Learning & Development",
  "Web Development",
  "Educational Technology",
];


const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useTyped(words) {
  const [text, setText] = useState(prefersReduced() ? words[0] : "");
  useEffect(() => {
    if (prefersReduced()) return;
    let wi = 0, ci = 0, deleting = false, timer;
    const tick = () => {
      const word = words[wi];
      ci += deleting ? -1 : 1;
      setText(word.slice(0, ci));
      let delay = deleting ? 35 : 80;
      if (!deleting && ci === word.length) { deleting = true; delay = 1600; }
      else if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; delay = 350; }
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 600);
    return () => clearTimeout(timer);
  }, [words]);
  return text;
}

function Counter({ to, plus }) {
  const [n, setN] = useState(prefersReduced() ? to : 0);
  useEffect(() => {
    if (prefersReduced()) return;
    let raf, start = null;
    const t = setTimeout(() => {
      const step = (ts) => {
        start = start ?? ts;
        const p = Math.min((ts - start) / 1600, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, 900);
    return () => { clearTimeout(t); cancelAnimationFrame(raf); };
  }, [to]);
  return <>{n.toLocaleString("id-ID")}{plus && n === to ? "+" : ""}</>;
}

const rise = "opacity-0 animate-rise motion-reduce:animate-none motion-reduce:opacity-100";
const layer =
  "pointer-events-none absolute inset-0 grid place-items-center transition-transform duration-200 ease-out";
const parallax = (d) => ({
  transform: `translate(calc(var(--mx, 0) * ${d}px), calc(var(--my, 0) * ${d}px))`,
});
const stagger = (i) => ({ animationDelay: `${i * 0.12}s` });

const Home = () => {
  const typed = useTyped(roles);
  const [activeChip, setActiveChip] = useState(null);
  const [photo, setPhoto] = useState(null);
  const visualRef = useRef(null);
  const sectionRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => () => photo && URL.revokeObjectURL(photo), [photo]);

  const handlePointerMove = (e) => {
    if (prefersReduced()) return;
    const s = sectionRef.current, v = visualRef.current;
    if (s) {
      const r = s.getBoundingClientRect();
      s.style.setProperty("--gx", `${e.clientX - r.left}px`);
      s.style.setProperty("--gy", `${e.clientY - r.top}px`);
    }
    if (v) {
      const r = v.getBoundingClientRect();
      v.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      v.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    }
  };

  const handleFile = (e) => {
    const f = e.target.files?.[0];
    if (f) setPhoto(URL.createObjectURL(f));
  };


  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative flex min-h-screen flex-col overflow-hidden bg-linear-to-b from-white via-blush to-white pt-18"
    >

    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-32 top-10 size-150 animate-float rounded-full bg-rose/45 blur-2xl motion-reduce:animate-none"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -left-40 bottom-20 size-150 animate-float rounded-full bg-burgundy/10 blur-2xl [animation-delay:-2.5s] motion-reduce:animate-none"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/3 top-1/4 size-125 rounded-full bg-rose/20 blur-2xl"
    />

      <div
        aria-hidden="true"
        className="absolute inset-0 animate-drift bg-[radial-gradient(rgba(109,26,47,.16)_1px,transparent_1px)] bg-size-[28px_28px] mask-[radial-gradient(ellipse_at_72%_42%,#000,transparent_70%)] motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 size-130 rounded-full bg-[radial-gradient(circle,rgba(217,169,179,.38),transparent_65%)] transition-transform duration-300 ease-out"
        style={{ transform: "translate(var(--gx, 65%), var(--gy, 30%)) translate(-50%, -50%)" }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-300 flex-1 items-center gap-10 px-7 pb-12 pt-6 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <p
            className={`${rise} mb-2 text-lg font-medium text-muted sm:text-xl`}
            style={stagger(1)}
          >
            Hallo, Saya
          </p>
          <h1
            className={`${rise} mb-2.5 font-display text-[clamp(1rem,3vw,2rem)] font-semibold leading-[1.05] tracking-tight text-burgundy`}
            style={stagger(2)}
          >
            Siti Nuraeni S.Pd.
          </h1>

          <p
            className={`${rise} mb-3 min-h-[2.2em] text-[clamp(1.2rem,2vw,1rem)] font-medium text-muted`}
            style={stagger(3)}
          >
            <span className="animate-caret border-r-[3px] border-burgundy pr-1 font-semibold text-burgundy motion-reduce:animate-none">
              {typed}
            </span>
          </p>

          <div className={`${rise} flex flex-wrap gap-3`} style={stagger(5)}>
            <a
              href="#about"
              className="group inline-flex items-center gap-2.5 rounded-xl border-[1.5px] border-burgundy bg-burgundy px-6 py-3.5 text-[.96rem] font-semibold text-white transition hover:-translate-y-0.5 hover:border-burgundy-deep hover:bg-burgundy-deep"
            >
              Selengkapnya
              <ArrowDown size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="https://drive.google.com/file/d/1hdzQmBrvlzmi5oso9R0VEhPVZ3r_VgI5/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-xl border-[1.5px] border-burgundy px-6 py-3.5 text-[.96rem] font-semibold text-burgundy transition hover:-translate-y-0.5 hover:bg-blush"
            >
              Resume/CV
            </a>
          </div>

        </div>

        <div
          ref={visualRef}
          className="relative order-first grid min-h-120 place-items-center lg:order-0 lg:min-h-135"
        >
          <div className="absolute aspect-square w-[min(350px,80%)] animate-orbit rounded-full border-[1.5px] border-dashed border-burgundy/40 motion-reduce:animate-none" />
          <div className="absolute aspect-square w-[min(450px,95%)] animate-orbit-rev rounded-full border border-burgundy/15 motion-reduce:animate-none" />
          <div className={layer} style={parallax(6)}>
          <div className="animate-float [animation-duration:6s] motion-reduce:animate-none">
            <div className="animate-sway motion-reduce:animate-none">
              <div
                className={`${rise} pointer-events-auto aspect-3/4 w-[min(200px,50vw)] rotate-6 rounded-3xl bg-burgundy p-1 shadow-[0_18px_30px_-20px_rgba(109,26,47,.45)] transition duration-500 ease-out hover:rotate-0`}
              >
                <img
                  src="/home2.jpg"
                  alt="Foto profil Siti Nuraeni"
                  className="size-full rounded-[20px] object-cover object-[35%_top] md:object-top"
                />
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>

    </section>
  );
};

export default Home;