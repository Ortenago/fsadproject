import { useState, useEffect } from "react";

function Captcha({ onVerify }) {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [input, setInput] = useState("");

  useEffect(() => {
    generateCaptcha();
  }, []);

  const generateCaptcha = () => {
    const n1 = Math.floor(Math.random() * 10);
    const n2 = Math.floor(Math.random() * 10);
    setNum1(n1);
    setNum2(n2);
    setInput("");
    onVerify(false);
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setInput(value);

    if (parseInt(value) === num1 + num2) {
      onVerify(true);
    } else {
      onVerify(false);
    }
  };

  return (
    <div style={{ marginTop: "10px" }}>
      <p>Solve: {num1} + {num2}</p>
      <input
        type="number"
        value={input}
        onChange={handleChange}
      />
      <br />
      <button type="button" onClick={generateCaptcha}>
        Refresh
      </button>
    </div>
  );
}

export default Captcha;