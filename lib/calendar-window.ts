// Whole Sunday–Saturday columns keep weekdays aligned across page boundaries.
// Use the focused day as the anchor so a rotation never loses the selection.
export function calendarWindow(days:number, offset:number, index:number, pages:number){
  const columns=Math.ceil((offset+days)/7)
  const windows=Math.min(pages,columns)
  const currentWeek=Math.floor((offset+index)/7)
  const page=Math.floor(currentWeek*windows/columns)
  const firstWeek=Math.ceil(page*columns/windows)
  const after=Math.ceil((page+1)*columns/windows)
  return {
    firstWeek,
    weeks:after-firstWeek,
    start:Math.max(0,firstWeek*7-offset),
    end:Math.min(days,after*7-offset)-1
  }
}
