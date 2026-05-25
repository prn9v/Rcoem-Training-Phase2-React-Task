import { useState } from 'react'

function App() {
  const name = "Pranav"; 
  const age = 21
  const isStudent = true
  const hasFees = true;
  const city = "Yavatmal";
  const marks = 47;

  return (
    <>
      <h2>{name}</h2>
      <p>My age is : {age}</p>
      {isStudent? <p>Currently Studying</p> : <p>Working Professional</p>}
      {hasFees && <button>Pay Fees</button>}
      {marks >= 40? <p>Passed</p> : <p>Failed</p>}
    </>
  )
}

export default App
