import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {LayoutDashboard,Clapperboard,Users,CalendarCheck,ClipboardList,ShoppingCart,BarChart2,ShieldCheck,Menu,Sun,Moon} from 'lucide-react';
import ProductionSnapshots from '../frontend/src/components/dashboard/ProductionSnapshots';
import ManagementActions from '../frontend/src/components/dashboard/ManagementActions';
import {demoActions,demoVariance,addSampleJob} from './fixtures';
const nav=[['Dashboard',LayoutDashboard],['Productions',Clapperboard],['Crew',Users],['Attendance',CalendarCheck],['Timesheets',ClipboardList],['Purchase Orders',ShoppingCart],['Live Cost Report',BarChart2],['Users & Roles',ShieldCheck]] as const;
function Preview(){
 const [open,setOpen]=useState(false),[dark,setDark]=useState(false),[detail,setDetail]=useState(''),[refresh,setRefresh]=useState(0),[adding,setAdding]=useState(false);
 useEffect(()=>{const f=(e:Event)=>{const d=(e as CustomEvent).detail;if(d.href==='/productions?new=1')setAdding(true);else setDetail(d.label||'Module detail')};window.addEventListener('preview-detail',f);return()=>window.removeEventListener('preview-detail',f)},[]);
 useEffect(()=>{document.documentElement.classList.toggle('demo-dark',dark)},[dark]);
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==='Escape'){setDetail('');setOpen(false);setAdding(false)}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[]);
 return <div className="demo-shell min-h-screen">
 <aside className={'demo-sidebar '+(open?'mobile-open':'')}><div className="brand"><img src="/logo.png" alt="TheOffice"/><div>TheOffice<span>CONSTRUCT SCENERY</span></div></div><p className="nav-heading">WORKSPACE</p>{nav.map(([label,Icon],i)=><button className={'nav-item '+(i===0?'active':'')} key={label} onClick={()=>{setOpen(false);if(i)setDetail(label);else window.scrollTo({top:0,behavior:'smooth'})}}><Icon size={18}/>{label}</button>)}<div className="nav-bottom">V0.8 · DESIGN PREVIEW<br/>Managing Director</div></aside>
 <main className="demo-main">
 <header className="demo-top"><button className="mobile-menu" aria-label="Open navigation" onClick={()=>setOpen(!open)}><Menu/></button><div><strong>Managing Director Dashboard</strong><small>TheOffice · V0.8</small></div><div className="flex items-center gap-3"><span className="preview-badge">DEMO DATA</span><button className="theme-btn" onClick={()=>setDark(!dark)} aria-label="Toggle day/night display">{dark?<Sun size={20}/>:<Moon size={20}/>}</button><span className="avatar">MD</span></div></header>
 <div className="demo-content"><div className="preview-banner"><strong>DESIGN PREVIEW</strong> · Sample data only. No connection to live CMS.</div>
 <div id="daily" className="scroll-mt-24"><ProductionSnapshots refreshKey={refresh}/></div>
 <div id="actions" className="scroll-mt-24 mt-4"><ManagementActions data={demoActions as any} variance={demoVariance as any}/></div>
 <footer className="mt-5 text-xs text-slate-500">TheOffice V0.8 · Real dashboard components, synthetic feed · No connection to the live CMS.</footer></div></main>
 {adding&&<div className="modal-backdrop" onClick={()=>setAdding(false)}><section role="dialog" aria-modal="true" aria-label="Add sample job" className="demo-dialog" onClick={e=>e.stopPropagation()}><h2 className="text-xl font-semibold">Add job</h2><p className="mt-3 text-sm">Try adding a fictional production to this dashboard. The real system opens the existing New Production form, then returns you here. No live record is created by this preview.</p><div className="mt-4 flex gap-2"><button autoFocus className="px-4 py-3 bg-slate-900 text-white rounded-lg" onClick={()=>{addSampleJob();setRefresh(v=>v+1);setAdding(false)}}>Add sample job</button><button className="px-4 py-3 border rounded-lg" onClick={()=>setAdding(false)}>Cancel</button></div></section></div>}
 {detail&&<div className="modal-backdrop" onClick={()=>setDetail('')}><section role="dialog" aria-modal="true" aria-label="Preview details" className="demo-dialog" onClick={e=>e.stopPropagation()}><h2 className="text-xl font-semibold">{detail}</h2><p className="mt-3 text-sm">This link represents a drill-down to the corresponding source module. Operational modules and changes are disabled in this isolated preview.</p><button autoFocus className="mt-4 px-4 py-3 bg-slate-900 text-white rounded-lg" onClick={()=>setDetail('')}>Back to dashboard</button></section></div>}</div>
}
createRoot(document.getElementById('root')!).render(<Preview/>);
