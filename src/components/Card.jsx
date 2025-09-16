import React from 'react'
import image1 from "../assets/image1.avif"
import { IoLeafOutline } from "react-icons/io5";
import { food_items } from '../pages/food';
import { GiChickenOven } from "react-icons/gi";
import{useDispatch} from 'react-redux'
import { AddItem } from '../Redux/cartSlice';
import { toast } from 'react-toastify';
function Card({name,image,id,price,type}) {
 let dispatch=useDispatch()
  return (
    <div className='w-[300px] h-[400px] bg-white p-3 rounded-lg flex flex-col gap-3 hover:border-2 border-red-500'>
      <div className='w-[100%] h-[60%] overflow-hidden rounded-lg'>
        <img src={image} alt=""  className='object-cover'/>
      </div>
      <div className='font-semibold text-2xl'>
        {name}
      </div>
      <div className='w-full flex  justify-between item-centre'>
       <div className='text-lg font-bold text-red-500'>{price}</div>
       <div className='flex justify-center items-center gap-2 text-red-500 text-lg font-semibold'>{type==="veg"?<IoLeafOutline/>:<GiChickenOven/>}<span>{type}</span></div>
       </div>
      
      <button className=' w-full p-4 text-white bg-red-500 rounded hover:bg-red-300 transition-all'  onClick={()=>{dispatch(AddItem({id:id,name:name,image:image,price:price,qt:1}))
      toast.success("Items Added")}
    }>ADD TO CART</button>
    </div>
  )
}

export default Card
