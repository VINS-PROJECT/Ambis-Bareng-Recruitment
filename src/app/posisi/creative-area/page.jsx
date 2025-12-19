"use client";
import { motion } from "framer-motion";

const BRAND = "#9B3133";

export default function CreativeAreaPage() {
  return (
    <section className="bg-white text-gray-900">
      {/* ================= HEADER ================= */}
      <div className="max-w-6xl mx-auto px-6 pt-32 pb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Creative Area
        </h1>
        <p className="text-gray-600 max-w-3xl">
          Creative Area bertanggung jawab dalam pengelolaan konten dan media
          sosial Ambis Bareng untuk membangun komunikasi, engagement, dan
          citra positif di dunia pendidikan.
        </p>
      </div>

      {/* ================= POSISI TERSEDIA ================= */}
      <div className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold mb-6">
          Posisi yang Tersedia
        </h2>

        <ul className="grid md:grid-cols-2 gap-4 text-gray-700">
          {[
            "Director of Content",
            "Copy and Content Writer",
            "Content Creator",
            "Graphic Designer",
            "TikTok Administrator",
            "Instagram Administrator",
            "Twitter/X Administrator",
            "LinkedIn Administrator",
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

        <PositionBlock
          title="Director of Content"
          items={[
            "Memiliki kemampuan leadership yang baik",
            "Memiliki kemampuan analytical thinking dan problem solving",
            "Bertanggung jawab dan memiliki time management yang baik",
            "Dapat bekerja sama baik dalam tim maupun individu",
            "Memiliki minimal satu kemampuan dari subdivisi (copywriter, content creator, graphic designer)",
          ]}
        />

        <PositionBlock
          title="Copy and Content Writer"
          items={[
            "Kreatif dalam menyusun konsep konten media sosial",
            "Memiliki kemampuan riset dan menulis yang baik",
            "Up to date dengan dunia pendidikan Indonesia",
            "Mampu bekerja sama dalam tim dan subdivisi lain",
            "Memiliki portofolio relevan menjadi nilai tambah",
          ]}
        />

        <PositionBlock
          title="Content Creator"
          items={[
            "Percaya diri tampil sebagai talent konten Ambis Bareng",
            "Mampu mengedit video (CapCut, Adobe Premiere Pro, dll)",
            "Up to date dengan tren media sosial (khususnya TikTok)",
            "Mampu bekerja sama dalam tim dan subdivisi lain",
            "Memiliki portofolio relevan menjadi nilai tambah",
          ]}
        />

        <PositionBlock
          title="Graphic Designer"
          items={[
            "Mampu menggunakan tools desain (Figma, Canva, Photoshop, dll)",
            "Kreatif dan inovatif menerjemahkan script ke visual",
            "Mampu bekerja cepat dan tepat",
            "Mampu bekerja sama dalam tim dan subdivisi lain",
            "Memiliki portofolio relevan menjadi nilai tambah",
          ]}
        />

        {[
          "TikTok Administrator",
          "Instagram Administrator",
          "Twitter/X Administrator",
          "LinkedIn Administrator",
        ].map((title) => (
          <PositionBlock
            key={title}
            title={title}
            items={[
              "Mampu berinteraksi dengan follower Ambis Bareng dengan baik",
              "Up to date dengan dunia pendidikan Indonesia dan tren",
              "Fast respon dan memiliki time management yang baik",
              "Mampu bekerja sama dalam tim dan subdivisi lain",
              "Mampu menganalisis engagement konten",
            ]}
          />
        ))}
      </div>

      {/* ================= CTA ================= */}
      <div className="bg-gray-50 py-24 text-center">
        <h3 className="text-2xl font-bold mb-4">
          Tertarik Bergabung di Creative Area?
        </h3>
        <p className="text-gray-600 mb-8">
          Jadilah bagian dari tim kreatif Ambis Bareng dan berkontribusi dalam
          membangun ekosistem pendidikan Indonesia.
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
