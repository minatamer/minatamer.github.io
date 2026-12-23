type ReplayProps={label:'Replay'|'Rematch',description:string,onReplay:()=>void}

export default function GameReplay({label,description,onReplay}:ReplayProps){
  return <button type="button" className="game-replay" autoFocus onClick={onReplay} aria-describedby={description}>
    <svg aria-hidden viewBox="0 0 14 14" shapeRendering="crispEdges" fill="currentColor">
      <path d="M0 5h1V4h1V3h1V2h1V1h1v3h5v1h2v2h1v4h-1v1h-2v1H4v-2h6v-1h1V7h-1V6H5v3H4V8H3V7H2V6H0z"/>
    </svg>
    {label}
  </button>
}
