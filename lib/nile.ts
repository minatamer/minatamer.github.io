export const winningScore=3

export function newMatch(){
  return {player:80,rival:80,x:100,y:80,vx:100,vy:47,us:0,them:0,serve:0,reaction:0}
}
type Match=ReturnType<typeof newMatch>
export function winnerOf({us,them}:Pick<Match,'us'|'them'>){
  return us>=winningScore?'player':them>=winningScore?'rival':null
}

const approach=(v:number,target:number,step:number)=>v+Math.max(-step,Math.min(step,target-v))
const leftLine=16,rightLine=184
const rivalSpeed=44,reactionTime=.24,commitTime=.18

// Bounds and velocities are in CRT pixels and seconds, independent of screen scale.
export function advance(m:Match,target:number,dt:number){
  if(winnerOf(m))return false
  m.player=approach(m.player,Math.max(16,Math.min(144,target)),dt*310)
  // React to a return, then commit to the shot. A late bank can get past the rival.
  if(m.reaction>0)m.reaction-=dt
  else if(m.vx<0 || rightLine-m.x>m.vx*commitTime){
    m.rival=approach(m.rival,m.vx>0?Math.max(16,Math.min(144,m.y)):80,dt*rivalSpeed)
  }
  if(m.serve>0){m.serve-=dt;return false}
  const old=m.x
  m.x+=m.vx*dt;m.y+=m.vy*dt
  if(m.y<3||m.y>157){m.y=m.y<3?6-m.y:314-m.y;m.vy*=-1}
  const left=m.vx<0
  const paddle=left?m.player:m.rival
  const line=left?leftLine:rightLine
  if((left?old>=line&&m.x<=line:old<=line&&m.x>=line)&&Math.abs(m.y-paddle)<=19){
    if(left)m.reaction=reactionTime
    m.x=line
    m.vx=(left?1:-1)*Math.min(178,Math.abs(m.vx)*1.075)
    m.vy=5.4*(m.y-paddle)+.34*m.vy
  }
  if(m.x>=-3&&m.x<=203)return false
  if(left)m.them++;else m.us++
  if(winnerOf(m))return true
  m.x=100;m.y=80;m.vx=left?100:-100;m.vy=(m.them+m.us)%2?-54:48;m.serve=.48;m.reaction=0
  return true
}
