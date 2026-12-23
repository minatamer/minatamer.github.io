// Single-ink marks with slightly softened corners, legible at the label size.
const marks = {
  // Job success, hours, jobs
  cup: 'M6 3h12v6a6 6 0 0 1-12 0zM6 5H2v2q0 5 5 5m11-7h4v2q0 5-5 5m-5 3v5m-4 1h8M10 8l1.5 1.5L14.5 6.5',
  time: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM12 6.5V12l4 2.5',
  case: 'M2 8l2-2h16l2 2v11l-1 1H3l-1-1zM9 6V3h6v3M2 11l3 2h14l3-2M12 12v3',
  // Web and mobile, backend, audio, cloud, languages
  devices: 'M11 17H3l-1-1V5l1-1h15l1 1v3M9 17v3m-3 0h5m4-9h7v10h-7zM18 18.5h1',
  data: 'M3 5l1-1h16l1 1v5H3zm0 9h18v5l-1 1H4l-1-1zM6 7h1m-1 10h1m8-10h3m-3 10h3',
  signal: 'M2 11v3m4-6v9m4-14v18m4-14v10m4-8v6m4-4v2',
  cloud: 'M7 19H6a4.5 4.5 0 0 1-.6-9A7 7 0 0 1 19 9a5 5 0 0 1-1 10h-1M9 15l2.5 2.5L16 12',
  languages: 'M2 5h13M8.5 2v3M12.5 5Q11 13 3 17M5 9q1.5 4 6 6.5M12 22l5-12 5 12m-8.5-3.5h7'
}

export function Stamp({name}:{name:keyof typeof marks}){
  return <svg aria-hidden className="stamp" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round"><path d={marks[name]}/></svg>
}
