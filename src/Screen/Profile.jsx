import React from "react";
import EditProfile from "../Components/EditProfile";
import AddWalletBalance from "../Components/AddWalletBalance";
import { ChevronLeft, Settings } from "lucide-react";

const Profile = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#05070f] via-[#0b0f1a] to-[#020617] text-slate-200 font-sans pb-16 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-[15%] -left-[15%] h-[45%] w-[55%] rounded-full bg-blue-600/15 blur-[140px]" />
        <div className="absolute bottom-[5%] -right-[10%] h-[45%] w-[45%] rounded-full bg-indigo-600/15 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-md">
        <div className="flex items-center justify-between px-6 py-6">
          <button className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-400 transition-all hover:bg-white/10 hover:text-white">
            <ChevronLeft size={20} />
          </button>

          <h1 className="text-[11px] font-extrabold uppercase tracking-[0.25em] text-slate-400">
            Account
          </h1>

          <button className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-400 transition-all hover:bg-white/10 hover:text-white">
            <Settings size={20} />
          </button>
        </div>

        <EditProfile />

        <div className="-mt-8">
          <AddWalletBalance />
        </div>
      </div>
    </div>
  );
};

export default Profile;
