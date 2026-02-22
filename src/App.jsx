import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import GreetingApp from './GreetingApp'
import WelcomeCard from './WelcomeCard'
import MarkCounter from './MarkCounter'
import SubjectCard from './SubjectCard'

function App() {
  const[mark,setMark] = useState({
  math:0,
  physics:0,
  chemistry:0
  }
  );
  
  
  const handleInputChange = (event, key) => {
  const value = event.target.value;

  // Allow empty input if needed
  if (value === "") {
    setMark(prev => ({
      ...prev,
      [key]: ""
    }));
    return;
  }

  const updatedMark = Number(value);

  // Update only if number is between 0 and 100
  if (!isNaN(updatedMark) && updatedMark >= 0 && updatedMark <= 100) {
    console.log(key + ": " + updatedMark);

    setMark(prev => ({
      ...prev,
      [key]: updatedMark
    }));
  }
};
  const average = (1/3*(mark.math+mark.physics+mark.chemistry)).toFixed(3)||0;
  	
  
   
  

  return (
    <>
    <div> 
	<h1> MathsMark </h1>
    <input type="number" value={mark.math==0?"":mark.math} onChange={(event)=>handleInputChange(event,'math')} min="0" max="100"
style={{ border: mark.math < 35 ? '2px solid red' : '1px solid #ccc' }}
	/>
    <h1> Physics Mark </h1>
    <input type="number" value={mark.physics==0?"":mark.physics} onChange={(event)=>handleInputChange(event,'physics')} min="0" max="100"
style={{ border: mark.physics < 35 ? '2px solid red' : '1px solid #ccc' }}
	/>
	   <h1> Chemistry Mark </h1>
    <input type="number" value={mark.chemistry==0?"":mark.chemistry} onChange={(event)=>handleInputChange(event,'chemistry')} min="0" max="100"
style={{ border: mark.chemistry < 35 ? '2px solid red' : '1px solid #ccc' }}
	/>
	
	<p style={{ color: average < 35 && average > 0 ? 'red' : 'black' }}> average {average} </p>
	
	
	
	


	</div>
	
	 </>
  )
}


export default App
