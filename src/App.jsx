import { useState } from 'react'


function App() {
  const [board,setBoard]=useState(Array(9).fill(""));

  function clickoperation(){
    
  }
  return (
    <>
     <div className='BigBox'>
      {
        board.map((cell,index)=>(
            <button className="box" key={index} onClick={clickoperation}>{cell}</button>


        )
          

          
        

        

        )
      }

     </div>

    
    </>
  )
}

export default App
