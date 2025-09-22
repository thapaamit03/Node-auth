  import React, { useState } from 'react'
  import { Link, useNavigate } from 'react-router-dom'
  import {ToastContainer} from 'react-toastify'
  import { handleError, handleSuccess } from '../utils'


  function Signup() {
      const[signupInfo,setSignupInfo]=useState({
          name:'',
          email:'',
          password:''
      })
      const navigate=useNavigate()

      const handleChange=(event)=>{
          const{name,value}=event.target;
          console.log(name,value);
          const copySignupInfo={...signupInfo}
          copySignupInfo[name]=value;
          setSignupInfo(copySignupInfo)
          
      }
    
      
      const handleSubmit=async(event)=>{
          event.preventDefault();
          const {name,email,password}=signupInfo;
          if(!name||!email||!password){
            return handleError("Name, email, and password are required"); 
          }
          try{
            const uri="http://localhost:3000/auth/signup"
            const response=await fetch(uri,{
              method:"POST",
              headers:{
                'content-type':'application/json'
              },
              body:JSON.stringify(signupInfo)
            } )
            const result=await response.json()
            console.log(result);
            const {success,message,error}=result;
            if(success){
              handleSuccess(message)
              setTimeout(()=>{
                navigate('/login')
              },1000)
            }else if(error){
              const details=error?.details[0].message;
              handleError(details);
            }else if(!success){
              handleError(message);
            }
              
          }catch(err){
            console.log(err);
            
          }
      }
    return (
      <div className='container'>
          <h1>Sign up</h1>
          <form onSubmit={handleSubmit}>
              <div>
                  <label htmlFor='name'>Name</label>
                  <input type='text'
                  onChange={handleChange}
                  name='name'
                  autoFocus
                  placeholder='enter your name'
                  value={signupInfo.name}/>
                
              </div>
                <div>
                    <label htmlFor='email'>Email</label>
                  <input type='email'
                  onChange={handleChange}
                  name='email'
                  placeholder='enter your email'
                  value={signupInfo.email}
                  />
              </div>
                <div>
                    <label htmlFor='password'>Password</label>
                  <input type='password'
                  onChange={handleChange}
                  name='password'
                  placeholder='enter your password'
                    value={signupInfo.password}
                  />
              </div>
              <button type='submit'>Signup</button>
              <span>Already have an account?
                  <Link to='/login'>Login</Link>
              </span>
          </form>
          <ToastContainer/>
      </div>
    )
  }

  export default Signup
