import React, { useState } from 'react'

function Exercise4() {
    let [toggle , settoggle] = useState("changiuoi")
    let handleChange =() =>{
        settoggle( (e) => (toggle === "Changiuoi" ? "" :"Changiuoi"))
    }
  return (
    <div>
      <h2>Bai 4:</h2>
      <button onClick={handleChange}>{toggle ===""?"hien":"an"}</button>
      <p>{toggle}</p>
    </div>
  )
}

export default Exercise4
