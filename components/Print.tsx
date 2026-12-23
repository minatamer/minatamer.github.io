'use client'
import {useCallback, useId, useState, type CSSProperties, type ReactNode} from 'react'

// Both sheets use the same 3 × 3 layout. Keep cuts in source pixels so they
// register at every scale, from the footer thumbnails to the work grid.
const cellWidth=512, cellHeight=1024/3
const colorSheet='/pixel/prints-color.png'

function cut(index:number,points:string){
  const x=index%3*cellWidth, y=Math.floor(index/3)*cellHeight
  return 'polygon('+points.split(' ').map(pt=>{
    const [a,b]=pt.split(',').map(Number)
    return ((a-x)*100/cellWidth).toFixed(3)+'% '+((b-y)*100/cellHeight).toFixed(3)+'%'
  }).join(',')+')'
}

function Film({id}:{id:string}){
  // These windows sit inside the sprockets. The same landscape rolls
  // through each window and repeats exactly at the end of a cycle.
  return <>
    <clipPath id={id}>
      <path d="M1194 609L1229 592 1294 579V619L1230 632 1194 647Z M1301 579L1382 564V600L1301 617Z M1389 561L1435 536V572L1389 597Z"/>
    </clipPath>
    <g clipPath={'url(#'+id+')'}>
      <g transform="translate(1192 609) skewY(-14)">
        <rect y="-20" width="260" height="80" fill="#368bdd"/>
        <g className="landscape">
          {[0,1,2,3].map(n=><g key={n} transform={'translate('+n*100+' 0)'}>
            <path fill="#ffca32" d="M65 3h10v4h4v10h-4v4H65v-4h-4V7h4z"/>
            <path fill="#136f64" d="M0 29L22 8l29 20L80 9l20 20v34H0Z"/>
            <path fill="#51b881" d="M0 38L43 2l34 34 10-7 13 9v23H0Z"/>
            <path fill="#fff8e5" d="M26 16L43 2l15 15-10-3-5 6-7-7Z"/>
          </g>)}
        </g>
      </g>
    </g>
    <g className="pause-icon">
      <rect x="1239" y="448" width="81" height="88" fill="#fef3e0"/>
      <path fill="#fc5924" d="M1254 460h17v60h-17zM1286 460h17v60h-17z"/>
    </g>
  </>
}

function WindowScene({id}:{id:string}){
  return <>
    <clipPath id={id}><path d="M305 414L367 437V484L305 464Z"/></clipPath>
    <g clipPath={'url(#'+id+')'}>
      <path className="sky-color" d="M300 409h75v80h-75z"/>
      <path className="sunrise" fill="#ffcf37" d="M338 435h14v4h4v14h-4v4h-14v-4h-4v-14h4z"/>
      <path className="sunbeams" stroke="#ffe486" strokeWidth="4" d="M324 430l-6-5m7 20h-10m12 13-5 5m25 1v8m10-15 6 8m-4-20h8"/>
      <path fill="#214c79" d="M300 455l13 3v-9h7v9h9v5h7v-5h8v10h9v-8h9v8h8v23h-70z"/>
      <path fill="#ffd675" d="M316 454h2v3h-2zm40 10h3v3h-3z"/>
    </g>
    <path className="desk-light" fill="#fff5ae" d="M366 502l4-9 17 7-4 8z"/>
  </>
}

