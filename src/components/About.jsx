import { useEffect, useRef, useState } from "react";
import { BookOpen, GraduationCap, Monitor, Users } from "lucide-react";

const highlights = [
  { icon: GraduationCap, value: "3,80", label: "IPK lulusan Pendidikan Ilmu Komputer" },
  { icon: Users, value: "2 kelas", label: "Pengalaman mengajar 32 dan 29 siswa" },
  { icon: Monitor, value: "LMS", label: "Merancang website media pembelajaran" },
];

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* memunculkan elemen saat masuk layar */
function useInView() {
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
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return [ref, seen];
}

const About = () => {
  const [ref, seen] = useInView();
  const [photoError, setPhotoError] = useState(false);

  const reveal = (i) => ({
    className: seen ? "animate-rise" : "opacity-0",
    style: { animationDelay: `${i * 0.12}s` },
  });

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-white py-24">
      {/* hiasan lingkaran lembut */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 size-96 rounded-full bg-blush"
      />

      <div className="relative mx-auto max-w-300 px-7">
        {/* judul section */}
        <div {...reveal(0)} className={`${reveal(0).className} mb-9 flex items-center gap-4`}>
          <span className="h-0.5 w-10 bg-burgundy" />
          <h2 className="font-display text-lg font-semibold uppercase tracking-[0.2em] text-burgundy">
            Tentang Saya
          </h2>
        </div>

        <div className="grid items-start gap-14 lg:grid-cols-[.7fr_1.2fr]">
          <div {...reveal(1)} className={`${reveal(1).className} mx-auto w-full max-w-70 text-center lg:mx-11 lg:mt-11`}>
            <div className="relative">
   
              <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-3xl border-[1.5px] border-burgundy" />
              <div className="relative aspect-4/5 overflow-hidden rounded-3xl bg-linear-to-b from-[#f8e4e8] to-[#eab9c4] shadow-[0_30px_60px_-30px_rgba(109,26,47,.5)]">
                {photoError ? (
                  <svg viewBox="0 0 300 375" aria-hidden="true" className="size-full">
                    <circle cx="150" cy="150" r="48" fill="#F2C9B4" />
                    <path d="M98 150c0-60 104-60 104 0-14-27-33-36-52-36s-38 9-52 36z" fill="#6D1A2F" />
                    <path d="M30 375c0-80 52-125 120-125s120 45 120 125z" fill="#6D1A2F" />
                    <path d="M118 256l32 52 32-52z" fill="#fff" />
                  </svg>
                ) : (
                  <img
                    src="/profil.jpg"
                    alt="Siti Nuraeni"
                    className="size-full object-cover object-[35%_top] md:object-top"
                    onError={() => setPhotoError(true)}
                  />
                )}
              </div>
            </div>
          </div>

          <div>
            <p {...reveal(1)} className={`${reveal(1).className} text-lg leading-relaxed text-muted text-justify`}>
              <strong className="font-semibold text-burgundy">
                Fresh Graduate Pendidikan Ilmu Komputer
              </strong>{" "}
              dari Universitas Pendidikan Indonesia dengan IPK 3,80. Berpengalaman mengajar (32 siswa
              dan 29 siswa) dan merancang modul ajar, materi ajar dan instrumen evaluasi. Selain itu,
              berpengalaman merancang website Learning Management System (media pembelajaran).
              Terbiasa mengoordinasikan program dan peserta melalui kepanitiaan, serta didukung
              kemampuan teknologi untuk mengembangkan konten pembelajaran digital. Siap berkontribusi
              dalam analisis kebutuhan belajar, penyusunan materi, dan pelaksanaan pelatihan.
            </p>

            <div
              {...reveal(4)}
              className={`${reveal(6).className} mt-5 rounded-2xl border border-line bg-blush p-4 sm:p-5`}
            >
              <h3 className="mb-2 flex items-center gap-2 font-display text-2xl font-semibold text-burgundy">
                <GraduationCap size={26} />
                Pendidikan
              </h3>

              <div className="relative border-l-2 border-line pl-6">
                <span className="absolute -left-2.25 top-1.5 size-4 rounded-full border-4 border-blush bg-burgundy" />
                <time className="text-sm font-semibold text-burgundy">2022 - 2026</time>
                <p className="mt-1 font-semibold text-ink">
                  Pendidikan Ilmu Komputer - Universitas Pendidikan Indonesia
                </p>
                <p className="mt-3 flex gap-2.5 text-muted">
                  <BookOpen size={18} className="mt-1 shrink-0 text-burgundy" />
                  <span>
                    <span className="font-medium text-ink">Skripsi:</span> Rancang Bangun Media
                    Pembelajaran Interaktif Berbasis Pendekatan PRIMM Untuk Meningkatkan Berpikir
                    Kritis Siswa SMK
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;