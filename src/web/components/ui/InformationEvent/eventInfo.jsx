export default function EventInfo() {
  const details = [
    {
      icon: "📅",
      title: "Tanggal Pelaksanaan",
      content: "Minggu, 28 Juni 2026",
    },
    {
      icon: "📍",
      title: "Lokasi Start & Finish",
      content:
        "Universitas Wijayaputra, Jl. Pd. Benowo Indah No.1-3, Babat Jerawat, Kec. Pakal, Surabaya, Jawa Timur 60197",
    },
    {
      icon: "🕐",
      title: "Jadwal Acara",
      content: (
        <>
          04:00 WIB — Registrasi
          <br />
          05:00 WIB — Start Fun Run
          <br />
          09:00 WIB — Finish Line Celebration
        </>
      ),
    },
    {
      icon: "🏅",
      title: "Hadiah",
      content: "Finisher Medal dan Hadiah utama untuk juara 1, 2, 3",
    },
  ];

  const features = [
    "Kaos Lari Eksklusif Fun Run 10K",
    "Nomor BIB Resmi",
    "Finisher Medal",
    "Sertifikat Digital",
    "Goodie Bag",
    "Snack & Minuman Finish Line",
    "Asuransi Peserta",
    "Konsumsi di titik istirahat",
    "Medical Support selama acara",
    "Dokumentasi foto resmi",
  ];

  return (
    <section className="flex-1 min-w-72 bg-white/95 p-8 rounded-2xl shadow-2xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">ℹ️ Informasi Acara</h2>

      {/* Detail Items */}
      <div className="space-y-3">
        {details.map((item, idx) => (
          <div
            key={idx}
            className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg border-l-4 border-red-400"
          >
            <span className="text-2xl mt-0.5">{item.icon}</span>
            <div>
              <strong className="text-gray-800 block mb-0.5">{item.title}</strong>
              <span className="text-gray-600 text-sm leading-relaxed">{item.content}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Package Card */}
      <div className="mt-6 bg-white rounded-2xl p-8 text-center shadow-lg border-2 border-blue-400">
        <h3 className="text-3xl font-bold text-gray-800 mb-4">PAKET FUN RUN 10K</h3>

        <div className="text-red-500 font-bold" style={{ fontSize: "3rem" }}>
          Rp 250.000
          <span className="block text-xl text-gray-400 line-through mt-1">Rp 500.000</span>
        </div>

        <ul className="text-left mt-6 space-y-0">
          {features.map((feat, idx) => (
            <li
              key={idx}
              className="flex items-center gap-3 py-3 border-b border-dashed border-gray-100 last:border-0 text-base"
            >
              <span className="text-green-500 text-xl">✔</span>
              {feat}
            </li>
          ))}
        </ul>

        <a
          href="https://www.instagram.com/uwpfunrun?utm_source=qr&igsh=bjdkdTR5cmxrZ3Ux"
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-5 px-8 py-4 rounded-lg text-white font-bold text-lg transition-all hover:-translate-y-1 hover:shadow-lg"
          style={{
            background: "linear-gradient(45deg, #405DE6, #833AB4, #C13584)",
          }}
        >
          📸 Tanya via Instagram
        </a>
      </div>
    </section>
  );
}