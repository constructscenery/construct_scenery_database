import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {LayoutDashboard,Clapperboard,Users,CalendarCheck,ClipboardList,ShoppingCart,BarChart2,ShieldCheck,Menu,Sun,Moon} from 'lucide-react';
import DailyControlRoom from '../frontend/src/components/dashboard/DailyControlRoom';
import BudgetPosition from '../frontend/src/components/dashboard/BudgetPosition';
import ManagementActions from '../frontend/src/components/dashboard/ManagementActions';
import {demoActions,demoVariance} from './fixtures';
const nav=[['Dashboard',LayoutDashboard],['Productions',Clapperboard],['Crew',Users],['Attendance',CalendarCheck],['Timesheets',ClipboardList],['Purchase Orders',ShoppingCart],['Live Cost Report',BarChart2],['Users & Roles',ShieldCheck]] as const;
function Preview(){
 const [open,setOpen]=useState(false),[dark,setDark]=useState(false),[detail,setDetail]=useState('');
 useEffect(()=>{const f=(e:Event)=>setDetail((e as CustomEvent).detail.label||'Module detail');window.addEventListener('preview-detail',f);return()=>window.removeEventListener('preview-detail',f)},[]);
 useEffect(()=>{document.documentElement.classList.toggle('demo-dark',dark)},[dark]);
 return <div className="demo-shell min-h-screen">
 <aside className={'demo-sidebar '+(open?'mobile-open':'')}><div className="brand"><img src="/logo.png" alt="TheOffice"/><div>TheOffice<span>CONSTRUCT SCENERY</span></div></div><p className="nav-heading">WORKSPACE</p>{nav.map(([label,Icon],i)=><button className={'nav-item '+(i===0?'active':'')} key={label} onClick={()=>{setOpen(false);if(i)setDetail(label);else window.scrollTo({top:0,behavior:'smooth'})}}><Icon size={18}/>{label}</button>)}<div className="nav-bottom">V0.8 · DESIGN PREVIEW<br/>Managing Director</div></aside>
 <main className="demo-main">
 <header className="demo-top"><button className="mobile-menu" aria-label="Open navigation" onClick={()=>setOpen(!open)}><Menu/></button><div><strong>Managing Director Dashboard</strong><small>TheOffice · V0.8</small></div><div className="flex items-center gap-3"><span className="preview-badge">DEMO DATA</span><button className="theme-btn" onClick={()=>setDark(!dark)} aria-label="Toggle day/night display">{dark?<Sun size={20}/>:<Moon size={20}/>}</button><span className="avatar">MD</span></div></header>
 <div className="demo-content"><div className="preview-banner"><strong>Interactive preview only.</strong> Fictional figures, no live database, no operational writes.</div>
 <div className="flex flex-wrap items-end justify-between gap-3 mb-4"><div><h1 className="text-3xl font-semibold tracking-tight text-slate-900">Production overview</h1><p className="text-sm text-slate-500 mt-1">Daily operating figures, current budget position and actions needing attention.</p></div><nav className="flex flex-wrap gap-2" aria-label="Dashboard quick links">{[['Daily figures','daily'],['Budget','budget'],['Actions','actions']].map(([label,id])=><a key={id} href={'#'+id} className="min-h-11 flex items-center rounded-lg px-3 border border-slate-200 bg-white text-sm font-medium text-[#69466F]">{label}</a>)}</nav></div>
 <div id="daily" className="scroll-mt-24"><DailyControlRoom/></div>
 <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mt-4"><div id="budget" className="xl:col-span-2 scroll-mt-24"><BudgetPosition/></div><div id="actions" className="scroll-mt-24"><ManagementActions data={demoActions as any} variance={demoVariance as any}/></div></div>
 <footer className="mt-5 text-xs text-slate-500">TheOffice V0.8 · Real dashboard components, synthetic feed · No connection to the live CMS.</footer></div></main>
 {detail&&<div className="modal-backdrop" onClick={()=>setDetail('')}><section role="dialog" aria-modal="true" aria-label="Preview details" className="demo-dialog" onClick={e=>e.stopPropagation()}><h2 className="text-xl font-semibold">{detail}</h2><p className="mt-3 text-sm">This link represents a drill-down to the corresponding source module. Operational modules and changes are disabled in this isolated preview.</p><button autoFocus className="mt-4 px-4 py-3 bg-slate-900 text-white rounded-lg" onClick={()=>setDetail('')}>Back to dashboard</button></section></div>}</div>
}
createRoot(document.getElementById('root')!).render(<Preview/>);
