import React, { useState, type ChangeEvent } from 'react'

function Exercise7() {
    let [city , setCity] = useState("")
    let handleChange = (e:ChangeEvent<HTMLInputElement>) =>{
        setCity(e.target.value)
    }
  return (
    <div>
        <h2>Bai 7:</h2>
      <form action="">
        <select name="" id="">
            <option value="">{city}</option>
            <option value="">Ha Noi</option>
            <option value="">Ha Long</option>
            <option value="">Da Nang</option>
        </select>
      </form>
    </div>
  )
}

export default Exercise7
