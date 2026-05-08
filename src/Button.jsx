import "./App.css";

export const Button = ({ cls, label, handleOnButtonClick }) => {
  return (
    <div onClick={() => handleOnButtonClick(label)} className={`btn ` + cls}>
      {label}
    </div>
  );
};
