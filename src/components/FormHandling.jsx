import React, { useState } from 'react'

const FormHandling = () => { 
    const [name,setName]=useState()
    const [email,setEmail]=useState()
    const [nameError,setNameError]=useState()
// let getName;

    const handelData=()=>{
// console.log(name)
if(!name){
    // alert("name is required")
    setNameError("please provide the name ")
    return false
}

if(!email){
    alert("email is required ")
}

return true 

    }
  return (
    <div>
      <h1>this isi form </h1>

<input type="text" name="" id="" value={name}  onChange={(e)=>setName(e.target.value)} />
<p>{nameError}</p>
<input type="text" name="" id="" value={email}  onChange={(e)=>setEmail(e.target.value)} />
<button onClick={handelData}>click </button>

{/* <h1>{name}</h1> */}


<form action="">

    
</form>

    </div>
  )
}

export default FormHandling
