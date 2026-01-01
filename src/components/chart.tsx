export function Chart(){
  const chart = [{
    work: '새 랜딩 페이지 디자인',
    name: '김철수',
    date: '2024-06-30',
    status: '진행중',
  }, {
    work: '브랜드 로고 업데이트',
    name: '이영희',
    date: '2024-07-10',
    status: '대기중',
  },{
    work: '마케팅 캠페인 기획',
    name: '박수정',
    date: '2024-07-05',
    status: '검토중',
  },{
    work: '백엔드 API 개선',
    name: '정우성',
    date: '2024-08-01',
    status: '지연중',
  },{
    work: '사용자 피드백 분석',
    name: '최민수',
    date: '2024-08-05',
    status: '진행중',
  },{
    work: '웹사이트 유지 보수',
    name: '한지민',
    date: '2024-08-20',
    status: '검토중',
  },{
    work: '고객 지원 매뉴얼 작성',
    name: '윤정수',
    date: '2024-08-25',
    status: '대기중',
  },{
    work: 'SEO 최적화 작업',
    name: '박지성',
    date: '2024-09-05',
    status: '진행중',
  },{
    work: '모바일 앱 테스트',
    name: '이혜진',
    date: '2024-09-10',
    status: '지연중',
  },{
    work: '신규 기능 개발',
    name: '박정민',
    date: '2024-09-15',
    status: '검토중',
  },]

  const fitColor = (status: string)=>{
    if (status === '진행중')
      return 'text-green-800 bg-green-100';
    else if (status === '대기중')
      return 'text-yellow-800 bg-yellow-100';
    else if (status === '검토중')
      return 'text-blue-800 bg-blue-100';
    else if (status === '지연중')
      return 'text-red-800 bg-red-100';
  }

  return(
    <section className="">
      <table className="border rounded-md overflow-hidden w-full border-gray-200 text-sm">
        <caption className="sr-only">작업 담당</caption>

        <thead className="bg-gray-100 text-gray-600">
          <tr className="border border-gray-200">
            <td className="p-4">작업</td>
            <td>담장자</td>
            <td> 마감일</td>
            <td>상태</td>
          </tr>
        </thead>

        <tbody className="bg-white">
          {chart.map((el,idx)=>(
            <tr key={`${el}_${idx}`} className="border border-gray-200">
              <td className="p-4 w-2/5">{el.work}</td>
              <td>{el.name}</td>
              <td> {el.date}</td>
              <td>
                <span className={`${fitColor(el.status)} rounded-full font-semibold px-2 text-xs`}>
                  {el.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}