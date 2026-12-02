"use client"

import { useCounter } from "../contex/CounterContex"

export default function CounterButtons() {
  
  const {
    increment,
    decrement,
    reset
  } = useCounter()

  return (
    <div className="flex gap-4">
      <button 
      onClick={increment}
      className="bg-green-600 text-white px-4 py-2 rounded">
        Increment
      </button>

      <button 
      onClick={decrement}
      className="bg-red-600 text-white px-4 py-2 rounded">
        Decrement
      </button>

      <button
      onClick={reset}
      className="bg-gray-600 text-white px-4 py-2 rounded">
        Reset 
      </button>

    </div>
  )
}