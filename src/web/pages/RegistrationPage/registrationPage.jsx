import Navigation from "@/web/components/layout/Navigation/navigation"
import HeaderRegistration from "@/web/components/layout/Header/headerRegistration";
import RegistrationForm from "@/web/components/ui/Registrations/FormRegistration/registrationForm";
import EventInfo from "@/web/components/ui/InformationEvent/eventInfo";
import ParticipantCounter from "@/web/components/ui/ParticipantCount/participantCounter";
import CategoryList from "@/web/components/ui/Registrations/CategoryList/categoryList";
import AdminLink from "@/web/components/ui/AdminLoginRoute/adminLoginRoute";
import { useRegistration } from "@/web/hooks/UseRegistrationForm/useRegistration";
// import Alert from '@/web/components/ui/Common/Alert/alert'

export default function LandingPage() {
  const { totalParticipants, dailyRegistrants, handleSubmit, alertTransaction } = useRegistration();
  
  return (
    <>
      <Navigation />
    <div className="min-h-screen bg-linear-to-br from-blue-900 via-red-600 to-yellow-400 p-6 font-sans text-gray-800 leading-relaxed">
      <div className="max-w-6xl mx-auto">
        <HeaderRegistration />
        
        {/* Category Selection Section */}
        <div className="mb-8">
          <CategoryList />
        </div>
        
        {/* Main two-column layout */}
        <div className="flex flex-wrap gap-8 mb-10">
          <div className="flex-1 min-w-75">
            <RegistrationForm onSubmit={handleSubmit} />
          </div>
            <AdminLink />
          <div className="flex-1 min-w-75 flex flex-col gap-5">
            <EventInfo />
            <ParticipantCounter totalParticipants={totalParticipants} dailyRegistrants={dailyRegistrants} />
          </div>
        </div>
      </div>
    </div>
    </>
  );
}