import { useState } from "react";
import { Button } from "./Button";

const catMemeImage =
  "https://static.boredpanda.com/blog/wp-content/uploads/2025/10/funny-cat-memes-go-hard-cover_675.jpg";

const operators = ["%", "/", "*", "-", "+"];

const buttonList = [
  { label: "AC", type: "danger" },
  { label: "C", type: "utility" },
  { label: "%", type: "operator" },
  { label: "/", type: "operator" },
  { label: "7" },
  { label: "8" },
  { label: "9" },
  { label: "*", type: "operator" },
  { label: "4" },
  { label: "5" },
  { label: "6" },
  { label: "-", type: "operator" },
  { label: "1" },
  { label: "2" },
  { label: "3" },
  { label: "+", type: "operator" },
  { label: "0" },
  { label: "." },
  { label: "=", type: "equals" },
];

const getLastOperatorIndex = (value) =>
  Math.max(...operators.map((operator) => value.lastIndexOf(operator)));

const playTone = (frequency, duration, volume = 0.08) => {
  const AudioContext = window.AudioContext || window.webkitAudioContext;

  if (!AudioContext) {
    return;
  }

  const audioContext = new AudioContext();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  gainNode.gain.value = volume;

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  oscillator.start();

  gainNode.gain.exponentialRampToValueAtTime(
    0.001,
    audioContext.currentTime + duration,
  );
  oscillator.stop(audioContext.currentTime + duration);
};

const playPrankSound = () => {
  playTone(260, 0.08, 0.09);
  window.setTimeout(() => playTone(520, 0.09, 0.09), 85);
  window.setTimeout(() => playTone(190, 0.14, 0.11), 175);
  window.setTimeout(() => playTone(780, 0.07, 0.08), 310);
};

const playPrankPopSound = () => {
  playTone(90, 0.045, 0.16);
  window.setTimeout(() => playTone(55, 0.05, 0.13), 35);
  window.setTimeout(() => playTone(820, 0.035, 0.07), 90);
};

const playRandomPrankSound = () => {
  if (Math.random() < 0.45) {
    playPrankPopSound();
    return;
  }

  playPrankSound();
};

const playErrorSound = () => {
  playTone(140, 0.12, 0.1);
  window.setTimeout(() => playTone(95, 0.18, 0.11), 120);
};

const tokenizeExpression = (expression) => {
  const tokens = [];
  let currentNumber = "";

  for (const char of expression) {
    const isMinusSign =
      char === "-" &&
      !currentNumber &&
      (tokens.length === 0 || operators.includes(tokens[tokens.length - 1]));

    if (!operators.includes(char) || isMinusSign) {
      currentNumber += char;
      continue;
    }

    if (!currentNumber) {
      return [];
    }

    tokens.push(Number(currentNumber), char);
    currentNumber = "";
  }

  if (currentNumber) {
    tokens.push(Number(currentNumber));
  }

  return tokens;
};

const applyOperation = (firstNumber, secondNumber, operator) => {
  if (operator === "+") return firstNumber + secondNumber;
  if (operator === "-") return firstNumber - secondNumber;
  if (operator === "*") return firstNumber * secondNumber;
  if (operator === "/") return firstNumber / secondNumber;
  if (operator === "%") return firstNumber % secondNumber;

  return Number.NaN;
};

const calculateTotal = (value) => {
  const expression = operators.includes(value[value.length - 1])
    ? value.slice(0, -1)
    : value;

  if (!expression) {
    return "";
  }

  const tokens = tokenizeExpression(expression);

  if (!tokens.length || tokens.some((token) => Number.isNaN(token))) {
    return "Error";
  }

  for (const operatorGroup of [
    ["*", "/", "%"],
    ["+", "-"],
  ]) {
    for (let index = 1; index < tokens.length - 1; index += 2) {
      if (!operatorGroup.includes(tokens[index])) {
        continue;
      }

      const total = applyOperation(
        tokens[index - 1],
        tokens[index + 1],
        tokens[index],
      );

      if (!Number.isFinite(total)) {
        return "Error";
      }

      tokens.splice(index - 1, 3, total);
      index -= 2;
    }
  }

  return String(Number(tokens[0].toFixed(10)));
};

