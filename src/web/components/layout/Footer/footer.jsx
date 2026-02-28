export default function Footer() {
  return (
    <footer className="text-center w-full bg-black/40 text-white py-6 mt-10 border-t border-white/10 rounded-t-lg">
      <p className="mb-1">&copy; 2026 Fun Run 10K. Hak Cipta Dilindungi.</p>
      <p className="mb-4 text-sm text-white/80">
        Untuk informasi lebih lanjut, hubungi: @uwpFunrun | 0895-3636-35300
      </p>

      <div className="flex justify-center gap-6 text-2xl mb-4">
        <a
          href="https://www.instagram.com/uwpfunrun?utm_source=qr&igsh=bjdkdTR5cmxrZ3Ux"
          className="text-white hover:text-pink-300 transition-colors"
          target="_blank"
          rel="noreferrer"
          title="Instagram"
        >
          📸
        </a>
        <a href="#" className="text-white hover:text-blue-300 transition-colors" title="Facebook">
          📘
        </a>
        <a href="#" className="text-white hover:text-sky-300 transition-colors" title="Twitter">
          🐦
        </a>
        <a href="#" className="text-white hover:text-red-400 transition-colors" title="YouTube">
          ▶️
        </a>
      </div>

      <p className="text-sm text-white/70">Diselenggarakan oleh: BEM Universitas Wijayaputra</p>
    </footer>
  );
}