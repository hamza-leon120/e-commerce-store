import type { Dispatch, SetStateAction } from "react"
import type { CartType } from "../types/product"

function useCartQuantity(setCart: Dispatch<SetStateAction<CartType[]>>) {
    function decrease(products : CartType) {
        if (products.repetition > 1) {
            setCart(function (prv) {
                return [...prv].map((elee) => elee.id === products.id ? { ...elee, repetition: elee.repetition - 1 } : elee)
            })
        } else if (products.repetition <= 1) {
            setCart(function (prv) {
                return [...prv].filter((elee) => elee.id !== products.id)
            })

        }
    }
    function increase(products :  CartType) {
        setCart(function (prv) {
            return [...prv].map((elee) => elee.id === products.id ? { ...elee, repetition: elee.repetition + 1 } : elee)
        })
    }
    return { decrease , increase }
}

export default useCartQuantity