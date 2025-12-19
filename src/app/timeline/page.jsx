"use client";
import { motion } from "framer-motion";

const BRAND = "#9B3133";

export default function TimelinePage() {
  const timeline = [
    {
      date: "14 November – 19 Desember 2025",
      title: "Open Recruitment Staff Ambis Bareng",
      icon: "bi-megaphone-fill",
    },
    {
      date: "14 November – 19 Desember 2025",
      title: "Pengecekan Berkas",
      icon: "bi-folder-check",
    },
    {
      date: "17 – 19 Desember 2025",
      title: "Seleksi Berkas",
      icon: "bi-search",
    },
    {
      date: "20 – 23 Desember 2025",
      title: "Wawancara Peserta yang Lolos Seleksi Berkas",
      icon: "bi-chat-dots-fill",
    },
    {
      date: "24 Desember 2025",
      title: "Pengumuman Staff Ambis Bareng",
      icon: "bi-award-fill",
    },
  ];

  return (
    <section className="bg-white text-gray-900 min-h-screen">
      {/* ================= HEADER ================= */}
      <div className="max-w-5xl mx-auto px-6 pt-32 pb-20 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Timeline Rekrutmen
          <span style={{ color: BRAND }}> Ambis Bareng</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Berikut adalah rangkaian tahapan seleksi Open Recruitment Staff
          Ambis Bareng. Pastikan kamu mengikuti setiap tahap sesuai jadwal.
        </p>
      </div>

      {/* ================= TIMELINE ================= */}
      <div className="max-w-4xl mx-auto px-6 pb-32">
        <div className="relative">
          {/* Vertical Line */}
          <div
            className="absolute left-6 top-0 h-full w-[2px]"
            style={{ backgroundColor: `${BRAND}30` }}
          />

          <div className="space-y-12">
            {timeline.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex items-start gap-6"
              >
                {/* ICON */}
                <div
                  className="
                    w-12 h-12 rounded-full
                    flex items-center justify-center
                    text-white text-lg
                    shadow-md
                    z-10
                  "
                  style={{ backgroundColor: BRAND }}
                >
                  <i className={`bi ${item.icon}`} />
                </div>

                {/* CONTENT */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm w-full">
                  <p
                    className="text-sm font-semibold mb-1"
                    style={{ color: BRAND }}
                  >
                    {item.date}
                  </p>
                  <h3 className="text-lg font-semibold">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= CTA ================= */}
      <div className="bg-gray-50 py-24 text-center">
        <h3 className="text-2xl font-bold mb-4">
          Siap Bergabung Bersama Ambis Bareng?
        </h3>
        <p className="text-gray-600 mb-8">
          Pastikan kamu sudah menyiapkan seluruh berkas dan mengikuti setiap
          tahapan sesuai timeline yang ditentukan.
        </p>
        <button
          className="px-8 py-3 rounded-xl text-white font-semibold hover:shadow-lg transition"
          style={{ backgroundColor: BRAND }}
        >
          Daftar Sekarang
        </button>
      </div>
    </section>
  );
}
