import { TiThSmall } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { TbSoup } from "react-icons/tb";
import { CiBowlNoodles } from "react-icons/ci";
import { LiaHamburgerSolid } from "react-icons/lia";
import { IoPizzaOutline } from "react-icons/io5";
import { PiBowlFood } from "react-icons/pi";
export const categories=[
    {
      id:1,
      name:"All",
      image: <TiThSmall className="w-[60px] h-[60px] text-red-500" /> 
    },
    {
        id:2,
        name:"breakfast",
        image: <MdOutlineFreeBreakfast className="w-[60px] h-[60px] text-red-500" />
      },
      {
        id:3,
        name:"soups",
        image: <TbSoup className="w-[60px] h-[60px] text-red-500"/>
      },
      {
        id:4,
        name:"pasta",
        image: <CiBowlNoodles className="w-[60px] h-[60px] text-red-500" />
      },
      {
        id:5,
        name:"burger",
        image: <LiaHamburgerSolid className="w-[60px] h-[60px] text-red-500"/> 
      },
      {
        id:6,
        name:"pizza",
        image: <IoPizzaOutline className="w-[60px] h-[60px] text-red-500" />
      },
      {
        id:7,
        name:"ice-cream",
        image: <PiBowlFood  className="w-[60px] h-[60px] text-red-500"/>
      }
]