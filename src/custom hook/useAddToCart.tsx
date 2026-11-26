import type { Dispatch, SetStateAction } from "react";
import type { CartType, productsType } from "../types/product";

function useAddToCart(setProducts : Dispatch<SetStateAction<CartType[]>>) {
    function addToCart(product: productsType) {
        setProducts(function(prev){
                const exists = prev.some((el) => el.id === product.id)
                if (exists){
                    return prev.map((el) =>
                        el.id === product.id ? { ...el, repetition: el.repetition + 1 } : el
                    )
                }
                return [...prev, { ...product, repetition: 1 }];
        })
    }
    return {addToCart}
}

export default useAddToCart