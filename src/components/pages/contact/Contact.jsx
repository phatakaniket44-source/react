import React from 'react'
import "./contact.css"
const Contact = () => {
  return (
    <div className='fill'>
         <div className="form">
          <h1 style={{paddingLeft:'150px'}}>Form Fill</h1>
         
            <label htmlFor="username">username : </label>
            <input type="text" className='int'/>
          
          
            <label htmlFor="email">email : </label>
            <input type="email" className='int' />
         

          
            <label htmlFor="password">Password : </label>
            <input type="password" className='int'/>
         

         
            <label htmlFor="Password">Conform Password : </label>
            <input type="password" className='int'/>
          
          <div className='check'>
            <input type="checkbox" className='inp' />
            Agree with Tearms And Condition
          </div>
          <div >
            <button className="button">form</button>
          </div>
        </div>


    </div>
   
  )
}

export default Contact

