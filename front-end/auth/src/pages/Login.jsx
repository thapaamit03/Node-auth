  import React, { useState } from 'react'
  import { Link, useNavigate } from 'react-router-dom'
  import {ToastContainer} from 'react-toastify'
  import { handleError, handleSuccess } from '../utils'


  function Login() {
      const[loginInfo,setLoginInfo]=useState({
          email:'',
          password:''
      })
      const navigate=useNavigate()

      const handleChange=(event)=>{
          const{name,value}=event.target;
          console.log(name,value);
          const copyLoginInfo={...loginInfo}
          copyLoginInfo[name]=value;
          setLoginInfo(copyLoginInfo)
          
      }
    
      
      const handleSubmit=async(event)=>{
          event.preventDefault();
          const {email,password}=loginInfo;
          if(!email||!password){
            return handleError("Email, and password are required"); 
          }
          try{
            const uri="http://localhost:3000/auth/login"
            const response=await fetch(uri,{
              method:"POST",
              headers:{
                'content-type':'application/json'
              },
              body:JSON.stringify(loginInfo)
            } )
            const result=await response.json()
            console.log(result);
            const {success,message,error,name,jwtToken}=result;
            if(success){
              handleSuccess(message);
              localStorage.setItem('token',jwtToken);
              localStorage.setItem("loggedInUser",name)
              setTimeout(()=>{
                navigate('/home')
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
          <h1>Login</h1>
          <form onSubmit={handleSubmit}>
             
                <div>
                    <label htmlFor='email'>Email</label>
                  <input type='email'
                  onChange={handleChange}
                  name='email'
                  placeholder='enter your email'
                  value={loginInfo.email}
                  />
              </div>
                <div>
                    <label htmlFor='password'>Password</label>
                  <input type='password'
                  onChange={handleChange}
                  name='password'
                  placeholder='enter your password'
                    value={loginInfo.password}
                  />
              </div>
              <button type='submit'> Login</button>
              <span>Doesn't have an account?
                  <Link to='/signup'>Signup</Link>
              </span>
          </form>
          <ToastContainer/>
      </div>
    )
  }

  export default Login
