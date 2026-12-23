// Draw the work and education marks on the same 32-pixel grid.
export function Terminal(){
  return <svg viewBox="0 0 32 32" shapeRendering="crispEdges" fill="currentColor">
    <defs>
      <pattern id="crt-dots" width="2" height="2" patternUnits="userSpaceOnUse">
        <path d="M0 0h1v1H0z"/>
      </pattern>
    </defs>
    <path d="M4 0h21v1h2v2h2v2h2v16h-2v2h-2v1h-2v2h2v1h1v4h-1v1H3v-1H2v-4h1v-1h3v-2H3v-1H2v-1H1V3h1V2h1V1h1z"/>
    <path fill="var(--paper)" d="M4 1h21v2h1v18h-1v1H4v-1H2V4h1V2h1zm23 3h1v2h2v14h-2v1h-1zM8 24h15v2H8zm-4 3h22v3H4z"/>
    <path fill="url(#crt-dots)" d="M27 5h2v1h1v14h-2v1h-1zM8 24h15v2H8zm-4 4h22v2H4z"/>
    <path d="M6 4h16v1h1v12h-1v1H6v-1H5V5h1zm10 16h2v1h-2zm4 0h3v1h-3z"/>
    <g fill="var(--paper)">
      <path d="M8 8h2v1h1v1h1v1h1v1h-1v1h-1v1h-1v1H8v-1h1v-1h1v-1h1v-1h-1v-1H9V9H8z"/>
      <path className="job-cursor" d="M14 14h5v1h-5z"/>
    </g>
  </svg>
}

export function Briefcase(){
  return <svg viewBox="0 0 32 32" shapeRendering="crispEdges" fill="currentColor">
    <defs>
      <pattern id="case-check" width="2" height="2" patternUnits="userSpaceOnUse">
        <path d="M0 0h1v1H0zm1 1h1v1H1z"/>
      </pattern>
    </defs>
    <path d="M2 8h28v1h1v20h-1v1H2v-1H1V9h1z"/>
    <path fill="var(--paper)" d="M3 10h26v18H3z"/>
    <path fill="url(#case-check)" d="M3 14h26v14H3z"/>
    <g className="job-lid">
      <path fillRule="evenodd" d="M9 7V4h1V3h1V2h10v1h1v1h1v3h6v1h1v1h1v8h-2v1h-2v1h-3v1H8v-1H5v-1H3v-1H1V9h1V8h1V7zm2 0h10V5h-1V4h-8v1h-1z"/>
      <path fill="var(--paper)" d="M4 9h24v1h1v5h-2v1h-2v1h-3v1H10v-1H7v-1H5v-1H3v-5h1z"/>
      <path d="M12 15h8v8h-8zM4 10h1v1H4zm23 0h1v1h-1z"/>
      <path fill="var(--paper)" d="M14 17h4v4h-4z"/>
      <path d="M15 18h2v2h-2z"/>
    </g>
  </svg>
}

export function GraduationCap(){
  return <svg aria-hidden="true" viewBox="0 0 32 32" shapeRendering="crispEdges" fill="currentColor">
    <path d="M5 14h20v10h-2v1h-3v1h-3v1h-4v-1h-3v-1H7v-1H5z"/>
    <path fill="var(--paper)" d="M7 16h16v7h-3v1h-3v1h-3v-1h-3v-1H7z"/>
    <path d="M15 19h8v4h-3v1h-3v1h-2zM9 20h1v1H9zm2 1h1v1h-1zm2 1h1v1h-1z"/>
    <path fill="var(--paper)" d="M5 13h20v4h-2v1h-2v1h-2v1h-2v1h-4v-1h-2v-1H9v-1H7v-1H5z"/>
    <path d="M14 4h3v1h2v1h2v1h2v1h2v1h2v1h2v1h2v2h-2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-3v-1h-2v-1h-2v-1H8v-1H6v-1H4v-1H2v-1H0v-2h2v-1h2V9h2V8h2V7h2V6h2V5h2z"/>
    <path fill="var(--accent)" d="M14 10h3v1h3v1h3v1h3v1h2v2h-2v-1h-3v-1h-3v-1h-3v-1h-3z"/>
    <g className="tassel">
      <path d="M26 15h3v6h1v3h1v4h-6v-4h1z"/>
      <path fill="var(--accent)" d="M27 15h1v6h1v3h1v3h-4v-3h1z"/>
    </g>
  </svg>
}

export function ThesisBook(){
  return <svg aria-hidden="true" viewBox="0 0 32 32" shapeRendering="crispEdges" fill="currentColor">
    <path d="M3 1h22v24h-1v4h1v2H3v-1H2v-1H1V3h1V2h1z"/>
    <path fill="var(--paper)" d="M7 3h16v20H7zM3 6h2v1H3zm0 13h2v1H3zm1 6h18v4H4v-1H3v-2h1z"/>
    <path d="M10 6h10v3H10zm0 5h10v1H10zm0 3h7v1h-7zM6 26h16v1H6z"/>
    <path className="thesis-line" d="M10 21h5v1h-5z"/>
    <g className="thesis-pencil">
      <path stroke="var(--paper)" strokeWidth="2" paintOrder="stroke" d="M16 23l1-6L27 7h2l3 3v2L22 22z"/>
      <path fill="var(--paper)" d="M18 18l3 3h-3zM26 10l2-2 3 3-2 2z"/>
      <path fill="var(--accent)" d="M19 17l6-6 3 3-6 6z"/>
    </g>
  </svg>
}
