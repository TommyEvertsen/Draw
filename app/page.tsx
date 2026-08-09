"use client";

import { useState } from "react";
import {
  BsArrowClockwise,
  BsQuestionCircle,
  BsX,
  BsArrowRepeat,
} from "react-icons/bs";
import Header from "./components/header";
import "@/app/globals.css";

export default function Home() {
  const [formContent, setFormContent] = useState<string[]>([]);
  const [lastFormContent, setlastFormContent] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [drawValue, setDrawValue] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [maxAlternatives, setMaxAlternatives] = useState(3);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [drawing, setDrawing] = useState(false);

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formContent.length <= maxAlternatives) {
      if (inputValue.trim()) {
        setFormContent([...formContent, inputValue]);
        setInputValue("");

        setDrawValue("");
        setErrorMessage("");
      }
    } else {
      setErrorMessage(
        `Cannot exceed a maximum of ${maxAlternatives + 1} alternatives`,
      );
    }
  };

  const handleDraw = () => {
    if (formContent.length > 0) {
      const drawLength = formContent.length;
      const randomNumber = Math.floor(Math.random() * drawLength);
      const draw = formContent[randomNumber];

      setDrawing(true);
      setDrawValue("");
      setErrorMessage("");
      setFormContent([]);

      setTimeout(() => {
        setCountdown(3);
        setTimeout(() => {
          setCountdown(2);
          setTimeout(() => {
            setCountdown(1);
            setTimeout(() => {
              setCountdown(null);
              setDrawValue(draw);
              setlastFormContent([...formContent]);
              setDrawing(false);
            }, 700);
          }, 700);
        }, 700);
      }, 100);
    } else setErrorMessage("Add alternatives to draw");
  };

  const closeError = () => {
    setErrorMessage("");
  };

  const reset = () => {
    setFormContent([]);
    setlastFormContent([]);
    setErrorMessage("");
    setDrawValue("");
    setCountdown(null);
  };

  const redoDraw = () => {
    setDrawValue("");
    setFormContent([...lastFormContent]);

    console.log(formContent);
  };

  return (
    <div className="homeWrapper min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-slate-100">
      <Header
        showSettings={showSettings}
        setShowSettings={setShowSettings}
        maxAlternatives={maxAlternatives}
        setMaxAlternatives={setMaxAlternatives}
        showInfo={showInfo}
        setShowInfo={setShowInfo}
      />
      <main className="home relative mx-auto max-w-6xl px-4 pb-16 pt-10 md:px-6">
        <div className="homeTop flex justify-center pt-8 md:pt-12">
          <h1 className="fontdiner-swanky-regular text-4xl tracking-wide text-white drop-shadow-sm md:text-4xl">
            Lucky draw
          </h1>
        </div>

        <div className="draws mt-12 mx-auto max-w-3xl md:max-w-124 rounded-2xl border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur-sm md:mt-14 md:p-6">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <input
              type="text"
              placeholder="Add alternative"
              className="w-full rounded-xl border border-white/20 bg-slate-900/40 px-4 py-2.5 text-slate-100 placeholder:text-slate-400 outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-400/35"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              maxLength={30}
            />
            <button
              type="submit"
              className="cursor-pointer rounded-xl border border-indigo-400/30 bg-indigo-500 px-5 py-2.5 font-semibold text-white shadow-lg shadow-indigo-900/35 transition hover:-translate-y-0.5 hover:bg-indigo-400 active:translate-y-0"
            >
              Add
            </button>
          </form>
        </div>

        {!drawing && (
          <div className="draw mt-7 flex justify-center gap-3 ">
            <button
              onClick={reset}
              className="text-l flex cursor-pointer items-center gap-2 rounded-xl border border-rose-400/35 bg-rose-500/90 px-4 py-2 text-white shadow-md shadow-rose-950/40 transition hover:-translate-y-0.5 hover:bg-rose-400"
            >
              Reset
              <BsArrowClockwise className="hover:animate-spin" />
            </button>

            {lastFormContent.length > 0 && (
              <button
                onClick={redoDraw}
                className="text-l flex cursor-pointer items-center gap-2 rounded-xl border border-amber-400/35 bg-amber-500/90 px-4 py-2 text-white shadow-md shadow-rose-950/40 transition hover:-translate-y-0.5 hover:bg-amber-400"
              >
                Restore
                <BsArrowRepeat className="hover:animate-spin" />
              </button>
            )}

            <button
              onClick={handleDraw}
              className="text-l flex cursor-pointer items-center gap-2 rounded-xl border border-cyan-300/35 bg-cyan-500 px-5 py-2 text-white shadow-md shadow-cyan-950/40 transition hover:-translate-y-0.5 hover:bg-cyan-400"
            >
              Draw
              <BsQuestionCircle />
            </button>
          </div>
        )}

        <div className="drawDiv">
          {countdown !== null && (
            <div className="countdownBox mt-12 flex justify-center md:mt-14">
              <p className="countdown animate-pulse rounded-2xl border border-white/20 bg-white/15 px-8 py-6 text-center text-6xl font-bold text-white shadow-2xl shadow-black/30 backdrop-blur-sm md:w-1/3">
                {countdown}
              </p>
            </div>
          )}
          {drawValue !== "" && countdown === null && (
            <div className="drawValueBox mt-12 flex justify-center md:mt-14">
              <p className="DrawValue animate-bounce rounded-2xl border border-emerald-200/40 bg-emerald-400/25 px-6 py-4 text-center text-2xl font-semibold text-emerald-100 shadow-2xl shadow-emerald-950/40 backdrop-blur-sm md:w-1/3">
                {drawValue}
              </p>
            </div>
          )}
        </div>

        <div className="errorDiv absolute right-2 top-3 z-50 md:right-0">
          {errorMessage !== "" && (
            <div className="errorBox max-w-xs rounded-xl border border-rose-300/40 bg-rose-500/90 p-3 text-sm text-white shadow-xl shadow-black/25 backdrop-blur-sm md:max-w-sm md:text-base">
              <div className="errorBoxTop flex justify-end items-center">
                <BsX
                  className="hover:text-slate-400 cursor-pointer "
                  onClick={closeError}
                />
              </div>
              <div className="errorBoxContent flex justify-center">
                <p className="error">{errorMessage}</p>
              </div>
            </div>
          )}
        </div>

        <div className="formContent mt-12 grid gap-4 px-2 md:mt-14 md:grid-cols-2 md:px-0 lg:grid-cols-4">
          {formContent.map((item, index) => (
            <div
              key={index}
              className="drawBox flex min-h-16 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-4 text-center text-base text-slate-100 shadow-lg shadow-black/20 backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/15 md:min-h-28 md:text-lg"
            >
              <p>{item}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
