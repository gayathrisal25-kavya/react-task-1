import React from 'react'
import { useState } from 'react'
import { FaEye } from "react-icons/fa";
function Condtion() {
    const [showInput,setShowInput]=useState(false);
  return (
    <div className='admin'>
        <h1>admin</h1>
        <button onClick={() => setShowInput(!showInput)} className='btn'> {showInput ? "hide":<FaEye />
}</button>
        {showInput ? (
            <>
            <br />
            <h4>input</h4>
            <input type='text' placeholder='Enter something....' className='in' />
            </>
        ):(
      <>
            <h1>input is not shown</h1>
            </>
        )}
    </div>
  )
}

export default Condtion