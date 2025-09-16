import React from 'react';
import { RiDeleteBin5Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { DecrementQty, IncrementQty, RemoveItem } from '../Redux/cartSlice';

function Card2({ name, id, price, image, qt }) {
  let dispatch = useDispatch();

  return (
    <div className='w-full h-[120px] shadow-lg flex justify-between'>
      <div className='w-[70%] h-full flex gap-5'>
        <div className='w-[50%] h-full overflow-hidden rounded-lg'>
          <img src={image} alt='item' className='object-cover' />
        </div>
        <div className='w-[40%] h-full flex flex-col gap-5'>
          <div className='text-lg text-black font-semibold'>{name}</div>
          <div className='w-[110px] h-[50px] bg-slate-400 flex rounded-lg overflow-hidden shadow-lg border-2 border-red-200 '>
            <button className='w-[30%] h-full bg-white flex justify-center items-center text-black font-semibold hover:bg-red-200' onClick={()=>{
              qt>1?dispatch(DecrementQty(id)):1
            }}>-</button>
            <span className='w-[40%] h-full text-black font-semibold bg-slate-200 flex justify-center items-center'>{qt}</span>
            <button className='w-[30%] h-full bg-white flex justify-center items-center text-black font-semibold hover:bg-red-200' onClick={()=>{
              {dispatch(IncrementQty(id))}
            }}>+</button>
          </div>
        </div>
      </div>
      <div>
        <div className='flex flex-col justify-start items-end gap-6'>
          <span className='text-lg font-semibold'>{price}</span>
          <RiDeleteBin5Line
            className='w-[30px] h-[30px] text-xl font-semibold cursor-pointer'
            onClick={() => dispatch(RemoveItem(id))}
          />
        </div>
      </div>
    </div>
  );
}

export default Card2;
