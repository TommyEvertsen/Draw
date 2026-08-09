"use client";

import { BsGearFill, BsInfoCircleFill } from "react-icons/bs";
import Install from "./install";

interface HeaderProps {
  showSettings: boolean;
  setShowSettings: (show: boolean) => void;
  maxAlternatives: number;
  setMaxAlternatives: (max: number) => void;
  showInfo: boolean;
  setShowInfo: (show: boolean) => void;
}

const Header = ({
  showSettings,
  setShowSettings,
  maxAlternatives,
  setMaxAlternatives,
  showInfo,
  setShowInfo,
}: HeaderProps) => {
  const maxDrawOptions = [2, 4, 6, 8, 12];

  return (
    <div className="headerWrapper sticky top-0 z-40">
      <div className="header flex h-12 items-center justify-between border-b border-white/15 bg-slate-900/65 px-3 backdrop-blur-md md:h-12 md:px-4">
        <BsGearFill
          className="cursor-pointer text-xl text-slate-100 transition hover:animate-spin hover:text-cyan-300"
          onClick={() => setShowSettings(!showSettings)}
        />
        <BsInfoCircleFill
          className="cursor-pointer text-xl text-slate-100 transition hover:animate-pulse hover:text-cyan-300"
          onClick={() => setShowInfo(!showInfo)}
        />
      </div>
      {showSettings && (
        <div className="settingsPanel border-b border-white/10 bg-slate-900/70 p-4 shadow-lg backdrop-blur-md md:p-4">
          <div className="flex flex-wrap items-center gap-3 md:gap-4">
            <label className="font-medium text-slate-100">Max Draws:</label>
            <div className="flex flex-wrap gap-2">
              {maxDrawOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => setMaxAlternatives(option - 1)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                    maxAlternatives === option - 1
                      ? "border border-indigo-300/30 bg-indigo-500 text-white"
                      : "border border-white/10 bg-slate-800 text-slate-200 hover:bg-slate-700"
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

      {showInfo && (
        <div className="infoPanel absolute right-0 top-12 z-50 rounded-bl-2xl border border-white/10 bg-slate-900/90 p-4 shadow-2xl backdrop-blur-md md:w-80">
          <div className="text-slate-200">
            <div>
              <p className="font-semibold text-white">Download app</p>
              <div className="mt-2 text-sm">
                <p>
                  On desktop, use the install icon in your browser address bar.
                </p>
                <p className="mt-1">
                  On iOS, tap share and choose Add to Home Screen.
                </p>
              </div>
            </div>
            <p className="text-sm mt-2">
              Created by{" "}
              <a
                className="text-cyan-300 hover:text-cyan-200"
                href="https://about-me-five-beta.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Tommy Evertsen
              </a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
