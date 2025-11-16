import { useContext, useState } from "react";
import { ParkLotContext } from "../contexts";

export default function CarAdder() {
  const { addCars } = useContext(ParkLotContext);
  const [licencePlate, setLicencePlate] = useState("");
  function addingCarLicensePlate(text){
    addCars(text)
    setLicencePlate("")
  }
  return (
    <div className="w-full flex justify-around items-center h-16 bg-red-200">
      <input
        className="text-black bg-white outline-0 text-2xl shadow shadow-black p-1"
        type="text"
        value={licencePlate}
        onChange={(e) => setLicencePlate(e.target.value)}
        placeholder="Add car.."
        name="licencePlate"
        id=""
        autoFocus
      />
      <button
        className="text-white bg-red-600 p-1 cursor-pointer shadow shadow-black hover:bg-red-200 hover:text-black linear duration-150 ease-in hover:shadow-none"
        onClick={() => addingCarLicensePlate(licencePlate)}
      >
        Add car
      </button>
    </div>
  );
}
