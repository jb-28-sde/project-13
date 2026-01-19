import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setUserData } from "../store/AppSlice";
import {
  User,
  Mail,
  Phone,
  Camera,
  Save,
  X,
  Edit3,
  Star,
  Car,
} from "lucide-react";

const EditProfile = () => {
  const dispatch = useDispatch();
  const userData = useSelector((store) => store.app.userData);

  const [isEditing, setIsEditing] = useState(false);
  const [currentData, setCurrentData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
  });

  useEffect(() => {
    setCurrentData(userData);
  }, [userData]);

  const handleUpdate = () => {
    if (currentData.name.trim() && currentData.email.trim()) {
      dispatch(setUserData(currentData));
      setIsEditing(false);
    }
  };

  return (
    <div className="px-6 mb-10 max-w-md mx-auto">
      <div className="relative rounded-[2.75rem] p-8 bg-gradient-to-br from-[#0b1220] via-[#0f172a] to-[#020617] border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.7)]">
        <button
          onClick={() => setIsEditing((p) => !p)}
          className="absolute top-6 right-6 h-10 w-10 rounded-xl flex items-center justify-center bg-white/5 hover:bg-white/10 text-slate-400 hover:text-blue-400 transition-all"
        >
          {isEditing ? <X size={18} /> : <Edit3 size={18} />}
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="relative">
            <div className="w-28 h-28 rounded-[2.2rem] bg-gradient-to-br from-blue-500 to-indigo-600 p-[2px] shadow-lg shadow-blue-600/30">
              <div className="w-full h-full rounded-[2.05rem] bg-[#020617] flex items-center justify-center">
                <User size={42} className="text-blue-400" />
              </div>
            </div>
            {isEditing && (
              <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-2 rounded-xl border-4 border-[#020617] shadow-md">
                <Camera size={14} />
              </div>
            )}
          </div>

          <h2 className="mt-5 text-2xl font-extrabold text-white tracking-tight">
            {userData.name}
          </h2>

          <div className="flex gap-3 mt-4">
            <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-semibold text-slate-400">
              <Car size={12} className="text-blue-500" />
              47 Rides
            </div>
            <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-semibold text-slate-400">
              <Star size={12} className="text-yellow-400 fill-yellow-400" />
              4.5 Rating
            </div>
          </div>
        </div>

        <div className="mt-10 space-y-5">
          {!isEditing ? (
            <>
              <InfoRow icon={<Mail size={16} />} label="Email Address" value={userData.email} />
              <InfoRow icon={<Phone size={16} />} label="Phone Number" value={userData.phoneNumber} />
            </>
          ) : (
            <div className="space-y-5 animate-in fade-in zoom-in-95 duration-300">
              <InputField
                label="Full Name"
                value={currentData.name}
                onChange={(val) =>
                  setCurrentData({ ...currentData, name: val })
                }
              />
              <InputField
                label="Email Address"
                value={currentData.email}
                onChange={(val) =>
                  setCurrentData({ ...currentData, email: val })
                }
              />
              <InputField
                label="Phone Number"
                value={currentData.phoneNumber}
                onChange={(val) =>
                  setCurrentData({ ...currentData, phoneNumber: val })
                }
              />
              <button
                onClick={handleUpdate}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-extrabold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 hover:brightness-110 active:scale-95 transition-all"
              >
                <Save size={18} />
                Save Changes
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
    <div className="text-blue-500/70">{icon}</div>
    <div>
      <p className="text-[10px] uppercase tracking-widest font-bold text-slate-500">
        {label}
      </p>
      <p className="text-sm font-medium text-slate-200">{value}</p>
    </div>
  </div>
);

const InputField = ({ label, value, onChange }) => (
  <div className="space-y-1.5">
    <label className="ml-2 text-[10px] uppercase tracking-widest font-bold text-slate-500">
      {label}
    </label>
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full p-4 rounded-2xl bg-slate-900/70 border border-slate-700/60 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
    />
  </div>
);

export default EditProfile;
