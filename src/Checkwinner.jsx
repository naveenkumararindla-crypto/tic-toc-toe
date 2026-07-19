

 export default function Checkwinner(newBoard,setA,setB,setwinner){
    const win = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

for (const [a,b,c] of win) {
    if (
        newBoard[a] &&
        newBoard[a] === newBoard[b] &&
        newBoard[b] === newBoard[c]
    ) {
        if(newBoard[a] === "X"){
            setA(true);
            setwinner("A");
        }
        else{
            setB(true);
            setwinner("B");
        }
    }
}
}