'use client'
import { useState, useEffect, useRef, useCallback, type KeyboardEvent } from 'react'
import { flushSync } from 'react-dom'
import { advance, newMatch, winnerOf, winningScore } from '@/lib/nile'
import { Counter } from './Counter'
import GameReplay from './GameReplay'
import profilePhoto from '@/media/mina.jpg'
import TypingGame from './TypingGame'

// Both skies share the same horizon so the landmarks stay still at dusk.
function Skyline({night=false}:{night?:boolean}){
  const ink='var(--screen-ink)', ivory='var(--ivory)'
  return <>
    <path fill={ink} d="M-2 53 19 31 38 53zM19 53 43 23 66 53z"/>
    <path fill="currentColor" d="M1 52 19 33 13 52z"/>
    <path fill={night?'currentColor':ivory} d="M22 52 43 25 36 52z"/>
    {night&&<path fill="currentColor" d="M19 33 27 42 19 36 17 36zM43 25 54 39 43 29 41 29z"/>}
    <path fill={night?ivory:ink} d="M57 54v-6h4v-5h5v-5h3v10h5v-3h4l-2-20h8l-2 25h4v-7h5v5h9v6zM75 23v-4h10v4zM79 7h2v12h-2zM78 15h4v4h-4z"/>
    <path fill={night?'currentColor':ivory} d="M78 28h2v2h-2zm2 5h2v2h-2zm-2 5h2v2h-2zm2 5h2v2h-2zM63 46h2v2h-2zm24 0h2v2h-2z"/>
  </>
}

function Cairo(){
  return <svg className="cairo" viewBox="0 0 100 80" preserveAspectRatio="none" shapeRendering="crispEdges" aria-hidden>
    <rect width="100" height="54" fill="var(--ivory)"/>
    <path className="sunset" fill="currentColor" d="M5 53V29h2v-6h3v-4h4v-4h5v-2h5v-2h11v2h6v2h4v4h4v4h3v6h2v11h-2v6h-3v4h-4v3z"/>
    <Skyline/>
    <g className="nightfall">
      <rect width="100" height="54" fill="var(--screen-ink)"/>
      <path className="moonlight" fill="var(--ivory)" d="M22 7h6v2h-4v3h-2v6h2v3h3v2h6v-2h3v3h-2v2h-3v2H21v-2h-4v-3h-2V12h2V9h5z"/>
      <path className="sky-stars" fill="var(--ivory)" d="M60 9h1v4h-1zM59 10h3v1h-3zM47 16h2v2h-2zM65 26h2v2h-2z"/>
      <Skyline night/>
    </g>
    <rect y="53" width="100" height="27" fill="var(--screen-ink)"/>
    <g fill="currentColor">
      <path d="M4 58h18v1H4zm11 5h19v2H15zm15-6h12v1H30zm44 2h19v1H74zm1 7h12v1H75z"/>
      <path className="water" d="M11 60h12v1H11zm14 0h15v1H25zm-3 8h14v1H22zm6 3h12v1H28zm8 3h5v1h-5z"/>
      <path className="water moon-glints" d="M81 63h13v1H81zm-5 8h6v1h-6z"/>
    </g>
    <g className="boat" fill="var(--ivory)" stroke="var(--screen-ink)" strokeWidth=".9"><path d="M64 43v21H52zM66 49v15h7zM50 65h26l-4 3H53z"/><path stroke="none" d="M55 70h14v1H55zm6 3h5v1h-5z"/></g>
  </svg>
}

