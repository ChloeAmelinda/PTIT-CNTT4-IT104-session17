import React, { useState } from 'react'

function Exercise1() {
    let [name ,setName] = useState("Changiuoi")
  return (
    <div>
      <h2>Bai 1:</h2>
      <h3>{name}</h3>
    </div>
  )
}

export default Exercise1
