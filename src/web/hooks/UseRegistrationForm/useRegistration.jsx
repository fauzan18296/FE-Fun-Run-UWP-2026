import { useState, useEffect } from "react";
import { transactionQris } from '../../services/PaymentGatewayService/paymentGateway.service'

// Helper: initialize localStorage defaults
export function initializeStorage() {
  if (!localStorage.getItem("funrunRegistrations")) {
    localStorage.setItem("funrunRegistrations", JSON.stringify([]));
  }
  if (!localStorage.getItem("totalParticipants")) {
    localStorage.setItem("totalParticipants", "0");
  }
  if (!localStorage.getItem("dailyRegistrants")) {
    localStorage.setItem("dailyRegistrants", "0");
  }
  if (!localStorage.getItem("lastCounterUpdate")) {
    localStorage.setItem("lastCounterUpdate", new Date().toDateString());
  }
}

// Helper: save a registration and update counters
function saveRegistration(data) {
  const registrations = JSON.parse(localStorage.getItem("funrunRegistrations")) || [];

  data.id = Date.now();
  data.registrationDate = new Date().toISOString();
  data.paymentStatus = "pending";
  data.amount = 250000;

  if (data.shirtSize === "XXL" || data.shirtSize === "XXXL") {
    data.amount += 25000;
    data.additionalNote = "Tambahan Rp 25.000 untuk ukuran " + data.shirtSize;
  }

  registrations.push(data);
  localStorage.setItem("funrunRegistrations", JSON.stringify(registrations));

  let total = parseInt(localStorage.getItem("totalParticipants") || "0");
  total++;
  localStorage.setItem("totalParticipants", total.toString());

  const today = new Date().toDateString();
  const lastUpdate = localStorage.getItem("lastCounterUpdate");
  let daily = parseInt(localStorage.getItem("dailyRegistrants") || "0");

  if (lastUpdate !== today) {
    daily = 0;
    localStorage.setItem("lastCounterUpdate", today);
  }
  daily++;
  localStorage.setItem("dailyRegistrants", daily.toString());

  return data;
}

export function useRegistration() {
  const [totalParticipants, setTotalParticipants] = useState(0);
  const [dailyRegistrants, setDailyRegistrants] = useState(0);
  const [alertTransaction, setAlertTransaction] = useState("")

  const refreshCounters = () => {
    setTotalParticipants(parseInt(localStorage.getItem("totalParticipants") || "0"));
    setDailyRegistrants(parseInt(localStorage.getItem("dailyRegistrants") || "0"));
  };

  useEffect(() => {
    initializeStorage();
    refreshCounters();
  }, []);

  const handleSubmit = (formData, formElement) => {
    const savedData = saveRegistration(formData);

    const dataStorage = savedData || []

    // Trigger QRIS payment (Midtrans Snap)
    transactionQris(savedData.name, savedData.email, savedData.phone, '10k')
    .then(res => {
      console.log(res);
        window.snap?.pay(res.token, {
          onSuccess: (result) => {
            setAlertTransaction({
              message: `${dataStorage.name} berhasil melakukan pembayaran!!`,
              type: "success"
            })
          },
          onPending: (result) =>{
            setAlertTransaction({
              message: `${dataStorage.name} pembayaran sedang ditunda!!`,
              type: "pending"
            });
          },
          onError: (result) => console.log("error", result),
        });
      })
      .catch((err) => console.error("QRIS error:", err.message));
      

    // Confirmation alert
    const confirmationMessage = `
TERIMA KASIH ${savedData.name.toUpperCase()}!

Pendaftaran Fun Run 10K berhasil!

Detail Pendaftaran:
• ID: #FR${String(savedData.id).slice(-6)}
• Nama: ${savedData.name}
• Email: ${savedData.email}
• No. WhatsApp: ${savedData.phone}
• Ukuran Kaos: ${savedData.shirtSize}
• Total Biaya: Rp ${savedData.amount.toLocaleString("id-ID")}
${savedData.additionalNote ? `\n*${savedData.additionalNote}` : ""}

Silakan transfer ke:
Bank BCA: 123-456-7890
a.n. FUN RUN 10K

Konfirmasi pembayaran via WhatsApp:
0895-3636-35300

Simpan informasi ini sebagai bukti pendaftaran.
    `;
    alert(confirmationMessage);

    // Reset form fields
    if (formElement?.target) {
      formElement.target.reset();
    }

    refreshCounters();
  };

  return { totalParticipants, dailyRegistrants, handleSubmit, alertTransaction };
}