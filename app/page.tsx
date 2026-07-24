"use client";

import { useState } from "react";

export default function Home() {
  const [formContent, setFormContent] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [drawValue, setDrawValue] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const maxDraws = 2;

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formContent.length <= maxDraws) {
      if (inputValue.trim()) {
        setFormContent([...formContent, inputValue]);
        setInputValue("");

        setDrawValue("");
        setErrorMessage("");
      }
    } else {
      setErrorMessage("Cannot exceed a maximum of 12 draws");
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
    } else setErrorMessage("Add drawcards to draw");
  };

  return (
    <div className="homeWrapper">
      <main className="home">
        <div className="homeTop flex justify-center mt-16">
          <h1 className="text-3xl">Lucky draw</h1>
        </div>
        <div className="draws flex justify-center mt-16 gap-2">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              placeholder="Enter draw"
              className="border rounded-sm px-1"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button
              type="submit"
              className="border rounded-sm px-2 bg-green-400 hover:bg-green-300"
            >
              Add
            </button>
          </form>
        </div>
        <div className="draw flex justify-center mt-8">
          <button
            onClick={handleDraw}
            className="text-l border rounded-sm bg-amber-500 py-2 px-4"
          >
            Draw
          </button>
        </div>

        <div className="drawDiv">
          {drawValue !== "" && (
            <div className="drawValueBox flex justify-center mt-16">
              <p className="DrawValue text-xl p-8 border-2 rounded-sm  border-green-500 bg-green-400 text-white">
                {drawValue}
              </p>
            </div>
          )}
        </div>
        <div className="errorDiv">
          {errorMessage !== "" && (
            <div className="errorBox flex justify-center mt-16  p-8 ">
              <p className="error text-xl p-8 border-2 rounded-sm border-red-500 bg-red-400 text-white  ">
                {errorMessage}
              </p>
            </div>
          )}
        </div>
        <div className="formContent mt-16 px-8 grid grid-cols-4 ">
          {formContent.map((item, index) => (
            <div
              key={index}
              className="drawBox flex justify-center items-center bg-red-500 rounded-sm text-white text-xl p-2 mx-2 my-2 h-28 "
            >
              <p>{item}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
