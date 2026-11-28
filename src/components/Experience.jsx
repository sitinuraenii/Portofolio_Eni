import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, FileText } from "lucide-react";

const categories = [
  {
    id: "magang",
    label: "Magang",
    desc: "Guru",
    items: [
      {
        role: "Guru",
        org: "SMK Negeri 2 Bandung",
        period: "Feb 2025 - Jun 2025",
        place: "Cihapit, Bandung",
        tags: ["Microsoft Excel", "Microsoft Word/Google Docs", "Microsoft Powerpoint"],
        photos: [
          "P3K.jpg",
          "dukum magang1.jpeg",
          "dokum magang.jpeg",
        ],
        links: [
          {
            label: "Buka Modul Ajar",
            href: "https://drive.google.com/file/d/1HpkvopPeiKEFiesY_cmDi855Aahw5w5-/view?usp=sharing",
          },
          { label: "Buka Media Ajar", href: "https://drive.google.com/file/d/1olmNLF1NmS-HeTcAnYi2SoMpQ484BA79/view?usp=sharing" },
          { label: "Buka Lembar Kerja", href: "https://drive.google.com/file/d/1HQkVmMZRN-VVRGU-0mVqvAOWyhznSyt6/view?usp=sharing" },
        ],
        jobdesc: [
          "Merancang perangkat pembelajaran lengkap untuk satu pertemuan, meliputi modul ajar, media ajar, dan evaluasi Lembar Kerja Peserta Didik (LKPD)",
          "Mengajar Pemrograman dasar untuk 32 siswa Kelas X Program Pengembangan Perangkat Lunak dan Gim (PPLG)",
          "Membimbing satu kelompok (5 siswa) dalam merancang dan mengembangkan website sederhana meliputi frontend, backend, dan database, hingga proyek akhir selesai tepat waktu",
          "Merekap dan memverifikasi penerima dana bantuan PIP siswa di bidang Tata Usaha ",
          "Memeriksa memeriksa surat untuk keperluan kelas XI yang akan melaksanakan Praktek Kerja Lapangan di bidang Hubungan Industri",
          "Merekapitulasi administrasi yang berkaitan dengan kedisiplinan siswa di bidang Kesiswaan",
          "Melakukan rekapitulasi nilai Ujian Sekolah kelas XII dari berbagai jurusan dan Mengelola pendataan nomor ijazah siswa kelas XII yang telah lulus di bidang Kurikulum",
        ],
      },
    ],
  },
  {
    id: "organisasi",
    label: "Organisasi",
    desc: "Koordinasi dan berkolaborasi bersama tim",
    items: [
      {
        role: "Penanggung Jawab Perlombaan Karya Tulis Ilmiah",
        org: "Dies Natalis 19 Keluarga Mahasiswa Ilmu Komputer",
        period: "Oct 2024 - Dec 2024",
        place: "Universitas Pendidikan Indonesia",
        tags: ["Google Docs","Microsoft Excel", "Canva"],
        photos: ["Perlombaan.jpg", "Dinamik.jpeg"],
        jobdesc: [
          "Mengelola administrasi untuk 23 peserta meliputi proses pendaftaran, verifikasi berkas, hingga pengumpulan karya final",
          "Merancang Guidebook lomba karya tulis ilmiah, termasuk persyaratan peserta, kriteria penilaian, dan alur dari seleksi hingga penentuan pemenang",
        ],
      },
      {
        role: "Staff Hubungan Masyarakat",
        org: "Wisuda Gelombang 3 Keluarga Mahasiswa Ilmu Komputer",
        period: "Sep 2024 - Oct 2024",
        place: "Universitas Pendidikan Indonesia",
        tags: ["Whatsapp", "Koordinasi", "Komunikasi"],
        photos: ["Wisgel.jpg"],
        jobdesc: [
          "Mengoordinasikan penyampaian undangan wisuda kepada sekitar 100 wisudawan dan 2 dosen ketua program studi, serta memastikan undangan diterima tepat waktu dan akurat",
          "Bertugas sebagai Liaison Officer (LO) wisudawan, mengoordinasikan penyebaran informasi hingga umpan balik (feedback)",
        ],
      },
      {
        role: "Staff Kerohanian",
        org: "Badan Eksekutif Mahasiswa Keluarga Mahasiswa Ilmu Komputer",
        period: "Mar 2023 - Jan 2024",
        place: "Universitas Pendidikan Indonesia",
        tags: ["Microsoft Excel", "Figma"],
        photos: ["BEM.jpg", "bem1.jpeg", "BEM2.jpeg", "BEM3.jpeg"],
        jobdesc: [
          "Mengomunikasikan informasi program infak mingguan dengan efektif melalui poster dan platform media sosial untuk meningkatkan partisipasi dan kesadaran",
          "Mengembangkan materi visual kreatif seperti poster, konten media sosial, dan banner untuk mempromosikan program kerja Divisi Kerohanian secara efektif",
          "Mengelola dokumentasi dan pelaporan hasil pengumpulan infak mingguan selama 10 bulan, dengan total dana terkumpul Rp.796.844 yang disampaikan tepat waktu",
        ],
      },
    ],
  },
];

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const pad = (n) => String(n).padStart(2, "0");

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

