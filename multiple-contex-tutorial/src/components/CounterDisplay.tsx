'use client'
 import { useCounter } from "../contex/CounterContex"

 export default function CounterDisplay() {
    const { count } = useCounter()

    return (
        <h1 className="text-4x1 font-bold">
            Count: {count}
        </h1>
    )
 }