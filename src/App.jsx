import { useState } from "react";
import CountButtons from "./components/CountButton";
import Counter from "./components/Counter";
import Reset from "./components/Reset";
import Title from "./components/Title";

export default function App(){
  const [count , setCount] = useState(0)

  
  
  return(

    <>

    <main>
    <div className="card">
     <Title />
     <Counter count={count} />
     <Reset setCount={setCount} />
     <CountButtons count={count} setCount={setCount} />

      
      
      </div>
      </main>
      </>
  )
}