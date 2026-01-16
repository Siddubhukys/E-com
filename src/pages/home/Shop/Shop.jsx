import React, { useState } from 'react'
import './Shop.css'
import { category } from '../../../Category'
import { dummydata } from '../../../dummydata';
import { FaShopify } from "react-icons/fa";
import Product from '../../../components/Product/Product';
const Shop = () => {
   let [cate,setCate]=useState(dummydata);
    function filterProducts(selectedCategory){
      if(selectedCategory==="All"){
        setCate(dummydata);
      }
      else{
          const updatedata=dummydata.filter((item)=>(item.category===selectedCategory));
         setCate(updatedata);
      }
      
    }
  return (
    <div className='shop'>
      <div className="heading">
        <span>Shop</span>
        <FaShopify/>
      </div>
       <div className="category-section">
               {category.slice(0,7).map((item)=>(
             <div className="category-card" onClick={()=>{
              filterProducts(item.name)
             }}>
              <img src={item.image} alt="" />
              <span>{item.name}</span>
      
             </div>
               ))}
   
   
    </div>
     <div className="product-section">
      {cate.map((item)=>(
        <Product name={item.name} price={item.price} image={item.image} id={item.id}/>
      ))}
     </div>
    </div>
  )
}

export default Shop;