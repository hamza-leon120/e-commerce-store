import { useParams } from "react-router-dom"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faStar } from "@fortawesome/free-regular-svg-icons"
import useCartQuantity from "../custom hook/useCartQuantity"
import type { Dispatch, SetStateAction } from "react"
import type { CartType, productsType } from "../types/product"
import useAddToCart from "../custom hook/useAddToCart"
type ProductProp = {
    products: productsType[],
    data: CartType[],
    setData: Dispatch<SetStateAction<CartType[]>>,

}
function Product(prop: ProductProp) {
    const productId = useParams().id
    const { decrease, increase } = useCartQuantity(prop.setData)
    const productJsx = prop.products.find(function (e) {
        return e.id.toString() === productId
    })
    const {addToCart} = useAddToCart(prop.setData)
    const item = productJsx && prop.data.find(el => el.id === productJsx.id)
    return (
        <section className="product-info">
            <div className="container">
                <h1>product</h1>
                {productJsx === undefined ? <div className="wrong-url"><h1>We couldn't find that product.</h1></div>  : (
                    <div className="print">
                        <div className="img">
                            <img src={productJsx.image} alt={productJsx.title} />
                        </div>
                        <div className="info">
                            <p className="titel">{productJsx.title}</p>
                            <p className="category">{productJsx.category}</p>
                            <div className="rating">
                                <div className="starts" style={{ width: `calc(${productJsx.rating.rate} * 100px / 5)` }}>
                                    <FontAwesomeIcon icon={faStar} />
                                    <FontAwesomeIcon icon={faStar} />
                                    <FontAwesomeIcon icon={faStar} />
                                    <FontAwesomeIcon icon={faStar} />
                                    <FontAwesomeIcon icon={faStar} />
                                </div>
                                <p className="rate">{productJsx.rating.rate}/5</p>
                            </div>
                            <p className="price">{productJsx.price}$</p>
                            <p className="description">{productJsx.description}</p>
                            <hr />
                            <div className={!item ? "add-button" : "add-button hidden"} onClick={() => (addToCart(productJsx))}>
                                <p>Add to Cart</p>
                            </div>
                            <div className={!item ? "repetition" : "repetition active"}>
                                <p className="click" onClick={() => item && decrease(item)}>-</p>
                                <p>{item ? item.repetition : 0}</p>
                                <p className="click" onClick={() => item && increase(item)}>+</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    )
}

export default Product