// Trace the switches on the workstation's original pixel grid. The hit areas
// can stay large on phones without changing the artwork under the pointer.
function DeskControls(){
  return <svg className="desk-controls" aria-hidden viewBox="632 67 904 430" shapeRendering="crispEdges">
    <g className="portrait-disk" stroke="#161310" strokeWidth="3" strokeLinejoin="round">
      <path fill="#20509d" d="M650 402l146 18v10l-88 28-58-43z"/>
      <path fill="#549df0" d="M650 402l86-22 59 40-87 28z"/>
      <path fill="#fff6de" d="M676 395l43-11 24 16-43 13z"/>
      <path fill="#22201c" stroke="none" d="M708 389l8-2 17 12-8 2z"/>
      <path fill="#fff6de" d="M705 422l52-15 24 17-54 17z"/>
      <path fill="#ff6529" stroke="none" d="M709 423l48-14 7 5-48 14z"/>
      <path d="M726 432l36-11m-30 15 35-11" strokeWidth="1.6"/>
      <path d="M659 411l6 4m37 27 5 3" strokeWidth="3"/>
    </g>
    <path className="left-switch" stroke="#161310" strokeWidth="3" strokeLinejoin="round" fill="#ff6425" d="M1267 422l15-7 14-2 14 6-17 9-12-3z"/>
    <path className="lit-key" fill="#ffb02f" d="M885 367l8-10 18 2-8 10z"/>
    <g className="lit-space">
      {/* The key travels inside its well. Keep the front bevel and focus ring fixed. */}
      <path fill="#191511" d="M901 421l8-11 114 12v8l-8 13-114-12z"/>
      <path fill="#a6350d" d="M1013 432l8-9v6l-8 11z"/>
      <path fill="#e75116" d="M903 421l111 10v10l-111-12z"/>
      <path fill="#942909" d="M905 426h3v2h-3zm6 1h3v2h-3zm6 0h3v2h-3zm81 9h3v2h-3zm6 0h3v2h-3zm6 1h3v2h-3z"/>
      <g className="space-cap">
        <path fill="currentColor" d="M903 422l7-10 111 11-7 10z"/>
        <path fill="#fff2bd" d="M910 412l111 11-2 2-110-11z"/>
        <path className="space-glyph" fill="#412110" d="M946 419l3 .3-2 3 25 2.5 2-3 3 .3-3 5-31-3z"/>
        <path className="space-stop" fill="#fff8ec" d="M959 419l10 1-5 7-10-1z"/>
      </g>
      <path className="space-ring" fill="none" stroke="#ff732c" strokeWidth="2" vectorEffect="non-scaling-stroke" d="M898 419l10-12 118 12v12l-10 15-118-12z"/>
    </g>
  </svg>
}

function ScreenHeart(){
  return <svg className="heart-glass" aria-hidden viewBox="0 0 200 160" shapeRendering="crispEdges">
    <g transform="translate(100 80)">
      <g className="screen-heart" stroke="#211914" strokeWidth="8" paintOrder="stroke">
        <path fill="#ff5e22" d="M-54-30h12v-12h24v12h12v12H6v-12h12v-12h24v12h12V0H42v12H30v12H18v12H6v12H-6V36h-12V24h-12V12h-12V0h-12z"/>
        <path fill="#fff6de" stroke="none" d="M-42-22h10v-10h12v10h-10v12h-12z"/>
        <path fill="#ffda73" strokeWidth="4" d="M-80-16h6v9h9v6h-9v9h-6v-9h-9v-6h9zM69 9h6v7h7v6h-7v7h-6v-7h-7v-6h7z"/>
      </g>
    </g>
  </svg>
}