function Scene({index:i,onLoad}:{index:number,onLoad:()=>void}){
  const id=useId()
  // A cached image can finish before React attaches the load listener.
  const checkImage=useCallback((img:HTMLImageElement|null)=>{
    if(img?.complete && img.naturalWidth)onLoad()
  },[onLoad])
  const viewBox=[i%3*cellWidth,Math.floor(i/3)*cellHeight,cellWidth,cellHeight].join(' ')
  const layer=(name:string,points?:string)=>(
    <span className={name} style={points?{clipPath:cut(i,points)}:undefined}>
      <img src={colorSheet} alt="" draggable={false} className="paint" width="1536" height="1024"
        fetchPriority="low" ref={name==='base'?checkImage:undefined} onLoad={name==='base'?onLoad:undefined}/>
    </span>
  )
  const overlay=(children:ReactNode)=>(
    <svg viewBox={viewBox} preserveAspectRatio="none" shapeRendering="crispEdges">{children}</svg>
  )

  switch(i){
    case 0: return <>
      {layer('base','0,0 402,0 402,124 512,124 512,341 0,341')}
      {layer('chime','403,20 480,20 480,122 403,122')}
      {overlay(<>
        <path fill="#398ce3" d="M130 151l75 12v24l-75-11z"/>
        {[0,1,2].map(n=><g key={n} transform={'translate('+n*23+' '+n*4+')'}>
          <path className={'typing beat-'+n} fill="#fff6e6" d="M137 158l13 2v13l-13-2z"/>
        </g>)}
        <path className="date-mark" fill="#fd6227" d="M270 133l27 6-12 14-26-5z"/>
        <path fill="#91d9a5" d="M271 239l55-16 11 9v10l-37 34h-10l-19-17z"/>
        <path className="confirmation" fill="none" stroke="#160d06" strokeWidth="12" d="M278 248l17 16 34-33"/>
      </>)}
    </>
    case 1: return <>
      {layer('base','512,0 650,0 650,205 717,195 727,207 803,191 803,165 817,165 817,173 1024,173 1024,341 512,341')}
      <div className="folder-mouth" style={{clipPath:cut(i,'649,0 804,0 804,193 727,210 717,198 649,208')}}>
        {layer('invoice','649,0 804,0 804,193 727,210 717,198 649,208')}
      </div>
      {layer('chart bar-three','876,14 951,14 951,150 898,150 898,75 876,63')}
      {layer('chart bar-two','840,53 880,53 880,61 900,73 900,150 862,153 862,103 840,93')}
      {layer('chart bar-one','805,89 841,89 865,103 865,161 827,167 805,155')}
    </>
    case 2: return <>
      {overlay(<path fill="#fff4df" stroke="#140d08" strokeWidth="7" d="M1181 159L1423 132V259L1413 271 1184 312Z"/>)}
      {layer('base','1024,0 1536,0 1536,163 1406,163 1406,231 1536,231 1536,341 1024,341')}
      {overlay(<path fill="#fff4df" d="M1216 240L1263 206 1322 186 1376 180 1405 202V237L1363 252 1291 274 1227 280Z"/>)}
      {layer('loaf','1216,240 1263,206 1322,186 1376,180 1405,202 1405,237 1363,252 1291,274 1227,280')}
      {overlay(<>
        <g fill="none" stroke="#bb5027" strokeWidth="5" className="aroma">
          <path d="M1216 247v-7l-5-5v-8l5-5v-9"/>
          <path d="M1231 237v-6l-5-5v-8l5-5v-5"/>
        </g>
        <path className="oven-glint" fill="#ffa512" d="M1395 164h5v8h7v5h-7v8h-5v-8h-7v-5h7z"/>
      </>)}
    </>
    case 3: return <>{layer('base')}{overlay(<WindowScene id={id}/>)}</>
    case 4: return <>
      {layer('base','646,342 1024,342 1024,682 646,682')}
      {overlay(<>
        {[18,44,73,96,65,36,16].map((h,n)=><rect key={n} x={554+13*n} y={526-h/2} width="8" height={h}
          className="wavebar" style={{animationDelay:-n*.135+'s'}}/>)}
        <g fill="#fef4df">
          <rect className="transcript" x="811" y="473" width="91" height="18"/>
          <rect className="transcript" x="811" y="492" width="107" height="18"/>
          <rect className="transcript" x="811" y="511" width="107" height="18"/>
          <rect className="transcript" x="811" y="531" width="107" height="18"/>
        </g>
      </>)}
    </>
    case 5: return <>{layer('base')}{overlay(<Film id={id}/>)}</>
    case 6: return <>
      {layer('base','0,683 512,683 512,1024 0,1024 0,795 159,795 159,710 0,710')}
      {/* Cover the tag's resting place with the bag's blue print. Its
          swinging cutout pivots at the eyelet, clear of the shirt. */}
      {overlay(<>
        <pattern id={id} patternUnits="userSpaceOnUse" width="9" height="9">
          <rect width="9" height="9" fill="#53a8f2"/><rect width="2" height="2" fill="#142e46"/>
          <rect x="4" y="4" width="2" height="2" fill="#142e46"/>
        </pattern>
        <path fill={'url(#'+id+')'} d="M331 814l15-2 12-3 17 9 12 60-43 15-17-53z"/>
        <path className="stitch" fill="#ffca31" d="M327 911h6v17h6v7h13v6h-13v6h-6v12h-6v-12h-6v-6h-12v-6h12v-7h6z"/>
      </>)}
      {layer('swing-tag','324,814 346,810 360,807 379,816 389,880 342,897 324,842')}
      {layer('spark','80,713 156,713 156,791 80,791')}
    </>
    case 7: return <>
      {layer('base','512,683 1024,683 1024,876 867,876 850,891 798,982 798,1024 512,1024')}
      {layer('floppy-disk','867,876 988,876 988,1016 798,1016 798,982 850,891')}
      {overlay(<>
        <path className="code-type" fill="#03347d" d="M695 759l128 13-13 81-131-15z"/>
        <path className="terminal" fill="#ffb820" d="M782 834l24 2v6l-24-2z"/>
      </>)}
    </>
    case 8: return <>
      {overlay(<path fill="#fff4df" stroke="#140d08" strokeWidth="6" d="M1122 862L1218 800 1265 830 1284 842 1325 866 1214 932Z"/>)}
      {layer('base','1024,683 1222,683 1222,785 1269,825 1269,859 1280,859 1296,844 1344,885 1536,885 1536,1024 1024,1024')}
      {layer('plane','1226,686 1490,686 1490,765 1430,786 1394,814 1374,868 1331,859 1303,839 1288,857 1270,857 1270,810 1226,782')}
      {layer('air-trail','1394,816 1456,786 1479,880 1386,880')}
    </>
  }
}

export default function Print({index}:{index:number}){
  const [ready,setReady]=useState(false)
  const showColor=useCallback(()=>setReady(true),[])
  const style={'--gx':index%3*50+'%','--gy':Math.floor(index/3)*50+'%'} as CSSProperties
  return <div className={'print p'+index} style={style} aria-hidden>
    <div className="ink" data-ready={ready}>
      <span className="original"/>
      <div className="edition"><Scene index={index} onLoad={showColor}/></div>
    </div>
  </div>
}
