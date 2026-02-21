import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import GreetingApp from './GreetingApp'
import WelcomeCard from './WelcomeCard'
import MarkCounter from './MarkCounter'
import SubjectCard from './SubjectCard'

function App() {
  const[mathMark,setMathMark]=useState(0);
  const[phyMark,setPhyMark]=useState(0);
  const[cheMark,setCheMark]=useState(0);
  
  const handleInputChange = (event,setter)=> {
	const mark = event.target.value;
    console.log(mark);
	setter(Number(mark));

  };
   
  

  return (
    <>
    <div> 
	<h1> MathsMark </h1>
	<input type = "number" value={mathMark} onChange={(e)=>handleInputChange(e,setMathMark)}/>
	<h1> Physics Mark </h1>
	<input type = "number" value={phyMark} onChange={(e)=>handleInputChange(e,setPhyMark)}/>
	<h1> Chemistry Mark </h1>
	<input type = "number" value={cheMark} onChange={(e)=>handleInputChange(e,setCheMark)}/>
	<SubjectCard subject="Maths" mark={mathMark}/>
		<SubjectCard subject="Physics" mark={phyMark}/>
			<SubjectCard subject="Chemistry" mark={cheMark}/>
	</div>
	
	 </>
  )
}


export default App
