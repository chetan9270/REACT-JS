import React from "react";


const Card = (props) => {
  return (
    <div className="card">
      <img className="card-image" src={props.photo} alt="" />

      <div className="card-info">
        <h2 className="card-name">{props.name}</h2>
        <p className="card-age">Age: {props.age}</p>
        <p className="card-date">Posted on: {props.postedDate}</p>
      </div>
    </div>
  );
};

export default Card;
