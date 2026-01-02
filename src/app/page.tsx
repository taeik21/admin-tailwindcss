'use client'

import { Aside } from "@/components/aside";
import { Header } from "@/components/header";
import { Main } from "@/components/main";
import { useState } from "react";


export default function Home() {
  const [isAside, setIsAside] = useState(false);

  return (
    <div className="flex">
      <div>
        <Aside className="flex-none" isAside={isAside} setIsAside={setIsAside}/>
      </div>
      <div className="flex-1">
        <Header setIsAside={setIsAside}/>
        <Main/>
      </div>
    </div>
  );
}
