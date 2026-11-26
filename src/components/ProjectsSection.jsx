import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import ProjectModal from "./ProjectModal";
import ProjectThumbnail from "./ProjectThumbnail";
import { reveal } from "./reveal";

export default function ProjectsSection() {
  const reduce = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <section id="projects" className="section">
        <div className="container">
          <motion.div
            {...reveal(reduce)}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-12"
          >
            <div>
              <p className="eyebrow text-[#9C6455] mb-5">
                Portofolio / 02
              </p>
              <h2 className="display text-5xl md:text-[76px]">
                Proyek Pilihan
              </h2>
            </div>
            <p className="text-[#707070] md:max-w-xs md:text-right">
              Kumpulan proyek yang telah saya rancang dan kembangkan.
            </p>
          </motion.div>
          <motion.div
            className="project-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={{
              visible: {
                transition: { staggerChildren: reduce ? 0 : 0.12 },
              },
            }}
          >
            {projects.map((project) => (
              <motion.article
                key={project.id}
                variants={{
                  hidden: reduce ? {} : { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: reduce ? 0 : 0.65 }}
                whileHover={reduce ? undefined : { y: -7 }}
                className="project-card group"
              >
                <ProjectThumbnail
                  type={project.thumbnail}
                  images={project.images?.slice(0, 1)}
                  title={project.name}
                />
                <div className="p-5 md:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[.12em] text-[#9C6455] mb-2">
                        {project.category}
                      </p>
                      <h3 className="text-2xl font-bold tracking-tight">
                        {project.name}
                      </h3>
                    </div>
                    <span className="shrink-0 px-3 py-1.5 rounded-full bg-[#F5F3F0] text-[10px] text-[#707070]">
                      {project.status}
                    </span>
                  </div>
                  <p className="mt-4 min-h-[52px] text-[14px] leading-6 text-[#707070]">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] px-2.5 py-1.5 rounded-full border border-[#dedad6]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7 pt-5 border-t border-[#e8e5e1] flex items-center justify-between">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="line-link flex items-center gap-2 text-[13px] font-bold"
                    >
                      Lihat Detail <ArrowUpRight size={15} />
                    </button>
                    <div className="flex items-center gap-4">
                      {project.sourceUrl && (
                        <a
                          href={project.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="demo-link"
                          aria-label={`Buka repositori GitHub ${project.name} di tab baru`}
                        >
                          GitHub <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="demo-link"
                          aria-label={`Buka demo ${project.name} di tab baru`}
                        >
                          Lihat Demo <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
