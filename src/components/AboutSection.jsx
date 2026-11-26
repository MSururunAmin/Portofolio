import { motion, useReducedMotion } from "framer-motion";
import { reveal } from "./reveal";

function Info({ label, value }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-[.14em] text-[#707070] mb-2">
        {label}
      </p>
      <p className="text-sm font-bold pr-4">{value}</p>
    </div>
  );
}

export default function AboutSection() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="section bg-[#F5F3F0]">
      <motion.div {...reveal(reduce)} className="container about-grid">
        <div>
          <p className="eyebrow text-[#9C6455]">Tentang / 01</p>
          <h2 className="display text-5xl md:text-[74px] mt-5">
            Sekilas Tentang Saya
          </h2>
        </div>
        <div>
          <p className="text-xl md:text-xl leading-[1.55]">
            Saya merupakan lulusan Informatika yang memiliki fokus pada
            pengembangan aplikasi web. Saya memiliki pengalaman dalam membangun
            antarmuka responsif, mengintegrasikan API, dan mengembangkan
            aplikasi menggunakan berbagai teknologi web.
          </p>
          <p className="mt-5 text-[#707070] leading-7">
            Saya senang mempelajari teknologi baru, menyelesaikan permasalahan
            teknis, dan membangun aplikasi yang memberikan pengalaman pengguna
            yang baik.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 mt-10 pt-7 border-t border-[#dedad6]">
            <Info
              label="Pendidikan"
              value="Universitas Muhammadiyah Semarang"
            />
            <Info label="Gelar" value="S1 Informatika" />
            <Info label="IPK" value="3,72" />
            <Info label="Fokus" value="Pengembangan Web" />
            <Info label="Lokasi" value="Indonesia" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
