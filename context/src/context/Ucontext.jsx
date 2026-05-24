import { createContext, useEffect, useState } from "react"
import axios from "axios"

export const AppContext = createContext()
export const AppProvider = ({ children }) => {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem("cartItems")) || []
  )

  const fetchProducts = async () => {
       try {
      setLoading(true)
      const response = await axios.get("https://fakestoreapi.com/products")
      setProducts(response.data)
      setLoading(false)
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  const toggleCart = (item) => {
    const exist = cartItems.find((cartItem) => cartItem.id === item.id)

    if (exist) {
      const updated = cartItems.filter((cartItem) => cartItem.id !== item.id)
      setCartItems(updated)
    } else {
      setCartItems([...cartItems, item])
    }
  }

  const removeItem = (id) => {
    const updated = cartItems.filter((item) => item.id !== id)
    setCartItems(updated)
  }

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0)

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems))
  }, [cartItems])

  return (
    <AppContext.Provider
      value={{
        products,
        loading,
        error,
        fetchProducts,
        cartItems,
        toggleCart,
        removeItem,
        totalPrice
      }}
    >
      {children}
    </AppContext.Provider>
  )
}
export default AppProvider