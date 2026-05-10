export default function Toggle({toggle,setToggle}){
  if(!toggle){
    document.body.style.backgroundColor="grey"
  }else{
     document.body.style.backgroundColor="white"
  }
return(
    <button onClick={()=>setToggle(!toggle)}  style={toggle?{backgroundColor:"white"}:{backgroundColor:"grey"}}>{toggle?"light mode":"dark mode"}</button>
)

}