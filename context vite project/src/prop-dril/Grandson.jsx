import React from 'react'
import { FamilyContext } from './FamilyContext';
import { useContext } from 'react';
const Grandson=()=> {
    const message = useContext(FamilyContext)
  return (
    <div className='gson'>
        <h3>Grandson {message.familyName}</h3>
    </div>
  )
}

export default Grandson;