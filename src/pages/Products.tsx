import { useState, type Dispatch, type SetStateAction } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faSliders, faStar } from "@fortawesome/free-solid-svg-icons"
import { Link } from "react-router-dom"
import useCartQuantity from "../custom hook/useCartQuantity"
import type { CartType, productsType } from "../types/product"
import useAddToCart from "../custom hook/useAddToCart"
type ProductsProp = {
    products: productsType[],
    data: CartType[],
    setData: Dispatch<SetStateAction<CartType[]>>,
    search: string,
}

function Products(prop: ProductsProp) {
    const [category, setCategory] = useState("all")
    const [max, setMax] = useState<null | number>(null)
    const [min, setMin] = useState<null | number>(null)
    const [open, setOpen] = useState(false)
    const { decrease, increase } = useCartQuantity(prop.setData)
    const {addToCart} = useAddToCart(prop.setData)
    const filterList = prop.products.filter(function (ele) {
        const search = ele.title.toLowerCase().includes(prop.search.trim().toLowerCase())
        const categoryy = category === "all" || ele.category === category
        const maxx = max === null || ele.price <= max
        const minn = min === null || ele.price >= min
        return search && categoryy && maxx && minn
    })
    function render(ele: productsType) {
        const item = prop.data.find(el => el.id === ele.id)
        return (
            <div className="product" key={ele.id}>
                <Link to={`/product/${ele.id}`}>
                    <div className="img">
                        <img src={ele.image} alt= {ele.title} />
                    </div>
                    <div className="info">
                        <p className="title">{ele.title}</p>
                        <div className="rating">
                            <div>
                                <div className="star" style={{ width: `calc(${ele.rating.rate} * 100% / 5)` }}>
                                    <FontAwesomeIcon icon={faStar} />
                                    <FontAwesomeIcon icon={faStar} />
                                    <FontAwesomeIcon icon={faStar} />
                                    <FontAwesomeIcon icon={faStar} />
                                    <FontAwesomeIcon icon={faStar} />
                                </div>
                            </div>
                            <p className="rate">{ele.rating.rate}/5</p>
                        </div>
                        <p className="price">{ele.price}$</p>
                    </div>
                </Link>
                <div className={!item ? "add-button" : "add-button hidden"} onClick={() => addToCart(ele)}><p>add to cart</p></div>
                <div className={!item ? "repetition" : "repetition active"}>
                    <p className="click" onClick={() => item && decrease(item)}>-</p>
                    <p>{item ? item.repetition : 0}</p>
                    <p className="click" onClick={() => item && increase(item)}>+</p>
                </div>
            </div>
        )
    }
    let productsJsx = filterList.length > 0 ? filterList.map(render) : <p>No products found matching your criteria.</p>
    function clear() {
        setCategory("all")
        setMax(null)
        setMin(null)
    }
    return (
        <section className="products">
            <div className="container">
                <div className="top">
                    <h1 className="titel">products</h1>
                    <FontAwesomeIcon icon={faSliders} onClick={() => setOpen((prv) => !prv)} />
                </div>
                <div className={!open ? "filter" : "filter open"}>
                    <button className="clear" onClick={clear}>Clear all</button>
                    <div>
                        <label htmlFor="category">Choose a category:</label>
                        <select value={category} id="category" onChange={(e) => setCategory(e.target.value)}>
                            <option value="all">All</option>
                            <option value="men's clothing">men's clothing</option>
                            <option value="jewelery">jewelery</option>
                            <option value="women's clothing">women's clothing</option>
                            <option value="electronics">electronics</option>
                        </select>
                    </div>
                    <div className="price min">
                        <label htmlFor="min">min price</label>
                        <input value={min !== null ? min : ""} type="range" id="min" name="volume" min="0" max="1000" onChange={(e) => setMin(Number(e.target.value))} />
                        <p>{min === null ? "$" : `${min}$`}</p>
                    </div>
                    <div className="price max">
                        <label htmlFor="max">max price</label>
                        <input value={max !== null ? max : ""} type="range" id="max" name="volume" min="0" max="1000" onChange={(e) => setMax(Number(e.target.value))} />
                        <p>{max === null ? "$" : `${max}$`}</p>
                    </div>
                </div>
                <div className={prop.search.length > 0 && filterList.length === 0 ? "no-print" : "print"}>
                    {productsJsx}
                </div>
            </div>
        </section>
    )
}
export default Products