import React, { useState, type ChangeEvent } from 'react'

function Exercise8() {
  let [hobbies, setHobbies] = useState<string[]>([])

  let handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target
    setHobbies(prev =>
      checked ? [...prev, value] : prev.filter(h => h !== value)
    )
  }

  return (
    <div>
      <h2>Bai 8:</h2>
      <form>
        <p>hobby: {hobbies.join(', ') || '—'}</p>

        <label>
          <input
            type="checkbox"
            value="sleep"
            checked={hobbies.includes("sleep")}
            onChange={handleChange}
          />
          sleep
        </label>{' '}

        <label>
          <input
            type="checkbox"
            value="shopping"
            checked={hobbies.includes("shopping")}
            onChange={handleChange}
          />
          shopping
        </label>{' '}

        <label>
          <input
            type="checkbox"
            value="swimming"
            checked={hobbies.includes("swimming")}
            onChange={handleChange}
          />
          swimming
        </label>{' '}

        <label>
          <input
            type="checkbox"
            value="skincare"
            checked={hobbies.includes("skincare")}
            onChange={handleChange}
          />
          skincare
        </label>
      </form>
    </div>
  )
}

export default Exercise8
