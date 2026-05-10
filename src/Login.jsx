export default function IsLogin({isLogin,handleChange}){

    return(
        <>
       <h2>{isLogin?"welcome":"please login"}</h2>
       <button onClick={handleChange}>{isLogin?"hide":"show"}</button>
      </>
    )
}