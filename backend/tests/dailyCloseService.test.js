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
