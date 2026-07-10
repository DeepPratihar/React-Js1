import React from "react";
import Navbar from "./components/Navbar";

import User from './components/User'

function App() {
const jobOpenings = [
  {
    brandLogo: "data:image/png;base64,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",
    name: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$42/hr",
    location: "Bengaluru, India",
  },
  {
    brandLogo: "data:image/png;base64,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",
    name: "Apple",
    datePosted: "2 weeks ago",
    post: "iOS Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$58/hr",
    location: "Hyderabad, India",
  },
  {
    brandLogo: "data:image/png;base64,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",
    name: "Meta",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$65/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJW-Kq9gfty56z8kGjFSbD8c4qkG3HmSul4stGRc3jig&s=10",
    name: "Amazon",
    datePosted: "3 days ago",
    post: "Full Stack Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$40/hr",
    location: "Chennai, India",
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRikGFJR-a0827PjlHAYz5Afmo_7FYLw2JY-2w07VfIYA&s=10",
    name: "Microsoft",
    datePosted: "10 days ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$62/hr",
    location: "Noida, India",
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTluh0zSa3EAAkP1U7u2L_Ah9CZqMOlpnd7PtEnhaNoOg&s=10",
    name: "Netflix",
    datePosted: "4 weeks ago",
    post: "UI Engineer",
    tag1: "Contract",
    tag2: "Mid Level",
    pay: "$55/hr",
    location: "Remote",
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSodNTPQrBw6frG0BPXUrOee81xMdSiz4NN2PnUrEsjcg&s=10",
    name: "NVIDIA",
    datePosted: "6 days ago",
    post: "AI Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$72/hr",
    location: "Pune, India",
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVhxIOBdwbEGXJ4d1Vp-TNJu_0_s7ur-TqW553Idjlxw&s=10",
    name: "Adobe",
    datePosted: "8 weeks ago",
    post: "React UI Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$38/hr",
    location: "Noida, India",
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvUKjFWDizIcm5drqniSODQ5YgztVV0sfUKv6H9tgjyA&s=10",
    name: "Uber",
    datePosted: "12 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$54/hr",
    location: "Bengaluru, India",
  },
  {
    brandLogo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaEifGC0ccN8OIrNieADdKrYbPk0N91HQb2N8jx5eyWQ&s=10",
    name: "OpenAI",
    datePosted: "3 weeks ago",
    post: "Frontend Engineer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$85/hr",
    location: "San Francisco, USA",
  },
];

  return (
    <>


{jobOpenings.map(function(elm,idx){
  console.log(idx);
 
  return <div key={idx}>
  <Navbar company={elm.name} post={elm.post} cost={elm.pay} tag1={elm.tag1} tag2={elm.tag2} date={elm.datePosted} location={elm.location} image={elm.brandLogo}/>
 </div> 
  
})}

    </>
  );
}

export default App;
