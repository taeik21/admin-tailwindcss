import { Chart } from "./chart";
import { Statistic } from "./statistic";

export function Main(){
  

  return(
    <main className="bg-gray-200 p-8 min-h-dvh">
      <div className="container mx-auto max-w-5xl space-y-8">
        <h2 className="text-3xl">대시보드</h2>
        <Statistic/>
        <Chart/>
      </div>
    </main>
  );
}