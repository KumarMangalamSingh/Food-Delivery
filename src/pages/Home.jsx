import React, { useContext, useState } from "react";
import Nav from "../components/Nav";
import { categories } from "../Category";
import Card from "../components/Card";
import { food_items } from "./food";
import { dataContext } from "../Context/UserContext";
import { RxCross2 } from "react-icons/rx";
import Card2 from "../components/Card2";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

function Home() {
  let { cate, setCate, showCart, setShowCart } = useContext(dataContext);

  function filter(category) {
    if (category === "All") {
      setCate(food_items);
    } else {
      let newList = food_items.filter(
        (item) => item.food_category === category
      );
      setCate(newList);
    }
  }

  let items = useSelector((state) => state.cart);

  let subtotal = items.reduce((total, item) => total + item.qt * item.price, 0);
  let deliveryFee = 20;
  let taxes = subtotal * 0.5 / 100;
  let total = Math.floor(subtotal + deliveryFee + taxes);

  return (
    <div className="bg-slate-200 w-full min-h-screen">
      <Nav />

      {/* Categories List */}
      <div className="flex flex-wrap justify-center items-center gap-5 w-[100%]">
        {categories.map((item) => (
          <div
            key={item.name}
            className="w-[120px] h-[130px] bg-white
        flex flex-col items-start gap-5 p-5 text-center font-semibold text-black rounded-lg shadow-xl hover:bg-red-200 cursor-pointer transition-all duration-200"
            onClick={() => filter(item.name)}
          >
            {item.image}
            {item.name}
          </div>
        ))}
      </div>

      {/* Foods List */}
      <div className="w-full flex flex-wrap gap-5 justify-center items-center pt-8 px-5">
        {cate.length>1?cate.map((item) => (
          <Card
            key={item.id}
            name={item.food_name}
            image={item.food_image}
            price={item.price}
            id={item.id}
            type={item.food_type}
          />
        )):<div className="text-center text-2xl text-red-500 font-bold pt-7">Dish Not Found!!</div>}
        
      </div>

      {/* Cart Section */}
      <div
        className={`w-full md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl p-5 transition-all duration-500 flex flex-col items-center overflow-auto ${
          showCart ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="w-[100%] flex items-center justify-between text-red-500 text-[18px] font-semibold">
          <span>Order Items</span>
          <span
            className="hover:bg-red-200 cursor-pointer"
            onClick={() => {
              setShowCart(false);
            }}>
            <RxCross2 />
          </span>
        </header>

        
        {items.length>0?<>
        <div className="w-full mt-8 flex flex-col gap-5">
          {items.map((item) => (
            <Card2
              key={item.id}
              name={item.name}
              price={item.price}
              image={item.image}
              id={item.id}
              qt={item.qt}
            />
          ))}
        </div>

        
        <div className="w-full border-t-2 border-b-2 border-gray-600 mt-8 flex flex-col gap-2 p-8">
          <div className="w-full flex justify-between items-center">
            <span className="text-gray-500 text-xl font-semibold">
              Subtotal
            </span>
            <span className="text-xl text-black font-semibold">
              Rs {subtotal}/-
            </span>
          </div>

          <div className="w-full flex justify-between items-center">
            <span className="text-gray-500 text-xl font-semibold">
              Delivery Fee
            </span>
            <span className="text-xl text-black font-semibold">
              Rs {deliveryFee}/-
            </span>
          </div>

          <div className="w-full flex justify-between items-center">
            <span className="text-gray-500 text-xl font-semibold">
              Taxes
            </span>
            <span className="text-xl text-black font-semibold">
              Rs {taxes}/-
            </span>
          </div>
        </div>

        <div className="w-full flex justify-between items-center p-9">
          <span className="text-black-500 text-2xl font-semibold">
            Total
          </span>
          <span className="text-2xl text-black font-semibold">
            Rs {total}/-
          </span>
        </div>

        <button className="w-[80%] p-4 text-white bg-red-500 rounded hover:bg-red-300 transition-all" onClick={()=>{
          toast.success("Order Placed Successfully ")
        }}>
          Place Order
        </button>
        </>:<div className="text-center text-2xl text-red-500 font-semibold pt-5">EMPTY CART !!</div>}
      </div>
    </div>
  );
}

export default Home;
