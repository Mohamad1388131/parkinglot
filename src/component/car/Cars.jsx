import React from "react";

export default function Cars({ car, onRemove, onLeave, onPay }) {
  return (
    <div
      key={car.id}
      className={`bg-amber-100 rounded-sm w-full h-32 flex flex-col justify-around items-center mb-2 ${
        car.isPaid
          ? "bg-green-300"
          : car.inParkinglot
          ? "bg-red-300"
          : "bg-gray-300"
      }`}
    >
      <div className="flex justify-around items-center w-full">
        <div
          className={`font-bold text-xl ${
            car.isPaid
              ? "text-black"
              : car.inParkinglot
              ? "bg-red-300"
              : "text-black"
          }`}
        >
          {car.licencePlate}
        </div>
        <button
          className={`text-white bg-red-600 p-1 cursor-pointer shadow shadow-black hover:bg-red-300 hover:text-black linear duration-150 ease-in hover:shadow-none rounded-sm`}
          onClick={() => onRemove(car.id)}
        >
          Remove car
        </button>
      </div>
      <div className="flex justify-around items-center w-full">
        <div
          className={`${
            car.isPaid
              ? "text-black"
              : car.inParkinglot
              ? "bg-red-300"
              : "text-black"
          }`}
        >
          leave time:{car.leaveTime}
        </div>
        <button
          className={`text-white bg-gray-600 p-1 cursor-pointer shadow shadow-black hover:bg-gray-300 hover:text-black linear duration-150 ease-in hover:shadow-none rounded-sm ${
            car.inParkinglot ? "inline-block" : "hidden"
          }`}
          onClick={() => onLeave(car.id)}
        >
          car leaves
        </button>
        <div
          className={`${
            car.isPaid
              ? "text-black"
              : car.inParkinglot
              ? "bg-red-300"
              : "text-black"
          }`}
        >
          enter time:{car.enterTime}
        </div>
      </div>
      <div className="flex justify-around items-center w-full">
        <div
          className={`font-bold ${
            car.isPaid
              ? "text-black"
              : car.inParkinglot
              ? "bg-red-300"
              : "text-black"
          } ${car.inParkinglot ? "hidden" : "inline-block" }`}
        >
          {car.isPaid ? "paid" : "cost"}:{(car.leaveTime - car.enterTime) * 100}
        </div>
        <button
          className={`text-white bg-green-600 p-1 cursor-pointer shadow shadow-black hover:bg-green-300 hover:text-black linear duration-150 ease-in hover:shadow-none rounded-sm ${
            car.isPaid ? "hidden" : "inline-block"
          }`}
          onClick={() => onPay(car.id)}
        >
          pay
        </button>
      </div>
    </div>
  );
}
