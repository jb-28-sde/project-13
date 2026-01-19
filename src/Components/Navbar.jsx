import React from "react";
import { Home, User, MapPin } from "lucide-react";

const Navbar = ({ activeScreen, setIsActiveScreen }) => {
  const tabs = [
    { id: "Home", icon: Home, label: "Home" },
    { id: "Rides", icon: MapPin, label: "Rides" },
    { id: "Profile", icon: User, label: "Profile" },
  ];

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 px-6">
      <div className="mx-auto max-w-md rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-[#0b1220]/90 via-[#0f172a]/90 to-[#020617]/90 backdrop-blur-xl shadow-[0_25px_80px_rgba(0,0,0,0.7)] p-2">
        <div className="relative flex items-center justify-between">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeScreen === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setIsActiveScreen(tab.id)}
                className={`relative flex flex-1 flex-col items-center justify-center rounded-2xl py-3 transition-all duration-300 ${
                  isActive
                    ? "text-blue-400"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                {isActive && (
                  <div className="absolute inset-1 rounded-2xl bg-blue-500/10 shadow-[0_0_30px_rgba(59,130,246,0.25)]" />
                )}

                <div
                  className={`relative z-10 transition-all duration-300 ${
                    isActive ? "-translate-y-1 scale-110" : ""
                  }`}
                >
                  <Icon size={22} />
                </div>

                <span
                  className={`relative z-10 mt-1 text-[10px] font-extrabold tracking-widest transition-all duration-300 ${
                    isActive
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 -translate-y-1 h-0 overflow-hidden"
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
