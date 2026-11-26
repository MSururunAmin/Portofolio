import { BriefcaseBusiness, Code2, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0909] border-t border-[#343230] text-white">
      <div className="container h-24 flex items-center justify-between text-[12px]">
        <span>M. Sururun Amin © {year}</span>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Code2 size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/m-sururun-amin/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <BriefcaseBusiness size={16} />
          </a>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2"
          >
            Kembali ke Atas <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
