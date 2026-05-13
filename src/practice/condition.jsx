export default function Condition({isLogin,setLogin}){
      
    return(
        <>
        <button onClick={()=>setLogin(!isLogin)}>{isLogin ? "show":"hide"}</button>
       <h1>hi muskan</h1>
        </>
    )
}