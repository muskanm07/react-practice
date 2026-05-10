// import { useEffect, useState } from "react"

// export default function StopWatch(){

//   const [start,setStart]=useState(0)
//   const [seconds,setSeconds]=useState(0)
//   const [toggle,setToggle]=useState(false)
 
//     useEffect(()=>{
//     setInterval(() => {
//         setStart(prev=>prev+1)
//         console.log("hi")
//     },60000);
//      },[start])

//      useEffect(()=>{
//         setInterval(()=>{
            
//             setSeconds(second=>second+1)
//         })
//      },[seconds])
  
//      const stopwatch=()=>{
         
       
//      }
//    const toggler=()=>{
//      setToggle(!toggle)
//    }
//    const handleClick=()=>{
//     stopwatch();
//     toggler();
//    }

//     return(
//         <>
//         <div>
//             <h1 >{start} : {seconds}</h1>
//         </div>
//         <button onClick={handleClick}>{toggle?"start":"pause"}</button>
//         <button>reset</button>


//         </>
//     )
// }