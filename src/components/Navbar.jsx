import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  ["Beranda", "home"],
  ["Tentang", "about"],
  ["Proyek", "projects"],
  ["Pengalaman", "experience"],
  ["Kontak", "contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(
          (entry) => entry.isIntersecting && setActive(entry.target.id),
        );
      },
      { rootMargin: "-35% 0px -55%", threshold: 0 },
    );
    navItems.forEach(([, id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header className="sticky inset-x-0 top-0 z-40 bg-[rgba(253,253,253,.94)] backdrop-blur-md">
      <nav className="container h-[78px] flex items-center justify-between">
        <button
          className="text-left"
          onClick={() => goTo("home")}
          aria-label="Kembali ke beranda"
        >
          <span className="block text-[15px] font-bold tracking-[-.02em]">
            M. Sururun Amin
          </span>
          <span className="block text-[9px] uppercase tracking-[.22em] text-[#707070] mt-1">
            Web Developer
          </span>
        </button>
        <div className="hidden md:flex items-center gap-8">
          {navItems.map(([label, id]) => (
            <button
              key={id}
              onClick={() => goTo(id)}
              className={`nav-link text-[13px] ${active === id ? "active" : ""}`}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          onClick={() => goTo("contact")}
          className="hidden md:flex h-10 px-5 items-center rounded-full bg-[#0A0909] text-white text-[13px] hover:bg-[#9C6455] transition-colors"
        >
          Hubungi Saya
        </button>
        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Tutup navigasi" : "Buka navigasi"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-[#e8e5e1] bg-[#FDFDFD]"
          >
            <div className="container py-5 flex flex-col">
              {navItems.map(([label, id]) => (
                <button
                  key={id}
                  onClick={() => goTo(id)}
                  className="py-3 text-left text-lg"
                >
                  {label}
                </button>
              ))}
              <button
                onClick={() => goTo("contact")}
                className="mt-3 h-12 rounded-full bg-[#0A0909] text-white"
              >
                Hubungi Saya
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
