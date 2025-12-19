"use client";
import { useState } from "react";
import { generatePendaftaranPDF } from "@/lib/pdf/generatePendaftaranPDF";

const BRAND = "#9B3133";
const MAX_FILE_SIZE = 1024 * 1024;

const POSITIONS = [
  "Academic Area",
  "Creative Area",
  "Human Resource Area",
  "Marketing Area",
  "Operation Area",
];

export default function PendaftaranPage() {
  const [step, setStep] = useState("form");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    nama: "",
    hp: "",
    email: "",
    universitas: "",
    jurusan: "",
    angkatan: "",
    pilihan1: "",
    alasan1: "",
    pilihan2: "",
    alasan2: "",
    pilihan3: "",
    alasan3: "",
    bersedia: "",
    portfolio: "",
    bahanAjar: "",
    alasanDaftar: "",
    sumberInfo: "",
    cv: null,
  });

  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  /* ================= SUBMIT ================= */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.pilihan1 === form.pilihan2) {
      setError("Pilihan Pertama dan Kedua tidak boleh sama.");
      return;
    }

    setError("");
    setStep("summary");
  };

  /* ================= SUMMARY ================= */
  if (step === "summary") {
    return (
      <section className="min-h-screen bg-white px-6 pt-32 pb-24 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Ringkasan Pendaftaran</h1>

        <div className="space-y-2 text-sm">
          <p><b>Nama:</b> {form.nama}</p>
          <p><b>Email:</b> {form.email}</p>
          <p><b>No HP:</b> {form.hp}</p>
          <p><b>Universitas:</b> {form.universitas}</p>
          <p><b>Jurusan:</b> {form.jurusan}</p>
          <p><b>Angkatan:</b> {form.angkatan}</p>
          <p><b>Pilihan 1:</b> {form.pilihan1}</p>
          <p><b>Pilihan 2:</b> {form.pilihan2}</p>
          <p><b>Pilihan 3:</b> {form.pilihan3 || "-"}</p>
          <p><b>Bersedia Penempatan:</b> {form.bersedia}</p>
          <p><b>CV:</b> {form.cv?.name}</p>
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={() => setStep("form")}
            className="px-5 py-2 rounded-lg border"
          >
            Kembali
          </button>

          {/* 🔥 SATU-SATUNYA GENERATOR PDF */}
          <button
            onClick={() => generatePendaftaranPDF(form)}
            className="px-6 py-2 rounded-lg text-white"
            style={{ backgroundColor: BRAND }}
          >
            Unduh PDF Resmi
          </button>
        </div>
      </section>
    );
  }

  /* ================= FORM ================= */
  return (
    <section className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 pt-32 pb-10 text-center">
        <h1 className="text-4xl font-extrabold">Form Pendaftaran</h1>
        <p className="text-gray-600 mt-2">Isi data dengan benar</p>
      </div>

      <div className="max-w-4xl mx-auto px-6 pb-32">
        <form
          onSubmit={handleSubmit}
          className="border rounded-2xl p-8 space-y-10"
        >
          <Section title="Data Diri" />
          <Input label="Nama Lengkap" onChange={(v) => update("nama", v)} required />
          <Input label="No HP / WhatsApp" onChange={(v) => update("hp", v)} required />
          <Input label="Email" type="email" onChange={(v) => update("email", v)} required />
          <Input label="Universitas" onChange={(v) => update("universitas", v)} required />
          <Input label="Jurusan" onChange={(v) => update("jurusan", v)} required />
          <Input label="Angkatan" onChange={(v) => update("angkatan", v)} required />

          <Section title="Pilihan Posisi" />
          <Select
            label="Pilihan Pertama"
            value={form.pilihan1}
            disabled={[form.pilihan2]}
            onChange={(v) => update("pilihan1", v)}
            required
          />
          <Textarea label="Alasan Pilihan Pertama" onChange={(v) => update("alasan1", v)} required />

          <Select
            label="Pilihan Kedua"
            value={form.pilihan2}
            disabled={[form.pilihan1]}
            onChange={(v) => update("pilihan2", v)}
            required
          />
          <Textarea label="Alasan Pilihan Kedua" onChange={(v) => update("alasan2", v)} required />

          <Select
            label="Pilihan Ketiga"
            value={form.pilihan3}
            disabled={[form.pilihan1, form.pilihan2]}
            onChange={(v) => update("pilihan3", v)}
          />
          <Textarea label="Alasan Pilihan Ketiga" onChange={(v) => update("alasan3", v)} />

          {error && <div className="text-red-600">{error}</div>}

          <Section title="Dokumen" />
          <FileInput onChange={(f) => update("cv", f)} />

          <Textarea label="Portfolio (Link)" onChange={(v) => update("portfolio", v)} />
          <Textarea label="Bahan Ajar" onChange={(v) => update("bahanAjar", v)} />

          <Section title="Pertanyaan Tambahan" />
          <Textarea label="Alasan mendaftar Ambis Bareng" onChange={(v) => update("alasanDaftar", v)} required />
          <Input label="Sumber Informasi" onChange={(v) => update("sumberInfo", v)} required />

          <button
            type="submit"
            className="w-full py-3 rounded-xl text-white font-semibold"
            style={{ backgroundColor: BRAND }}
          >
            Lanjutkan ke Ringkasan
          </button>
        </form>
      </div>
    </section>
  );
}

/* ================= COMPONENTS ================= */

function Section({ title }) {
  return <h2 className="text-lg font-semibold border-b pb-2">{title}</h2>;
}

function Input({ label, type = "text", required, onChange }) {
  return (
    <div>
      <label className="block text-sm mb-1">
        {label} {required && "*"}
      </label>
      <input
        type={type}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border rounded px-3 py-2"
      />
    </div>
  );
}

function Textarea({ label, required, onChange }) {
  return (
    <div>
      <label className="block text-sm mb-1">
        {label} {required && "*"}
      </label>
      <textarea
        rows={4}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border rounded px-3 py-2"
      />
    </div>
  );
}

function Select({ label, value, onChange, disabled = [], required }) {
  return (
    <div>
      <label className="block text-sm mb-1">
        {label} {required && "*"}
      </label>
      <select
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border rounded px-3 py-2"
      >
        <option value="">Pilih Posisi</option>
        {POSITIONS.map((p) => (
          <option key={p} value={p} disabled={disabled.includes(p)}>
            {p}
          </option>
        ))}
      </select>
    </div>
  );
}

function FileInput({ onChange }) {
  return (
    <div>
      <label className="block text-sm mb-1">Upload CV (PDF max 1MB)*</label>
      <input
        type="file"
        accept=".pdf"
        required
        onChange={(e) => {
          const file = e.target.files[0];
          if (file && file.size > MAX_FILE_SIZE) {
            alert("Ukuran file > 1MB");
            e.target.value = "";
            return;
          }
          onChange(file);
        }}
      />
    </div>
  );
}
