"use client";
import { motion } from "framer-motion";

const BRAND = "#9B3133";
const BOOKLET_URL =
  "https://s.id/BookletOpenRecruitmentVolunteerAmbisBareng";

export default function InformasiPage() {
  return (
    <section className="bg-white text-gray-900 min-h-screen">
      {/* ================= HEADER ================= */}
      <div className="max-w-6xl mx-auto px-6 pt-32 pb-16">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-4xl md:text-5xl font-extrabold mb-4"
        >
          Informasi Pendaftaran
        </motion.h1>

        <p className="text-gray-600 max-w-3xl">
          Halaman ini berisi panduan dan ketentuan resmi Open Recruitment
          Volunteer <strong>Ambis Bareng</strong>. Pastikan kamu membaca seluruh
          informasi dengan saksama sebelum melakukan pendaftaran.
        </p>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 gap-10">
          {/* LEFT - INFO */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-gray-50 border border-gray-200 rounded-2xl p-8"
          >
            <h2 className="text-2xl font-bold mb-4">
              Panduan & Ketentuan Pendaftaran
            </h2>

            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li>
                Pendaftaran terbuka untuk mahasiswa dan fresh graduate sesuai
                dengan ketentuan yang berlaku.
              </li>
              <li>
                Setiap pendaftar wajib membaca dan memahami seluruh ketentuan
                sebelum mendaftar.
              </li>
              <li>
                Informasi lengkap mengenai timeline, posisi, dan kualifikasi
                dapat diakses melalui booklet resmi.
              </li>
              <li>
                Ambis Bareng tidak memungut biaya apa pun selama proses
                rekrutmen.
              </li>
            </ul>
          </motion.div>

          {/* RIGHT - BOOKLET */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="border border-gray-200 rounded-2xl p-8 flex flex-col justify-between"
          >
            <div>
              <h2 className="text-2xl font-bold mb-3">
                Booklet Resmi
              </h2>
              <p className="text-gray-600 mb-6">
                Unduh atau baca booklet Open Recruitment Volunteer Ambis Bareng
                untuk mendapatkan informasi lengkap mengenai pendaftaran,
                persyaratan, dan alur seleksi.
              </p>
            </div>

            <a
              href={BOOKLET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center justify-center
                px-6 py-3 rounded-xl font-semibold text-white
                transition hover:shadow-lg hover:scale-[1.03]
              "
              style={{ backgroundColor: BRAND }}
            >
              Buka Booklet Pendaftaran
            </a>
          </motion.div>
        </div>
      </div>

      {/* ================= CTA ================= */}
      <div className="bg-gray-50 py-24 text-center">
        <motion.h3
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-2xl font-bold mb-4"
        >
          Sudah Membaca Panduan?
        </motion.h3>

        <p className="text-gray-600 mb-8">
          Jika kamu sudah memahami seluruh ketentuan, silakan lanjutkan ke
          halaman Posisi untuk memilih peran yang sesuai dengan minatmu.
        </p>

        <a
          href="/posisi"
          className="
            inline-flex items-center justify-center
            px-8 py-3 rounded-xl font-semibold text-white
            transition hover:shadow-lg hover:scale-[1.03]
          "
          style={{ backgroundColor: BRAND }}
        >
          Lihat Posisi Tersedia
        </a>
      </div>
    </section>
  );
}
