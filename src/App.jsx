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
  Chemistry:0
  }
  );
  
  
  const handleInputChange = (event,key)=> {
	  const updatedMark  =Number(event.target.value);
	console.log(key+": "+updatedMark);
	setMark({...mark,[key]:updatedMark});

  };
   
  

  return (
    <>
    <div> 
	<h1> MathsMark </h1>
    <input type="number" value={mark.math==0?" ":mark.math} onChange={(event)=>handleInputChange(event,'math')} />
    <h1> Physics Mark </h1>
    <input type="number" value={mark.physics==0?" ":mark.physics} onChange={(event)=>handleInputChange(event,'physics')} />


	</div>
	
	 </>
  )
}


export default App
