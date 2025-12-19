"use client";
import { motion } from "framer-motion";

const BRAND = "#9B3133";

export default function Impact() {
  const stats = [
    { label: "Talenta Terdaftar", value: "120K+" },
    { label: "Mitra Industri", value: "450+" },
    { label: "Posisi Tersedia", value: "800+" },
    { label: "Sertifikat Diterbitkan", value: "30K+" },
  ];

  return (
    <section
      className="
        relative overflow-hidden
        py-28
        bg-gradient-to-b
        from-white
        via-[#fdf7f7]
        to-[#fbf1f1]
        text-gray-900
      "
    >
      {/* ================= BRAND GLOW ================= */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2
        w-[520px] h-[520px] rounded-full blur-3xl opacity-10"
        style={{ backgroundColor: BRAND }}
      />
      <div
        className="absolute bottom-0 right-0
        w-[360px] h-[360px] rounded-full blur-3xl opacity-10"
        style={{ backgroundColor: BRAND }}
      />

      {/* ================= CONTENT ================= */}
      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Dampak <span style={{ color: BRAND }}>Ambis Bareng</span>
        </h2>

        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          Dampak nyata kolaborasi antara talenta muda dan mitra industri dalam
          membangun ekosistem pengembangan karier yang berkelanjutan.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
          {stats.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="
                p-6 md:p-7 rounded-2xl
                bg-white/80
                backdrop-blur-sm
                border border-gray-200/60
                shadow-sm
                hover:shadow-md hover:-translate-y-1
                transition duration-300
              "
            >
              <h3
                className="text-4xl font-extrabold"
                style={{ color: BRAND }}
              >
                {item.value}
              </h3>
              <p className="text-gray-600 mt-2 text-sm md:text-base">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ================= TRANSITION BOTTOM ================= */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-b from-transparent to-white" />
    </section>
  );
}
