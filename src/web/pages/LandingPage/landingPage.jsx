import Header from "../../components/layout/Header/header";
import RegistrationForm from "../../components/ui/FormRegistration/registrationForm";
import EventInfo from "../../components/ui/InformationEvent/eventInfo";
import ParticipantCounter from "../../components/ui/ParticipantCount/participantCounter";
import Footer from "../../components/layout/Footer/footer";
import AdminLink from "../../components/ui/AdminLoginRoute/adminLoginRoute";
import { useRegistration } from "../../hooks/UseRegistrationForm/useRegistration";

export default function landingPage() {
      const { totalParticipants, dailyRegistrants, handleSubmit } = useRegistration();
        return (
        <div className="min-h-screen bg-linear-to-br from-blue-900 via-red-600 to-yellow-400 p-6" style={{ padding: "20px", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", color: "#333", lineHeight: 1.6 }}>

      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <Header />
          <AdminLink />
        {/* Main two-column layout */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "30px", marginBottom: "40px" }}>
          <RegistrationForm onSubmit={handleSubmit} />
            
          <div style={{ flex: 1, minWidth: "300px", display: "flex", flexDirection: "column", gap: 20 }}>
            <EventInfo />
            <ParticipantCounter totalParticipants={totalParticipants} dailyRegistrants={dailyRegistrants} />
          </div>
        </div>

        <Footer />
      </div>
    </div>
        )
}