import { useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import ProjectThumbnail from "./ProjectThumbnail";

function DetailBlock({ title, text, list }) {
  return (
    <div>
      <h4 className="font-bold mb-3">{title}</h4>
      {text && <p className="text-[#707070] leading-7">{text}</p>}
      {list && (
        <ul className="space-y-2 text-[#707070]">
          {list.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="text-[#9C6455]">—</span>
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const closeOnEscape = (event) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[rgba(10,9,9,.55)] backdrop-blur-sm p-4 md:p-8 flex items-center justify-center"
      onMouseDown={(event) =>
        event.target === event.currentTarget && onClose()
      }
    >
      <motion.article
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[20px] bg-[#FDFDFD]"
      >
        <div className="sticky top-0 z-10 h-16 px-5 md:px-8 flex items-center justify-between bg-[rgba(253,253,253,.94)] border-b border-[#e8e5e1]">
          <span className="eyebrow text-[#707070]">Detail Proyek</span>
          <button
            onClick={onClose}
            className="w-10 h-10 grid place-items-center rounded-full border border-[#dedad6]"
            aria-label="Tutup detail proyek"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-5 md:p-8">
          <ProjectThumbnail
            type={project.thumbnail}
            images={project.images}
            title={project.name}
          />
          <div className="pt-8">
            <p className="eyebrow text-[#9C6455] mb-3">{project.category}</p>
            <h3 className="display text-5xl md:text-7xl mb-6">
              {project.name}
            </h3>
            <p className="max-w-2xl text-[17px] leading-8 text-[#707070]">
              {project.description}
            </p>
          </div>
          <div className="grid md:grid-cols-[1fr_1fr] gap-8 mt-10">
            {project.purpose && (
              <DetailBlock title="Tujuan Proyek" text={project.purpose} />
            )}
            {project.features?.length > 0 && (
              <DetailBlock title="Fitur Utama" list={project.features} />
            )}
            {project.challenges && (
              <DetailBlock title="Tantangan" text={project.challenges} />
            )}
            {project.solution && (
              <DetailBlock title="Solusi" text={project.solution} />
            )}
          </div>
          {project.technologies.length > 0 && (
            <div className="mt-10 pt-6 border-t border-[#dedad6] flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-2 rounded-full border border-[#dedad6] text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </motion.article>
    </motion.div>
  );
}
