import test from 'node:test';
import assert from 'node:assert/strict';
import {activities,available,dailyPlan,dateKey,recordActivity} from '../src/model.ts';
test('catalog preserves 16 demo activities and excludes ages above 18',()=>{assert.equal(activities.length,16);assert.equal(new Set(activities.map(a=>a.id)).size,16);assert.ok(activities.every(a=>a.min>=0&&a.max<=18));});
test('all ages are strictly filtered',()=>{for(let age=0;age<=18;age++){const a=available(age);assert.ok(a.length>0);assert.ok(a.every(x=>x.min<=age&&x.max>=age));}for(const age of [-1,19,2.5,NaN])assert.deepEqual(available(age),[]);});
test('weekly plan has 1–3 distinct eligible items',()=>{for(let age=0;age<=18;age++)for(let day=1;day<=7;day++){const list=dailyPlan(age,new Date(2026,11,day,12));assert.ok(list.length>=1&&list.length<=3);assert.equal(new Set(list.map(a=>a.id)).size,list.length);assert.ok(list.every(a=>available(age).includes(a)));}});
test('registering the same activity twice is idempotent',()=>{const h=recordActivity([],6,'a4','2026-12-01',2,'2026-12-01');assert.equal(h.length,1);assert.equal(recordActivity(h,6,'a4','2026-12-01',2,'2026-12-01'),h);});
test('future and ineligible activities cannot be registered',()=>{const h=[];assert.equal(recordActivity(h,6,'a4','2026-12-02',2,'2026-12-01'),h);assert.equal(recordActivity(h,6,'a1','2026-12-01',2,'2026-12-01'),h);});
test('date key is local calendar date',()=>assert.equal(dateKey(new Date(2026,11,1,12)),'2026-12-01'));
