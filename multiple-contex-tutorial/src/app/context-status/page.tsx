"use client";

import { useTheme } from "@/contex/ThemeContext";
import { useAuth } from "@/contex/AuthContex";
import { useProducts } from "@/contex/ProductContext";
import { useCart } from "@/contex/CartContext";
import { useCounter } from "@/contex/CounterContex";

export default function ContextStatusPage() {
  // Theme Context
  const {
    theme,
    toggleTheme,
  } = useTheme();

  // Auth Context
  const {
    user,
    isAuthenticated,
    isLoading: authLoading,
    isSubmitting: authSubmitting,
    error: authError,
    refreshUser,
  } = useAuth();

  // Product Context
  const {
    products,
    isLoading: productLoading,
    error: productError,
  } = useProducts();

  // Cart Context
  const {
    items,
    totalQuantity,
    totalPrice,
    isLoading: cartLoading,
    isUpdating: cartUpdating,
    error: cartError,
    refreshCart,
    clearCart,
  } = useCart();

  // Counter Context
  const {
    count,
    increment,
    decrement,
    reset,
  } = useCounter();

  const cardClass =
    "space-y-3 rounded-xl border p-5 " +
    "bg-white dark:bg-gray-900";

  const buttonClass =
    "rounded bg-blue-600 px-4 py-2 " +
    "text-white disabled:opacity-50";

  return (
    <main className="space-y-6 p-6">

      <h1 className="text-3xl font-bold">
        Context Status Dashboard
      </h1>

      <p className="text-gray-500">
        Monitor all application Context states.
      </p>

      <div className="grid gap-4 md:grid-cols-2">

        {/* Theme Context */}

        <section className={cardClass}>

          <h2 className="text-xl font-bold">
            Theme Context
          </h2>

          <p>Theme: {theme}</p>

          <p>Storage: localStorage</p>

          <button
            onClick={toggleTheme}
            className={buttonClass}
          >
            Toggle Theme
          </button>

        </section>

        {/* Auth Context */}

        <section className={cardClass}>

          <h2 className="text-xl font-bold">
            Auth Context
          </h2>

          <p>
            Authenticated: {String(isAuthenticated)}
          </p>

          <p>User: {user?.name ?? "Guest"}</p>

          <p>Role: {user?.role ?? "None"}</p>

          <p>Loading: {String(authLoading)}</p>

          <p>
            Submitting: {String(authSubmitting)}
          </p>

          <p>Error: {authError ?? "None"}</p>

          <button
            onClick={() => void refreshUser()}
            disabled={authLoading || authSubmitting}
            className={buttonClass}
          >
            Refresh User
          </button>

        </section>

        {/* Product Context */}

        <section className={cardClass}>

          <h2 className="text-xl font-bold">
            Product Context
          </h2>

          <p>Products: {products.length}</p>

          <p>Loading: {String(productLoading)}</p>

          <p>Error: {productError ?? "None"}</p>

          <p>Source: Backend API</p>

        </section>

        {/* Cart Context */}

        <section className={cardClass}>

          <h2 className="text-xl font-bold">
            Cart Context
          </h2>

          <p>
            Source: {
              isAuthenticated
                ? "Backend API"
                : "localStorage"
            }
          </p>

          <p>Unique Items: {items.length}</p>

          <p>Total Quantity: {totalQuantity}</p>

          <p>Total Price: ৳{totalPrice}</p>

          <p>Loading: {String(cartLoading)}</p>

          <p>Updating: {String(cartUpdating)}</p>

          <p>Error: {cartError ?? "None"}</p>

          <div className="flex flex-wrap gap-3">

            {isAuthenticated && (
              <button
                onClick={() => void refreshCart()}
                disabled={cartLoading || cartUpdating}
                className={buttonClass}
              >
                Refresh Cart
              </button>
            )}

            <button
              onClick={() => void clearCart()}
              disabled={cartLoading || cartUpdating}
              className="rounded bg-red-600 px-4
                         py-2 text-white
                         disabled:opacity-50"
            >
              Clear Cart
            </button>

          </div>

        </section>

        {/* Counter Context */}

        <section className={cardClass}>

          <h2 className="text-xl font-bold">
            Counter Context
          </h2>

          <p className="text-3xl font-bold">
            {count}
          </p>

          <div className="flex gap-3">

            <button
              onClick={increment}
              className={buttonClass}
            >
              +1
            </button>

            <button
              onClick={decrement}
              className={buttonClass}
            >
              -1
            </button>

            <button
              onClick={reset}
              className={buttonClass}
            >
              Reset
            </button>

          </div>

        </section>

      </div>

    </main>
  );
}