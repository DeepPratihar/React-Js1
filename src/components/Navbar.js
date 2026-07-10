import React from "react";
import {Bookmark }from 'lucide-react'
function Navbar(props) {
  return (
<>
  <div className="parent">
    <div className="card">
      <div className="top">
        <img src={props.image} alt={props.company} />

        <button>
          Save <Bookmark size={18} />
        </button>
      </div>

      <div className="center">
        <h6>
          {props.company}
          <span>{props.datePosted}</span>
        </h6>

        <h2>{props.post}</h2>

        <div className="tags">
          <h4>{props.tag1}</h4>
          <h4>{props.tag2}</h4>
        </div>
      </div>

      <div className="bottom">
        <h3>{props.cost}</h3>

        <p>{props.location}</p>

        <button>Apply Now</button>
      </div>
    </div>
  </div>
</>
  );
}

export default Navbar;
