"use client";
import { motion } from "framer-motion";

const BRAND = "#9B3133";

export default function HRAreaPage() {
  return (
    <section className="bg-white text-gray-900">
      {/* ================= HEADER ================= */}
      <div className="max-w-6xl mx-auto px-6 pt-32 pb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Human Resource Area
        </h1>
        <p className="text-gray-600 max-w-3xl">
          HR Area berperan dalam pengelolaan sumber daya manusia di Ambis Bareng,
          mulai dari proses rekrutmen, pengembangan, hingga evaluasi kinerja
          untuk memastikan keberlanjutan dan kesejahteraan seluruh anggota.
        </p>
      </div>

      {/* ================= POSISI TERSEDIA ================= */}
      <div className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold mb-6">
          Posisi yang Tersedia
        </h2>

        <ul className="grid md:grid-cols-2 gap-4 text-gray-700">
          {[
            { title: "Talent Acquisition" },
            { title: "Training and Development" },
            { title: "Performance Management", isNew: true },
          ].map((item) => (
            <li
              key={item.title}
              className="flex items-center justify-between p-4 rounded-xl border border-gray-200"
            >
              <div className="flex items-center gap-3">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: BRAND }}
                />
                <span>{item.title}</span>
              </div>

              {item.isNew && (
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: BRAND }}
                >
                  NEW
                </span>
              )}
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

        {/* ===== Talent Acquisition ===== */}
        <PositionBlock
          title="Talent Acquisition"
          items={[
            "Mampu melakukan proses recruitment sesuai standar yang berlaku",
            "Menyusun dan melaksanakan wawancara lanjutan sesuai kebutuhan masing-masing divisi",
            "Menyusun requirements calon anggota sesuai standar",
            "Mendiskusikan hasil recruitment dengan Vice President terkait",
            "Kritis dan teliti dalam seluruh proses recruitment",
          ]}
        />

        {/* ===== Training & Development ===== */}
        <PositionBlock
          title="Training and Development"
          items={[
            "Menyelenggarakan pelatihan sesuai kebutuhan setiap divisi minimal 6 bulan sekali",
            "Melakukan riset terhadap kebutuhan internal setiap divisi",
            "Bekerja sama dengan Project Management dalam pelaksanaan pelatihan",
            "Melaporkan hasil training dan riset kepada Vice President, Head, dan Lead",
            "Mengenalkan lingkungan kerja Ambis Bareng kepada anggota baru",
          ]}
        />

        {/* ===== Performance Management (NEW) ===== */}
        <PositionBlock
          title="Performance Management"
          isNew
          items={[
            "Melakukan evaluasi kinerja anggota berdasarkan Key Performance Indicator (KPI)",
            "Merumuskan dan menerapkan KPI pada setiap divisi",
            "Bekerja sama dengan Secretary dalam penyusunan sertifikat performa",
            "Menyusun dan melaporkan evaluasi kinerja secara periodik (2–3 bulan sekali)",
            "Menyusun laporan akhir kinerja dan memberikan apresiasi terhadap anggota",
          ]}
        />
      </div>

      {/* ================= CTA ================= */}
      <div className="bg-gray-50 py-24 text-center">
        <h3 className="text-2xl font-bold mb-4">
          Tertarik Bergabung di HR Area?
        </h3>
        <p className="text-gray-600 mb-8">
          Jadilah bagian dari tim Human Resource Ambis Bareng dan berkontribusi
          dalam membangun lingkungan kerja yang sehat dan berkelanjutan.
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
function PositionBlock({ title, items, isNew = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="mb-14"
    >
      <div className="flex items-center gap-3 mb-4">
        <h3
          className="text-xl font-semibold"
          style={{ color: BRAND }}
        >
          {title}
        </h3>

        {isNew && (
          <span
            className="text-xs font-semibold px-2 py-0.5 rounded-full text-white"
            style={{ backgroundColor: BRAND }}
          >
            NEW
          </span>
        )}
      </div>

      <ul className="space-y-2 text-gray-700 list-disc list-inside">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </motion.div>
  );
}
