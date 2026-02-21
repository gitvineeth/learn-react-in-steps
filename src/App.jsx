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
 
   const[phyMark,setPhyMark]=useState(0);
 
   const[cheMark,setCheMark]=useState(0);
   const updateData = (value,setValue,increment)=> {
	 setValue(value+increment);  
   };
  

  return (
    <>
     <GreetingApp/>
	 <WelcomeCard/>
	 <MarkCounter/>
	 <button onClick={()=>updateData(mathMark,setMathMark,2)}>improve MAth mark </button>
	 	 <button onClick={()=>updateData(phyMark,setPhyMark,5)}>improve Physics mark </button>
		 	 <button onClick={()=>updateData(cheMark,setCheMark,10)}>improve Chemistry mark </button>
	 <SubjectCard subject="maths" mark={mathMark}/>
	 <SubjectCard subject="chemistry" mark={cheMark}/>
	 <SubjectCard subject="physics" mark={phyMark}/>
	 
	 <h1> total percentage = {((mathMark+phyMark+cheMark)*0.33).toFixed(3)} </h1>
	 <h1> Result: {(mathMark>35&&phyMark>35&&cheMark>35)?`Qualified`:`Failed`} </h1>
	 </>
  )
}


export default App
