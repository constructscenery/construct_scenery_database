// All names and amounts below are fictional. No operational API imports.
const date=(n:number)=>new Date(n).toISOString().slice(0,10);
const ms=86400000;
const base=[{id:'a',name:'Studio A · Feature build',carpenters:22,painters:10,riggers:2,stags:4,crew:42,rate:290,po:4500,budget:550000,cost:329000},{id:'b',name:'Studio B · Commercial',carpenters:14,painters:7,riggers:2,stags:3,crew:28,rate:290,po:2800,budget:250000,cost:194500},{id:'c',name:'Studio C · Stage build',carpenters:6,painters:4,riggers:1,stags:3,crew:16,rate:285,po:1150,budget:180000,cost:74000}];
export function addSampleJob(){
 const n=base.length+1;
 base.push({id:'demo-'+n,name:'Sample production '+n,carpenters:0,painters:0,riggers:0,stags:0,crew:0,rate:0,po:0,budget:75000,cost:0});
}
const blank=()=>({headcount:0,crew_days:0,ot_hours:0,provisional_labour:0,verified_labour:0,labour:0,po_pending:0,po_approved:0,po_total:0,recorded:0,unrecorded:0,unpriced:0,duplicate:0});
type Numbers=ReturnType<typeof blank>;
function add(a:Numbers,b:Numbers){for(const k of Object.keys(a) as (keyof Numbers)[])if(k!=='headcount')a[k]+=b[k];a.headcount=Math.max(a.headcount,b.headcount);return a}
function row(crew:number,rate:number,po:number,verified:boolean,missing=0){return {...blank(),headcount:crew,crew_days:crew,ot_hours:crew*0.5,labour:crew*rate,verified_labour:verified?crew*rate:0,provisional_labour:verified?0:crew*rate,po_total:po,po_approved:Math.floor(po*.6),po_pending:po-Math.floor(po*.6),recorded:crew,unrecorded:missing}}
export const dailyControlRoomApi={get:async(from:string,to:string)=>{
 const totals=blank(),productions=base.map(p=>({id:p.id,name:p.name,...blank()})),days:any[]=[];
 const depts=[{name:'Carpenters',n:42},{name:'Painters',n:21},{name:'Stagehands',n:10},{name:'Plasterers',n:8},{name:'Riggers',n:5}].map((d,i)=>({id:String(i),name:d.name,n:d.n,...blank()}));
 for(let t=Date.parse(from+'T00:00:00Z');t<=Date.parse(to+'T00:00:00Z')&&days.length<31;t+=ms){
  const d=new Date(t),dow=d.getUTCDay(),day={date:date(t),...blank()},weekend=dow===0||dow===6;
  for(let i=0;i<base.length;i++){const p=base[i],n=weekend?0:p.crew;const r=row(n,p.rate+(weekend?0:(dow-3)*8),weekend?0:Math.round(p.po*(0.65+dow*0.13)),date(t)!==to,i===0&&!weekend?3:0);add(productions[i],r);add(day,r);day.headcount+=0}
  day.headcount=weekend?0:base.reduce((s,p)=>s+p.crew,0);
  if(!weekend){let remaining=day.labour;depts.forEach((dep,i)=>{let amount=i===depts.length-1?remaining:Math.round(day.labour*dep.n/86);remaining-=amount;const r=row(dep.n,0,0,date(t)!==to);r.labour=amount;r.verified_labour=date(t)!==to?amount:0;r.provisional_labour=date(t)===to?amount:0;add(dep,r)})}
  add(totals,day);days.push(day);
 }
 return {from,to,today:to,generated_at:new Date().toISOString(),vat_basis:'ex_vat',basis:'synthetic_demo',totals,productions:productions.map((p,i)=>({...p,trade_headcounts:[{trade:'Carpenters',headcount:p.recorded?base[i].carpenters:0},{trade:'Painters',headcount:p.recorded?base[i].painters:0},{trade:'Riggers',headcount:p.recorded?base[i].riggers:0},{trade:'Stagehands',headcount:p.recorded?base[i].stags:0},{trade:'Other',headcount:p.recorded?base[i].crew-base[i].carpenters-base[i].painters-base[i].riggers-base[i].stags:0}]})),departments:depts,days};
}};
export const dashboardNewApi={productionPL:async()=>{
 const productions=base.map((p,i)=>{const labour=Math.round(p.cost*.7),hire=Math.round(p.cost*.04),po=p.cost-labour-hire;return {production_id:p.id,production_name:p.name,status:i===2?'pre_production':'active_build',budget_revenue:p.budget,labour_charged:labour,materials_charged:po+hire,materials_po:po,materials_hire:hire,po_total_all:po,po_count:[54,31,19][i]??0,profit_loss:p.budget-p.cost,management_costs:0}});
 const totals={profit_loss:productions.reduce((s,p)=>s+p.profit_loss,0)};
 return {generated_at:new Date().toISOString(),productions,totals}
}};
export const demoActions={pending_approvals:{purchase_orders:7,timesheets:12,total:19},production_pipeline:[{id:'b',name:base[1].name,days_remaining:5}]};
export const demoVariance=[{production_id:'c',production_name:base[2].name,variance_amount:1250}];
