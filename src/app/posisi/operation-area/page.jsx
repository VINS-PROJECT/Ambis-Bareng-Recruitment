"use client";
import { motion } from "framer-motion";

const BRAND = "#9B3133";

export default function OperationAreaPage() {
  return (
    <section className="bg-white text-gray-900">
      {/* ================= HEADER ================= */}
      <div className="max-w-6xl mx-auto px-6 pt-32 pb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Operation Area
        </h1>
        <p className="text-gray-600 max-w-3xl">
          Operation Area bertanggung jawab dalam perencanaan, pelaksanaan,
          dan evaluasi berbagai project Ambis Bareng agar berjalan secara
          efektif, terstruktur, dan berdampak.
        </p>
      </div>

      {/* ================= POSISI TERSEDIA ================= */}
      <div className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold mb-6">
          Posisi yang Tersedia
        </h2>

        <ul className="grid md:grid-cols-2 gap-4 text-gray-700">
          {[
            "Research and Innovation Analyst",
            "Project Management",
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 p-4 rounded-xl border border-gray-200"
            >
              <span
                className="w-2 h-2 rounded-full mt-2"
                style={{ backgroundColor: BRAND }}
              />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* ================= KUALIFIKASI UMUM ================= */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold mb-6">
            Kualifikasi Umum
          </h2>

          <ol className="space-y-3 list-decimal list-inside text-gray-700">
            <li>Mahasiswa PTS/PTN angkatan 2021–2024 atau fresh graduate (maks. 1 tahun pasca yudisium)</li>
            <li>Memiliki ketertarikan pada dunia dan isu pendidikan</li>
            <li>Kegiatan ini bersifat sukarela</li>
            <li>Mampu bekerja secara Work From Home dan bekerja sama dalam tim</li>
            <li>Komunikatif, kreatif, kritis, responsif, dan bertanggung jawab</li>
            <li>Akan mendapatkan rekomendasi (jika dibutuhkan)</li>
            <li>Mampu mengoperasikan Google Workspace dan Zoom</li>
          </ol>
        </div>
      </div>

      {/* ================= KUALIFIKASI PER POSISI ================= */}
      <div className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-2xl font-bold mb-12">
          Kualifikasi Per Posisi
        </h2>

        {/* ===== Research & Innovation Analyst ===== */}
        <PositionBlock
          title="Research and Innovation Analyst"
          items={[
            "Melakukan proses kurasi pada setiap project yang akan dilaksanakan",
            "Mengembangkan, memperbarui, dan mengevaluasi project yang telah dilaksanakan",
            "Bekerja sama dengan Project Management dalam pelaksanaan project",
            "Menyusun konsep project bersama dengan Project Management",
            "Aktif, kritis, dan kreatif dalam perencanaan project",
            "Berdomisili di wilayah Jabodetabek menjadi nilai tambah",
          ]}
        />

        {/* ===== Project Management ===== */}
        <PositionBlock
          title="Project Management"
          items={[
            "Menjadi perangkat acara dalam setiap project yang dilaksanakan",
            "Menyiapkan kebutuhan sebelum berlangsungnya project",
            "Bekerja sama dalam tim untuk menyukseskan project",
            "Melakukan proses pelatihan bersama Training and Development",
            "Aktif, responsif, dan bertanggung jawab terhadap project",
            "Berdomisili di wilayah Jabodetabek menjadi nilai tambah",
          ]}
        />
      </div>

      {/* ================= CTA ================= */}
      <div className="bg-gray-50 py-24 text-center">
        <h3 className="text-2xl font-bold mb-4">
          Tertarik Bergabung di Operation Area?
        </h3>
        <p className="text-gray-600 mb-8">
          Jadilah bagian dari tim operasional Ambis Bareng dan berkontribusi
          langsung dalam pelaksanaan project pendidikan yang berdampak.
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

/* ================= REUSABLE BLOCK ================= */
function PositionBlock({ title, items }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="mb-14"
    >
      <h3
        className="text-xl font-semibold mb-4"
        style={{ color: BRAND }}
      >
        {title}
      </h3>

      <ul className="space-y-2 text-gray-700 list-disc list-inside">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </motion.div>
  );
}
