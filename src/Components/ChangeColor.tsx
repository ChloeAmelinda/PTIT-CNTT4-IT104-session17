import React, { useState } from 'react'

function ChangeColor() {
    let [color , setColor] = useState("black")

    let handleChangeColor = () =>{
        setColor((color) => (color === "black"? "red":"black"))
    }
  return (
    <div>
      <h2>Bai 3:</h2>
      <h3 style={{color:color}}>Changiuoi</h3>
      <button onClick={handleChangeColor}>Change Color</button>
    </div>
  )
}

export default ChangeColor
