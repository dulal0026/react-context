"use client"

import { createContext,
    useContext,
    //useState,
    ReactNode,
    useReducer
 } from "react";

 import { counterReducer } from "@/reducers/counterReducer";

 interface CounterContexType {
    count: number
    increment: () => void
    decrement: () => void
    reset: () => void
 }

 const CounterContex = 
 createContext<CounterContexType | undefined>(
    undefined
)


export function CounterProvider({
    children
}:{
    children: ReactNode
}) {
    
   // const [count, setCount] = useState(0)

   const [count, dispatch] = useReducer(
    counterReducer,
    0
   )

    const increment = () => {
       // setCount((previous) => previous + 1)
       dispatch({type: "INCREMENT"})
    }

    const decrement = () => {
       // setCount((previous) => previous -1)

       dispatch({type: "DECREMENT"})
    }   

    const reset = () => {
        //setCount(0)
        dispatch({type: "RESET"})
    }
    

    return (
        <CounterContex.Provider
        value={{
             count,
            increment, 
            decrement,
            reset
        }
        }>
            {children}
        </CounterContex.Provider>
    )
}


export function useCounter() {
    const contex = useContext(CounterContex)

    if (contex == undefined) {
        throw new Error("useCounter must be within CounterProvider.")
    }
    return contex
}


