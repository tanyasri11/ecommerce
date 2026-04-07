import React, { useContext, useState } from 'react'
import "./Navbar.css"
import logo from "../../assets/logo.webp"
import cart_icon from "../../assets/cart_icon.png"
import { Link } from 'react-router-dom'
import { ShopContext } from '../../context/ShopContext'

const Navbar = () => {

  const [menu, setMenu] = useState("home")
  const [open, setOpen] = useState(false)
  const {getTotalCartItems}=useContext(ShopContext)

  return (
    <div className='navbar'>

      <div className="nav-logo">
        <img src={logo} alt="" height="50px" />
        <p>Shopify</p>
      </div>

      
      <div className="hamburger" onClick={() => setOpen(!open)}>
        ☰
      </div>

      
      <ul className={`nav-menu ${open ? "active" : ""}`}>
        
        <li onClick={() => { setMenu("home"); setOpen(false) }}>
          <Link to="/" style={{ textDecoration: 'none', color: '#57665b' }}>Home</Link>
          {menu === "home" && <hr />}
        </li>

        <li onClick={() => { setMenu("men"); setOpen(false) }}>
          <Link to="/men" style={{ textDecoration: 'none', color: '#57665b' }}>Men</Link>
          {menu === "men" && <hr />}
        </li>

        <li onClick={() => { setMenu("womens"); setOpen(false) }}>
          <Link to="/womens" style={{ textDecoration: 'none', color: '#57665b' }}>Women</Link>
          {menu === "womens" && <hr />}
        </li>

        <li onClick={() => { setMenu("kids"); setOpen(false) }}>
          <Link to="/kids" style={{ textDecoration: 'none', color: '#57665b' }}>Kids</Link>
          {menu === "kids" && <hr />}
        </li>

      </ul>

      <div className="nav-login-cart">
        <Link to="/login" style={{ textDecoration: 'none' }}>
          <button>Login</button>
        </Link>

        <Link to="/cart" style={{ textDecoration: 'none' }}>
          <img src={cart_icon} alt="" height="40px" />
        </Link>

        <div className="nav-cart-count">{getTotalCartItems()}</div>
      </div>

    </div>
  )
}

export default Navbar