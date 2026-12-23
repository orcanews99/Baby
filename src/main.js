import './style.css'

const icons = {
  spark: '✦', home: '⌂', compass: '◎', briefcase: '▣', chart: '↗',
  settings: '⚙', plus: '+', arrow: '→', check: '✓', lock: '◇'
}

const state = {
  active: 'Overview',
  projects: [
    { name: 'Launch Baby AI', detail: 'Build the first useful version', progress: 28, status: 'In progress' },
    { name: 'Research the market', detail: 'Understand customer needs and competitors', progress: 10, status: 'Planning' },
    { name: 'Business foundation', detail: 'Define offer, audience, and operating model', progress: 0, status: 'Not started' }
  ],
  notes: []
}

const nav = [
  ['Overview', icons.home], ['Discover opportunities', icons.compass],
  ['My projects', icons.briefcase], ['Business insights', icons.chart], ['Global departments', '✧']
]

const departments = [
  {name:'Science',tag:'RESEARCH & DISCOVERY',icon:'⚛',desc:'Explore scientific papers, discoveries, evidence, and emerging questions.',areas:'Life sciences · Physics · Chemistry · Climate'},
  {name:'Engineering',tag:'DESIGN & BUILD',icon:'⌘',desc:'Turn technical challenges into designs, prototypes, and tested solutions.',areas:'Software · Mechanical · Electrical · Civil · Aerospace'},
  {name:'Innovation',tag:'IDEAS INTO IMPACT',icon:'✧',desc:'Connect research and engineering with useful products and business opportunities.',areas:'Prototyping · Product design · Ventures · Sustainability'},
  {name:'Global Intelligence',tag:'KNOWLEDGE & CONNECTIONS',icon:'◎',desc:'Organize trusted knowledge from around the world and connect insights across fields.',areas:'Open research · Trends · Collaboration · Source review'}
]

