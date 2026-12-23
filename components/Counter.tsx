// Five-column number stamps share the geometry of the MT wordmark.
const digits:Record<string,number[]>={
  '0':[14,27,27,27,27,27,14], '1':[4,12,28,12,12,12,30],
  '2':[30,3,3,14,24,24,31], '3':[30,3,3,14,3,3,30],
  '4':[6,14,30,22,31,6,6], '5':[31,24,24,30,3,3,30],
  '6':[14,24,24,30,27,27,14], '7':[31,3,6,6,12,12,12],
  '8':[14,27,27,14,27,27,14], '9':[14,27,27,15,3,3,14],
  ',':[0,0,0,0,0,12,12,8], '%':[25,27,6,4,12,27,19]
}
const stamps=Object.fromEntries(Object.entries(digits).map(([key,rows])=>[key,
  rows.map((row,y)=>[16,8,4,2,1].map((mask,x)=>row&mask?'M'+x+' '+y+'h1v1h-1z':'').join('')).join('')
]))
export function Counter({value}:{value:string}){
  return <svg className="counter" shapeRendering="crispEdges" fill="currentColor" aria-hidden
    viewBox={'0 0 '+(value.length*6-1)+' 8'} width={((value.length*6-1)/8)+'em'} height="1em">
    {Array.from(value,(c,n)=><path key={n} d={stamps[c]} transform={'translate('+n*6+' 0)'}/>)}
  </svg>
}
