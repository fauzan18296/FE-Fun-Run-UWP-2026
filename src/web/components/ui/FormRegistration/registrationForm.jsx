import { useEffect } from "react";

export default function RegistrationForm({ onSubmit }) {
  // Set max/min date on mount
  useEffect(() => {
    const today = new Date();
    const maxDate = new Date(today.getFullYear() - 17, today.getMonth(), today.getDate());
    const minDate = new Date(today.getFullYear() - 100, today.getMonth(), today.getDate());
    const input = document.getElementById("birthDate");
    if (input) {
      input.max = maxDate.toISOString().split("T")[0];
      input.min = minDate.toISOString().split("T")[0];
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const gender = document.querySelector('input[name="gender"]:checked');
    if (!gender) {
      alert("Silakan pilih jenis kelamin.");
      return;
    }

    const formData = {
      name: document.getElementById("fullName").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      gender: gender.value,
      birthDate: document.getElementById("birthDate").value,
      shirtSize: document.getElementById("shirtSize").value,
      emergencyContact: document.getElementById("emergencyContact").value,
      healthInfo: document.getElementById("healthInfo").value,
      package: "Fun Run 10K",
    };

    // Validasi usia
    const birthDate = new Date(formData.birthDate);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) age--;

    if (age < 17) {
      alert("Peserta harus berusia minimal 17 tahun untuk mengikuti Fun Run 10K");
      return;
    }
    if (age > 50) {
      const confirmed = confirm("Peserta di atas 50 tahun memerlukan surat izin dokter. Apakah Anda memiliki surat izin dokter?");
      if (!confirmed) return;
    }

    onSubmit(formData, e);
  };

  const inputClass =
    "w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-base transition-all focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100";
  const labelClass = "block mb-2 font-semibold text-gray-700";

  return (
    <section className="flex-1 min-w-72 bg-white/95 p-8 rounded-2xl shadow-2xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        📋 Formulir Pendaftaran
      </h2>

      <form id="registrationForm" onSubmit={handleSubmit}>
        {/* Nama Lengkap */}
        <div className="mb-5">
          <label htmlFor="fullName" className={labelClass}>
            👤 Nama Lengkap
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            required
            placeholder="Masukkan nama lengkap sesuai KTP"
            className={inputClass}
          />
        </div>

        {/* Email */}
        <div className="mb-5">
          <label htmlFor="email" className={labelClass}>
            ✉️ Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            placeholder="nama@contoh.com"
            className={inputClass}
          />
        </div>

        {/* WhatsApp */}
        <div className="mb-5">
          <label htmlFor="phone" className={labelClass}>
            📞 Nomor WhatsApp
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            placeholder="08xx-xxxx-xxxx"
            className={inputClass}
          />
        </div>

        {/* Jenis Kelamin */}
        <div className="mb-5">
          <label className={labelClass}>⚧ Jenis Kelamin</label>
          <div className="flex gap-6 mt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="gender" value="male" required className="accent-blue-500 w-4 h-4" />
              <span>Laki-laki</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="gender" value="female" required className="accent-pink-500 w-4 h-4" />
              <span>Perempuan</span>
            </label>
          </div>
        </div>

        {/* Tanggal Lahir */}
        <div className="mb-5">
          <label htmlFor="birthDate" className={labelClass}>
            🎂 Tanggal Lahir
          </label>
          <input
            type="date"
            id="birthDate"
            name="birthDate"
            required
            className={inputClass}
          />
        </div>

        {/* Ukuran Kaos */}
        <div className="mb-5">
          <label htmlFor="shirtSize" className={labelClass}>
            👕 Ukuran Kaos
          </label>
          <small className="text-red-500 block mb-1">* Ukuran XL ke atas dikenakan tambahan Rp25.000</small>
          <select id="shirtSize" name="shirtSize" required className={inputClass + " bg-white"}>
            <option value="">Pilih ukuran</option>
            <option value="S">S</option>
            <option value="M">M</option>
            <option value="L">L</option>
            <option value="XL">XL</option>
            <option value="XXL">XXL (+25.000)</option>
            <option value="XXXL">XXXL (+25.000)</option>
          </select>
        </div>

        {/* Kontak Darurat */}
        <div className="mb-5">
          <label htmlFor="emergencyContact" className={labelClass}>
            🆘 Kontak Darurat
          </label>
          <input
            type="text"
            id="emergencyContact"
            name="emergencyContact"
            required
            placeholder="Nama dan nomor telepon"
            className={inputClass}
          />
        </div>

        {/* Info Kesehatan */}
        <div className="mb-5">
          <label htmlFor="healthInfo" className={labelClass}>
            ❤️ Informasi Kesehatan
          </label>
          <textarea
            id="healthInfo"
            name="healthInfo"
            rows={3}
            placeholder="Kondisi kesehatan khusus, alergi, atau informasi medis penting lainnya (jika ada)"
            className={inputClass + " resize-none"}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full mt-5 py-4 px-6 text-xl font-bold text-white rounded-lg tracking-wide transition-all hover:-translate-y-1 cursor-pointer hover:shadow-lg active:scale-95"
          style={{ background: "linear-gradient(to right, #e74c3c, #c0392b)" }}
        >
          ✈️ DAFTAR SEKARANG — Rp 250.000
        </button>

        {/* Payment Info */}
        <div className="mt-6 p-5 bg-gray-50 rounded-xl border-l-4 border-green-400">
          <h4 className="text-gray-800 font-bold mb-2">💳 Informasi Pembayaran</h4>
          <p className="text-gray-600 text-sm mb-1">Setelah mengisi formulir, silakan transfer ke:</p>
          <p className="font-bold text-gray-800">Bank BCA: 123-456-7890</p>
          <p className="font-bold text-gray-800 mb-1">a.n. FUN RUN 10K</p>
          <p className="text-gray-600 text-sm">
            Konfirmasi pembayaran via WhatsApp:{" "}
            <strong className="text-gray-800">0895-3636-35300</strong>
          </p>
        </div>
      </form>
    </section>
  );
}