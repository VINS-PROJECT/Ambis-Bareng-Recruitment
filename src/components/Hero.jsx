"use client";
import { motion } from "framer-motion";

const BRAND = "#9B3133";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-6 py-28 md:py-36 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          
          {/* ================= LEFT : TEXT ================= */}
          <div>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
              Membangun{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: `linear-gradient(90deg, ${BRAND}, #C04A4C)`,
                }}
              >
                Talenta Ambisius
              </span>{" "}
              Indonesia
            </h1>

            <p className="mt-6 text-gray-600 max-w-xl text-lg">
              <strong>Ambis Bareng</strong> menghubungkan mahasiswa dan mitra
              industri untuk menciptakan pengalaman pengembangan talenta yang
              relevan, terarah, dan berdampak.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button
                className="px-6 py-3 rounded-xl font-semibold text-white transition
                hover:shadow-lg hover:scale-[1.03]"
                style={{ backgroundColor: BRAND }}
              >
                Lihat Posisi Tersedia
              </button>

              <button
                className="px-6 py-3 rounded-xl font-semibold transition border"
                style={{ borderColor: BRAND, color: BRAND }}
              >
                Pelajari Kerja Sama
              </button>
            </div>
          </div>

          {/* ================= RIGHT : VIDEO ================= */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-200">
              <video
                src="/hero-video.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </div>

            {/* subtle brand glow */}
            <div
              className="absolute -z-10 -right-10 -bottom-10 w-48 h-48 rounded-full blur-3xl opacity-20"
              style={{ backgroundColor: BRAND }}
            />
          </motion.div>
        </div>
      </div>

      {/* ================= WAVE BOTTOM ================= */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg
          className="relative block w-full h-28 text-white"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1200 120"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,
            82.39-16.45,168.19-17.48,250.45-0.39,
            59,12.27,113.79,31.89,172,47.78,
            82.62,22.51,168.38,31.15,250.61,13.69V120H0V27.35
            A600.21,600.21,0,0,0,321.39,56.44Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
}
