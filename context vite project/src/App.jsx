import { useState } from 'react'
import './App.css'
import React from 'react';
import Family from './prop-dril/Family';
import { FamilyContext } from './prop-dril/FamilyContext';

function App() {
  // const [count, setCount] = useState(0)
  const familyMessage = {
    familyName: 'BloodLines'
  }

  return (
    <>
      <FamilyContext.Provider value={familyMessage}>
        <Family />
      </FamilyContext.Provider>

    </>
  )
}

export default App;
