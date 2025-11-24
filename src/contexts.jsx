import { createContext, useEffect, useState } from "react"
import {nanoid} from "nanoid"
export const ParkLotContext = createContext();

export const ParkLotProvider = ({ children }) => {
  const [cars, setCars] = useState(() => {
    const saved = localStorage.getItem("cars");
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
    localStorage.setItem("cars", JSON.stringify(cars));
  }, [cars]);
  const addCars = (text) => {
    const enterTime = Date.now();
    const leaveTime = 0;
    setCars(prev => [
      ...prev,
      {
        id: nanoid(),
        licencePlate: text,
        inParkinglot: true,
        enterTime,
        leaveTime,
        isPaid:false
      }
    ]);
  };
  const removeCar = (id) => {
    setCars(prev => prev.filter(car=>car.id !== id))
  };
  const carLeaving = (id) =>{
    setCars(prev=>prev.map(car => car.id === id?{...car,inParkinglot:false,leaveTime:Date.now()}:car))
  };
  const costPaid = (id) =>{
    setCars(prev=>prev.map(car => car.id === id?{...car,isPaid:true}:car))
  };
  return(
    <ParkLotContext.Provider value={{cars,addCars,removeCar,carLeaving,costPaid}}>
    {children}
    </ParkLotContext.Provider>
  )

};