// The front paw lands on the left edge of Enter, leaving its return arrow visible.
function DeskMouse({done}:{done:()=>void}){
  return <svg className="desk-mouse" aria-hidden viewBox="0 0 904 430" shapeRendering="crispEdges">
    <g className="mouse-enter">
      {/* The return key shares the spacebar's bevel. Only its top travels. */}
      <path fill="#191511" d="M490 346l8-10 31 3v11l-8 8-31-4z"/>
      <path fill="#a6350d" d="M520 350l7-9v8l-7 7z"/>
      <path fill="#e75116" d="M492 347l28 3v6l-28-4z"/>
      <path fill="#942909" d="M495 350h3v2h-3zm6 1h3v2h-3zm13 2h3v2h-3z"/>
      <g className="enter-cap">
        <path fill="currentColor" d="M492 347l7-9 28 3-7 9z"/>
        <path fill="#fff2bd" d="M499 338l28 3-2 2-28-3z"/>
        <path fill="#412110" d="M503 345h2v-2h3v2h9v-3h3v6h-12v2h-3v-2h-2z"/>
      </g>
    </g>
    <g className="mouse-hop" onAnimationEnd={event=>{if(event.target===event.currentTarget)done()}}>
      <g transform="scale(4)">
        <g className="mouse-turn" fill="#201913">
          <g className="mouse-tail" fill="none">
            <path stroke="#fff3da" strokeWidth="3" d="M21 15h6v-2h2V9h-2V7h4v2h2"/>
            <path stroke="#201913" strokeWidth="1.5" d="M21 15h6v-2h2V9h-2V7h4v2h2"/>
          </g>
          <path stroke="#fff3da" strokeWidth="2" paintOrder="stroke" d="M0 12h2v-2h2V8h3V6h2V3h2V1h6v2h2v5h2v2h2v3h1v4h-2v2h-2v1h-5v-2h-5v2H5v-2H3v-2H0z"/>
          <path fill="#f9e6c5" d="M2 13h2v-2h2V9h4V7h2v3h6v-1h2v2h2v3h1v2h-3v1H6v-1H4v-1H2z"/>
          <path fill="#d1ac84" d="M11 16h7v-3h3v3h1v1H11z"/>
          <path fill="#ff854a" d="M1 13h2v2H1zM7 18h2v1H7zm10 0h2v1h-2z"/>
          <path d="M7 11h2v3H7zM10 4h1V2h6v1h1v1h1v5h-2v2h-4V9h-3z"/>
          <path fill="#fff3da" d="M11 5h1V3h4v1h1v1h1v3h-2v2h-3V8h-2z"/>
          <path fill="#ff925c" d="M13 5h3v3h-3zM10 14h2v1h-2z"/>
        </g>
      </g>
    </g>
  </svg>
}

function PongResult({us,them,onRematch}:{us:number,them:number,onRematch:()=>void}){
  const won=us>them
  const title=won?'You win':'You lose'
  return <div className="pong-result">
    <svg aria-hidden viewBox="0 0 30 16" shapeRendering="crispEdges" fill="currentColor">
      {won ? <>
        <path fillRule="evenodd" d="M9 0h12v2h4v5h-2v2h-4v1h-2v3h3v2H10v-2h3v-3h-2V9H7V7H5V2h4zm0 4H7v2h1v1h2V6H9zm12 0v2h-1v1h2V6h1V4z"/>
        <path fill="#fff4d9" d="M11 2h2v4h-2zM2 8h1v2h2v1H3v2H2v-2H0v-1h2zm25-6h1v2h2v1h-2v2h-1V5h-2V4h2z"/>
      </> : <>
        <path d="M6 3h2V1h5v2h2v2h-2v2h-2v2h3v2h-2v2h-2v-2H8V9H6zm11 0h1V1h5v2h2v6h-2v2h-2v2h-2v2h-5v-3h2v-2h2V7h-3V6h2z"/>
        <path fill="#fff4d9" d="M9 3h3v1h-2v2H9zM0 6h4v1H0zm27 0h3v1h-3z"/>
      </>}
    </svg>
    <strong aria-hidden>{title}</strong>
    <div className="pong-score" aria-hidden>
      <Counter value={String(us)}/><span/><Counter value={String(them)}/>
    </div>
    <span className="sr" id="pong-result">{title}. You {us}, computer {them}.</span>
    <GameReplay label="Rematch" description="pong-result" onReplay={onRematch}/>
  </div>
}

