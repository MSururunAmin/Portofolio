import { motion, useReducedMotion } from "framer-motion";
import { reveal } from "./reveal";

function SkillColumn({ title, items }) {
  return (
    <div className="skill-column">
      <h3 className="text-sm font-bold mb-5">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="text-[13px] text-[#707070]">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const reduce = useReducedMotion();

  return (
    <section className="section">
      <motion.div {...reveal(reduce)} className="container">
        <p className="eyebrow text-[#9C6455] mb-5">Keahlian / 04</p>
        <h2 className="display text-5xl md:text-[76px] mb-12">
          Keahlian &amp; Teknologi
        </h2>
        <div className="skill-grid">
          <SkillColumn
            title="Antarmuka"
            items={[
              "HTML",
              "CSS",
              "JavaScript",
              "React.js",
              "Next.js",
              "Tailwind CSS",
            ]}
          />
          <SkillColumn
            title="Sisi Server"
            items={["PHP", "Laravel", "Python Flask"]}
          />
          <SkillColumn title="Basis Data" items={["MySQL"]} />
          <SkillColumn
            title="Perkakas"
            items={["Git", "GitHub", "Visual Studio Code"]}
          />
        </div>
      </motion.div>
    </section>
  );
}
