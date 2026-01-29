
import React, { useState } from 'react';
import { AppTab, UserRole } from './types';
import SeniorHome from './components/SeniorHome';
import FamilyHome from './components/FamilyHome';
import StaffHome from './components/StaffHome';
import Community from './components/Community';
import Schedule from './components/Schedule';
import Help from './components/Help';
import Navigation from './components/Navigation';
import Onboarding from './components/Onboarding';
import ShareMoment from './components/ShareMoment';
import Games from './components/Games';
import FamilyWellness from './components/FamilyWellness';
import MessageStaff from './components/MessageStaff';
import StaffAnnounce from './components/StaffAnnounce';
import StaffEvents from './components/StaffEvents';
import StaffWellnessLog from './components/StaffWellnessLog';
import StaffAlertCenter from './components/StaffAlertCenter';
import PrivacyCenter from './components/PrivacyCenter';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole | null>(null);
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  const [userName] = useState("Eleanor");

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  if (!role) {
    return <Onboarding onSelectRole={setRole} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.HOME:
        if (role === UserRole.SENIOR) return <SeniorHome userName={userName} greeting={getGreeting()} onNavigate={setActiveTab} />;
        if (role === UserRole.FAMILY) return <FamilyHome residentName={userName} onNavigate={setActiveTab} />;
        if (role === UserRole.STAFF) return <StaffHome onNavigate={setActiveTab} />;
        return null;
      case AppTab.COMMUNITY:
        return <Community />;
      case AppTab.SCHEDULE:
        return <Schedule />;
      case AppTab.MOMENT:
        return <ShareMoment onBack={() => setActiveTab(AppTab.HOME)} />;
      case AppTab.GAMES:
        return <Games />;
      case AppTab.WELLNESS:
        return <FamilyWellness residentName={userName} onBack={() => setActiveTab(AppTab.HOME)} />;
      case AppTab.MESSAGES:
        return <MessageStaff residentName={userName} onBack={() => setActiveTab(AppTab.HOME)} />;
      case AppTab.HELP:
        return <Help onBack={() => setActiveTab(AppTab.HOME)} />;
      case AppTab.STAFF_ANNOUNCE:
        return <StaffAnnounce onBack={() => setActiveTab(AppTab.HOME)} />;
      case AppTab.STAFF_EVENTS:
        return <StaffEvents onBack={() => setActiveTab(AppTab.HOME)} />;
      case AppTab.STAFF_WELLNESS:
        return <StaffWellnessLog onBack={() => setActiveTab(AppTab.HOME)} />;
      case AppTab.STAFF_ALERTS:
        return <StaffAlertCenter onBack={() => setActiveTab(AppTab.HOME)} />;
      case AppTab.PRIVACY:
        return <PrivacyCenter role={role} onBack={() => setActiveTab(AppTab.HOME)} />;
      default:
        return <SeniorHome userName={userName} greeting={getGreeting()} onNavigate={setActiveTab} />;
    }
  };

  const roleLabels = {
    [UserRole.SENIOR]: "Eleanor's Secure Nest",
    [UserRole.FAMILY]: "Family Care Portal",
    [UserRole.STAFF]: "Clinical Staff Only"
  };

  const logoUrl = "https://images.squarespace-cdn.com/content/v1/5f8073860533b664d603a1f1/1603993356611-I2U2XN6P9N6Y6Y6Y6Y6Y/CareNest+Logo.png";

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-[#FDFCF8] overflow-hidden shadow-2xl relative border-x border-gray-100">
      {activeTab !== AppTab.HELP && activeTab !== AppTab.MOMENT && (
        <header className="px-6 pt-8 pb-4 flex justify-between items-center bg-white/80 backdrop-blur-sm sticky top-0 z-10 border-b border-gray-50">
          <div onClick={() => { setRole(null); setActiveTab(AppTab.HOME); }} className="cursor-pointer flex items-center space-x-3">
            <img src={logoUrl} alt="CareNest" className="h-8 w-auto" />
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] leading-none">{roleLabels[role]}</p>
            </div>
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={() => setActiveTab(AppTab.PRIVACY)}
              className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-xl shadow-sm border border-gray-100"
              title="Privacy Info"
            >
              🔒
            </button>
            {role === UserRole.SENIOR && (
              <button 
                onClick={() => setActiveTab(AppTab.HELP)}
                className="bg-[#E97451] text-white px-5 py-2.5 rounded-full font-bold shadow-lg active:scale-95 transition-transform border-2 border-white text-sm"
              >
                HELP
              </button>
            )}
          </div>
        </header>
      )}

      <main className="flex-1 overflow-y-auto px-6 pb-24">
        {renderContent()}
      </main>

      {activeTab !== AppTab.HELP && activeTab !== AppTab.MOMENT && (
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} role={role} />
      )}
      
      <div className="fixed top-2 left-1/2 -translate-x-1/2 z-[60] pointer-events-none">
        <div className="bg-[#4A7C59]/10 backdrop-blur-md px-3 py-1 rounded-full border border-[#4A7C59]/20 flex items-center space-x-2">
          <div className="w-1.5 h-1.5 bg-[#4A7C59] rounded-full animate-pulse"></div>
          <span className="text-[9px] font-bold text-[#4A7C59] uppercase tracking-widest">End-to-End Encrypted</span>
        </div>
      </div>
    </div>
  );
};

export default App;
