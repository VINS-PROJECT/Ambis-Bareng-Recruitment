"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const BRAND = "#9B3133";

export default function PosisiPage() {
  const positions = [
    {
      title: "Academic Area",
      icon: "bi-mortarboard-fill",
      href: "/posisi/academic-area",
    },
    {
      title: "Creative Area",
      icon: "bi-palette-fill",
      href: "/posisi/creative-area",
    },
    {
      title: "Human Resource Area",
      icon: "bi-people-fill",
      href: "/posisi/hr-area",
    },
    {
      title: "Marketing Area",
      icon: "bi-megaphone-fill",
      href: "/posisi/marketing-area",
    },
    {
      title: "Operation Area",
      icon: "bi-gear-fill",
      href: "/posisi/operation-area",
    },
  ];

  return (
    <section className="min-h-screen bg-white text-gray-900">
      {/* ================= HEADER ================= */}
      <div className="max-w-6xl mx-auto px-6 pt-32 pb-20 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Posisi di{" "}
          <span style={{ color: BRAND }}>Ambis Bareng</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Pilih area yang sesuai dengan minat dan keahlianmu untuk memulai
          perjalanan pengembangan karier bersama Ambis Bareng.
        </p>
      </div>

      {/* ================= POSITION GRID ================= */}
      <div className="max-w-5xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
          {positions.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="w-full max-w-xs"
            >
              <Link
                href={item.href}
                className="
                  block
                  p-6
                  rounded-2xl
                  bg-white
                  border border-gray-200
                  shadow-sm
                  hover:shadow-lg
                  transition
                  text-center
                  group
                "
              >
                {/* ICON */}
                <div
                  className="
                    w-14 h-14 mx-auto mb-4
                    rounded-full
                    flex items-center justify-center
                    text-2xl
                    transition
                    group-hover:scale-110
                  "
                  style={{
                    backgroundColor: "#9B313315",
                    color: BRAND,
                  }}
                >
                  <i className={`bi ${item.icon}`} />
                </div>

                {/* TITLE */}
                <h3
                  className="text-lg font-semibold transition"
                  style={{ color: BRAND }}
                >
                  {item.title}
                </h3>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