function SlideImage({ src, alt }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="grid size-full place-items-center bg-linear-to-br from-white to-rose/40"
      >
        <span className="px-4 text-center text-sm font-semibold text-burgundy/60">Foto kegiatan</span>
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
      className="size-full object-contain"
    />
  );
}

function PhotoSlider({ photos, label }) {
  const [idx, setIdx] = useState(0);
  const startX = useRef(null);
  const count = photos.length;

  const go = (d) => setIdx((i) => (i + d + count) % count);

  const onPointerUp = (e) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  const arrow =
    "absolute top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-burgundy shadow-md transition duration-200 hover:bg-burgundy hover:text-white focus-visible:opacity-100 md:opacity-0 md:group-hover/slider:opacity-100";

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={`Foto kegiatan ${label}`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (startX.current = null)}
      style={{ touchAction: "pan-y" }}
      className="group/slider relative aspect-5/4 select-none overflow-hidden rounded-2xl bg-blush outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
    >
      <div
        className="flex size-full transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${idx * 100}%)` }}
      >
        {photos.map((src, k) => (
          <div key={src} aria-hidden={k !== idx} className="size-full shrink-0">
            <SlideImage src={src} alt={`${label}, foto ${k + 1} dari ${count}`} />
          </div>
        ))}
      </div>

      {count > 1 && (
        <>
          <span className="absolute right-3 top-3 rounded-full bg-burgundy-deep/70 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            {idx + 1} / {count}
          </span>

          <button type="button" onClick={() => go(-1)} aria-label="Foto sebelumnya" className={`${arrow} left-3`}>
            <ChevronLeft size={18} />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Foto berikutnya" className={`${arrow} right-3`}>
            <ChevronRight size={18} />
          </button>

          <div className="absolute inset-x-0 bottom-2 flex justify-center">
            {photos.map((src, k) => (
              <button
                key={src}
                type="button"
                onClick={() => setIdx(k)}
                aria-label={`Ke foto ${k + 1}`}
                aria-current={k === idx}
                className="p-1.5"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    k === idx ? "w-6 bg-white" : "w-2 bg-white/60"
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

function ExperienceItem({ item, i }) {
  const [ref, seen] = useInView(0.15);
  const right = i % 2 === 1;
  const hasPhotos = item.photos?.length > 0;

  return (
    <li
      ref={ref}
      className={`border-b border-line py-10 transition-all duration-700 ease-out first:pt-0 last:border-b-0 motion-reduce:transition-none ${
        seen
          ? "translate-x-0 translate-y-0 opacity-100"
          : `translate-y-8 opacity-0 md:translate-y-0 ${right ? "md:translate-x-16" : "md:-translate-x-16"}`
      }`}
    >
      <article
        className={`flex flex-col gap-6 md:items-center md:gap-20 ${
          right ? "md:flex-row-reverse" : "md:flex-row"
        }`}
      >
        {hasPhotos && (
          <div className="md:w-[30%] md:shrink-0">
            <PhotoSlider photos={item.photos} label={item.role} />

            {item.links?.some((l) => l.href) && (
              <ul aria-label="Dokumen terkait" className="mt-4 flex flex-wrap gap-2">
                {item.links
                  .filter((l) => l.href)
                  .map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${l.label} (buka di tab baru)`}
                        className="group inline-flex items-center gap-2 rounded-full border-[1.5px] border-burgundy px-4 py-2 text-xs font-semibold text-burgundy transition duration-200 hover:-translate-y-0.5 hover:bg-burgundy hover:text-white"
                      >
                        <FileText size={14} />
                        {l.label}
                      </a>
                    </li>
                  ))}
              </ul>
            )}
          </div>
        )}

        <div className="flex flex-1 flex-col justify-center">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
            <div>
              <h4 className="font-display text-xl font-semibold leading-snug text-burgundy">
                {item.role}
              </h4>
              <p className="mt-1 font-medium text-ink">{item.org}</p>
              <p className="mt-0.5 text-sm text-muted">{item.place}</p>
            </div>
            <span className="shrink-0 pt-1 text-xs font-semibold uppercase tracking-[0.14em] text-burgundy sm:whitespace-nowrap sm:text-right">
              {item.period}
            </span>
          </div>

          <p className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[.82rem] font-medium text-burgundy">
            {item.tags.map((t, k) => (
              <span key={t} className="flex items-center gap-3">
                {k > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-current opacity-50" />}
                {t}
              </span>
            ))}
          </p>

          <ul className="mt-4">
            {item.jobdesc.map((d) => (
              <li
                key={d}
                className="flex gap-3.5 border-t border-line py-2.5 text-[.88rem] leading-relaxed text-muted first:border-t-0"
              >
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-burgundy" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </li>
  );
}

const Experience = () => {
  const [ref, seen] = useInView();
  const [view, setView] = useState(null); // null = pilihan kategori
  const panelRef = useRef(null);
  const firstRender = useRef(true);

  const category = categories.find((c) => c.id === view);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    panelRef.current?.focus({ preventScroll: true });
  }, [view]);

  const reveal = (i) => ({
    className: seen ? "animate-rise" : "opacity-0",
    style: { animationDelay: `${i * 0.12}s` },
  });

  return (
    <section id="experience" ref={ref} className="relative overflow-hidden bg-white py-30">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 size-112 animate-float rounded-full bg-blush motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/3 hidden size-96 animate-orbit rounded-full border-[1.5px] border-dashed border-burgundy/25 motion-reduce:animate-none lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[6%] top-[38%] hidden size-5 animate-float rounded-full bg-rose [animation-delay:-2s] motion-reduce:animate-none lg:block"
      />

      <div className="relative mx-auto max-w-300 px-5">
        <div className="mb-14">
          <div style={reveal(0).style} className={`${reveal(0).className} mb-6 flex items-center gap-4`}>
            <span className="h-0.5 w-10 bg-burgundy" />
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-burgundy">
              Pengalaman
            </h2>
          </div>
        </div>

        <div
          ref={panelRef}
          tabIndex={-1}
          key={view ?? "pilihan"}
          className="animate-rise outline-none motion-reduce:animate-none"
        >

          {!category && (
            <div className="grid gap-6 sm:grid-cols-2">
              {categories.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setView(c.id)}
                  style={reveal(2 + i).style}
                  className={`${reveal(2 + i).className} group relative flex min-h-56 flex-col justify-between overflow-hidden rounded-2xl border border-line bg-white p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-burgundy hover:bg-burgundy hover:shadow-[0_20px_35px_-20px_rgba(109,26,47,.5)] sm:p-7`}
                >
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-full border-[1.5px] border-burgundy text-burgundy transition duration-300 group-hover:rotate-45 group-hover:border-white group-hover:bg-white">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>
                  <div>
                    <h4 className="font-display text-4xl font-semibold text-burgundy transition-colors duration-300 group-hover:text-white">
                      {c.label}
                    </h4>
                    <p className="mt-3 max-w-[34ch] text-muted transition-colors duration-300 group-hover:text-white/80">
                      {c.desc}
                    </p>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-burgundy transition-colors duration-300 group-hover:text-rose">
                      {c.items.length} pengalaman
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {category && (
            <div>
              <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setView(null)}
                  className="group inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-burgundy px-5 py-2.5 text-sm font-semibold text-burgundy transition hover:bg-burgundy hover:text-white"
                >
                  <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
                  Kembali
                </button>
                <p className="font-display text-2xl font-semibold text-burgundy">{category.label}</p>
              </div>

             <ol>
                {category.items.map((item, i) => (
                  <ExperienceItem key={item.role} item={item} i={i} />
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Experience;