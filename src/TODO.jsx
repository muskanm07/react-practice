export default function TODO({todo,setTodo,input,setInput,addItem}){
   
    

    return(
      <>
      <input onChange={e=>setInput(e.target.value)}
      value={input}
      type="text" />
      <button onClick={addItem}>add</button>
      {
      todo.length===0
      ? <h2>no task available</h2>
      :todo.map((res,idx)=>(
        <ul key={idx}>
        <li>{res}</li>
        </ul>
      ))}
      
     
      
       
      </>

    )
}