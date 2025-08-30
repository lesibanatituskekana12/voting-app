import { Bar } from 'react-chartjs-2';
export default function PollChart({poll}) {
  const data = { labels: poll.options.map(o=>o.option), datasets:[{label:'# of Votes', data: poll.options.map(o=>o.votes), backgroundColor:'rgba(75,192,192,0.6)'}]};
  return <Bar data={data}/>;
}