function render() {
  document.querySelector('#app').innerHTML = `
    <aside class="sidebar">
      <a class="brand" href="#" aria-label="Baby AI home"><span class="brand-mark">${icons.spark}</span><span>baby<span class="brand-ai">.ai</span></span></a>
      <div class="workspace-label">WORKSPACE</div>
      <nav aria-label="Main navigation">
        ${nav.map(([name, icon]) => `<button class="nav-item ${state.active === name ? 'active' : ''}" data-nav="${name}"><span class="nav-icon">${icon}</span>${name}</button>`).join('')}
      </nav>
      <div class="sidebar-bottom">
        <div class="profile"><div class="avatar">B</div><div><strong>My workspace</strong><small>Personal account</small></div><span class="more">···</span></div>
        <div class="side-foot">A clearer next step starts here.</div>
      </div>
    </aside>
    <main class="main">
      <header class="topbar"><div class="crumb">Workspace <span>/</span> <strong>${state.active}</strong></div><div class="top-actions"><span class="status-dot"></span><span class="top-status">Your workspace</span><button class="avatar small">B</button></div></header>
      <section class="content">
        <div class="welcome-row"><div><div class="eyebrow">YOUR BUSINESS, ONE STEP AT A TIME</div><h1>Let’s build something <span>meaningful.</span></h1><p class="subhead">Your ideas deserve a plan. Baby helps turn the next step into action.</p></div><div class="date-chip">✦ &nbsp; Your AI workspace</div></div>
        <section class="hero">
          <div class="hero-copy"><div class="hero-kicker"><span>${icons.spark}</span> MEET YOUR BUSINESS PARTNER</div><h2>Big idea? Let's make<br>it <em>real.</em></h2><p>Start with a question, an opportunity, or a goal. Baby helps you work out what matters next.</p><button class="primary" id="start-plan">Create a plan <span>${icons.arrow}</span></button></div>
          <div class="hero-art" aria-hidden="true"><div class="orb orb-one"></div><div class="orb orb-two"></div><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="star s1">✦</div><div class="star s2">✧</div><div class="art-card"><span class="art-spark">✦</span><strong>Idea → Action</strong><small>One clear step at a time</small></div></div>
        </section>
        <div class="section-heading"><div><div class="eyebrow">YOUR WORKSPACE</div><h2>Building in progress</h2></div><button class="text-button" id="add-project">＋ New project</button></div>
        <div class="project-grid" id="projects">${state.projects.map((p,i)=>`<article class="project-card"><div class="project-top"><span class="project-icon">${['✧','◎','▣'][i%3]}</span><span class="pill ${p.progress ? 'working' : ''}">${p.status}</span></div><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.detail)}</p><div class="progress-label"><span>Progress</span><strong>${p.progress}%</strong></div><div class="progress"><span style="width:${p.progress}%"></span></div></article>`).join('')}</div>
        <section class="departments-section"><div class="section-heading"><div><div class="eyebrow">FOUR PILLARS OF DISCOVERY</div><h2>Baby’s global departments</h2></div><span class="department-note">Designed for worldwide knowledge</span></div><div class="department-grid">${departments.map(d => '<article class="department-card"><div class="department-icon">' + d.icon + '</div><div class="eyebrow">' + d.tag + '</div><h3>' + d.name + '</h3><p>' + d.desc + '</p><div class="department-areas">' + d.areas + '</div></article>').join('')}</div><p class="department-disclaimer">These are planned research and innovation workspaces. No universities, laboratories, scientists, or engineering organizations are represented as partners unless a real partnership is established.</p></section>
        <div class="lower-grid">
          <section class="panel"><div class="panel-heading"><div><div class="eyebrow">THINK IT THROUGH</div><h2>Capture an idea</h2></div><span class="panel-symbol">✎</span></div><p class="panel-copy">Put a thought here. Your ideas can become plans, research questions, or project tasks.</p><form id="idea-form"><textarea id="idea" placeholder="I’ve been thinking about…" rows="3" required></textarea><div class="form-bottom"><span>Saved in this browser session</span><button class="primary compact" type="submit">Add idea ${icons.arrow}</button></div></form><div id="notes" class="notes">${state.notes.map(n=>`<div class="note">✦ ${escapeHtml(n)}</div>`).join('')}</div></section>
          <section class="panel guard-panel"><div class="panel-heading"><div><div class="eyebrow">BUILT ON TRUST</div><h2>You stay in control.</h2></div><span class="guard-icon">${icons.lock}</span></div><p class="panel-copy">Baby should help you move faster without taking decisions away from you.</p><ul class="guard-list"><li><span>✓</span> Approve spending before it happens</li><li><span>✓</span> Review messages before they’re sent</li><li><span>✓</span> Confirm before publishing or sharing</li><li><span>✓</span> See what automations are doing</li></ul><div class="guard-foot">Human approval is part of the product.</div></section>
        </div>
        <footer>Baby AI <span>·</span> Early foundation prototype <span>·</span> Built to help ideas move forward.</footer>
      </section>
    </main>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>
  `
  document.querySelectorAll('[data-nav]').forEach(b=>b.addEventListener('click',()=>{state.active=b.dataset.nav;render()}))
  document.querySelector('#start-plan').addEventListener('click',()=>showToast('Planning workspace is the next feature to build.'))
  document.querySelector('#add-project').addEventListener('click',()=>{const name=prompt('What is this project called?');if(name?.trim()){state.projects.push({name:name.trim(),detail:'A new idea ready to take shape',progress:0,status:'Planning'});render()}})
  document.querySelector('#idea-form').addEventListener('submit',e=>{e.preventDefault();const value=document.querySelector('#idea').value.trim();if(value){state.notes.unshift(value);render();showToast('Idea added to this session.')}})
}
function escapeHtml(value){return value.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function showToast(message){const el=document.querySelector('#toast');el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2600)}
render()
