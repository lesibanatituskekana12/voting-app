import { useEffect,useState } from 'react';
import API from '../utils/api';
import { Link } from 'react-router-dom';
export default function Home() {
  const [polls,setPolls]=useState([]);
  useEffect(()=>{ API.get('/polls').then(res=>setPolls(res.data)).catch(err=>alert('Failed to fetch polls')); },[]);
  if(polls.length===0) return <p>Loading polls...</p>;
  return (<div><h1>All Polls</h1><ul>{polls.map(p=><li key={p._id}><Link to={`/poll/${p.shareId}`}>{p.question}</Link><ul>{p.options.map(o=><li key={o.option}>{o.option} ({o.votes})</li>)}</ul></li>)}</ul></div>);
}
