import { useState } from "react";
import './Calculator.css';

export default function Calculator(){
    const [display,setDisplay] = useState(0);

    const handleClick = (value) => {
    const operators = ["+", "-", "*", "/"];

  // Convert display to string
    const current = display.toString();

  // Handle decimal
    if (value === ".") {
    const lastNumber = current.split(/[+\-*/]/).pop();

    // Don't allow multiple decimals in the current number
    if (lastNumber.includes(".")) return;

    // If "." is pressed first or after an operator, make it "0."
    if (lastNumber === "") {
      setDisplay(current === "0" ? "0." : current + "0.");
      return;
    }
  }

  // Handle operators
  if (operators.includes(value)) {
    // Allow "-" as first character
    if (current === "0") {
      if (value === "-") {
        setDisplay("-");
      }
      return;
    }

    const lastChar = current[current.length - 1];

    // Replace previous operator with the new one
    // if (operators.includes(lastChar)) {
    //   setDisplay(current.slice(0, -1) + value);
    //   return;
    // }
  }

  // First number replaces initial 0
  if (current === "0" && value !== ".") {
    setDisplay(value);
  } else {
    setDisplay(current + value);
  }
};
    const calculate = () => {
    try {
    const current = display.toString();

    // Remove operator at the end before calculating
    const expression = current.replace(/[+\-*/]$/, "");

    const result = eval(expression);
    setDisplay(result.toString());
    } catch {
    setDisplay("Error");
    }
    };
  
    return(
        <>
        <div className="container">
            <div className="cal-container">
                <input
                type="text"
                value={display}
                readOnly
                className="display-container"/>
                <div className="btn-container-1">
                    <button onClick={()=>handleClick("7")}>7</button>
                    <button onClick={()=>handleClick("8")}>8</button>
                    <button onClick={()=>handleClick("9")}>9</button>
                    <button onClick={()=>handleClick("/")}>÷</button>
                </div>
                <div className="btn-container-2">
                    <button onClick={()=>handleClick("4")}>4</button>
                    <button onClick={()=>handleClick("5")}>5</button>
                    <button onClick={()=>handleClick("6")}>6</button>
                    <button onClick={()=>handleClick("*")}>×</button>
                </div>
                <div className="btn-container-3">
                    <button onClick={()=>handleClick("1")}>1</button>
                    <button onClick={()=>handleClick("2")}>2</button>
                    <button onClick={()=>handleClick("3")}>3</button>
                    <button onClick={()=>handleClick("+")}>+</button>
                </div>
                <div className="btn-container-4">
                    <button onClick={()=>handleClick("0")}>0</button>
                    <button style={{display:"flex",justifyContent:"center"}} onClick={()=>handleClick(".")}>.</button>
                    <button onClick={calculate}>=</button>
                    <button onClick={()=>handleClick("-")}>-</button>
                </div>
                {/* <button className="clear-btn" onClick={()=>setDisplay(0)}>Clear</button> */}
                </div>
            </div>

        
        </>
    )
}