"use client";
import { motion } from "framer-motion";

const BRAND = "#9B3133";

export default function HubungiKamiPage() {
  return (
    <section className="bg-white text-gray-900 min-h-screen">
      {/* ================= HEADER ================= */}
      <div className="max-w-6xl mx-auto px-6 pt-32 pb-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-4xl md:text-5xl font-extrabold mb-4"
        >
          Hubungi Kami
        </motion.h1>

        <p className="text-gray-600 max-w-2xl mx-auto">
          Untuk pertanyaan, kerja sama, maupun informasi lebih lanjut terkait
          Open Recruitment dan kegiatan <strong>Ambis Bareng</strong>,
          silakan hubungi kontak resmi berikut.
        </p>
      </div>

      {/* ================= CONTACT CARDS ================= */}
      <div className="max-w-5xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 gap-10">
          {/* ===== CONTACT 1 ===== */}
          <ContactCard
            name="Fajar Ridwan Wijaya"
            role="Public Relations, Partnership, and Communication"
            email="ambisbareng21@gmail.com"
            phone="+628161115602"
          />

          {/* ===== CONTACT 2 ===== */}
          <ContactCard
            name="Raditya Wilmar Ghivari"
            role="People and Talent Acquisition Ambis Bareng"
            email="hr.ambisbareng@gmail.com"
            phone="+6285179873700"
          />
        </div>
      </div>

      {/* ================= CTA ================= */}
      <div className="bg-gray-50 py-24 text-center">
        <h3 className="text-2xl font-bold mb-4">
          Kami Siap Membantu
        </h3>
        <p className="text-gray-600 mb-8">
          Silakan hubungi kami melalui email atau WhatsApp sesuai dengan
          kebutuhanmu.
        </p>

        <a
          href="/informasi"
          className="
            inline-flex items-center justify-center
            px-8 py-3 rounded-xl font-semibold text-white
            transition hover:shadow-lg hover:scale-[1.03]
          "
          style={{ backgroundColor: BRAND }}
        >
          Lihat Informasi Pendaftaran
        </a>
      </div>
    </section>
  );
}

/* ================= CONTACT CARD COMPONENT ================= */
function ContactCard({ name, role, email, phone }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="
        border border-gray-200
        rounded-2xl p-8
        shadow-sm
        hover:shadow-md
        transition
      "
    >
      <h3 className="text-xl font-semibold mb-1" style={{ color: BRAND }}>
        {name}
      </h3>
      <p className="text-sm text-gray-600 mb-6">
        {role}
      </p>

      <ul className="space-y-4 text-gray-700 text-sm">
        <li className="flex items-center gap-3">
          <span
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "#9B313315", color: BRAND }}
          >
            <i className="bi bi-envelope-fill" />
          </span>
          <a href={`mailto:${email}`} className="hover:underline">
            {email}
          </a>
        </li>

        <li className="flex items-center gap-3">
          <span
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "#9B313315", color: BRAND }}
          >
            <i className="bi bi-whatsapp" />
          </span>
          <a
            href={`https://wa.me/${phone.replace("+", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {phone.replace("+62", "+62 ")}
          </a>
        </li>
      </ul>
    </motion.div>
  );
}
