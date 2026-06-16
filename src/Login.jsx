
import React, { useState } from 'react'
import {z} from "zod"

function validate(schema,value){
  if(!value) return ""
 let result= schema.safeParse(value)
 if(result.success) return ""
 return result.error.issues[0].message
}




function Login() {
    const [username,setusername]=useState('')
    const [password,setpassword]=useState('')

   let sendetails= async(e)=>{
        e.preventDefault()
        let jwttoken=localStorage.getItem('token')

        let response=await fetch('https://backend-ecom-jpl0.onrender.com/auth/login',{
            method:'POST',
            headers:{
                "Content-Type":"application/json",
                authorization:`Bearer ${jwttoken}`
            },
              body:JSON.stringify({username,password})
        }
    )
    let data=await response.json()
    alert(data.msg)

   }

  return (
    <>
    <section>
        <h1>
         Log to your account</h1><br />
        <form onSubmit={sendetails}>
             <input onChange={(e)=>{setusername(e.target.value)}} type="text" placeholder="username"></input><br />
            
            <input  onChange={(e)=>{setpassword(e.target.value)}} type="text" placeholder="password"></input> <br />  
            <button type="submit">Login</button>         
        </form>
    </section>
    </>
  )
}

export default Login