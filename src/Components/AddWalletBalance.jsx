import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addWalletBalance } from "../store/AppSlice";
import { Wallet, Plus, X, CreditCard, ArrowRight } from "lucide-react";

const balanceArray = [25, 50, 100, 500];

const AddWalletBalance = () => {
  const dispatch = useDispatch();
  const walletBalance = useSelector((state) => state.app.walletBalance);

  const [isAdding, setIsAdding] = useState(false);
  const [amount, setAmount] = useState("");

  const handleBalanceAdd = () => {
    const value = Number(amount);
    if (value > 0) {
      dispatch(addWalletBalance(value));
      setAmount("");
      setIsAdding(false);
    }
  };

  return (
    <div className="px-6 max-w-md mx-auto">
      <div className="relative bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#020617] border border-white/10 rounded-[2.75rem] p-7 shadow-[0_25px_80px_rgba(0,0,0,0.6)]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-2xl bg-blue-500/10 text-blue-400">
              <Wallet size={22} />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
                Wallet Balance
              </p>
              <h2 className="text-3xl font-extrabold text-white">
                ${walletBalance.toLocaleString()}
              </h2>
            </div>
          </div>

          <button
            onClick={() => setIsAdding((prev) => !prev)}
            className={`h-12 w-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${
              isAdding
                ? "bg-slate-700 text-white"
                : "bg-blue-600 text-white shadow-lg shadow-blue-600/30 hover:scale-105"
            }`}
          >
            {isAdding ? <X size={20} /> : <Plus size={20} />}
          </button>
        </div>

        {isAdding && (
          <div className="mt-8 space-y-6 animate-in slide-in-from-top-3 duration-300">
            <div className="grid grid-cols-4 gap-3">
              {balanceArray.map((amt) => (
                <button
                  key={amt}
                  onClick={() => setAmount(amt)}
                  className={`py-3 rounded-xl text-xs font-bold transition-all border ${
                    Number(amount) === amt
                      ? "bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-600/30"
                      : "bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-500 hover:text-white"
                  }`}
                >
                  ${amt}
                </button>
              ))}
            </div>

            <div className="relative">
              <CreditCard
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter custom amount"
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-900/70 border border-slate-700/60 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
              />
            </div>

            <button
              onClick={handleBalanceAdd}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-extrabold flex items-center justify-center gap-2 transition-all hover:brightness-110 active:scale-95 shadow-lg shadow-blue-600/30"
            >
              Confirm Deposit <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddWalletBalance;
