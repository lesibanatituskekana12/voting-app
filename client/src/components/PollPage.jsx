import { useEffect,useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../utils/api';
import PollChart from './PollChart';
export default function PollPage() {
  const { shareId } = useParams();
  const [poll,setPoll] = useState(null);
  const [vote,setVote] = useState('');
  useEffect(()=>{API.get(`/polls/share/${shareId}`).then(res=>setPoll(res.data))},[shareId]);
  const handleVote = async()=>{ await API.post(`/polls/vote/${shareId}`,{option:vote}); const res = await API.get(`/polls/share/${shareId}`); setPoll(res.data);};
  if(!poll) return <p>Loading...</p>;
  return (<div>
    <h2>{poll.question}</h2>
    <ul>{poll.options.map(o=><li key={o.option}><input type="radio" name="vote" onChange={e=>setVote(e.target.value)} value={o.option}/> {o.option} ({o.votes})</li>)}</ul>
    <button onClick={handleVote}>Vote</button>
    <PollChart poll={poll}/>
  </div>);
}
