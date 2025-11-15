import { useState } from 'react'
import './App.css'
import CarAdder from './component/CarAdder';
import Car from './component/Car'

function App() {
    const [car, setCar] = useState([])
    function  settingCar(){
      const newCar={
        
        inParkinglot:true,
        enterTime: Date.now(),
        leaveTime: inParkinglot ? 0 : Date.now(),

      }
    }

  return (
    <>
      <CarAdder addCar={settingCar()}/>
      <Car/>
    </>
  )
}

export default App;
