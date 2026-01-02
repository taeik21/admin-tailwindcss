'use client'

import { Aside } from "./aside";
import { Header } from "./header";
import { useState } from "react";

export function DashboardLayout({children}: {children:ReactNode}){
  const [isAside, setIsAside] = useState(false);
  
  return (
    <div className="flex">
        <Aside className="flex-none" isAside={isAside} setIsAside={setIsAside}/>
      <div className="flex-1">
        <Header setIsAside={setIsAside}/>
        {children}
      </div>
    </div>
  );
}