export default function ArrayProps({fruit}){

    return(
     <>
     {fruit.map((item,index)=>(
        <h3 key={index}>{item}</h3>
     ))}
     </>
    )
}