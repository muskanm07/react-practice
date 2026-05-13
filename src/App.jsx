import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import PropsPractice from './PropsPractice'
import IsLogin from './Login'
import ArrayProps from './practice/ArrayProps'
import Intro from './Intro'
import COUNTER from './practice/counter'
import Toggle from './practice/ToggleMode'
import Condition from './practice/condition'
import TODO from './TODO'
// import './App.css'

function App() {
  const [input,setInput]=useState("")
  const [todo,setTodo]=useState([])
  const [toggle,setToggle]=useState(false)
  const [count,setCount]=useState(0)
  const [name,setName]=useState("komal")
  const [isLogin,setLogin]=useState(false)
  const [fruit,setFruit]=useState(["apple", "banana", "mango"])
  

  const handleChange=()=>{
    setLogin(!isLogin)
  }
  const addItem=()=>{
    setTodo(prev=>[...prev,input])
    setInput("")
  }

  return (
    <>
      <PropsPractice name={name} />
      <IsLogin isLogin={isLogin} handleChange={handleChange}/>
      <ArrayProps fruit={fruit}/>
      <Intro name={"muskan"} age={20} city={"RaeBareli"}/>
      <COUNTER count={count} setCount={setCount} />
      <Toggle toggle={toggle} setToggle={setToggle}/>
     {isLogin && <Condition isLogin={isLogin} setLogin={setLogin}/>}
     <TODO addItem={addItem} input={input} todo={todo} setTodo={setTodo} setInput={setInput}/>
      </>
  )
}

export default App
