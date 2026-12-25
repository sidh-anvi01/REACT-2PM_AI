import React, { useState } from 'react'

const UseStateEx = () => {
    // const [isCliked,setIsClicked]=useState()
const [count,setCount]=useState(0)
const [isClicked,setIsClicked]=useState(true)
console.log("this is every time render while using state")


const reset=()=>{
    setCount(0)
}
const decrease=()=>{
    setCount(count-1)
}


const handelClick=()=>{
    // setIsClicked(false)
    setIsClicked(!isClicked)
}
  return (
    <div>
        <h1>this is usestate </h1>
      
<h1>{count}</h1>

{
    isClicked ? <h1>login </h1>:<h1>user world</h1>
}

<button onClick={handelClick}>chaneg</button>
{/* <h1>hello </h1> */}
<button onClick={()=>setCount(count+1)}>increase</button>
<button onClick={reset}>reset </button>
<button onClick={decrease}>decrease</button>



<br />
<br />

<h1 style={{color:isClicked? "red":"blue"}}>change color </h1>
<button onClick={()=>setIsClicked(!isClicked)}>change color </button>


    </div>
  )
}

export default UseStateEx