function Pong(){
  const panel=useRef<HTMLCanvasElement>(null)
  const input=useRef({keys:new Set<string>(),target:80})
  const match=useRef(newMatch())
  const [paused,pause]=useState(false)
  const [score,announce]=useState({us:0,them:0})
  const winner=winnerOf(score)
  const [playing,start]=useState(false)

  function resume(){start(true);pause(false)}
  function rematch(){
    match.current=newMatch()
    input.current={keys:new Set(),target:80}
    announce({us:0,them:0})
    resume()
  }
  useEffect(()=>{
    if(winner)return
    const screen=panel.current!
    screen.focus({preventScroll:true})
    const observer=new IntersectionObserver(([view])=>{
      if(!view.isIntersecting)screen.blur()
    })
    observer.observe(screen)
    return ()=>observer.disconnect()
  },[winner])
  useEffect(()=>{
    if(winner)return
    const canvas=panel.current!,ctx=canvas.getContext('2d')!,m=match.current
    let id=0,last=0
    function frame(time:number){
      const delta=last?Math.min(.035,(time-last)/1000):0
      last=time
      if(playing&&!paused){
        const c=input.current
        const direction=Number(c.keys.has('ArrowDown')||c.keys.has('s'))-Number(c.keys.has('ArrowUp')||c.keys.has('w'))
        if(direction)c.target=Math.max(16,Math.min(144,c.target+direction*delta*170))
        const point=advance(m,c.target,delta)
        if(point){
          announce({us:m.us,them:m.them})
          if(winnerOf(m))return
        }
      }
      ctx.clearRect(0,0,200,160)
      ctx.fillStyle='#fff4ce'
      ctx.fillRect(6,Math.round(m.player)-16,7,32)
      ctx.fillStyle='#ff8146'
      ctx.fillRect(187,Math.round(m.rival)-16,7,32)
      ctx.fillStyle='#fff4ce'
      ctx.textAlign='center';ctx.font=playing?'bold 26px monospace':'bold 21px monospace'
      ctx.fillText(playing?m.us+':'+m.them:'FIRST TO '+winningScore,100,28)
      if(!playing||paused){
        ctx.font=playing?'bold 30px monospace':'bold 42px monospace'
        if(!playing)ctx.fillText('PONG',100,91)
        else ctx.fillText('PAUSED',100,84,158)
        ctx.font='bold 21px monospace'
        ctx.fillStyle='#ffad66'
        ctx.fillText(paused?'RESUME':'DRAG / ↑↓',100,135)
      }else{
        ctx.fillStyle='#fff6a4'
        ctx.fillRect(Math.round(m.x)-4,Math.round(m.y)-4,8,8)
      }
      if(playing&&!paused)id=requestAnimationFrame(frame)
    }
    frame(performance.now())
    const away=()=>{input.current.keys.clear();if(playing)pause(true)}
    const visibility=()=>{if(document.hidden)away()}
    window.addEventListener('blur',away);document.addEventListener('visibilitychange',visibility)
    return ()=>{cancelAnimationFrame(id);window.removeEventListener('blur',away);document.removeEventListener('visibilitychange',visibility)}
  },[paused,playing,winner])
  function key(e:KeyboardEvent){
    if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat){if(!playing||paused)resume();else pause(true)}return}
    if(!['ArrowUp','ArrowDown','w','s'].includes(e.key))return
    e.preventDefault()
    if(!playing||paused)resume()
    input.current.keys.add(e.key)
    if(!e.repeat)input.current.target=Math.max(16,Math.min(144,input.current.target+(['ArrowUp','w'].includes(e.key)?-9:9)))
  }
  function aim(e:React.PointerEvent<HTMLElement>){
    const rect=e.currentTarget.getBoundingClientRect()
    input.current.target=Math.max(16,Math.min(144,(e.clientY-rect.top)/rect.height*160))
  }
  function drag(e:React.PointerEvent<HTMLElement>){
    e.preventDefault()
    panel.current?.focus({preventScroll:true})
    e.currentTarget.setPointerCapture(e.pointerId)
    resume()
    aim(e)
  }
  if(winner)return <div className="crt">
    <Cairo/>
    <PongResult {...score} onRematch={rematch}/>
  </div>
  return <>
    <div className="crt">
      <Cairo/>
      <canvas ref={panel} width="200" height="160" tabIndex={0}
        aria-label="Pong. First to three. Drag on the screen or illustrated keyboard, move the mouse, or use up and down arrows. Space pauses. Press Escape or the orange key to exit."
        onPointerDown={drag}
        onPointerMove={e=>{if(e.pointerType==='mouse'||e.currentTarget.hasPointerCapture(e.pointerId)){
          if(!playing&&!paused)resume()
          aim(e)
        }}}
        onKeyDown={key} onKeyUp={e=>input.current.keys.delete(e.key)}
        onBlur={()=>{input.current.keys.clear();if(playing)pause(true)}}/>
      <span className="sr" role="status">You {score.us}, computer {score.them}.</span>
    </div>
    {/* Give thumbs a second drag surface clear of the tiny monitor. */}
    <div className="paddle-pad" aria-hidden onPointerDown={drag}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))aim(e)}}/>
  </>
}

