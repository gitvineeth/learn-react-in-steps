import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import GreetingApp from './GreetingApp'
import WelcomeCard from './WelcomeCard'
import MarkCounter from './MarkCounter'
import SubjectCard from './SubjectCard'

function App() {
  const [count, setCount] = useState(0);
  const[mathMark,setMathMark]=useState(0);
  const updateMathMark = ()=>{
	  setMathMark(mathMark+1);
  };
   const[phyMark,setPhyMark]=useState(0);
  const updatePhyMark = ()=>{
	  setPhyMark(phyMark+1);
  };
   const[cheMark,setCheMark]=useState(0);
  const updateCheMark = ()=>{
	  setCheMark(cheMark+1);
  };

  return (
    <>
     <GreetingApp/>
	 <WelcomeCard/>
	 <MarkCounter/>
	 <button onClick={updateMathMark}>improve MAth mark </button>
	 	 <button onClick={updatePhyMark}>improve Physics mark </button>
		 	 <button onClick={updateCheMark}>improve Chemistry mark </button>
	 <SubjectCard subject="maths" mark={mathMark}/>
	 <SubjectCard subject="chemistry" mark={cheMark}/>
	 <SubjectCard subject="physics" mark={phyMark}/>
	 
	 <h1> total percentage = {((mathMark+phyMark+cheMark)*0.33)} </h1>
	 <h1> Result: {(mathMark>35&&phyMark>35&&cheMark>35)?`Qualified`:`Failed`} </h1>
	 </>
  )
}

export default App
