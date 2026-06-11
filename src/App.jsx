// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
 import './App.css'

function App() {
  let company="fliphs";
  let position="dev"
  return (
  <>
  <section style={{textAlign:'center'}}>
  <header style={{display:'flex',justifyContent:"left",justifyContent:"space-evenly"}}>
    
   <img height={30} width={100} justifyContent="left" src="https://zerodha.com/static/images/logo.svg" alt="Logo" />
   <nav style={{display:"flex", gap:"20px",alignItems:"center"}}>
   <a href="">SignUp</a>
   <a href="">About</a>
   <a href="">Pricing</a>
   <a href="">Products</a>
   <a href="">Support</a>
   </nav>
   </header>
   <img src="https://zerodha.com/static/images/landing.svg" alt="" />
   <h2>Invest in everything</h2>
   <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
   <button id='btn'  
      
    >Sign Up</button>
  </section>
  </>  
   
    
  )
}

export default App
