import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import PollPage from './components/PollPage';
export default function App(){ return (<Router><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/dashboard" element={<Dashboard/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route path="/poll/:shareId" element={<PollPage/>}/></Routes></Router>);}
