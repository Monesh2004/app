import { useState } from "react";
import "./Cal.css";

function Cal() {
  const [value,set] = useState("");
  const click = (t) => {
    if (t==="C") {
      set("");
    } else if (t==="=") {
      try {
        set(eval(value).toString());
      } catch {
        set(" ");
        alert("Error");
      }
    } else {
      const s=set(value + t);
      console.log(s)
      console.log(value)
    }};

  return (
    <div className="full">
    <div className="con">
      <h1>Calculator</h1>
      <input type="text" value={value}/>

    <div className="sub">
        {["+", "-", "*", "/"].map((op) => (
          <button key={op} className="b1" onClick={() => click(op)}>{op}</button>
        ))}
          <button className="" onClick={()=> click("1")}>1</button>
          <button className="" onClick={()=> click("2")}>2</button>
          <button className="" onClick={()=> click("3")}>3</button>
          <button className="" onClick={()=> click("4")}>4</button>
          <button className="" onClick={()=> click("5")}>5</button>
          <button className="" onClick={()=> click("6")}>6</button>
          <button className="" onClick={()=> click("7")}>7</button>
          <button className="" onClick={()=> click("8")}>8</button>
          <button className="" onClick={()=> click("9")}>9</button>
          <button className="" onClick={()=> click("0")}>0</button>
        <button className="b2" onClick={() => click("C")}><b>C</b></button>
        </div>
        <div className="l">
          <button className="b3" onClick={() =>click("=")}>=</button>
    </div>
    </div>
    </div>
  );
}
export default Cal;
