// import React from 'react'
import Grandson from './Grandson'
import Granddaughter from './Granddaughter'
import { FamilyContext } from './FamilyContext';
import { useContext } from 'react';

const Child=()=> {
    const message = useContext(FamilyContext)
  return (
    <div className='children'>
        <h1>Child {message.familyName}</h1>
        <Grandson />
        <Granddaughter />
    </div>
  )
}

export default Child;