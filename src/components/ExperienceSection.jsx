import { motion, useReducedMotion } from "framer-motion";
import { reveal } from "./reveal";

export default function ExperienceSection() {
  const reduce = useReducedMotion();

  return (
    <section id="experience" className="section bg-[#F5F3F0]">
      <motion.div {...reveal(reduce)} className="container experience-grid">
        <div>
          <p className="eyebrow text-[#9C6455] mb-5">Pengalaman / 03</p>
          <h2 className="display text-5xl md:text-[58px]">
            Pengalaman Profesional
          </h2>
        </div>
        <div className="timeline">
          <p className="text-[12px] uppercase tracking-[.14em] text-[#707070]">
            Magang
          </p>
          <h3 className="text-2xl md:text-3xl font-bold mt-3">
            Dinas Komunikasi dan Informatika
            <br />
            Kabupaten Semarang
          </h3>
          <p className="text-[#9C6455] mt-2">
            Peserta Magang Pengembangan Web
          </p>
          <ul className="mt-7 space-y-3 text-[#707070]">
            {[
              "Membuat aplikasi web internal instansi sesuai kebutuhan pengguna.",
              "Berkolaborasi dengan tim dalam analisis kebutuhan sistem.",
              "Menggunakan Git/GitHub untuk kolaborasi pengembangan.",
              "Melakukan pengujian responsivitas aplikasi.",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-[#9C6455]">—</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
