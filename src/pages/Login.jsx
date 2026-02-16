import React, { useState, useContext, useEffect } from 'react'
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const {backendUrl, token, setToken} = useContext(AppContext);
  const [state, setState] = useState('Sign Up');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    try {
      if(state === 'Sign Up') {
        const response = await axios.post(`${backendUrl}/api/user/register`, {name, email, password});
        if(response.data.success) {
          localStorage.setItem('token', response.data.token);
          setToken(response.data.token);
        }
        else{
          toast.error(response.data.message);
        }
      }
      else{
        const response = await axios.post(`${backendUrl}/api/user/login`, {email, password});
        if(response.data.success) {
          localStorage.setItem('token', response.data.token);
          setToken(response.data.token);
        }
        else{
          toast.error(response.data.message);
        }
      }
    } catch(error) {
      toast.error(error.message);
    }
  }

  useEffect(() => {
    if(token){
      navigate('/');
    }
  }, [token])

  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
      <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-85 sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg'>
        <p className='text-2xl font-semibold'>{state === 'Sign Up' ? 'Create Account' : 'Login'}</p>
        <p>Please {state === 'Sign Up' ? 'Signup' : 'Login'} to book an Appointment</p>
        {
          state === 'Sign Up' && 
          <div className='w-full'>
            <p>Full Name</p>
            <input required className='border border-zinc-300 rounded w-full p-2 mt-1' type="text" onChange={(e) => setName(e.target.value)} value={name}/>
          </div> 
        }
        <div className='w-full'>
          <p>Email</p>
          <input required className='border border-zinc-300 rounded w-full p-2 mt-1' type="email" onChange={(e) => setEmail(e.target.value)} value={email}/>
        </div>
        <div className='w-full'>
          <p>Password</p>
          <input required className='border border-zinc-300 rounded w-full p-2 mt-1' type="password" onChange={(e) => setPassword(e.target.value)} value={password}/>
        </div>
        <button type='submit' className='bg-primary text-white w-full py-2 rounded-md text-base mt-3 cursor-pointer'>{state === 'Sign Up' ? 'Create Account' : 'Login'}</button>
        {
          state === 'Sign Up'
          ? <p className=''>Already have an account? <span onClick={() => setState('Login')} className='text-primary underline cursor-pointer'>Login here</span></p>
          : <p>Create a new account? <span onClick={() => setState('Sign Up')} className='text-primary underline cursor-pointer'>Click here</span></p>
        }
      </div>
    </form>
  )
}

export default Login