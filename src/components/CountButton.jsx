// import { MinusIcon, PlusIcon } from "@radix-ui/react-icons";

// export default function CountButtons({setCount}){
//     return (
//         <>
        
//       <div className="button-container">
//         <button className="count-btn" 
    
//         onClick={() => {
//             setCount((prev) => prev -1);
//         }}
//          >
//             <MinusIcon className="count-btn-icon" />
//         </button>
//         <button className="count-btn" onClick={() => {
//             setCount((prev) => prev +1);
//         }}>
//             <PlusIcon className="count-btn-icon"/>
//         </button>
//       </div>
        
//         </>
//     )
// }




import { MinusIcon, PlusIcon } from "@radix-ui/react-icons";
import Reset from "./Reset";
export default function CountButtons({ setCount }) {
  return (
    <>
      <div className="button-container">
        <button
         className="count-btn"
         onClick={() => {
           setCount((prev) => (prev > -5 ? prev - 1 : prev));
         }}
         >
 <MinusIcon className="count-btn-icon" />
    
        </button>
        <button
          className="count-btn"
          onClick={() => {
          setCount((prev) => (prev < 5 ? prev + 1 : prev));
          }}
          >
          <PlusIcon className="count-btn-icon" />
        </button>

      </div>
    </>
  );
}