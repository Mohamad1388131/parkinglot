import { useState } from 'react'
import { ParkLotProvider } from './contexts';
import './App.css'
import CarAdder from './component/CarAdder';
import Car from './component/Car'

function App() {

  return (
    <ParkLotProvider>
      <CarAdder />
      <Car/>
    </ParkLotProvider>
  )
}

export default App;
