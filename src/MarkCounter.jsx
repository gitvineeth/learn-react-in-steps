import React, { useState } from 'react';

export default function MarkCounter() {
const[currentMark,setCurrentMark]=useState(0);
const markIncrementer = ()=>{
setCurrentMark(currentMark+10);
};
const markResetter = ()=>{
setCurrentMark(0);	
};
  
  return (
    <div>
      <p> {currentMark<35 ?`StudyHard current mark is ${currentMark}`:`you have passed current mark is ${currentMark}`} </p>
      <button onClick={markIncrementer}>Study hard</button>
	  <button onClick={markResetter}>Reset</button>
    </div>
  );
}

