export default function COUNTER({count,setCount}){

    return(
        <>
         <h1>{count}</h1>
         <button onClick={()=>setCount(count+1)}>increase</button>
         <button onClick={()=>setCount(count-1)}>decrease</button>
         </>
    )
} 