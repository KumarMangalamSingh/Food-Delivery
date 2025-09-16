import React, { useEffect, useState } from 'react'
import { MdOutlineFastfood } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
import { LuShoppingBag } from "react-icons/lu";
import { useContext } from 'react';
import { dataContext } from '../Context/UserContext';
import { food_items } from '../pages/food';
import { useSelector } from 'react-redux';
function Nav() {
  let {input,setInput,cate,setCate,showCart,setShowCart}=useContext(dataContext)
  let items=useSelector(state=>state.cart)
  useEffect(()=>{
   let newList=food_items.filter((items)=>items.food_name.includes(input)||items.food_name.toLowerCase().includes(input))
   setCate(newList)
  },[input])
  return (
    <div className='w-full h-[100px] flex justify-between items-center px-5 md:px-8'  >
      <div className='w-[60px] h-[60px]  bg-white flex justify-center items-center rounded-md shadow-md '>
      <MdOutlineFastfood className='w-[30px] h-[30px] text-red-500' />
      </div>
      <form className=' w-[40%] h-[50px] bg-white flex items-center px-5 gap-5 rounded-xl shadow-md md:w-[70%]' onSubmit={(e)=>e.preventDefault()}>
      <CiSearch className='text-red-500 w-[20px] h-[20px]' />
      <input type="text" placeholder='search items..'  className='w-[100%] outline-none text:[16px] md:text-[20px]' onChange={(e)=>setInput(e.target.value)} value={input} />
      </form>
      <div className='w-[60px] h-[60px]  bg-white flex justify-center items-center rounded-md shadow-md relative cursor-pointer hover:bg-red-200' onClick={()=>{
        setShowCart(true)
      }}>
        <span className='absolute top-0 right-2 text-red-500 font-bold '>{items.length}</span>
      <LuShoppingBag className='w-[30px] h-[30px] text-red-500'/>
      </div>
    </div>
  )
}

export default Nav
