import { useState } from "react";
import Checkwinner from "./Checkwinner";
import "./App.css";

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [l,setl]=useState(0);
  const [A,setA]=useState(false);
  const [B,setB]=useState(false);
  console.log("render")
 function clickOperation(index){
  console.log(l);
if(board[index] !== "")
        return;

    const player = l % 2 === 0 ? "X" : "O";

    const newBoard = [...board];
    newBoard[index] = player;

    setBoard(newBoard);

    setl(l+1);
    Checkwinner(newBoard,setA,setB);

 }

  return (
    <>
    {A&&<p>Player A is winner</p>}
    <div className="BigBox">
      {board.map((cell, index) => (
        <button className="box" key={index} onClick={() => {clickOperation(index)}}>
          {cell}
        </button>
      ))}
    </div>
    {B&&<p>Player B is Winner</p>}
    </>
  );
}