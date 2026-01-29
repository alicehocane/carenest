
import React from 'react';
import { UserRole } from '../types';

interface PrivacyCenterProps {
  role: UserRole;
  onBack: () => void;
}

const PrivacyCenter: React.FC<PrivacyCenterProps> = ({ role, onBack }) => {
  const getPrivacyContent = () => {
    switch (role) {
      case UserRole.SENIOR:
        return {
          title: "Your Privacy",
          subtitle: "How we keep your information safe and private.",
          items: [
            { icon: "🤝", title: "Your Private Circle", desc: "Only your family and your nurse can see your photos and updates." },
            { icon: "🔒", title: "Safe & Secure", desc: "We use a digital lock to make sure no strangers can ever see your info." },
            { icon: "👁️", title: "Who Sees What?", desc: "You are always in control. Your family sees your moments; the staff sees your wellness." },
          ]
        };
      case UserRole.FAMILY:
        return {
          title: "Trust & Transparency",
          subtitle: "HIPAA-compliant data handling for your loved ones.",
          items: [
            { icon: "🛡️", title: "Health Data Privacy", desc: "Wellness logs are restricted to primary family contacts and clinical staff." },
            { icon: "🔐", title: "Encrypted Messaging", desc: "All chats with staff are encrypted and stored securely for compliance." },
            { icon: "📜", title: "Access Logs", desc: "Every time data is accessed, we keep a record to ensure maximum security." },
          ]
        };
      case UserRole.STAFF:
        return {
          title: "Clinical Data Security",
          subtitle: "Accessing sensitive resident information.",
          items: [
            { icon: "⚖️", title: "HIPAA Compliance", desc: "Ensure you only access data for residents currently under your care." },
            { icon: "🛑", title: "Auto-Lock", desc: "Sessions timeout after 15 minutes of inactivity to prevent unauthorized access." },
            { icon: "🗄️", title: "Audit Trail", desc: "All check-ins and alert responses are timestamped and signed with your ID." },
          ]
        };
    }
  };

  const content = getPrivacyContent();

  return (
    <div className="py-6 space-y-8 animate-in slide-in-from-bottom duration-500">
      <div className="flex items-center space-x-4">
        <button onClick={onBack} className="text-3xl p-2 bg-white rounded-full shadow-sm">❮</button>
        <h2 className="text-3xl font-bold text-gray-800">Privacy Center</h2>
      </div>

      <header className="text-center p-6 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm">
        <div className="text-6xl mb-4">🛡️</div>
        <h3 className="text-2xl font-bold text-gray-800">{content.title}</h3>
        <p className="text-gray-500 mt-2">{content.subtitle}</p>
      </header>

      <div className="space-y-4">
        {content.items.map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] border border-gray-100 flex items-start space-x-5 shadow-sm">
            <div className="text-4xl bg-gray-50 w-16 h-16 rounded-2xl flex items-center justify-center shrink-0">
              {item.icon}
            </div>
            <div>
              <h4 className="text-xl font-bold text-gray-800">{item.title}</h4>
              <p className="text-gray-500 text-lg leading-snug mt-1">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 p-6 rounded-[2rem] border border-blue-100 text-center">
        <p className="text-blue-600 font-bold mb-2">Demo Version</p>
        <p className="text-sm text-blue-500">In the full product, all data is stored on private, localized servers within your facility's network.</p>
      </div>
      
      <button 
        onClick={onBack}
        className="w-full bg-gray-800 text-white p-6 rounded-2xl text-xl font-bold shadow-lg"
      >
        I Understand
      </button>
    </div>
  );
};

export default PrivacyCenter;
