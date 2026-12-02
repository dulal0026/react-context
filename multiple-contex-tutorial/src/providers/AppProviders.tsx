"use client"

import type { ReactNode } from "react"

import { ThemeProvider } from "@/contex/ThemeContext"
import { AuthProvider } from "@/contex/AuthContex"
import { CartProvider } from "@/contex/CartContext"
import { CounterProvider } from "@/contex/CounterContex"
import { ProductProvider } from "@/contex/ProductContext"   


interface AppProvidersProps {
    children: ReactNode
}

export default function AppProviders({
    children
}: AppProvidersProps) {

    return (
        <ThemeProvider>
            <AuthProvider>
              <ProductProvider>
                  <CartProvider>
                    <CounterProvider>
                        {children}
                    </CounterProvider>
                </CartProvider>
              </ProductProvider>
            </AuthProvider>
        </ThemeProvider>
    )

}