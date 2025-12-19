"use client";
import { motion } from "framer-motion";

const BRAND = "#9B3133";

export default function Steps() {
  const steps = [
    {
      num: 1,
      title: "Registrasi & Lengkapi Profil",
      desc: "Daftar di Ambis Bareng dan lengkapi data diri, pendidikan, serta minat karier untuk memaksimalkan peluangmu.",
    },
    {
      num: 2,
      title: "Pilih Posisi & Ajukan Lamaran",
      desc: "Telusuri posisi yang tersedia sesuai kompetensi dan aspirasi, lalu ajukan lamaran secara online.",
    },
    {
      num: 3,
      title: "Seleksi & Mulai Pengalaman",
      desc: "Ikuti proses seleksi bersama mitra industri dan mulai pengalaman pengembangan karier yang terarah.",
    },
  ];

  return (
    <section
      className="
        relative overflow-hidden py-28
        bg-gradient-to-b
        from-white
        via-[#fdf7f7]
        to-[#fbf1f1]
        text-gray-900
      "
    >
      {/* ================= CONTINUATION GLOW (nyambung dari Impact) ================= */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2
        w-[520px] h-[520px] rounded-full blur-3xl opacity-10"
        style={{ backgroundColor: BRAND }}
      />

      {/* ================= CONTENT ================= */}
      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Tahapan Recruitment{" "}
          <span style={{ color: BRAND }}>Ambis Bareng</span>
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto mb-16">
          Proses seleksi yang dirancang sederhana, transparan, dan terarah
          untuk mempertemukan talenta terbaik dengan mitra industri.
        </p>

        {/* ================= STEP CARDS ================= */}
        <div className="grid md:grid-cols-3 gap-10">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="
                relative group
                bg-white/80
                backdrop-blur-sm
                border border-gray-200/60
                rounded-2xl p-8
                shadow-sm
                hover:shadow-lg hover:-translate-y-1
                transition-all duration-300
              "
            >
              {/* STEP NUMBER */}
              <div
                className="
                  absolute -top-6 left-6
                  w-12 h-12 rounded-full
                  flex items-center justify-center
                  text-lg font-bold text-white
                  shadow-md
                  group-hover:scale-110
                  transition-transform duration-300
                "
                style={{ backgroundColor: BRAND }}
              >
                {s.num}
              </div>

              <h3
                className="mt-8 text-xl font-semibold"
                style={{ color: BRAND }}
              >
                {s.title}
              </h3>

              <p className="mt-3 text-gray-600 leading-relaxed">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ================= SMOOTH EXIT TO NEXT SECTION ================= */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-b from-transparent to-white" />
    </section>
  );
}
