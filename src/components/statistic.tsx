import { UsersRound } from "lucide-react";

export function Statistic(){
  const number = [
    {num: '8,282', name: '신규 사용자', color: 'bg-indigo-500'},
    {num: '200,521', name: '총 주문' , color: 'bg-green-500'},
    {num: '215,542', name: '총 수익' , color: 'bg-pink-500'},
  ]

  return(
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {number.map((el,idx)=>(
            <div key={`${el}_${idx}`} className="rounded-md bg-white items-center flex gap-x-6 p-6">
              <div className={`rounded-full p-3 ${el.color}`}>
                <UsersRound className={`size-6 fill-white`}/>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold">{el.num}</span>
                <span className="text-gray-600">{el.name}</span>
              </div>
            </div>
          ))}
        </section>
  );
}