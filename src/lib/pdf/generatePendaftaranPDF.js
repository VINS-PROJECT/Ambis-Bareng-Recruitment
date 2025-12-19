import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import QRCode from "qrcode";

export async function generatePendaftaranPDF(form) {
  const pdf = new jsPDF("p", "mm", "a4");
  const pageWidth = 210;
  const marginX = 14;

  /* ================= SAFE IMAGE LOADER ================= */
  const loadImage = async (src) => {
    const res = await fetch(src);
    const blob = await res.blob();

    return await new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = URL.createObjectURL(blob);
    });
  };

  /* ================= DOC NUMBER ================= */
  const docNumber = `AB/OR/${new Date().getFullYear()}/${Math.floor(
    100000 + Math.random() * 900000
  )}`;

  /* ================= LOAD LOGO ================= */
  const logo = await loadImage("/logo-ambis-bareng.png");

  /* ================= WATERMARK ================= */
  const drawWatermark = () => {
    pdf.setTextColor(235);
    pdf.setFontSize(42);
    pdf.text("AMBIS BARENG", 25, 170, { angle: 45 });
    pdf.setTextColor(0);
  };

  /* ================= HEADER ================= */
  const drawHeader = () => {
    pdf.addImage(logo, "PNG", marginX, 12, 22, 22);

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(14);
    pdf.setTextColor(155, 49, 51);
    pdf.text("AMBIS BARENG", marginX + 30, 20);

    pdf.setFontSize(10);
    pdf.setTextColor(0);
    pdf.text(
      "Form Pendaftaran Open Recruitment Volunteer",
      marginX + 30,
      26
    );
    pdf.text(`Nomor Dokumen: ${docNumber}`, marginX + 30, 31);

    pdf.setDrawColor(155, 49, 51);
    pdf.line(marginX, 40, pageWidth - marginX, 40);
  };

  /* ================= FOOTER ================= */
  const drawFooter = () => {
    pdf.setFontSize(9);
    pdf.setTextColor(120);
    pdf.text(
      "Dokumen ini dibuat secara otomatis oleh sistem komputer dan disahkan tanpa tanda tangan atau stempel resmi.",
      pageWidth / 2,
      285,
      { align: "center", maxWidth: 180 }
    );
  };

  /* ================= PAGE INIT ================= */
  drawHeader();
  drawWatermark();

  /* ================= A. DATA DIRI ================= */
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(12);
  pdf.text("A. DATA DIRI PESERTA", marginX, 50);

  autoTable(pdf, {
    startY: 54,
    margin: { left: marginX, right: marginX },
    theme: "grid",
    styles: { fontSize: 10 },
    headStyles: {
      fillColor: [155, 49, 51],
      textColor: 255,
    },
    body: [
      ["Nama Lengkap", form.nama],
      ["Email", form.email],
      ["Nomor HP", form.hp],
      ["Universitas", form.universitas],
      ["Program Studi / Jurusan", form.jurusan],
      ["Angkatan", form.angkatan],
    ],
  });

  /* ================= B. PILIHAN POSISI ================= */
  let y = pdf.lastAutoTable.finalY + 10;
  pdf.setFontSize(12);
  pdf.text("B. PILIHAN POSISI", marginX, y);

  autoTable(pdf, {
    startY: y + 4,
    margin: { left: marginX, right: marginX },
    theme: "grid",
    styles: { fontSize: 10, cellPadding: 3 },
    head: [["Pilihan", "Posisi", "Alasan"]],
    headStyles: {
      fillColor: [155, 49, 51],
      textColor: 255,
    },
    body: [
      ["Pertama", form.pilihan1, form.alasan1],
      ["Kedua", form.pilihan2, form.alasan2],
      ["Ketiga", form.pilihan3 || "-", form.alasan3 || "-"],
    ],
  });

  /* ================= C. INFORMASI TAMBAHAN ================= */
  y = pdf.lastAutoTable.finalY + 10;
  pdf.setFontSize(12);
  pdf.text("C. INFORMASI TAMBAHAN", marginX, y);

  autoTable(pdf, {
    startY: y + 4,
    margin: { left: marginX, right: marginX },
    theme: "grid",
    styles: { fontSize: 10 },
    headStyles: {
      fillColor: [155, 49, 51],
      textColor: 255,
    },
    body: [
      ["Bersedia Penempatan Lain", form.bersedia],
      ["Portfolio", form.portfolio || "-"],
      ["Bahan Ajar", form.bahanAjar || "-"],
      ["Alasan Mendaftar Ambis Bareng", form.alasanDaftar],
      ["Sumber Informasi OR", form.sumberInfo],
      ["CV", form.cv?.name || "-"],
    ],
  });

  /* ================= QR VERIFICATION ================= */
  if (pdf.lastAutoTable.finalY > 220) pdf.addPage();

  const qr = await QRCode.toDataURL(
    `AMBIS BARENG\n${docNumber}\n${form.nama}`
  );

  pdf.setFontSize(10);
  pdf.text("Verifikasi Dokumen", marginX, 235);
  pdf.addImage(qr, "PNG", pageWidth - 50, 235, 30, 30);
  pdf.setFontSize(9);
  pdf.text("Scan QR untuk verifikasi", pageWidth - 50, 270);

  /* ================= FOOTER ALL PAGES ================= */
  const pageCount = pdf.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    pdf.setPage(i);
    drawFooter();
  }

  /* ================= SAVE ================= */
  pdf.save(`Pendaftaran_AmbisBareng_${form.nama}.pdf`);
}
