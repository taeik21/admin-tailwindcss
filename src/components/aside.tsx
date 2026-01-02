import { ChartBar, House, Settings, SquareChartGantt, X } from "lucide-react";
import Link from "next/link";
import { Dispatch, SetStateAction } from "react";

interface AProps{
  className?:string;
  isAside?:boolean;
  setIsAside?:Dispatch<SetStateAction<boolean>>;
}

export function Aside({className, isAside, setIsAside}: AProps){
  const navigation = [
    {name: '홈', icon: <House/>},
    {name: '분석', icon: <ChartBar/>},
    {name: '작업 관리', icon: <SquareChartGantt/>},
    {name: '설정', icon: <Settings/>},
  ];

  const onClickCloseAside = ()=>{
    setIsAside?.(false);
  }

  return(
    <aside className={`${isAside && 'ml-0 fixed top-0 left-0 z-50'} lg:ml-0 lg:static bg-gray-900 px-4 py-6 -ml-64 text-white min-h-dvh w-64 transition-all duration-200 ${className}`}>
      <nav>
        <div className="mb-6 flex justify-between">
          <h2 className="text-2xl font-bold">대시보드</h2>
          {isAside && 
          <button onClick={onClickCloseAside} className="cursor-pointer lg:hidden">
            <X/>
          </button>}
        </div>

        <div className="space-y-2">
          {navigation.map((el, idx)=>(
            <Link href={''} key={`${el}_${idx}`} className="flex gap-x-3 hover:bg-gray-700 rounded-md p-2">
              {el.icon}
              <span>{el.name}</span>  
            </Link>
          ))}
        </div>
      </nav>
    </aside>
  );
}