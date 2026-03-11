import React from 'react'
import { useState } from 'react'

const App = () => {
  const [king, setking] = useState("satya")
  const [queen, setqueen] = useState('sunny')

  const changeKing=()=>{
    setking('harsh')
  }
  const changeQueen= ()=>{
    setqueen('xyz')
  }
  return (
    <div>
      <h1>{king} X {queen}</h1>
      <button onClick={changeKing}>changeKing</button>
      <button onClick={changeQueen}>changeQueen</button>
    </div>
  )
}

export default App