export default function Workstation(){
  // The cabinet and the glass arrive separately. Never play the intro over an interaction.
  const [power,setPower]=useState<'standby'|'starting'|'on'>('standby')
  const cabinetReady=useCallback((image:HTMLImageElement|null)=>{
    if(!image?.complete)return
    const next=image.naturalWidth?'starting':'on'
    setPower(state=>state==='standby'?next:state)
  },[])
  const [game,play]=useState<'pong'|'typing'|null>(null),[portrait,show]=useState(false)
  const [mouse,releaseMouse]=useState(0)
  const [disk,setDisk]=useState<'reading'|'ready'|'failed'>('reading')
  const [read,insert]=useState(0)
  const key=useRef<HTMLButtonElement>(null)
  const space=useRef<HTMLButtonElement>(null)
  function stop(){
    const trigger=game==='typing'?space:key
    flushSync(()=>play(null))
    trigger.current?.focus({preventScroll:true})
  }
  function toggleTyping(){
    if(game==='typing')return stop()
    setPower('on')
    releaseMouse(0)
    // Mount and focus the input during the tap so phones offer their keyboard.
    flushSync(()=>play('typing'))
  }
  function handleKey(e:KeyboardEvent<HTMLDivElement>){
    if(game&&e.key==='Escape')return stop()
    // Keep Space local to this switch and the sprint. Pong and page scrolling own it elsewhere.
    if(e.key!==' '||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.nativeEvent.isComposing)return
    if(e.target!==space.current && !(game==='typing'&&e.target instanceof HTMLInputElement))return
    e.preventDefault()
    if(!e.repeat)toggleTyping()
  }
  return <div className={'desk'+(game==='pong'?' playing':game==='typing'?' typing':'')} data-power={power}
    onClickCapture={()=>setPower('on')} onKeyDown={handleKey}>
    <div className="machine" aria-hidden>
      <img ref={cabinetReady} alt="" fetchPriority="high" src="/pixel/workstation.png" width="1536" height="1024"
        onLoad={e=>cabinetReady(e.currentTarget)} onError={()=>setPower('on')}/>
    </div>
    <DeskControls/>
    {game==='typing'?<TypingGame/>:game==='pong'?<Pong/>:<div className="crt"
      onAnimationEnd={e=>{if(e.animationName==='tube-scan')setPower('on')}}>
      {portrait?<div className="portrait-glass" data-state={disk}>
        {disk==='reading'&&<span role="status" className="disk-read">Reading…</span>}
        {disk==='failed'&&<button className="disk-read" onClick={()=>{setDisk('reading');insert(read+1)}}>Retry disk</button>}
        <img src={profilePhoto.src+'?read='+read} className="portrait-photo" alt="Mina Tamer"
          onLoad={()=>setDisk('ready')} onError={()=>setDisk('failed')}/>
      </div>:<Cairo/>}
      {mouse>0&&<ScreenHeart key={mouse}/>}
    </div>}
    {game!=='typing'&&<button className="hot game-key" ref={key} title={game?'Exit Pong':'Pong'} aria-label={game?'Exit Pong':'Play Pong'} onClick={()=>{releaseMouse(0);game?stop():play('pong')}}/>}
    {game!=='pong'&&<button type="button" className="hot space-key" ref={space}
      title={game?'Exit typing sprint':'Play typing sprint'} aria-label="Typing sprint" aria-pressed={game==='typing'}
      onPointerDown={e=>{if(game==='typing' && e.button===0)e.preventDefault()}}
      onClick={toggleTyping}/>}
    {!game&&<>
      <button className="hot floppy" title="Portrait disk" aria-label="Toggle profile photo" aria-pressed={portrait} onClick={()=>{releaseMouse(0);if(!portrait)setDisk('reading');show(!portrait)}}/>
      <button className="hot mouse" title="Desk mouse" aria-label="Let the little mouse out" onClick={()=>releaseMouse(n=>n+1)}/>
      {mouse>0&&<DeskMouse key={mouse} done={()=>releaseMouse(0)}/>}
      <span className="sr" role="status">{mouse>0?'A little mouse taps Enter and a heart appears on the monitor.':''}</span>
    </>}
  </div>
}
