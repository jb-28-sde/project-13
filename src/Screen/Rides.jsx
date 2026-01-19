import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setCurrentTrip } from "../store/AppSlice";
import {
  ChevronLeft,
  Bike,
  Car,
  Navigation2,
  Clock,
  ShieldCheck,
  User,
  Star,
  Phone,
} from "lucide-react";

const RidesOption = [
  { id: "Bike", icon: Bike, desc: "Fastest for traffic", base: 15 },
  { id: "Auto", icon: Navigation2, desc: "Eco-friendly & open", base: 35 },
  { id: "Car", icon: Car, desc: "Comfortable sedans", base: 60 },
];

const Rides = ({ setIsActiveScreen }) => {
  const dispatch = useDispatch();
  const currentTrip = useSelector((store) => store.app.currentTrip);

  const [selectedRide, setSelectedRide] = useState(null);
  const [confirmed, setConfirmed] = useState(false);

  const handleSelectRide = (ride) => {
    setSelectedRide(ride.id);
    setTimeout(() => {
      dispatch(setCurrentTrip({ ...currentTrip, selectedMode: ride.id }));
      setConfirmed(true);
    }, 800);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#05070f] via-[#0b0f1a] to-[#020617] text-slate-200 overflow-hidden">
      <div className="absolute inset-0 opacity-40">
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:22px_22px]" />
        <svg className="absolute inset-0 w-full h-full">
          <path
            d="M120 220 Q 240 420 340 620"
            stroke="#3b82f6"
            strokeWidth="4"
            fill="transparent"
            strokeDasharray="8 10"
            className="animate-[dash_18s_linear_infinite]"
          />
        </svg>
      </div>

      <div className="relative z-20 px-6 pt-6 flex gap-4">
        <button
          onClick={() => setIsActiveScreen("Home")}
          className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/10 transition-all"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="flex-1 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md p-3 space-y-1">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            <p className="text-[10px] uppercase font-bold text-slate-400 truncate">
              {currentTrip.pickup}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-indigo-500" />
            <p className="text-[10px] uppercase font-bold text-slate-400 truncate">
              {currentTrip.drop}
            </p>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-30 px-4 pb-10">
        {!confirmed ? (
          <div className="rounded-[2.75rem] bg-[#161b2c]/95 border border-white/10 backdrop-blur-2xl p-6 shadow-[0_30px_100px_rgba(0,0,0,0.7)] animate-in slide-in-from-bottom-full duration-500">
            <div className="mx-auto mb-6 h-1.5 w-12 rounded-full bg-slate-700" />
            <h3 className="mb-5 text-xl font-black text-white">
              Choose a ride
            </h3>

            <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-2">
              {RidesOption.map((option, index) => {
                const Icon = option.icon;
                const price = Math.floor(option.base * (index + 1.3));
                const active = selectedRide === option.id;

                return (
                  <div
                    key={option.id}
                    onClick={() => handleSelectRide(option)}
                    className={`flex items-center justify-between p-4 rounded-2xl cursor-pointer transition-all ${
                      active
                        ? "bg-blue-600 border border-blue-400 shadow-lg shadow-blue-900/40 scale-[1.02]"
                        : "bg-slate-900/60 border border-white/5 hover:border-slate-600"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-3 rounded-xl ${
                          active
                            ? "bg-white/20 text-white"
                            : "bg-slate-800 text-blue-400"
                        }`}
                      >
                        <Icon size={22} />
                      </div>
                      <div>
                        <p className="font-bold text-white">
                          {option.id}
                        </p>
                        <p
                          className={`text-[10px] ${
                            active ? "text-blue-100" : "text-slate-500"
                          }`}
                        >
                          {option.desc}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="font-black text-white">${price}</p>
                      <p
                        className={`flex items-center justify-end gap-1 text-[10px] ${
                          active ? "text-blue-100" : "text-slate-500"
                        }`}
                      >
                        <Clock size={10} /> 3 min
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex items-center gap-2 rounded-xl bg-blue-500/10 border border-blue-500/20 p-3">
              <ShieldCheck size={16} className="text-blue-400" />
              <p className="text-[10px] font-bold uppercase tracking-widest text-blue-300">
                Top rated drivers nearby
              </p>
            </div>
          </div>
        ) : (
          <div className="rounded-[2.75rem] bg-[#161b2c]/95 border border-white/10 backdrop-blur-2xl p-6 shadow-[0_30px_100px_rgba(0,0,0,0.7)] animate-in zoom-in-95 duration-300">
            <div className="flex justify-between mb-6">
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-blue-400 mb-1">
                  Driver is coming
                </p>
                <h2 className="text-2xl font-black italic text-white tracking-tight">
                  KA 01 MG 2024
                </h2>
                <p className="text-xs font-bold text-slate-500 mt-1">
                  White Toyota Camry
                </p>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/40 animate-bounce">
                <Navigation2 size={26} />
              </div>
            </div>

            <div className="h-px bg-slate-800 mb-6" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="h-14 w-14 rounded-2xl bg-slate-800 flex items-center justify-center">
                    <User size={30} className="text-slate-500" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-yellow-400 text-black text-[10px] font-black px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                    4.9 <Star size={8} fill="black" />
                  </div>
                </div>
                <div>
                  <p className="text-sm font-black text-white">
                    Alexander Pierce
                  </p>
                  <p className="text-[10px] font-bold uppercase tracking-tight text-slate-500">
                    Gold Tier Driver
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="h-12 w-12 rounded-2xl bg-slate-800 text-white hover:bg-slate-700 transition-all">
                  <Phone size={20} />
                </button>
                <button className="h-12 px-5 rounded-2xl bg-blue-600 text-white font-black text-xs hover:bg-blue-500 transition-all">
                  Message
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Rides;
