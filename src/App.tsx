import { useEffect, useState } from "react"
import "./scss/style.css"
import Header from "./component/Header"
import { Route, Routes } from "react-router-dom"
import Products from "./pages/Products"
import Cart from "./pages/Cart"
import Product from "./component/Product"
import type { CartType, productsType } from "./types/product"

function App() {
  const [cart, setCart] = useState<CartType[]>([])
  const [products, setProducts] = useState<productsType[]>([])
  const [pending, setPending] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const [search, setSearsh] = useState("")
  const cartCount = cart.reduce(
    (total, item) => total + item.repetition,
    0
  );
  useEffect(function () {
    fetch("https://fakestoreapi.com/products")
      .then(function (response) {
        if (!response.ok) {
          throw new Error(`HTTP erroe : ${response.status}`)
        }
        return response
      })
      .then(function (e) { return e.json() })
      .then(function (e: productsType[]) { return setProducts(e) })
      .catch(function (err: unknown) {
        if (err instanceof Error) {
          setError(err)
        } else {
          setError(new Error("Something went wrong"))
        }
      })
      .finally(function () {
        setPending(false)
      })
  }, [])
  if (pending) {
    return (
      <section className="pending">
        <p>hold on a bit ...</p>
      </section>
    )
  }
  if (error !== null) {
    return (
      <section className="pending">
        <p>{error.message}</p>
      </section>
    )
  }
  return (
    <>
      <Header cartCount= {cartCount} search={search} setSearsh={setSearsh}/>
      <Routes>
        <Route path="/" element={<Products products={products} data={cart} setData={setCart} search={search} />} />
        <Route path="cart" element={<Cart data={cart} setData={setCart} />} />
        <Route path="product/:id" element={<Product products={products} data={cart} setData={setCart}/>} />
      </Routes>
    </>
  )
}

export default App
