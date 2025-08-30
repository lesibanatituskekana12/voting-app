import { useEffect,useState } from 'react';
import API from '../utils/api';
import PollForm from '../components/PollForm';
import PollList from '../components/PollList';
export default function Dashboard() {
  const [polls,setPolls] = useState([]);
  const fetchMyPolls = async()=>{ const res=await API.get('/polls/my'); setPolls(res.data); };
  useEffect(()=>{ fetchMyPolls(); },[]);
  const handleDelete=async(id)=>{ if(!window.confirm('Are you sure?')) return; await API.delete(`/polls/${id}`); fetchMyPolls(); };
  const handleAddOption=async(id)=>{ const option=window.prompt('New option:'); if(!option) return; await API.post(`/polls/${id}/options`,{option}); fetchMyPolls(); };
  return (<div><h1>Dashboard</h1><PollForm onPollCreated={fetchMyPolls}/><ul>{polls.map(p=><li key={p._id}><strong>{p.question}</strong> <button onClick={()=>handleDelete(p._id)}>Delete</button> <button onClick={()=>handleAddOption(p._id)}>Add Option</button><PollList polls={[p]}/></li>)}</ul></div>);
}
