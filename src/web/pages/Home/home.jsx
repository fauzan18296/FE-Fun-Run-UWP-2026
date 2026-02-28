import Navigation from "@/web/components/layout/Navigation/navigation"
import Footer from "@/web/components/layout/Footer/footer";

export default function Home() {
        return (
        <div className="min-h-dvh bg-linear-to-br from-blue-900 via-red-600 to-yellow-400" style={{fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", color: "#333", lineHeight: 1.6 }}>
            <Navigation />
      <div className="flex flex-col justify-center items-center min-h-dvh">
        <h1 className="text-white text-center font-bold text-3xl tracking-wider font-sans">🏃‍➡️ FUN RUN UWP 2026</h1>
        <div className="flex justify-center items-center">
        <p className="text-white text-center font-semibold text-2xl/10 tracking-wider">Lari Bersama, Raih Energi Baru di FUN RUN UWP 2026</p>
        </div>
      </div>
        <Footer />
        </div>
        )
}