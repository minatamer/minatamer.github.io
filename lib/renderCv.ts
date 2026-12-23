// Parse the single A4 sheet on demand, with a selectable text layer over the print render.
export async function renderCv(url:string,target:HTMLElement,signal:AbortSignal){
  const {getDocument,GlobalWorkerOptions,TextLayer}=await import('pdfjs-dist')
  signal.throwIfAborted()
  GlobalWorkerOptions.workerSrc='/cv-worker.js'
  const task=getDocument({url})
  const stop=()=>{void task.destroy()}
  signal.addEventListener('abort',stop,{once:true})
  try{
    const doc=await task.promise
    const page=await doc.getPage(1)
    const base=page.getViewport({scale:1})
    const viewport=page.getViewport({scale:2160/base.width})
    const canvas=document.createElement('canvas')
    canvas.width=Math.ceil(viewport.width)
    canvas.height=Math.ceil(viewport.height)
    canvas.setAttribute('aria-hidden','true')
    const layer=document.createElement('div')
    layer.className='cv-text'
    const text=new TextLayer({container:layer,viewport:base,textContentSource:page.streamTextContent()})
    await Promise.all([page.render({canvas,viewport}).promise,text.render()])
    signal.throwIfAborted()
    target.style.aspectRatio=base.width+' / '+base.height
    target.dataset.pageWidth=String(base.width)
    target.style.setProperty('--total-scale-factor',String(target.clientWidth/base.width))
    target.replaceChildren(canvas,layer)
  }finally{
    signal.removeEventListener('abort',stop)
    if(!signal.aborted)await task.destroy()
  }
}
