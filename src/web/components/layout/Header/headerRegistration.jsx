import { useEffect, useState } from "react";

export default function HeaderRegistration() {
  const [countdown, setCountdown] = useState("");

  useEffect(() => {
    const updateCountdown = () => {
      const eventDate = new Date("June 28, 2026 23:59:59").getTime();
      const now = new Date().getTime();
      const distance = eventDate - now;

      if (distance < 0) {
        setCountdown("Pendaftaran telah ditutup");
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

      setCountdown(`${days} hari ${hours} jam ${minutes} menit`);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="text-center py-10 text-white" style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.3)" }}>
      <h1
        className="text-4xl font-bold bg-linear-to-r from-orange-100 to-orange-300 text-transparent bg-clip-text"
        style={{
          background: "linear-gradient(to right, #ffecd2, #fcb69f)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        🏃 FUN RUN 10K 2026
      </h1>
      <p className="text-xl text-gray-100 max-w-2xl mx-auto mb-4">
        Bergabunglah dalam acara lari santai sejauh 10 kilometer yang penuh keceriaan, kesehatan, dan kebersamaan!
      </p>
      <p className="text-yellow-300 font-bold text-2xl">
        Pendaftaran ditutup dalam:{" "}
        <span>{countdown || "Menghitung..."}</span>
      </p>
    </header>
  );
}