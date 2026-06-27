// Upgraded UI behavior with small onboarding, sample loader, and toasts
(function(){
  const STORAGE_KEY = 'vibeship.tasks.v2'
  const qs = id=>document.getElementById(id)

  function loadTasks(){
    try{ return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || defaultTasks() }catch(e){ return defaultTasks() }
  }
  function saveTasks(tasks){ localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)) }

  function defaultTasks(){
    const soon = new Date(Date.now()+1000*60*45).toISOString()
    return [
      {id:'t1',title:'Prepare slides for interview',due:soon,estimate:30,done:false},
      {id:'t2',title:'Pay electricity bill',due:null,estimate:15,done:false},
      {id:'t3',title:'Submit assignment draft',due:new Date(Date.now()+1000*60*60*6).toISOString(),estimate:60,done:false}
    ]
  }

  function minutesUntil(due){ if(!due) return Infinity; return Math.round((new Date(due)-Date.now())/60000) }

  // Human-authored priority rules — deterministic and explainable
  function scoreTask(task){
    if(task.done) return -999
    let score = 0
    const mins = minutesUntil(task.due)
    if(mins <= 0) score += 400
    else if(mins <= 60) score += 220
    else if(mins <= 180) score += 120
    if(task.estimate <= 30) score += 45
    if(/interview|deadline|submit|pay|invoice/i.test(task.title)) score += 70
    score += (task.title.length % 9)
    return score
  }

  function suggest(tasks){
    const actionable = tasks.filter(t=>!t.done)
    if(!actionable.length) return ['You have no pending tasks — take a deep breath.']
    actionable.sort((a,b)=>scoreTask(b)-scoreTask(a))
    const top = actionable[0]
    const mins = minutesUntil(top.due)
    const lines = []
    if(mins !== Infinity && mins <= 0) lines.push(`${top.title} is overdue — mark progress or finish it now.`)
    else if(mins !== Infinity && mins <= 60) lines.push(`${top.title} is due soon — block ${top.estimate} minutes and start.`)
    else if(top.estimate <= 30) lines.push(`${top.title} is quick (${top.estimate}m). Do it to build momentum.`)
    else lines.push(`Focus on: ${top.title} — plan for ${top.estimate} minutes.`)
    if(actionable.length>3) lines.push('Many open tasks — pick a quick win first to get momentum.')
    if(actionable.some(t=>/bill|pay|invoice/i.test(t.title))) lines.push('Bills found — consider scheduling a calendar reminder.')
    return lines
  }

  const state = {tasks: loadTasks()}

  function escapeHtml(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;') }

  function render(){
    const list = qs('task-list')
    list.innerHTML = ''
    state.tasks.forEach(t=>{
      const li = document.createElement('li')
      li.className = 'task-item' + (t.done? ' done':'')
      const left = document.createElement('div')
      left.innerHTML = `<div><strong>${escapeHtml(t.title)}</strong></div><div class="meta">${t.due? new Date(t.due).toLocaleString():'No due'} • ${t.estimate} min</div>`
      const right = document.createElement('div')
      const doneBtn = document.createElement('button')
      doneBtn.className='btn ghost'
      doneBtn.textContent = t.done? 'Undo':'Done'
      doneBtn.onclick = ()=>{ t.done=!t.done; saveTasks(state.tasks); render(); showToast(t.done? 'Marked done':'Marked undone') }
      const delBtn = document.createElement('button')
      delBtn.className='btn ghost'
      delBtn.textContent = 'Delete'
      delBtn.onclick = ()=>{ state.tasks = state.tasks.filter(x=>x.id!==t.id); saveTasks(state.tasks); render(); showToast('Deleted task') }
      right.appendChild(doneBtn)
      right.appendChild(delBtn)
      li.appendChild(left)
      li.appendChild(right)
      list.appendChild(li)
    })

    const sug = qs('suggestions')
    sug.innerHTML = ''
    const lines = suggest(state.tasks)
    lines.forEach(l=>{ const p=document.createElement('div'); p.textContent = l; sug.appendChild(p) })
  }

  function showToast(msg){
    let t = document.querySelector('.toast')
    if(!t){ t = document.createElement('div'); t.className='toast'; document.body.appendChild(t) }
    t.textContent = msg
    t.style.opacity = '1'
    setTimeout(()=>{ t.style.opacity='0' },2000)
  }

  qs('task-form').addEventListener('submit', e=>{
    e.preventDefault()
    const title = qs('task-title').value.trim()
    if(!title) return showToast('Please enter a task title')
    const due = qs('task-due').value || null
    const estimate = Number(qs('task-estimate').value) || 30
    const id = 't'+Date.now()
    state.tasks.push({id,title,due,estimate,done:false})
    saveTasks(state.tasks)
    qs('task-title').value=''
    qs('task-due').value=''
    render()
    showToast('Task added')
  })

  qs('focus-next').addEventListener('click', ()=>{
    const pending = state.tasks.filter(t=>!t.done)
    if(!pending.length) return showToast('No pending tasks')
    pending.sort((a,b)=>scoreTask(b)-scoreTask(a))
    const pick = pending[0]
    showToast('Start: '+pick.title+' — '+pick.estimate+'m')
  })

  qs('clear-completed').addEventListener('click', ()=>{
    state.tasks = state.tasks.filter(t=>!t.done)
    saveTasks(state.tasks)
    render()
    showToast('Cleared completed')
  })

  qs('load-samples').addEventListener('click', ()=>{
    state.tasks = defaultTasks()
    saveTasks(state.tasks)
    render()
    showToast('Sample tasks loaded')
  })

  // initial
  render()
  saveTasks(state.tasks)

  // lightweight background check
  setInterval(()=>{
    const urgent = state.tasks.filter(t=>!t.done && minutesUntil(t.due)<=0)
    if(urgent.length) console.warn('Overdue tasks')
  },1000*60)

})()
