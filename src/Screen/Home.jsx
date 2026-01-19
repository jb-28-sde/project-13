import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setCurrentTrip } from "../store/AppSlice";
import {
  MapPin,
  Navigation,
  Clock,
  Star,
  ArrowRight,
} from "lucide-react";

const Home = ({ setIsActiveScreen }) => {
  const dispatch = useDispatch();
  const savedLocations = useSelector((store) => store.app.savedLocations);

  const [trip, setTrip] = useState({
    pickup: "",
    drop: "",
  });

  const handleConfirmTrip = () => {
    if (!trip.pickup.trim() || !trip.drop.trim()) return;
    dispatch(setCurrentTrip(trip));
    setIsActiveScreen("Rides");
  };

  return (
    <div className="px-6 pt-8 max-w-md mx-auto animate-in fade-in duration-500">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Where to{" "}
          <span className="text-blue-500 underline decoration-blue-500/30">
            next?
          </span>
        </h1>
        <p className="mt-2 text-sm text-slate-400 font-medium">
          Your ride is just a tap away
        </p>
      </div>

      <div className="relative rounded-[2.75rem] p-7 bg-gradient-to-br from-[#0b1220] via-[#0f172a] to-[#020617] border border-white/10 shadow-[0_25px_90px_rgba(0,0,0,0.7)] overflow-hidden">
        <div className="absolute left-10 top-[78px] bottom-[120px] w-[2px] bg-gradient-to-b from-blue-500 via-slate-700 to-indigo-500" />

        <div className="space-y-7">
          <div className="relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-blue-500/10 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.9)]" />
            </div>
            <div className="ml-14">
              <label className="ml-1 text-[10px] uppercase tracking-widest font-bold text-slate-500">
                Pickup Location
              </label>
              <input
                value={trip.pickup}
                onChange={(e) =>
                  setTrip({ ...trip, pickup: e.target.value })
                }
                placeholder="Current location"
                className="w-full bg-transparent border-b border-slate-800 py-2 text-white font-medium placeholder:text-slate-600 focus:border-blue-500 outline-none transition-all"
              />
            </div>
          </div>

          <div className="relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-indigo-500/10 flex items-center justify-center">
              <MapPin size={16} className="text-indigo-500" />
            </div>
            <div className="ml-14">
              <label className="ml-1 text-[10px] uppercase tracking-widest font-bold text-slate-500">
                Destination
              </label>
              <input
                value={trip.drop}
                onChange={(e) =>
                  setTrip({ ...trip, drop: e.target.value })
                }
                placeholder="Where are we going?"
                className="w-full bg-transparent border-b border-slate-800 py-2 text-white font-medium placeholder:text-slate-600 focus:border-indigo-500 outline-none transition-all"
              />
            </div>
          </div>

          <button
            onClick={handleConfirmTrip}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-extrabold flex items-center justify-center gap-3 shadow-lg shadow-blue-600/30 hover:brightness-110 active:scale-[0.97] transition-all"
          >
            Find a Ride <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <div className="mt-12">
        <div className="flex items-center justify-between mb-4 px-1">
          <h3 className="flex items-center gap-2 text-[11px] font-extrabold tracking-widest uppercase text-slate-400">
            <Star size={14} className="text-yellow-400 fill-yellow-400" />
            Saved Places
          </h3>
          <button className="text-[10px] font-bold uppercase text-blue-500 hover:text-blue-400 transition-colors">
            View All
          </button>
        </div>

        <div className="space-y-4">
          {savedLocations.map((place, index) => (
            <div
              key={index}
              onClick={() => setTrip({ ...trip, drop: place })}
              className="group flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-blue-500/30 transition-all cursor-pointer active:scale-[0.98]"
            >
              <div className="w-11 h-11 rounded-xl bg-slate-900 flex items-center justify-center text-slate-500 group-hover:text-blue-400 group-hover:bg-blue-500/10 transition-all">
                <Clock size={18} />
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-semibold text-slate-200 truncate">
                  {place}
                </p>
                <p className="text-[10px] uppercase font-medium tracking-wide text-slate-500">
                  Recent destination
                </p>
              </div>
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-slate-600 group-hover:text-blue-500 transition-colors">
                <Navigation size={16} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
