'use client'

import { Bell, Menu, Search } from "lucide-react";
import Image from "next/image";
import { Dispatch, SetStateAction } from "react";

interface HProps {
  setIsAside:Dispatch<SetStateAction<boolean>>;
}

export function Header({setIsAside}: HProps){
  const onClickAside = ()=>{
    setIsAside(true);
  }

  return(
    <>
      <header className="flex justify-between items-center py-2 px-6 border-b-4 border-indigo-700">
        <div className="flex gap-x-4">
          <button className="cursor-pointer lg:hidden" onClick={onClickAside}>
            <Menu className="text-gray-600 size-5"/>
          </button>

          <div className="relative">
            <Search className="text-gray-600 absolute left-3 top-2.5 size-5"/>
            <input type="text" placeholder="검색" className="rounded-md pl-11 py-2 pr-2"></input>
          </div>
        </div>

        <div className="flex gap-x-4">
          <button className="cursor-pointer">
          <Bell className="fill-gray-600 text-gray-600 size-5"/>

          </button>

          <button className="cursor-pointer">

          <Image
            src="https://api.dicebear.com/9.x/notionists-neutral/svg?seed=Adrian"
            alt="my profile"
            width={0}
            height={0}
            className="rounded-full border border-gray-600 object-cover w-8 h-8"
            unoptimized
          />
          </button>
        </div>
        
      </header>
    </>
  );
}