import React from 'react'

export default function Cars({car}) {
  
  return (
    <div key={car.id} className={`bg-amber-100 rounded-sm w-full h-20 flex flex-col justify-around items-center mb-2 ${car.isPaid? "bg-green-600":(car.inParkinglot?"bg-red-600":"bg-gray-600")}`}>
      <div>{car.licencePlate}</div>
      <div></div>
    </div>
  )
}
