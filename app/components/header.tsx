"use client";

import { BsGearFill, BsInfoCircle } from "react-icons/bs";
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
    <div className="headerWrapper">
      <div className="header bg-slate-600 p-2 h-10 flex items-center justify-between ">
        <BsGearFill
          className="text-white hover:text-slate-300 cursor-pointer hover:animate-spin"
          onClick={() => setShowSettings(!showSettings)}
        />
        <BsInfoCircle
          className="text-white hover:text-slate-300 cursor-pointer hover:animate-pulse"
          onClick={() => setShowInfo(!showInfo)}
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

      {showInfo && (
        <div className="infoPanel bg-slate-500 p-4 md:p-3 rounded-bl-md shadow-md absolute top-10 right-0 z-99">
          <div className=" text-slate-300">
            <div className="">
              <p>Dowload app</p>
              <div className="mt-2 text-sm">
                <p>For PC press download in URL address field</p>
                <p>For IOS press share and add to homescreen</p>
              </div>
            </div>
            <p className="text-sm mt-2">
              Created by{" "}
              <a
                className="text-white "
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
