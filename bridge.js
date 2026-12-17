// Isolate each tool's canvas and event handlers from the main document.
;(() => {
  const el = id => document.getElementById(id)
  if (parent === window) {
    if (!document.querySelector('header .back')) {
      const back = document.createElement('a')
      back.href='index.html'; back.textContent='返回纹光'; back.className='back'
      document.querySelector('header').append(back)
    }
    return
  }
  document.documentElement.classList.add('embedded')
  const local = location.protocol === 'file:' || window.origin === 'null'
  const send = (type,blob) => parent.postMessage({type,blob},local?'*':window.origin)
  function attach(id, canvas, title) {
    const download = el(id)
    if (!download) return
    const action=document.createElement('button')
    action.type='button'
    action.className='btn fx-send'
    action.textContent=title+' → 添加到纹光'
    download.after(action)
    const sync=()=>{ action.hidden=download.disabled }
    new MutationObserver(sync).observe(download,{attributes:true,attributeFilter:['disabled']})
    sync()
    action.onclick=async()=>{
      action.disabled=true
      try {
        const blob=canvas ? await new Promise(resolve=>el(canvas).toBlob(resolve,'image/png')) : state.spriteSheet?.blob
        if (!blob) throw Error()
        send('fx:add',blob)
      }catch{alert('请先生成结果，或降低输出分辨率后重试。')}
      finally{action.disabled=false}
    }
  }
  attach('btnSave','outCanvas','拉直条带')
  attach('btnSaveExt','extCanvas',el('btnSave')?'提取刀光':'透明法阵')
  attach('btnSaveFlat','flatCanvas','展平图')
  attach('downloadBtn','resultCanvas','遮罩结果')
  attach('download-sprite-btn',null,'精灵图')
  window.addEventListener('message',e=>{
    if(e.source!==parent||(!local&&e.origin!==window.origin)||e.data?.type!=='fx:source'||!el('fileInput'))return
    if(!(e.data.blob instanceof Blob)||e.data.blob.type!=='image/png')return
    const input = new File([e.data.blob],'FXStudio.png',{type:'image/png'})
    if(el('btnSave'))loadImageFromFile(input)
    else loadFile(input)
  })
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!el('lightbox')?.getClientRects().length)send('fx:back')
  },true)
  send('fx:ready')
})()
