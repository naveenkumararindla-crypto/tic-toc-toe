import { useState } from "react";
import Checkwinner from "./Checkwinner";
import "./App.css";

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [l,setl]=useState(0);
  const [A,setA]=useState(false);
  const [B,setB]=useState(false);
  const [winner,setwinner]=useState(null);
  console.log("render")
 function clickOperation(index){
  console.log(l);
  if(l===9||A||B){
   const newBoard = Array(9).fill("");
    

    setBoard(newBoard);

    setl(0);
     setwinner(null);
    setA(false);
    setB(false);
     return;

  }
   if(board[index] !== "")
        return;
    if(!A&&!B){
    const player = l % 2 === 0 ? "X" : "O";

    const newBoard = [...board];
    newBoard[index] = player;

    setBoard(newBoard);

    setl(l+1);
    Checkwinner(newBoard,setA,setB,setwinner);

 }

}

  return (
    <>
    {winner!==null&&<h2>{winner} is winner</h2>}
    {l==9&&<h2>Draw</h2>}
    <div id="root">
    {A&&<img src="https://www.bing.com/th/id/OIP.CiZI01rAiiNcBqAmlQTzTAHaHa?w=193&h=193&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2"/>}
    {B&&<img src="data:image/webp;base64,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"/>}
    <div className="BigBox">
      {board.map((cell, index) => (
        <button className="box" key={index} onClick={() => {clickOperation(index)}}>
          {cell}
        </button>
      ))}
    </div>
    {B&&<img src="https://www.bing.com/th/id/OIP.VQK1u3dbpafHVbk1C8cUOQHaHa?w=193&h=193&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2"/>}
   {A&&<img src="https://th.bing.com/th/id/OIP.qiQa3Fmlpu3FX8_AbAWYoAHaHa?w=183&h=183&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"/>}
   </div>
    </>
  );
}