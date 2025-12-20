import React, { useState } from 'react'
import axios from 'axios'

const App = () => {
  localStorage.setItem("username", "chetan");

  const [data, setdata] = useState([]);

  const getdata = async () => {
    const res = await axios.get('https://jsonplaceholder.typicode.com/todos/1')
    setdata(res.data)
    console.log(data)
  }

  return (
    <div>
      <button onClick={getdata}>GET data</button>
    </div>
  )
}

export default App
