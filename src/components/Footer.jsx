export default function Footer() {
  const BRAND = "#9B3133";

  return (
    <footer
      className="
        relative overflow-hidden
        bg-gradient-to-b
        from-white
        via-[#fdf7f7]
        to-[#fbf1f1]
        text-gray-600
        pt-20 pb-12
        border-t border-gray-200/60
      "
    >
      {/* ================= TOP TRANSITION (nyambung dari Steps) ================= */}
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-t from-transparent to-white" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-3 gap-12">
        {/* ================= BRAND ================= */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img
              src="/ambis-bareng.svg"
              alt="Ambis Bareng"
              className="w-9 h-9"
            />
            <span className="text-lg font-semibold text-gray-900">
              Ambis Bareng
            </span>
          </div>

          <p className="text-sm leading-relaxed">
            <strong>Ambis Bareng</strong> adalah platform kolaborasi antara
            talenta muda dan mitra industri untuk menciptakan proses
            pengembangan karier yang terarah, relevan, dan berkelanjutan.
          </p>

          <p className="text-sm mt-4">
            <strong>Alamat:</strong> Jl. Gatot Subroto Kav. 51, Jakarta Selatan
          </p>
        </div>

        {/* ================= NAVIGATION ================= */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-4">
            Navigasi
          </h4>
          <ul className="space-y-2 text-sm">
            {[
              { label: "Beranda", href: "/" },
              { label: "Posisi", href: "/posisi" },
              { label: "Kerjasama", href: "/kerjasama" },
              { label: "Hubungi Kami", href: "/hubungi-kami" },
            ].map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="transition-colors duration-200 hover:underline"
                  style={{ color: "#4b5563" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = BRAND)
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "#4b5563")
                  }
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ================= SOCIAL ================= */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-4">
            Terhubung dengan Kami
          </h4>
          <p className="text-sm mb-4">
            Ikuti Ambis Bareng untuk mendapatkan informasi terbaru seputar
            peluang karier dan kolaborasi industri.
          </p>

          <div className="flex gap-4">
            {[
              { icon: "linkedin", url: "https://linkedin.com" },
              { icon: "instagram", url: "https://instagram.com" },
              { icon: "youtube", url: "https://youtube.com" },
            ].map(({ icon, url }) => (
              <a
                key={icon}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  w-9 h-9 flex items-center justify-center rounded-full
                  border border-gray-300
                  transition-all duration-300
                "
                style={{
                  color: BRAND,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = BRAND;
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.color = BRAND;
                }}
              >
                <i className={`bi bi-${icon} text-lg`} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ================= COPYRIGHT ================= */}
      <div className="relative mt-14 pt-6 border-t border-gray-200/60 text-center text-sm text-gray-500">
        © 2025 <strong>Ambis Bareng</strong>. Seluruh hak cipta dilindungi.
      </div>

      {/* ================= SUBTLE BRAND GLOW ================= */}
      <div
        className="absolute -bottom-32 right-0 w-[420px] h-[420px]
        rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ backgroundColor: BRAND }}
      />
    </footer>
  );
}
