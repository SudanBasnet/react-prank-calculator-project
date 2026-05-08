import { Button } from "./Button";
import "./App.css";
import { useState } from "react";

const operators = ["%", "/", "*", "-", "+"];
const App = () => {
  const [strToDisplay, setStrToDisplay] = useState("");
  const [lastOperator, setLastOperator] = useState("");
  const buttonAction = (value) => {
    // displayElm.classList.remove("prank");

    if (value === "AC") {
      setStrToDisplay("");
      return;
    }
    if (value === "C") {
      setStrToDisplay("strToDisplay.slice(0, -1)");

      return;
    }

    if (value === "=" || value === "Enter") {
      lastOperator = "";
      //last char of string
      const lastChar = strToDisplay[strToDisplay.length - 1];
      //check if it is one of the operators
      if (operators.includes(lastChar)) {
        strToDisplay = strToDisplay.slice(0, -1);
      }
      return displaytotal();
    }

    //show only the last operator
    if (operators.includes(value)) {
      lastOperator = value;
      //get the last char
      const lastChar = strToDisplay[strToDisplay.length - 1];
      if (operators.includes(lastChar)) {
        strToDisplay = strToDisplay.slice(0, -1);
      }
    }

    if (value == ".") {
      const lastOperatorIndex = strToDisplay.lastIndexOf(lastOperator);

      const lastnumberset = strToDisplay.slice(lastOperatorIndex);
      if (lastnumberset.includes(".")) {
        return;
      }

      if (!lastOperator && strToDisplay.includes(".")) return;
    }
    strToDisplay += value;
    display(strToDisplay);
  };
  const handleOnButtonClick = (value) => {
    console.log(value);
    buttonAction(value);
  };

  const btns = [
    {
      cls: "btm-ac",
      label: "AC",
    },
    {
      cls: "btm-c",
      label: "C",
    },
    {
      cls: "btm-per",
      label: "%",
    },

    {
      cls: "btm-divide",
      label: "/",
    },
    {
      cls: "btm-7",
      label: "7",
    },
    {
      cls: "btm-8",
      label: "8",
    },
    {
      cls: "btm-9",
      label: "9",
    },
    {
      cls: "btm-x",
      label: "*",
    },
    {
      cls: "btm-4",
      label: "4",
    },
    {
      cls: "btm-5",
      label: "5",
    },
    {
      cls: "btm-6",
      label: "6",
    },
    {
      cls: "btm-minus",
      label: "-",
    },

    {
      cls: "btm-1",
      label: "1",
    },
    {
      cls: "btm-2",
      label: "2",
    },
    {
      cls: "btm-3",
      label: "3",
    },
    {
      cls: "btm-plus",
      label: "+",
    },
    {
      cls: "btm-0",
      label: "0",
    },
    {
      cls: "btm-dot",
      label: ".",
    },
    {
      cls: "btm-equal",
      label: "=",
    },
  ];
  return (
    <>
      {/* main container */}
      <div className="wrapper flex-center">
        <div className="calculator">
          <div className="display arbutus-regular">{strToDisplay || "0.0"}</div>
          {btns.map((btn, i) => (
            <Button
              key={i}
              {...btn}
              handleOnButtonClick={handleOnButtonClick}
            />
            // cls={btn.cls} Label={btn.label}
          ))}
          {/* <div className="btn btm-ac">AC</div> */}
        </div>
      </div>
    </>
  );
};

export default App;
