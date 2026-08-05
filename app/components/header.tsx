"use client";

import { BsGearFill } from "react-icons/bs";
import Install from "./install";

interface HeaderProps {
  showSettings: boolean;
  setShowSettings: (show: boolean) => void;
  maxAlternatives: number;
  setMaxAlternatives: (max: number) => void;
}

const Header = ({
  showSettings,
  setShowSettings,
  maxAlternatives,
  setMaxAlternatives,
}: HeaderProps) => {
  const maxDrawOptions = [2, 4, 6, 8, 12];

  return (
    <div className="headerWrapper">
      <div className="header bg-slate-600 p-2 h-10 flex items-center justify-start ">
        <BsGearFill
          className="text-white hover:text-slate-300 cursor-pointer hover:animate-spin"
          onClick={() => setShowSettings(!showSettings)}
        />
      </div>
      {showSettings && (
        <div className="settingsPanel bg-slate-500 p-4 md:p-3 shadow-md">
          <div className="flex items-center gap-4">
            <label className="text-white font-medium">Max Draws:</label>
            <div className="flex gap-2">
              {maxDrawOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => setMaxAlternatives(option - 1)}
                  className={`px-3 py-1 rounded-sm cursor-pointer ${
                    maxAlternatives === option - 1
                      ? "bg-blue-500 text-white border border-blue-700"
                      : "bg-slate-300 text-slate-700 hover:bg-slate-400"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
            <Install />
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
