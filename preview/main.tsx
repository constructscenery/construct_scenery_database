import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import AppShell from '../frontend/src/components/AppShell';
import TopBar from '../frontend/src/components/TopBar';
import {UIPreferencesProvider} from '../frontend/src/contexts/UIPreferencesContext';
import ProductionSnapshots from '../frontend/src/components/dashboard/ProductionSnapshots';
import ManagementActions from '../frontend/src/components/dashboard/ManagementActions';
import {demoActions,demoVariance,addSampleJob} from './fixtures';
function Preview(){
 const [detail,setDetail]=useState(''),[refresh,setRefresh]=useState(0),[adding,setAdding]=useState(false);
 useEffect(()=>{const f=(e:Event)=>{const d=(e as CustomEvent).detail;if(d.href==='/productions?new=1')setAdding(true);else setDetail(d.label||'Module detail')};window.addEventListener('preview-detail',f);return()=>window.removeEventListener('preview-detail',f)},[]);
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==='Escape'){setDetail('');setAdding(false)}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[]);
 return <AppShell>
 <TopBar title="Dashboard" subtitle="Managing Director · V0.8 design preview"/>
 <main className="px-4 md:px-6 py-4 space-y-4">
 <div className="preview-notice text-xs text-slate-500">DESIGN PREVIEW · Fictional data only · No live CMS connection</div>
 <div id="daily" className="scroll-mt-24"><ProductionSnapshots refreshKey={refresh}/></div>
 <div id="actions" className="scroll-mt-24 mt-4"><ManagementActions data={demoActions as any} variance={demoVariance as any}/></div>
 <footer className="mt-5 text-xs text-slate-500">TheOffice V0.8 · Real dashboard components, synthetic feed · No connection to the live CMS.</footer></main>
 {adding&&<div className="modal-backdrop" onClick={()=>setAdding(false)}><section role="dialog" aria-modal="true" aria-label="Add sample job" className="demo-dialog" onClick={e=>e.stopPropagation()}><h2 className="text-xl font-semibold">Add job</h2><p className="mt-3 text-sm">Try adding a fictional production to this dashboard. The real system opens the existing New Production form, then returns you here. No live record is created by this preview.</p><div className="mt-4 flex gap-2"><button autoFocus className="px-4 py-3 bg-slate-900 text-white rounded-lg" onClick={()=>{addSampleJob();setRefresh(v=>v+1);setAdding(false)}}>Add sample job</button><button className="px-4 py-3 border rounded-lg" onClick={()=>setAdding(false)}>Cancel</button></div></section></div>}
 {detail&&<div className="modal-backdrop" onClick={()=>setDetail('')}><section role="dialog" aria-modal="true" aria-label="Preview details" className="demo-dialog" onClick={e=>e.stopPropagation()}><h2 className="text-xl font-semibold">{detail}</h2><p className="mt-3 text-sm">This link represents a drill-down to the corresponding source module. Operational modules and changes are disabled in this isolated preview.</p><button autoFocus className="mt-4 px-4 py-3 bg-slate-900 text-white rounded-lg" onClick={()=>setDetail('')}>Back to dashboard</button></section></div>}</AppShell>
}
createRoot(document.getElementById('root')!).render(<UIPreferencesProvider><Preview/></UIPreferencesProvider>);
