import { Link } from 'react-router-dom';
export default function PollList({ polls }) {
  return (<ul>{polls.map(p=><li key={p._id}><Link to={`/poll/${p.shareId}`}>{p.question}</Link></li>)}</ul>);
}