const App = () => {
  const [display, setDisplay] = useState("");
  const [lastResult, setLastResult] = useState("Ready");
  const [soundEnabled, setSoundEnabled] = useState(true);

  const playFeedback = (type) => {
    if (!soundEnabled) {
      return;
    }

    if (type === "error") {
      playErrorSound();
      return;
    }

    if (type === "prank") {
      playRandomPrankSound();
      return;
    }

    playTone(420, 0.05, 0.05);
  };

  const buttonAction = (value) => {
    if (value === "AC") {
      setDisplay("");
      setLastResult("Cleared");
      playFeedback("tap");
      return;
    }

    if (value === "C") {
      setDisplay((currentDisplay) => currentDisplay.slice(0, -1));
      setLastResult("Deleted last entry");
      playFeedback("tap");
      return;
    }

    if (value === "=" || value === "Enter") {
      setDisplay((currentDisplay) => {
        const total = calculateTotal(currentDisplay);
        setLastResult(
          total === "Error" ? "Check the expression" : "Prank answer unlocked",
        );
        playFeedback(total === "Error" ? "error" : "prank");
        return total;
      });
      return;
    }

    setDisplay((currentDisplay) => {
      playFeedback("tap");

      if (currentDisplay === "Error") {
        return operators.includes(value) ? "" : value;
      }

      if (operators.includes(value)) {
        if (!currentDisplay && value !== "-") {
          setLastResult("Start with a number first");
          return currentDisplay;
        }

        const lastChar = currentDisplay[currentDisplay.length - 1];

        if (operators.includes(lastChar)) {
          setLastResult("Operator replaced");
          return currentDisplay.slice(0, -1) + value;
        }

        setLastResult("Operator added");
        return currentDisplay + value;
      }

      if (value === ".") {
        const lastOperatorIndex = getLastOperatorIndex(currentDisplay);
        const lastNumberSet = currentDisplay.slice(lastOperatorIndex + 1);

        if (lastNumberSet.includes(".")) {
          setLastResult("Only one decimal per number");
          return currentDisplay;
        }

        if (!lastNumberSet) {
          setLastResult("Decimal added");
          return currentDisplay + "0.";
        }
      }

      setLastResult("Typing");
      return currentDisplay + value;
    });
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#f8d36d,transparent_34%),linear-gradient(135deg,#eef7ff_0%,#f7f3ea_45%,#d7f5e9_100%)] px-4 py-6 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-6xl items-center">
        <section className="grid w-full gap-6 lg:grid-cols-[minmax(0,1fr)_390px] lg:items-center">
          <div className="order-2 space-y-5 lg:order-1">
            <div className="space-y-3">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
                Prank calculator
              </p>
              <h1 className="max-w-3xl text-4xl font-black leading-tight text-slate-950 sm:text-5xl">
                Tap numbers, get answers, keep the cat mildly concerned.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-700">
                A cleaner calculator with better buttons, helpful status text,
                optional sound feedback, and a meme sidekick for dramatic math.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-white/80 p-4 shadow-sm ring-1 ring-slate-200 backdrop-blur">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
                  Status
                </p>
                <p className="mt-2 text-lg font-black text-slate-950">
                  {lastResult}
                </p>
              </div>
              <div className="rounded-lg bg-white/80 p-4 shadow-sm ring-1 ring-slate-200 backdrop-blur">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
                  Display
                </p>
                <p className="mt-2 truncate text-lg font-black text-cyan-700">
                  {display || "0.0"}
                </p>
              </div>
              <div className="rounded-lg bg-white/80 p-4 shadow-sm ring-1 ring-slate-200 backdrop-blur">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
                  Sound
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setSoundEnabled((currentValue) => !currentValue)
                  }
                  className="mt-2 rounded-lg bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-cyan-300"
                >
                  {soundEnabled ? "Prank On" : "Prank Off"}
                </button>
              </div>
            </div>

            <figure className="overflow-hidden rounded-lg bg-white shadow-xl ring-1 ring-slate-200">
              <img
                src={catMemeImage}
                alt="A cat meme watching the calculator results"
                className="h-64 w-full object-cover object-center sm:h-80"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs font-semibold text-slate-600">
                <span>Math supervisor: emotionally invested.</span>
                <a
                  href="https://commons.wikimedia.org/wiki/File:Cat_Meme.jpg"
                  target="_blank"
                  rel="noreferrer"
                  className="text-cyan-700 underline-offset-4 hover:underline"
                >
                  Wikimedia Commons source
                </a>
              </figcaption>
            </figure>
          </div>

          <div className="order-1 rounded-lg bg-slate-950 p-4 shadow-2xl shadow-slate-900/25 ring-1 ring-slate-700 sm:p-5 lg:order-2">
            <div className="mb-4 rounded-lg bg-slate-900 p-4 ring-1 ring-slate-700">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                Current total
              </p>
              <div className="min-h-16 overflow-hidden rounded-lg bg-cyan-100 px-4 py-3 text-right text-3xl font-black tabular-nums text-slate-950 shadow-inner sm:text-4xl">
                {display || "0.0"}
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {buttonList.map((btn) => (
                <Button
                  key={btn.label}
                  {...btn}
                  handleOnButtonClick={buttonAction}
                />
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default App;
