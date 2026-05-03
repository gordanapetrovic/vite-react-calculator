import { useState } from "react";

function App() {
  const [num1, setNum1] = useState<number>(0);
  const [num2, setNum2] = useState<number>(0);
  const [result, setResult] = useState<number | null>(null);

  const add = () => setResult(num1 + num2);
  const subtract = () => setResult(num1 - num2);
  const multiply = () => setResult(num1 * num2);
  const divide = () => setResult(num2 !== 0 ? num1 / num2 : NaN);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Kalkulator</h1>

      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(Number(e.target.value))}
        placeholder="Prvi broj"
      />

      <br /><br />

      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(Number(e.target.value))}
        placeholder="Drugi broj"
      />

      <br /><br />

      <button onClick={add}>+</button>
      <button onClick={subtract}>-</button>
      <button onClick={multiply}>*</button>
      <button onClick={divide}>/</button>

      <h2>Rezultat: {result}</h2>
    </div>
  );
}

export default App;