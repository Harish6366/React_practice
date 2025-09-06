import React from 'react'
import { FamilyContext } from './FamilyContext';
import { useContext } from 'react';

const Granddaughter=()=> {
    const message = useContext(FamilyContext)
  return (
    <div className='gdaughter'>
      <h3>Granddaughter {message.familyName}</h3>
    </div>
  );
}


export default Granddaughter;