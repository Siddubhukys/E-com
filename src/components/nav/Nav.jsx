import React from 'react'
import { FaShopify } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { GiShoppingCart } from "react-icons/gi";
import './nav.css';
import { Link } from 'react-router-dom';
import {useSelector} from 'react-redux';
const Nav= () => {
  let items=useSelector(state=>state)
  return (
    <div className='nav'>
      <div className="top-nav">
        <Link to="/"><div className="logo">
          <span>V-Shop</span>
          <FaShopify />
        </div></Link>
        <form className='search-box'>
          <input type="text" placeholder='Search..' />
         <button><FaSearch /></button>
        </form>
 <Link to='/cart'><div className="cart-box">
<GiShoppingCart />
<span>{items.cart.length}</span>
 </div>
 </Link>
      </div>
      <div className="bottom-nav">
        <Link to="/"><li>Home</li></Link>
        <Link to="/shop"><li>Shop</li></Link>
        <Link to='/cart'><li>Cart</li></Link>
        <Link to="/contact"><li>Contact</li></Link>
      </div>
    </div>
  )
}

export default Nav;