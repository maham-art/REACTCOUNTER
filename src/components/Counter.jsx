import { useState } from "react"

export default function Counter({count}){
const isLimitReached = count === 5 || count === -5;


    return (<>
{/* 
    <p className="count" >{count}</p> */}
    
      <p className="count">{count}</p>
      {isLimitReached && (
        <p className="limit-message">BSSS!!!!! RUK JAOOO</p>
      )}
    </>)
}