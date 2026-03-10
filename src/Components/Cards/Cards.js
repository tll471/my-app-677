import React from "react";
import './Cards.css'

function Card1(props)
{
  const style2 =
  {
    backgroundColor: "green", //dddddddddddddd
  }
  return(
     <div className="Main_Card">
        <div className="topic" style={style2}>{props.title}</div>
        <div className="price">{props.price}</div>
        <div className="menu">
          <div className="menu1">{props.true}  Sample Text Here</div>
          <div className="menu1">{props.false}  Other Text Here</div>
          <div className="menu1">{props.true}  Text Space Goes Here</div>
          <div className="menu1">{props.false}  Description Space</div>
        </div>
        <div className="last" style={style2}>{props.text}</div>
    </div>
  )
}


export function Card()
{
  return(
    <main>
        <div className="cards">
          <Card1 title="Basic" price = "$2.99" color="green" true="✔" false="❌" text="SELECT PACKAGE"></Card1>
          <Card1 title="Standart" price = "$5.99" color="yellow" true="✔" false="❌" text="SELECT PACKAGE"></Card1>
          <Card1 title="Premium" price = "$0.99" color="blue"true="✔" false="❌" text="SELECT PACKAGE"></Card1>
        </div>
    
    </main>
  ) 
}
