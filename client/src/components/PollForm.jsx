import { useState } from 'react';
import API from '../utils/api';
export default function PollForm({ onPollCreated }) {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['','']);
  const handleAddOption = () => setOptions([...options,'']);
  const handleChange = (i,v) => { const newOpts = [...options]; newOpts[i]=v; setOptions(newOpts); };
  const handleSubmit = async e => { e.preventDefault(); const res = await API.post('/polls',{question,options}); alert('Share this link: '+res.data.shareUrl); onPollCreated(); };
  return (<form onSubmit={handleSubmit}>
    <input value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Question" required />
    {options.map((opt,i)=><input key={i} value={opt} onChange={e=>handleChange(i,e.target.value)} placeholder={} required />)}
    <button type="button" onClick={handleAddOption}>Add Option</button>
    <button type="submit">Create Poll</button>
  </form>);
}
