import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount } from './Counter';


function App() {
  const count = useSelector((state)=>state.counter.value);
  const dispatch = useDispatch()

  return (
    <>
    <h1>count:{count}</h1>
    <button onClick={()=>dispatch(increment())}>+1</button>
    <button onClick={()=>dispatch(decrement())}>-1</button>
    <button onClick={()=>dispatch(incrementByAmount(5))}>+5</button>
    </>
  )
}

export default App
