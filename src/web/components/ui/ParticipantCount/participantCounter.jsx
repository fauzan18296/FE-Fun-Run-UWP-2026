export default function ParticipantCounter({ totalParticipants, dailyRegistrants }) {
  const remainingSlots = 1500 - totalParticipants;

  return (
    <div
      className="mx-auto max-w-lg rounded-xl p-5 text-center space-y-2 text-lg font-medium text-black isolate  bg-white/30"
    >
      <p>
        👥 <strong id="totalParticipants">{totalParticipants}</strong> peserta sudah mendaftar
      </p>
      <p>
        🎟️ <strong id="remainingSlots">{remainingSlots}</strong> slot tersisa
      </p>
      <p>
        🔥 <span id="dailyRegistrants">{dailyRegistrants}</span> pendaftar hari ini
      </p>
    </div>
  );
}