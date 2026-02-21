import React, { useState } from 'react';

function GreetingApp() {
  // We still use the useState hook to manage the data
  const [name, setName] = useState('');
  const [displayName, setDisplayName] = useState('');

  
  
  // Using the function keyword instead of an arrow function
  function handleSubmit(event) {
	  event.preventDefault();
	  console.log("hello");
    console.log(event);
  }

  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif' }}>
      <h2>Enter Your Name</h2>
      
      <form onSubmit={handleSubmit}>
        <input 
          type="text"
		  name="username"
          value={name} 
          onChange={function(e) { setName(e.target.value); }}
          placeholder="e.g. Alice"
          style={{ padding: '10px', fontSize: '16px' }}
        />
        
        <button type="submit" style={{ padding: '10px 20px', marginLeft: '10px' }}>
          Greet Me
        </button>
      </form>

      
    </div>
  );
}

export default GreetingApp;