import { useState } from 'react';
import API from '../utils/api';
import { useNavigate } from 'react-router-dom';
export default function Register() {
  const [username,setUsername]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const navigate=useNavigate();
  const handleSubmit=async e=>{ e.preventDefault(); await API.post('/auth/register',{username,email,password}); navigate('/login'); };
  return (<form onSubmit={handleSubmit}><input placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)}/><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/><input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)}/><button type="submit">Register</button></form>);
}
