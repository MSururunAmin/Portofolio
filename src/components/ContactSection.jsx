import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Mail,
  MessageCircle,
} from "lucide-react";
import { reveal } from "./reveal";

function ContactItem({ icon, label, value, href }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="bg-[#0A0909] p-5 md:p-7 hover:bg-[#171514] transition-colors"
    >
      <div className="text-[#CEB3A6] mb-5">{icon}</div>
      <p className="text-[10px] uppercase tracking-[.14em] text-[#707070]">
        {label}
      </p>
      <p className="mt-2 text-sm break-all">{value}</p>
    </a>
  );
}

export default function ContactSection() {
  const reduce = useReducedMotion();

  return (
    <section id="contact" className="section bg-[#0A0909] text-white">
      <motion.div {...reveal(reduce)} className="container">
        <p className="eyebrow text-[#CEB3A6] mb-6">Kontak / 05</p>
        <div className="grid md:grid-cols-[1fr_360px] gap-10 items-end">
          <h2 className="display text-6xl md:text-[92px]">
            Mari Wujudkan Ide Bersama.
          </h2>
          <div>
            <p className="text-[#b6b3b0] leading-7">
              Saya terbuka untuk membicarakan peluang, kolaborasi, dan proyek
              menarik.
            </p>
            <a
              href="mailto:sururun47@gmail.com"
              className="mt-7 h-12 px-6 rounded-full bg-[#9C6455] inline-flex items-center gap-3 text-[14px] hover:bg-[#CEB3A6] hover:text-[#0A0909] transition-colors"
            >
              Kirim Pesan <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-px mt-16 border border-[#343230] bg-[#343230]">
          <ContactItem
            icon={<Mail size={18} />}
            label="Surel"
            value="sururun47@gmail.com"
            href="mailto:sururun47@gmail.com"
          />
          <ContactItem
            icon={<BriefcaseBusiness size={18} />}
            label="LinkedIn"
            value="M. Sururun Amin"
            href="https://www.linkedin.com/in/m-sururun-amin/"
          />
          <ContactItem
            icon={<MessageCircle size={18} />}
            label="WhatsApp"
            value="0851 6649 2763"
            href="https://wa.me/6285166492763"
          />
        </div>
      </motion.div>
    </section>
  );
}
