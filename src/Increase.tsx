import { useState } from "react"

export default function Increase() {
    const [MathValue, setMathValue] = useState(0)
    const btn1 = () => {
       setMathValue(Math.max(MathValue - 5, 0)) 
    }
    const btn2 = () => {
        setMathValue(Math.max(MathValue - 1, 0))
    }
    const btn3 = () => {
        setMathValue(0)
    }
    const btn4 = () => {
        setMathValue(MathValue + 1)
    }
    const btn5 = () => {
        setMathValue(MathValue + 5)
    }
    return (
        <>
        <hr/>         
        <h1>Increase and Decrease</h1>
        <p>{MathValue}</p>
        <button onClick={() => btn1()} className="btn btn-primary">-5</button>
        <button onClick={() => btn2()} className="btn btn-primary">-1</button>
        <button onClick={() => btn3()} className="btn btn-warning">Reset</button>
        <button onClick={() => btn4()} className="btn btn-primary">+1</button>
        <button onClick={() => btn5()} className="btn btn-primary">+5</button>
</>
    )
}