"use client";
import { motion } from "framer-motion";

const BRAND = "#9B3133";

export default function AcademicAreaPage() {
  return (
    <section className="bg-white text-gray-900">
      {/* ================= HEADER ================= */}
      <div className="max-w-6xl mx-auto px-6 pt-32 pb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Academic Area
        </h1>
        <p className="text-gray-600 max-w-3xl">
          Academic Area berperan dalam pengelolaan dan pelaksanaan program
          pendidikan Ambis Bareng, khususnya dalam persiapan seleksi masuk
          perguruan tinggi melalui pendekatan yang terarah dan relevan.
        </p>
      </div>

      {/* ================= POSITIONS ================= */}
      <div className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold mb-6">
          Posisi yang Tersedia
        </h2>

        <ul className="grid md:grid-cols-2 gap-4 text-gray-700">
          {[
            "Education Management",
            "Tutor Pemahaman Bacaan dan Menulis",
            "Tutor Penalaran Umum",
            "Tutor Literasi Bahasa Indonesia",
            "Tutor Pengetahuan Kuantitatif",
            "Tutor Pemahaman Matematika",
            "Tutor Literasi Bahasa Inggris",
            "Tutor Pengetahuan dan Pemahaman Umum",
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

      {/* ================= GENERAL QUALIFICATIONS ================= */}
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

      {/* ================= SPECIAL QUALIFICATION ================= */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-bold mb-6">
          Kualifikasi Khusus Tutor Subtes
        </h2>

        <ul className="space-y-3 text-gray-700 list-disc list-inside">
          <li>
            Mengumpulkan minimal 5 soal sesuai subtes masing-masing beserta
            pembahasannya (disarankan soal asli SNBT 2023)
          </li>
          <li>
            Menyiapkan materi dan bahan untuk pelaksanaan microteaching
          </li>
          <li>
            Melampirkan nilai UTBK SNBT/SBMPTN/Ujian Mandiri menjadi nilai tambah
          </li>
        </ul>
      </div>

      {/* ================= DETAIL PER POSITION ================= */}
      <div className="bg-gray-50 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold mb-12">
            Kualifikasi Per Posisi
          </h2>

          {/* ===== EDUCATION MANAGEMENT ===== */}
          <PositionBlock
            title="Education Management"
            items={[
              "Memiliki kemampuan koordinasi yang baik",
              "Mampu mengembangkan kurikulum bersama tutor",
              "Mengikuti dan cepat beradaptasi dengan perkembangan ujian masuk perguruan tinggi",
              "Memiliki kemampuan problem solving dan time management yang baik",
              "Mampu melakukan pengembangan dan evaluasi kelas",
              "Memiliki minat pada dunia pendidikan dan seleksi masuk perguruan tinggi",
            ]}
          />

          {/* ===== TUTOR PBM ===== */}
          <PositionBlock
            title="Tutor Pemahaman Bacaan dan Menulis"
            items={[
              "Memiliki pemahaman mendalam terhadap subtes Pemahaman Bacaan dan Menulis",
              "Memiliki kemampuan time management yang baik",
              "Adaptif dan inovatif terhadap pembaruan ujian masuk perguruan tinggi",
              "Mampu berkoordinasi dengan tutor lain dalam penyusunan kurikulum",
              "Mampu membangun suasana kelas yang aktif dan kondusif",
            ]}
          />

          {/* ===== TUTOR PU ===== */}
          <PositionBlock
            title="Tutor Penalaran Umum"
            items={[
              "Memiliki pemahaman mendalam terhadap subtes Penalaran Umum",
              "Memiliki kemampuan time management yang baik",
              "Adaptif terhadap pembaruan seleksi perguruan tinggi",
              "Mampu bekerja sama dengan tutor lain dalam satu subtes",
              "Mampu membangun suasana kelas selama mengajar",
            ]}
          />

          {/* ===== OTHER TUTORS ===== */}
          {[
            "Tutor Literasi Bahasa Indonesia",
            "Tutor Pengetahuan Kuantitatif",
            "Tutor Pemahaman Matematika",
            "Tutor Literasi Bahasa Inggris",
            "Tutor Pengetahuan dan Pemahaman Umum",
          ].map((title) => (
            <PositionBlock
              key={title}
              title={title}
              items={[
                "Memiliki pemahaman kuat terhadap subtes terkait",
                "Memiliki kemampuan time management yang baik",
                "Adaptif dan inovatif terhadap pembaruan ujian masuk perguruan tinggi",
                "Mampu berkoordinasi dengan tutor lain dalam penyusunan kurikulum",
                "Mampu membangun suasana kelas yang aktif dan kondusif",
              ]}
            />
          ))}
        </div>
      </div>

      {/* ================= CTA ================= */}
      <div className="max-w-6xl mx-auto px-6 py-24 text-center">
        <h3 className="text-2xl font-bold mb-4">
          Tertarik Bergabung?
        </h3>
        <p className="text-gray-600 mb-8">
          Jadilah bagian dari Ambis Bareng dan berkontribusi langsung dalam
          pengembangan pendidikan Indonesia.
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
  const BRAND = "#9B3133";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="mb-14"
    >
      <h3 className="text-xl font-semibold mb-4" style={{ color: BRAND }}>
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
