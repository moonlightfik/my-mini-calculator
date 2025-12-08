import { useState } from "react";
import "./App.css";

function MyCalculator() {
  const [display, setDisplay] = useState("");
  const [num1, setNum1] = useState(null);
  const [op, setOp] = useState(null);

  function pressNumber(n) {
    setDisplay(display + n);
  }

  function setOperator(operator) {
    setNum1(Number(display));
    setOp(operator);
    setDisplay("");
  }

  function calculate() {
    const num2 = Number(display);
    let result = 0;

    switch (op) {
      case "+": result = num1 + num2; break;
      case "-": result = num1 - num2; break;
      case "*": result = num1 * num2; break;
      case "/": result = num2 === 0 ? "Error" : num1 / num2; break;
      default: return;
    }

    setDisplay(result.toString());
    setNum1(null);
    setOp(null);
  }

  function reset() {
    setDisplay("");
    setNum1(null);
    setOp(null);
  }

  return (
    <div className="calc-container">
      <div className="calc-display">{display}</div>


      <div className="calc-buttons">
        <button className="op" onClick={() => setOperator("+")}>+</button>
        <button className="op" onClick={() => setOperator("-")}>−</button>
        <button className="op" onClick={() => setOperator("*")}>×</button>
        <button className="op" onClick={() => setOperator("/")}>÷</button>
        <button className="clear" onClick={reset}>C</button>

        {[1,2,3,4,5,6,7,8,9,0].map(n => (
          <button key={n} onClick={() => pressNumber(n)}>{n}</button>
        ))}

        <button className="equals" onClick={calculate}>=</button>
      </div>
    </div>
  );
}

export default MyCalculator;
