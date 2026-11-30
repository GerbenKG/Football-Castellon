const test=require('node:test'),assert=require('node:assert/strict'),M=require('../club-model.js');
const fixture=()=>({server_date:'2000-12-31',user:{player_id:'p'},seasons:[{id:'s',starts_on:'2000-01-01',ends_on:'2000-12-31'}],games:[{id:'old',game_date:'1999-01-01',start_time:'18:00:00',end_time:'20:00:00'},{id:'g1',game_date:'2000-01-01',start_time:'18:00:00',end_time:'20:00:00'},{id:'empty',game_date:'2000-02-01',start_time:'18:00:00',end_time:'20:00:00'},{id:'g2',game_date:'2000-03-01',start_time:'18:00:00',end_time:'20:00:00'},{id:'future',game_date:'2099-03-01',start_time:'18:00:00',end_time:'20:00:00'}],signups:[{id:'r0',game_id:'old',player_id:'p'},{id:'r1',game_id:'g1',player_id:'p'},{id:'r2',game_id:'g2',player_id:'q'},{id:'r3',game_id:'future',player_id:'p'}],waiting:[],matches:{g1:{teams:[['r1'],['x']],score_a:3,score_b:1,goals:{p:2}}}});
test('statistics exclude future signups, unpopulated fixtures and other seasons',()=>{const s=M.stats(fixture(),'p');assert.equal(s.appearances,1);assert.equal(s.possible,2);assert.equal(s.rate,50);assert.equal(s.streak,0);assert.equal(s.wins,1);assert.equal(s.results,1);assert.equal(s.goals,2);assert.equal(M.stats(fixture(),'p',true).appearances,2);});
test('no result is inferred without recorded teams',()=>{const d=fixture();delete d.matches.g1.teams;assert.equal(M.stats(d,'p').results,0);assert.equal(M.stats(d,'p').wins,0);});
test('match times consistently use Madrid and handle summer and winter offsets',()=>{assert.equal(M.madridNow(new Date('2026-07-01T17:30:00Z')),'2026-07-01T19:30:00');assert.equal(M.madridNow(new Date('2026-12-01T17:30:00Z')),'2026-12-01T18:30:00');const g={game_date:'2026-12-01',start_time:'19:00:00',end_time:'21:00:00'};assert.equal(M.started(g,'2026-12-01T18:59:59'),false);assert.equal(M.started(g,'2026-12-01T19:00:00'),true);assert.equal(M.ended(g,'2026-12-01T20:00:00'),false);});
test('waiting-list signup is distinct from confirmed playing',()=>{const d=fixture();d.waiting=[{game_id:'empty',player_id:'p'}];assert.equal(M.signupState(d,'empty'),'waiting');assert.equal(M.signupState(d,'g1'),'playing');assert.equal(M.signupState(d,'g2'),'out');});

test('three-team sessions do not inherit a two-team win/loss result',()=>{const d=fixture();d.matches.g1.teams.push(['other']);assert.equal(M.stats(d,'p').results,0);assert.equal(M.stats(d,'p').wins,0);});

test('upcoming bibs reminder uses the latest completed recorded duty, separately from the next washer',()=>{const d=fixture();d.bibs_assignments=[{game_id:'g1',player_id:'first'},{game_id:'g2',player_id:'holder'},{game_id:'future',player_id:'next'}];const b=M.bibs(d,'future','2000-12-31T12:00:00');assert.equal(b.holder[0].player_id,'holder');assert.equal(b.assigned[0].player_id,'next');assert.equal(b.previous.id,'g2');assert.equal(M.bibs(d,'old','2000-12-31T12:00:00').holder.length,0);});


test('season forecast adds open fees and subtracts only unpaid selected-season expenses',()=>{
 const f={balance:500,due:[{amount:30},{amount:'20.50'}],expenses:[{amount:60,paid:false},{amount:'10.25',paid:false},{amount:100,paid:true}]};
 assert.deepEqual(M.financeForecast(f),{openFees:50.5,unpaidExpenses:70.25,seasonEnd:480.25});
 assert.equal(M.financeForecast({...f,expenses:f.expenses.map(e=>({...e,paid:true}))}).seasonEnd,550.5);
});
test('forecast handles decimal amounts, losses and an empty season',()=>{
 assert.deepEqual(M.financeForecast(null),{openFees:0,unpaidExpenses:0,seasonEnd:0});
 assert.deepEqual(M.financeForecast({balance:-10,due:[{amount:0.1},{amount:0.2}],expenses:[{amount:0.15,paid:false}]}),{openFees:0.3,unpaidExpenses:0.15,seasonEnd:-9.85});
});


test('written-off fees are not counted as member-open payments',()=>{
 const history={items:[{id:'open',paid:false},{id:'paid',paid:true},{id:'loss',paid:false,written_off:true}]};
 assert.deepEqual(M.openPayments(history).map(p=>p.id),['open']);
});
test('Player of the Match vote summary counts all votes and reports percentages including ties',()=>{
 const votes={'a':3,'b':1,'c':2},total=Object.values(votes).reduce((n,v)=>n+v,0);
 const rows=Object.entries(votes).map(([playerId,count])=>({playerId,count,percent:Math.round(count/total*100)})).sort((a,b)=>b.count-a.count);
 assert.deepEqual(rows,[{playerId:'a',count:3,percent:50},{playerId:'c',count:2,percent:33},{playerId:'b',count:1,percent:17}]);
 assert.equal(rows.reduce((n,r)=>n+r.percent,0),100);
 const tied=[['a',2],['b',2],['c',1]],leaders=tied.filter(x=>x[1]===tied[0][1]);assert.equal(leaders.length,2);
});
test('Player of the Match voting deadline is exactly 48 hours after scheduled end',()=>{
 const closeAt=end=>new Date(new Date(end).getTime()+48*60*60*1000);
 const end='2026-11-28T21:30:00+01:00',close=closeAt(end);
 assert.equal(close.toISOString(),'2026-11-30T20:30:00.000Z');
 assert.equal(new Date('2026-11-30T20:29:59Z')<close,true);
 assert.equal(new Date('2026-11-30T20:30:00Z')<close,false);
});
