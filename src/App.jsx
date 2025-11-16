import React from 'react'
import { ParkLotProvider } from './contexts';
import './App.css'
import CarAdder from './component/CarAdder';
import Car from './component/Car'

function App() {

  return (
    <div className='w-full'>
    <ParkLotProvider>
      <CarAdder />
      <Car/>
    </ParkLotProvider>
    </div>
  )
}

export default App;
