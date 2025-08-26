import React, { useState, type ChangeEvent } from 'react'

function Exercise5() {
    let [text ,setText] = useState<string>("")
    let handleChange = (e:ChangeEvent<HTMLInputElement>) => {
        setText(e.target.value)
    }
  return (
    <div>
      <h2>Bai 5:</h2>
      <form action="">
        <input type="text" value={text}onChange={handleChange}/>
        <p>{text}</p>
      </form>
    </div>
  )
}

export default Exercise5
