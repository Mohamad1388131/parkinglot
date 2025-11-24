import React, { useContext, useEffect } from 'react'
import Cars from './car/Cars'
import { ParkLotContext } from '../contexts'

export default function Car() {
  const {cars,removeCar,carLeaving,costPaid} = useContext(ParkLotContext)
  
  return (
    <div className='flex flex-col justify-between items-center p-0.5'>
     {cars.map((car)=><Cars car={car} onRemove={removeCar} onLeave={carLeaving} onPay={costPaid}/>)}  
    </div>
  )
}
