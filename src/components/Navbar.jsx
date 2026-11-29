import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Achieve", href: "#achieve" },
];

const sectionIds = [...navLinks.map((l) => l.href.slice(1)), "contact"];

const buttonClass =
  "items-center justify-center rounded-[10px] bg-burgundy px-5 py-2.75 text-[.93rem] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-burgundy-deep";

const linkClass = (on) =>
  `border-b py-3.5 text-[.94rem] font-medium transition-colors duration-200 md:border-b-2 md:py-1.5 ${
    on
      ? "border-burgundy font-semibold text-burgundy"
      : "border-line text-muted hover:text-burgundy md:border-transparent md:hover:border-burgundy/40"
  }`;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const update = () => {
      const els = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
      if (!els.length) return;

      // section aktif = yang terakhir melewati garis 40% tinggi layar
      const line = window.innerHeight * 0.4;
      let current = els[0].id;
      els.forEach((el) => {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      });

      // mentok di dasar halaman: section terakhir aktif
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = els[els.length - 1].id;

      setActive(current);
      // alamat ikut berubah: /#experience, /#projects, dst.
      if (window.location.hash !== `#${current}`) {
        history.replaceState(null, "", `#${current}`);
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const goTo = (id) => {
    setActive(id); // menu langsung menyala saat diklik
    setIsOpen(false);
  };

  return (
    <nav
      className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white/90 backdrop-blur-md"
      aria-label="Navigasi utama"
    >
      <div className="relative mx-auto flex h-18 max-w-300 items-center justify-between gap-6 px-7">
        <a
          href="#home"
          onClick={() => goTo("home")}
          className="flex items-center gap-2.5 font-display text-xl font-semibold text-burgundy"
        >
          <img
            src="/Profil_Eni.jpg"
            alt="Siti Nuraeni"
            className="size-8 rounded-full object-cover object-top ring-2 ring-burgundy"
          />
          Siti Nuraeni
        </a>

        <div
          className={`absolute inset-x-0 top-18 flex flex-col border-b border-line bg-white px-7 pb-6 pt-2 transition duration-200 md:static md:ml-auto md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0 ${
            isOpen
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-3 opacity-0 md:pointer-events-auto md:translate-y-0 md:opacity-100"
          }`}
        >
          {navLinks.map((link) => {
            const id = link.href.slice(1);
            const on = active === id;
            return (
              <a
                key={link.name}
                href={link.href}
                aria-current={on ? "true" : undefined}
                className={linkClass(on)}
                onClick={() => goTo(id)}
              >
                {link.name}
              </a>
            );
          })}
          <a
            href="#contact"
            className={`${buttonClass} mt-4 inline-flex md:hidden`}
            onClick={() => goTo("contact")}
          >
            Let&rsquo;s Talk
          </a>
        </div>

        <a href="#contact" className={`${buttonClass} hidden md:inline-flex`} onClick={() => goTo("contact")}>
          Let&rsquo;s Talk
        </a>

        <button
          type="button"
          className="p-1.5 text-burgundy md:hidden"
          aria-label={isOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;