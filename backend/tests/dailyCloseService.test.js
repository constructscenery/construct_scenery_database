'use strict';
jest.mock('../services/dailyControlRoom',()=>({ukToday:()=> '2026-12-11',loadDaily:jest.fn(async()=>({totals:{labour:250}}))}));
jest.mock('../services/liveCostService',()=>({buildProductionPL:jest.fn(async()=>[]),sumPL:()=>({profit_loss:null})}));
const {captureDailyClose}=require('../services/dailyCloseService');
test('capture commits one observed date and never overwrites',async()=>{
 const query=jest.fn(async(sql)=>({rows:sql.includes('INSERT INTO')?[{report_date:'2026-12-11'}]:[]}));
 const release=jest.fn();
 const pool={connect:async()=>({query,release})};
 expect(await captureDailyClose(pool,new Date('2026-12-11T23:55:00Z'))).toEqual({date:'2026-12-11',created:true});
 expect(query.mock.calls[0][0]).toContain('REPEATABLE READ');
 expect(query.mock.calls.find(c=>c[0].includes('INSERT INTO'))[0]).toContain('ON CONFLICT (report_date) DO NOTHING');
 expect(query.mock.calls.at(-1)[0]).toBe('COMMIT');
 expect(release).toHaveBeenCalled();
});
test('failed read rolls back rather than saving zero',async()=>{
 const query=jest.fn(async(sql)=>{if(sql.startsWith('SELECT'))throw Error('unavailable');return {rows:[]}});
 const pool={connect:async()=>({query,release:jest.fn()})};
 await expect(captureDailyClose(pool)).rejects.toThrow('unavailable');
 expect(query.mock.calls.at(-1)[0]).toBe('ROLLBACK');
});

test('retry of an existing observation skips all mutable financial source reads',async()=>{
 const query=jest.fn(async(sql)=>{
  if(sql.startsWith('SELECT report_date'))return {rows:[{report_date:'2026-12-11'}]};
  if(sql.startsWith('BEGIN')||sql==='COMMIT')return {rows:[]};
  throw Error('unexpected source read or write');
 });
 const release=jest.fn();
 const daily=require('../services/dailyControlRoom').loadDaily;
 const pl=require('../services/liveCostService').buildProductionPL;
 daily.mockClear();pl.mockClear();
 expect(await captureDailyClose({connect:async()=>({query,release})},new Date('2026-12-11T23:56:00Z'))).toEqual({date:'2026-12-11',created:false});
 expect(daily).not.toHaveBeenCalled();
 expect(pl).not.toHaveBeenCalled();
 expect(query.mock.calls.map(c=>c[0])).toEqual(['BEGIN ISOLATION LEVEL REPEATABLE READ','SELECT report_date FROM daily_control_room_snapshots WHERE report_date=$1','COMMIT']);
 expect(query.mock.calls[1][1]).toEqual(['2026-12-11']);
 expect(release).toHaveBeenCalledTimes(1);
});
