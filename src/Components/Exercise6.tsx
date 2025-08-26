import React, { useState, type ChangeEvent } from 'react'

function Exercise6() {
    let [text ,setText] = useState<string>("")
        let handleChange = (e:ChangeEvent<HTMLInputElement>) => {
            setText(e.target.value)
        }
  return (
    <div>
       <h2>Bai 6:</h2>
      <form action="">
        <input type="text" value={text}onChange={handleChange}/>
        <p>{text.replace( /\s+/g,"").length}</p>
      </form>
    </div>
  )
}

export default Exercise6
