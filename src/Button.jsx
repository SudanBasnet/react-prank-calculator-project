const buttonStyles = {
  number:
    "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50",
  operator:
    "bg-amber-400 text-slate-950 shadow-sm shadow-amber-900/10 hover:bg-amber-300",
  utility:
    "bg-slate-200 text-slate-900 shadow-sm ring-1 ring-slate-300 hover:bg-slate-100",
  danger:
    "bg-rose-500 text-white shadow-sm shadow-rose-900/20 hover:bg-rose-400",
  equals:
    "bg-emerald-500 text-white shadow-sm shadow-emerald-900/20 hover:bg-emerald-400 col-span-2",
};

export const Button = ({ label, type = "number", handleOnButtonClick }) => {
  return (
    <button
      type="button"
      onClick={() => handleOnButtonClick(label)}
      className={`min-h-14 rounded-lg px-3 text-xl font-bold transition active:scale-95 focus:outline-none focus:ring-4 focus:ring-cyan-300 ${buttonStyles[type]}`}
      aria-label={`Calculator button ${label}`}
    >
      {label}
    </button>
  );
};
