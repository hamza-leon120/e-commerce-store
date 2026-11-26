import { faCartShopping } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useEffect, useState, type Dispatch, type SetStateAction } from "react"
import { useNavigate } from "react-router-dom"
type headrProp = {
    search: string,
    setSearsh: Dispatch<SetStateAction<string>>,
    cartCount: number
}
function Header(prop: headrProp) {
    const nav = useNavigate()
    const [isSticky,setIsSticky] = useState(false)
    const numberJsx = prop.cartCount > 0 ? <li className="number">{prop.cartCount}</li> : null
    useEffect(function(){
        function scrolll(){
            if(window.scrollY >= 187){
                setIsSticky(true)
            }else {
                setIsSticky(false)
            }
        }
        window.addEventListener("scroll",scrolll)
        return () => window.removeEventListener("scroll",scrolll)
    },[])
    return (
        <header className= {isSticky ? "sticky" : ""}>
            <div className="container">
                <h1 onClick={function () { nav('/') }}>e-commerce</h1>
                <input value={prop.search} onChange = {(e) => prop.setSearsh(e.target.value)} type="text" placeholder="search for prodcurs" />
                <ul>
                    <li onClick={function () { nav('/') }}>products</li>
                    <li onClick={function () { nav('cart') }}><FontAwesomeIcon icon={faCartShopping} /></li>
                    {numberJsx}
                </ul>
            </div>
        </header>
    )
}
export default Header