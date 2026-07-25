"use client";

import { useState } from "react";
import { BsArrowCounterclockwise, BsQuestionCircle, BsX } from "react-icons/bs";

export default function Home() {
  const [formContent, setFormContent] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [drawValue, setDrawValue] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [maxAlternatives, setMaxAlternatives] = useState(3);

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
      setDrawValue(draw);

      setFormContent([]);
      setErrorMessage("");
    } else setErrorMessage("Add alternatives to draw");
  };

  const closeError = () => {
    setErrorMessage("");
  };

  const reset = () => {
    setFormContent([]);
    setErrorMessage("");
    setDrawValue("");
  };

  return (
    <div className="homeWrapper">
      <main className="home">
        <div className="homeTop flex justify-center pt-16">
          <h1 className="text-3xl">Lucky draw</h1>
        </div>

        <div className="draws flex justify-center mt-16 gap-2">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              placeholder="Add alternative"
              className="border rounded-sm px-2"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button
              type="submit"
              className="border rounded-sm px-3 py-1 bg-slate-600 text-white hover:bg-slate-700 cursor-pointer"
            >
              Add
            </button>
          </form>
        </div>

        <div className="draw flex justify-center gap-2 mt-8">
          <button
            onClick={reset}
            className="text-l border border-red-700 rounded-sm  bg-red-500 text-white hover:bg-red-600 cursor-pointer py-1 px-2 flex items-center gap-1.5"
          >
            Reset
            <BsArrowCounterclockwise />
          </button>
          <button
            onClick={handleDraw}
            className="text-l border border-blue-700 rounded-sm  bg-blue-500 text-white hover:bg-blue-600 cursor-pointer py-1 px-2 flex items-center gap-1.5"
          >
            Draw
            <BsQuestionCircle />
          </button>
        </div>

        <div className="drawDiv">
          {drawValue !== "" && (
            <div className="drawValueBox flex justify-center mt-16">
              <p className="DrawValue animate-bounce flex justify-center items-center shadow-md bg-slate-50 border border-slate-500 outline-2 outline-offset-2 outline-slate-600 rounded-sm  text-xl p-2 mx-2 my-2 w-1/2">
                {drawValue}
              </p>
            </div>
          )}
        </div>

        <div className="errorDiv absolute z-99 top-10 right-0">
          {errorMessage !== "" && (
            <div className="errorBox text-xl border-2 p-2  rounded-bl-sm border-red-500 bg-red-400 text-white">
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

        <div className="formContent mt-16 px-8 md:grid md:grid-cols-4 ">
          {formContent.map((item, index) => (
            <div
              key={index}
              className="drawBox flex justify-center items-center shadow-md bg-slate-50 border border-slate-500 outline-2 outline-offset-2 outline-slate-600 rounded-sm p-3 mt-4  md:text-xl md:p-2 md:mx-2 md:my-2 md:h-28 "
            >
              <p>{item}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
