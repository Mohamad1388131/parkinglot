import { createContext, useEffect, useState } from "react"
import {nanoid} from "nanoid"
export const ParkLotContext = createContext();

export const ParkLotProvider = ({ children }) => {
  const [cars, setCars] = useState(() => {
    const saved = localStorage.getItem("Car");
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
    localStorage.setItem("cars", JSON.stringify(cars));
  }, [cars]);

  const addCars = (text) => {
    setCars(prev => [
      ...prev,
      {
        id: nanoid(),
        licencePlate: text,
        inParkinglot: true,
        enterTime: Date.now(),
        leaveTime: inParkinglot ? 0 : Date.now(),
        cast: inParkinglot ? 0 : leaveTime - enterTime
      },
    ]);
  };
  const removeCar = (id) => {
    setCars(prev => prev.filter(car=>car.id !== id))
  };
  const carLeaving = (id) =>{
    setCars(prev=>prev.map(car => car.id === id?{...car,inParkinglot:!car.inParkinglot}:car))
  };
  return(
    <ParkLotContext.Provider value={{cars,addCars,removeCar,carLeaving}}>
    {children}
    </ParkLotContext.Provider>
  )

};
