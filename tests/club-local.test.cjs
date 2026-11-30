// Integration checks use disposable fixture IDs in the isolated LOCAL sample DB only.
const assert=require('node:assert/strict');
require('node:dns').setDefaultResultOrder('ipv4first');
const base='http://localhost:3002';
function session(){const jar=new Map();return {csrf:null,async request(path,body,expected=200,extraHeaders={}){const headers={...extraHeaders,Cookie:[...jar].map(([k,v])=>k+'='+v).join('; ')};if(body!==undefined){if(!(body instanceof FormData))headers['Content-Type']='application/json';if(this.csrf)headers['X-CSRF-Token']=this.csrf;}const r=await fetch(base+path,{method:body===undefined?'GET':'POST',headers,body:body===undefined?undefined:body instanceof FormData?body:JSON.stringify(body),redirect:'manual'});for(const c of r.headers.getSetCookie()){const [k,v]=c.split(';')[0].split('=');jar.set(k,v);}const raw=await r.text();assert.equal(r.status,expected,path+' '+raw.slice(0,250));return r.headers.get('content-type')?.includes('application/json')?JSON.parse(raw):raw;},async login(role){const r=await fetch(base+'/api/auth/google.php',{redirect:'manual'});for(const c of r.headers.getSetCookie()){const [k,v]=c.split(';')[0].split('=');jar.set(k,v);}const html=await r.text();assert.match(html,/Local test sign-in/,'Never run these tests on a live server');const token=html.match(/name="token" value="([^"]+)"/)[1];const login=await fetch(base+'/api/auth/google.php',{method:'POST',headers:{Cookie:[...jar].map(([k,v])=>k+'='+v).join('; '),'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({role,token}),redirect:'manual'});assert.equal(login.status,303);for(const c of login.headers.getSetCookie()){const [k,v]=c.split(';')[0].split('=');jar.set(k,v);}this.csrf=(await this.request('/api/auth/csrf.php')).csrf_token;return this;}};}
(async()=>{
 const anonymous=session();await anonymous.request('/api/club.php',undefined,401);
 const admin=await session().login('super_admin'),organiser=await session().login('attendance'),finance=await session().login('finance'),member=await session().login('player'),viewer=await session().login('viewer');
 const accessModel=require('../access-model.js'),accessBefore=await admin.request('/api/auth/access.php');
 const previewMember=accessBefore.members.find(m=>m.role==='player'),previewHeaders={'X-FC-Preview':previewMember.preview_key};
 const realMember=await member.request('/api/club.php'),previewMemberData=await admin.request('/api/club.php',undefined,200,previewHeaders);
 assert.equal(previewMemberData.user.player_id,realMember.user.player_id);assert.equal(previewMemberData.user.role,'player');assert.deepEqual(previewMemberData.permissions,realMember.permissions);assert.equal(previewMemberData.preview.read_only,true);
 assert.deepEqual(await admin.request('/api/auth/member-payment-history.php',undefined,200,previewHeaders),await member.request('/api/auth/member-payment-history.php'));
 const restrictedPreview=await admin.request('/api/auth/access.php',undefined,200,previewHeaders);assert.equal(restrictedPreview.members.length,0);assert.equal(restrictedPreview.permissions['access.manage'],false);
 await member.request('/api/club.php',undefined,403,previewHeaders);
 await admin.request('/api/club.php?view_as='+previewMember.preview_key,undefined,200);
 await admin.request('/api/club.php',undefined,400,{'X-FC-Preview':'invalid'});
 await admin.request('/api/club.php',undefined,404,{'X-FC-Preview':'0'.repeat(64)});
 const ownPreview={'X-FC-Preview':accessBefore.members.find(m=>m.email===accessBefore.profile.email).preview_key};
 for(const path of ['/api/club.php','/api/data.php?table=players','/api/auth/access.php','/api/auth/game-signup.php','/api/auth/member-profile.php','/api/avatars.php','/api/auth/logout.php','/api/auth/email-code.php','/api/auth/email-settings.php','/api/auth/presence.php'])await admin.request(path,{},403,ownPreview);
 const normalOwner=await admin.request('/api/auth/me.php');assert.equal(normalOwner.user.role,'super_admin');assert.equal(normalOwner.user.player_id,accessBefore.profile.player_id);assert.equal(normalOwner.preview,null);
 console.log('PASS owner-only preview uses exact member data and permissions, blocks server writes and logout, and preserves owner session');
 await anonymous.request('/api/auth/presence.php',{},401);
 await member.request('/api/auth/presence.php',undefined,405);
 const presenceClient='c'.repeat(32),viewerClient='d'.repeat(32);
 const initialPresence=await member.request('/api/auth/presence.php',{client_id:presenceClient});
 const memberPresence=initialPresence.members.find(p=>p.id===realMember.user.id);assert.ok(memberPresence);assert.match(memberPresence.online_key,/^[a-f0-9]{32}$/);
 assert.deepEqual(Object.keys(memberPresence).sort(),['avatar_path','display_name','id','online_key','player_id']);
 const againPresence=await member.request('/api/auth/presence.php',{client_id:presenceClient,user_id:normalOwner.user.id});
 assert.equal(againPresence.members.find(p=>p.id===realMember.user.id).online_key,memberPresence.online_key);
 assert.equal(againPresence.members.find(p=>p.id===normalOwner.user.id)?.online_key,initialPresence.members.find(p=>p.id===normalOwner.user.id)?.online_key,'Cannot mark a different member online');
 const viewerPresence=await viewer.request('/api/auth/presence.php',{client_id:viewerClient});
 assert.ok(viewerPresence.members.some(p=>p.id===realMember.user.id));assert.ok(viewerPresence.members.some(p=>p.display_name==='Local Viewer'));
 const ownHistory=(await admin.request('/api/auth/access.php')).members.find(m=>m.email===normalOwner.user.email);
 assert.match(ownHistory.last_signed_in_at,/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/);
 assert.equal((await member.request('/api/auth/access.php')).members.length,0);
 await member.request('/api/auth/presence.php',{client_id:presenceClient,action:'leave'});
 await viewer.request('/api/auth/presence.php',{client_id:viewerClient,action:'leave'});
 console.log('PASS private last-sign-in history, authenticated presence, stable online spells, minimal public fields, spoof prevention and preview write protection');

 const emailSettings=(await admin.request('/api/auth/email-settings.php')).template;
 await member.request('/api/auth/email-settings.php',undefined,403);
 await admin.request('/api/auth/email-settings.php',{},403,ownPreview);
 await anonymous.request('/api/auth/email-settings.php',undefined,401);
 await admin.request('/api/auth/email-settings.php',{...emailSettings,subject:'bad\r\nBcc: other@example.test'},422);
 await admin.request('/api/auth/email-settings.php',{...emailSettings,body:'No required placeholders'},422);
 try {
  await admin.request('/api/auth/email-settings.php',{...emailSettings,subject:'Local email template test'});
  assert.equal((await admin.request('/api/auth/email-settings.php')).template.subject,'Local email template test');
 } finally {await admin.request('/api/auth/email-settings.php',emailSettings);}
 console.log('PASS owner-only email settings persist, enforce placeholders and reject header injection and preview writes');

 const photoProfile=await member.request('/api/auth/member-profile.php'),photoUser=(await member.request('/api/club.php')).user;
 const photoPath=photoUser.id+'/avatar-'+require('node:crypto').randomBytes(16).toString('hex')+'.png';
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a3ioAAAAASUVORK5CYII=','base64');
 const imageForm=(path,bytes=png)=>{const form=new FormData();form.set('path',path);form.set('avatar',new Blob([bytes],{type:'image/png'}),'sample.png');return form;};
 try{
  await viewer.request('/api/avatars.php',imageForm(photoPath),403);
  await member.request('/api/avatars.php',imageForm(photoPath,Buffer.from('not an image')),400);
  await member.request('/api/avatars.php',imageForm(photoPath));
  await member.request('/api/auth/member-profile.php',{email:photoProfile.email,phone:photoProfile.phone||'',avatar_path:photoPath});
  const withPhoto=await member.request('/api/club.php');assert.equal(withPhoto.user.avatar_path,photoPath);assert.equal(withPhoto.players.find(p=>p.id===photoUser.player_id).avatar_path,photoPath);
  await viewer.request('/api/avatars.php?path='+encodeURIComponent(photoPath));
  await member.request('/api/auth/member-profile.php',{email:photoProfile.email,phone:photoProfile.phone||'',avatar_path:'../outside.png'},400);
  await member.request('/api/auth/member-profile.php',{email:photoProfile.email,phone:photoProfile.phone||'',avatar_path:null});
  assert.equal((await member.request('/api/club.php')).user.avatar_path,null);
  await viewer.request('/api/avatars.php?path='+encodeURIComponent(photoPath),undefined,404);
 } finally {
  await member.request('/api/auth/member-profile.php',{email:photoProfile.email,phone:photoProfile.phone||'',avatar_path:photoProfile.avatar_path||null});
  require('node:fs').rmSync(require('node:path').join(__dirname,'../.local/avatars',photoPath),{force:true});
 }
 console.log('PASS own photo upload, invalid files, cross-account protection, shared profile photos and fallback reset');
 await anonymous.request('/api/clubs.php?countries=1',undefined,401);
 const countries=(await member.request('/api/clubs.php?countries=1')).countries;assert.ok(countries.includes('Spain')&&countries.includes('Netherlands'));assert.ok(!countries.includes('United States'));
 const oldFavorite=(await member.request('/api/club.php')).user.favorite_club;
 const ownerFavorite=(await admin.request('/api/club.php')).user.favorite_club;let customClub;
 const clubForm=(country='Spain',bytes=png)=>{const f=new FormData();f.set('name','Disposable local football club');f.set('country',country);f.set('badge',new Blob([bytes],{type:'image/png'}),'badge.png');return f;};
 try {
  await member.request('/api/clubs.php',clubForm('United States'),422);
  await member.request('/api/clubs.php',clubForm('Spain',Buffer.from('<svg onload="bad()"></svg>')),422);
  customClub=(await member.request('/api/clubs.php',clubForm())).club;
  await viewer.request('/api/club.php',{action:'favorite_club',club_id:customClub.id},403);
  await member.request('/api/club.php',{action:'favorite_club',club_id:'../../secret'},422);
  await member.request('/api/club.php',{action:'favorite_club',club_id:customClub.id,player_id:normalOwner.user.player_id});
  const favSnapshot=await member.request('/api/club.php');assert.equal(favSnapshot.user.favorite_club.id,customClub.id);assert.equal(favSnapshot.players.find(p=>p.id===photoUser.player_id).favorite_club.id,customClub.id);
  assert.deepEqual((await admin.request('/api/club.php')).user.favorite_club,ownerFavorite);
  assert.equal((await admin.request('/api/club.php')).players.find(p=>p.id===photoUser.player_id).favorite_club.id,customClub.id);
  await viewer.request('/api/clubs.php?badge='+customClub.badge_id);
  await member.request('/api/club.php',{action:'favorite_club',club_id:null});assert.equal((await member.request('/api/club.php')).user.favorite_club,null);
 } finally {
  await member.request('/api/club.php',{action:'favorite_club',club_id:oldFavorite?.id??null});
  if(customClub)for(const file of [customClub.id+'.json',customClub.badge_id+'.image'])require('node:fs').rmSync(require('node:path').join(__dirname,'../.local/club-badges',file),{force:true});
 }
 console.log('PASS own favourite club, European countries, custom badges, shared display, clearing and account isolation');


 const viewerPermissions=accessModel.forRole(accessBefore.rolePermissions,'viewer');
 await member.request('/api/auth/access.php',{action:'admin_set_role_permissions',role:'viewer',permissions:viewerPermissions},403);
 await admin.request('/api/auth/access.php',{action:'admin_set_role_permissions',role:'super_admin',permissions:viewerPermissions},400);
 await admin.request('/api/auth/access.php',{action:'admin_set_role_permissions',role:'viewer',permissions:{...viewerPermissions,'payments.manage':true,'payments.view':false}},400);
 try {
  const readOnly=accessModel.setLevel(viewerPermissions,'finance','read');readOnly['clubhouse.view']=false;readOnly['squad.view']=false;
  await admin.request('/api/auth/access.php',{action:'admin_set_role_permissions',role:'viewer',permissions:readOnly});
  const snapshot=await viewer.request('/api/club.php');assert.ok(snapshot.finance);assert.equal(snapshot.permissions['payments.manage'],false);assert.equal(snapshot.permissions['clubhouse.view'],false);assert.equal(snapshot.permissions['squad.view'],false);
 } finally {await admin.request('/api/auth/access.php',{action:'admin_set_role_permissions',role:'viewer',permissions:viewerPermissions});}
 const own=accessBefore.members.find(m=>m.email===accessBefore.profile.email);
 await admin.request('/api/auth/access.php',{action:'admin_upsert_access',p_email:own.email,p_role:'player',p_active:false,p_player_id:own.player_id},400);
 await admin.request('/api/auth/access.php',{action:'admin_upsert_access',p_email:'collision@example.test',p_role:'player',p_active:true,p_player_id:own.player_id},400);
 const attendanceRows=await organiser.request('/api/data.php?table=game_players');assert.ok(attendanceRows.data.every(r=>!('paid' in r)&&!('payment_written_off' in r)));
 await organiser.request('/api/data.php?table=game_players&filters='+encodeURIComponent(JSON.stringify([{column:'paid',operator:'eq',value:false}])),undefined,403);
 await organiser.request('/api/data.php?table=game_players&filters='+encodeURIComponent(JSON.stringify([{column:'payment_written_off',operator:'eq',value:true}])),undefined,403);
 console.log('PASS saved page permissions, read-only finance, owner protection, player-link collisions and financial-read privacy');
 const skillPlayer=(await admin.request('/api/club.php')).player_records.find(p=>p.id===realMember.user.player_id);
 const skillChange=(actor,value)=>actor.request('/api/data.php?table=players',{action:'update',data:{skill_level:value},filters:[{column:'id',operator:'eq',value:skillPlayer.id}]});
 try {
  for(const invalid of [0,6,2.5,'3',true])await admin.request('/api/data.php?table=players',{action:'update',data:{skill_level:invalid},filters:[{column:'id',operator:'eq',value:skillPlayer.id}]},400);
  await member.request('/api/data.php?table=players',{action:'update',data:{skill_level:4},filters:[{column:'id',operator:'eq',value:skillPlayer.id}]},403);
  const boardAccount=await session().login('admin');await boardAccount.request('/api/data.php?table=players',{action:'update',data:{skill_level:4},filters:[{column:'id',operator:'eq',value:skillPlayer.id}]},403);
  await skillChange(admin,5);assert.equal(Number((await admin.request('/api/club.php')).player_records.find(p=>p.id===skillPlayer.id).skill_level),5);
  await skillChange(admin,null);assert.equal((await admin.request('/api/club.php')).player_records.find(p=>p.id===skillPlayer.id).skill_level,null);
 } finally {await skillChange(admin,skillPlayer.skill_level===null?null:Number(skillPlayer.skill_level));}
 console.log('PASS owner skill editing persists, accepts levels 1–5 and unset, and rejects invalid or unauthorised changes');
 const create=await admin.request('/api/club.php',{action:'fixture',date:'2099-01-01',start:'19:30',end:'21:30',location:'Disposable club integration fixture'});
 const gid=create.id;let past,votingGame;
 const bibCountsBefore=(await admin.request('/api/data.php?table=players')).data.map(p=>({id:p.id,count:p.bibs_taken_count}));
 const post=(s,b,status=200)=>s.request('/api/club.php',b,status);
 let writeOffSeasonId=null;
 try {
  await post(admin,{action:'match_settings',game_id:gid,capacity:2,notes:'Capacity integration check'});
  await post(admin,{action:'signup',game_id:gid,join:true});await post(organiser,{action:'signup',game_id:gid,join:true});
  const wait=await post(member,{action:'signup',game_id:gid,join:true});assert.equal(wait.waiting,true);
  let d=await member.request('/api/club.php');assert.equal(d.signups.filter(r=>r.game_id===gid).length,2);assert.equal(d.finance,null);assert.equal(d.audit.length,0);assert.ok(d.players.every(p=>!('phone'in p)&&!('email'in p)&&!('skill_level'in p)));assert.ok(d.signups.every(r=>!('paid'in r)));
  await post(admin,{action:'signup',game_id:gid,join:false});d=await member.request('/api/club.php');assert.ok(d.signups.some(r=>r.game_id===gid&&r.player_id===d.user.player_id));assert.equal(d.waiting.filter(r=>r.game_id===gid).length,0);
  console.log('PASS capacity, waiting list, automatic promotion and member privacy');
  assert.deepEqual(d.player_records,[]);assert.deepEqual(d.member_accounts,[]);
  const ownerSnapshot=await admin.request('/api/club.php');assert.ok(ownerSnapshot.player_records.length);assert.ok(ownerSnapshot.member_accounts.length);
  const seasonId=ownerSnapshot.seasons[0].id;
  const selected=await admin.request('/api/club.php?finance_season='+seasonId);assert.equal(selected.finance.season.id,seasonId);assert.ok(Array.isArray(selected.finance.tickets));assert.ok(Array.isArray(selected.finance.game_payments));
  await admin.request('/api/club.php?finance_season=00000000-0000-4000-8000-000000000000',undefined,422);
  const target=d.signups.find(r=>r.game_id===gid&&r.player_id===d.user.player_id);
  const futurePayment=(await admin.request('/api/data.php?table=game_players&filters='+encodeURIComponent(JSON.stringify([{column:'game_id',operator:'eq',value:gid},{column:'paid',operator:'eq',value:false}])))).data.find(r=>r.player_id===organiserId);
  if(futurePayment)await post(finance,{action:'write_off_payment',id:futurePayment.id,type:'game'},422);
  await admin.request('/api/data.php?table=game_players',{action:'update',data:{paid:true},filters:[{column:'id',operator:'eq',value:target.id}]});
  await post(member,{action:'squad_remove',game_id:gid,id:target.id},403);
  await post(organiser,{action:'squad_remove',game_id:gid,id:target.id});
  let kept=(await admin.request('/api/data.php?table=game_players&filters='+encodeURIComponent(JSON.stringify([{column:'id',operator:'eq',value:target.id}])))).data[0];assert.equal(kept.playing,false);assert.equal(kept.paid,true);
  await post(organiser,{action:'squad_guest',game_id:gid,name:'Disposable test guest'});
  await post(organiser,{action:'squad_guest',game_id:gid,name:'No extra place'},422);
  const added=await post(organiser,{action:'squad_add',game_id:gid,player_id:d.user.player_id});assert.equal(added.waiting,true);
  const guest=(await admin.request('/api/club.php')).signups.find(r=>r.game_id===gid&&r.guest_name==='Disposable test guest');
  await post(organiser,{action:'squad_remove',game_id:gid,id:guest.id});
  kept=(await admin.request('/api/data.php?table=game_players&filters='+encodeURIComponent(JSON.stringify([{column:'id',operator:'eq',value:target.id}])))).data[0];assert.equal(kept.playing,true);assert.equal(kept.paid,true);
  console.log('PASS native office finance selection, private records, squad editing, capacity and retained payment history');
  const bibMember=(await member.request('/api/club.php')).user.player_id,bibOrganiser=(await organiser.request('/api/club.php')).user.player_id;
  const changeCount=(pid,n)=>admin.request('/api/data.php?table=players',{action:'update',data:{bibs_taken_count:n},filters:[{column:'id',operator:'eq',value:pid}]});
  await changeCount(bibMember,2);await changeCount(bibOrganiser,7);
  await post(member,{action:'bibs_auto',game_id:gid},403);
  const bibPick=await post(organiser,{action:'bibs_auto',game_id:gid});assert.equal(bibPick.player_id,bibMember);
  let bibSnapshot=await member.request('/api/club.php');assert.equal(bibSnapshot.players.find(p=>p.id===bibMember).bibs_taken_count,3);assert.equal(bibSnapshot.bibs_assignments.filter(r=>r.game_id===gid).length,1);
  const sameBibs=await post(organiser,{action:'bibs_auto',game_id:gid});assert.equal(sameBibs.unchanged,true);assert.equal((await member.request('/api/club.php')).players.find(p=>p.id===bibMember).bibs_taken_count,3);
  const organiserRow=bibSnapshot.signups.find(r=>r.game_id===gid&&r.player_id===bibOrganiser);
  await organiser.request('/api/rpc.php',{name:'set_game_bib_taker',p_game_player_id:organiserRow.id});
  bibSnapshot=await member.request('/api/club.php');assert.equal(bibSnapshot.players.find(p=>p.id===bibMember).bibs_taken_count,2);assert.equal(bibSnapshot.players.find(p=>p.id===bibOrganiser).bibs_taken_count,8);
  await organiser.request('/api/rpc.php',{name:'set_game_bib_taker',p_game_player_id:organiserRow.id});assert.equal((await member.request('/api/club.php')).players.find(p=>p.id===bibOrganiser).bibs_taken_count,8);
  await post(organiser,{action:'signup',game_id:gid,join:false});
  bibSnapshot=await member.request('/api/club.php');assert.equal(bibSnapshot.players.find(p=>p.id===bibOrganiser).bibs_taken_count,7);assert.equal(bibSnapshot.bibs_assignments.filter(r=>r.game_id===gid).length,0);
  await post(organiser,{action:'signup',game_id:gid,join:true});
  await changeCount(bibMember,2);await changeCount(bibOrganiser,2);
  const tie=await post(organiser,{action:'bibs_auto',game_id:gid});assert.ok([bibMember,bibOrganiser].includes(tie.player_id));
  console.log('PASS bibs selection uses stored counts, ties, permissions, single assignment, repeat clicks, corrections and withdrawal');


  await post(member,{action:'announcement',title:'Denied',body:'Denied'},403);
  await post(viewer,{action:'fixture',date:'2099-01-01',start:'10:00',end:'11:00',location:'Denied'},403);
  await post(organiser,{action:'expense',season_id:d.seasons[0].id,amount:1,date:'2099-01-01',description:'Denied'},403);
  await post(member,{action:'confirm_payment',id:gid,type:'game'},403);
  await post(admin,{action:'result',game_id:gid,score_a:1,score_b:0},422);
  await post(admin,{action:'match_settings',game_id:gid,capacity:-1},422);
  console.log('PASS role restrictions and future-result rejection');
  const noCsrf=await session().login('super_admin');noCsrf.csrf=null;await post(noCsrf,{action:'announcement',title:'Denied',body:'CSRF'},403);
  const annBefore=(await admin.request('/api/club.php')).announcements;
  await post(admin,{action:'announcement',title:'Disposable test announcement',body:'<script>not executed</script>'});
  const ann=(await member.request('/api/club.php')).announcements.find(a=>!annBefore.some(b=>a.id===b.id));assert.equal(ann.body,'<script>not executed</script>');await post(admin,{action:'remove_announcement',id:ann.id.replace('announcement:','')});
  past=(await post(admin,{action:'fixture',date:'2000-01-01',start:'19:30',end:'21:30',location:'Disposable historical fixture'})).id;
  const memberId=d.user.player_id,organiserId=(await organiser.request('/api/club.php')).user.player_id;
  const add=async (gameId,pid)=>(await admin.request('/api/data.php?table=game_players',{action:'insert',data:{game_id:gameId,player_id:pid,playing:true,paid:false}})).data[0];
  const r1=await add(past,memberId),r2=await add(past,organiserId);
  await post(member,{action:'lineup_draft',game_id:past,team_count:3},403);
  await post(admin,{action:'lineup_draft',game_id:past,team_count:3},422);
  await post(admin,{action:'squad_guest',game_id:past,name:'Disposable lineup guest'});
  const draft3=await post(admin,{action:'lineup_draft',game_id:past,team_count:3});
  assert.equal(draft3.teams.length,3);assert.deepEqual(draft3.teams.map(t=>t.length),[1,1,1]);
  const guestRow=(await admin.request('/api/club.php')).signups.find(r=>r.game_id===past&&!r.player_id);
  assert.equal(draft3.captains[draft3.teams.findIndex(t=>t.includes(guestRow.id))],null);
  await post(admin,{action:'lineup',game_id:past,teams:draft3.teams,captains:draft3.captains});
  let sheet=(await member.request('/api/club.php')).matches[past];assert.equal(sheet.teams.length,3);assert.deepEqual(sheet.teams,draft3.teams);assert.deepEqual(sheet.captains,draft3.captains);
  const persisted=(await admin.request('/api/data.php?table=game_players&filters='+encodeURIComponent(JSON.stringify([{column:'game_id',operator:'eq',value:past}])))).data;assert.ok(persisted.every(r=>['A','B','C'].includes(r.team_name)));
  await post(admin,{action:'lineup',game_id:past,teams:[draft3.teams[0],draft3.teams[1],[]]},422);
  const wrongCaptains=[...draft3.captains];wrongCaptains[draft3.teams.findIndex(t=>t.includes(guestRow.id))]=guestRow.id;
  await post(admin,{action:'lineup',game_id:past,teams:draft3.teams,captains:wrongCaptains},422);
  assert.deepEqual((await member.request('/api/club.php')).matches[past].teams,draft3.teams);
  await post(admin,{action:'result',game_id:past,score_a:1,score_b:0},422);
  await post(admin,{action:'squad_remove',game_id:past,id:guestRow.id});
  sheet=await member.request('/api/club.php');assert.ok(sheet.lineup_players.some(r=>r.id===guestRow.id));assert.ok(sheet.matches[past].teams.flat().includes(guestRow.id));
  console.log('PASS two/three-team drafts, persistent historical membership, guest handling, captains and atomic validation');

  await post(admin,{action:'lineup',game_id:past,teams:[[r1.id],[r2.id]]});
  await post(admin,{action:'result',game_id:past,score_a:2,score_b:1,goals:{[memberId]:2,[organiserId]:1},report:'Disposable test result'});
  const madridParts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(p=>[p.type,p.value]));
  const voteDateObj=new Date(Date.UTC(Number(madridParts.year),Number(madridParts.month)-1,Number(madridParts.day)));if(Number(madridParts.hour)<=8)voteDateObj.setUTCDate(voteDateObj.getUTCDate()-1);
  const voteDate=voteDateObj.toISOString().slice(0,10);
  votingGame=(await post(admin,{action:'fixture',date:voteDate,start:'07:00',end:'08:00',location:'Disposable voting fixture'})).id;
  const vr1=await add(votingGame,memberId),vr2=await add(votingGame,organiserId);
  await post(admin,{action:'lineup',game_id:votingGame,teams:[[vr1.id],[vr2.id]]});
  await post(admin,{action:'result',game_id:votingGame,score_a:2,score_b:1,goals:{[memberId]:2,[organiserId]:1},report:'Disposable voting result'});
  await post(member,{action:'vote',game_id:votingGame,player_id:memberId},422);
  await post(viewer,{action:'vote',game_id:votingGame,player_id:memberId},403);
  await post(member,{action:'vote',game_id:votingGame,player_id:organiserId});await post(member,{action:'vote',game_id:votingGame,player_id:organiserId});
  d=await member.request('/api/club.php');assert.equal(d.votes[votingGame][organiserId],1);assert.equal(d.my_votes[votingGame],organiserId);
  await post(admin,{action:'fixture',id:votingGame,date:'2000-01-01',start:'07:00',end:'08:00',location:'Disposable closed voting fixture'});
  await post(member,{action:'vote',game_id:votingGame,player_id:organiserId},422);
  await post(admin,{action:'lineup',game_id:past,teams:[[r1.id],[r1.id]]},422);
  console.log('PASS published results, validated teams, participant-only voting and one vote per member');
  const seasonFixture=await admin.request('/api/data.php?table=finance_seasons',{action:'insert',data:{name:'Disposable write-off test season',starts_on:'2000-01-01',ends_on:'2000-12-31',season_ticket_amount:0,pay_per_game_amount:8}});writeOffSeasonId=seasonFixture.data[0].id;
  const history=await member.request('/api/auth/member-payment-history.php');const due=history.items.find(i=>i.id===r1.id&&i.type==='game'&&!i.paid&&!i.written_off);assert.ok(due,'The disposable historical match should have an open match fee to test');
  if(due){
   await post(member,{action:'report_payment',id:due.id,type:due.type});let h=await member.request('/api/auth/member-payment-history.php');assert.equal(h.items.find(i=>i.id===due.id).paid,false);
   if(due.type==='game'){
    await post(organiser,{action:'write_off_payment',id:due.id,type:due.type},403);
    await post(finance,{action:'write_off_payment',id:due.id,type:due.type});
    const writeOffFinance=await finance.request('/api/club.php?finance_season='+writeOffSeasonId);const written=writeOffFinance.finance.game_payments.find(i=>i.id===due.id);assert.equal(written.written_off,true);assert.ok(!writeOffFinance.finance.due.some(i=>i.id===due.id));
    const memberAfterWriteOff=await member.request('/api/auth/member-payment-history.php');assert.equal(memberAfterWriteOff.items.find(i=>i.id===due.id).written_off,true);assert.equal(memberAfterWriteOff.summary.open,h.summary.open-1);
    await post(member,{action:'report_payment',id:due.id,type:due.type},422);
    await post(finance,{action:'confirm_payment',id:due.id,type:due.type});
    h=await member.request('/api/auth/member-payment-history.php');assert.equal(h.items.find(i=>i.id===due.id).paid,true);
    await admin.request('/api/data.php?table=game_players',{action:'update',data:{paid:false},filters:[{column:'id',operator:'eq',value:due.id}]});
   }else{
    await post(finance,{action:'confirm_payment',id:due.id,type:due.type});h=await member.request('/api/auth/member-payment-history.php');assert.equal(h.items.find(i=>i.id===due.id).paid,true);
    await admin.request('/api/data.php?table=finance_season_tickets',{action:'update',data:{paid:false,paid_on:null},filters:[{column:'id',operator:'eq',value:due.id}]});
   }
  }
  const expenses=(await finance.request('/api/club.php')).finance.expenses;
  await post(finance,{action:'expense',season_id:d.seasons[0].id,amount:12.34,date:'2000-01-01',description:'Disposable test expense',category:'Equipment'});
  const exp=(await finance.request('/api/club.php')).finance.expenses.find(e=>!expenses.some(b=>b.id===e.id));
  if(exp){await post(finance,{action:'pay_expense',id:exp.id});await admin.request('/api/data.php?table=finance_expenses',{action:'delete',filters:[{column:'id',operator:'eq',value:exp.id}]});}
  console.log('PASS transfer reporting requires treasurer confirmation; expense persistence and audit');
  assert.ok((await finance.request('/api/club.php')).audit.some(a=>a.action==='Payment confirmed'));
 } finally {for(const p of bibCountsBefore)await admin.request('/api/data.php?table=players',{action:'update',data:{bibs_taken_count:p.count},filters:[{column:'id',operator:'eq',value:p.id}]});if(writeOffSeasonId)await admin.request('/api/data.php?table=finance_seasons',{action:'delete',filters:[{column:'id',operator:'eq',value:writeOffSeasonId}]});for(const id of [gid,past,votingGame].filter(Boolean))await admin.request('/api/data.php?table=games',{action:'delete',filters:[{column:'id',operator:'eq',value:id}]});}
 console.log('PASS disposable match fixtures cleaned up');
 const originalMember=accessBefore.members.find(m=>m.role==='viewer');
 try {
  await admin.request('/api/auth/access.php',{action:'admin_upsert_access',p_email:originalMember.email,p_role:originalMember.role,p_active:false,p_player_id:originalMember.player_id});
  await admin.request('/api/club.php',undefined,404,{'X-FC-Preview':originalMember.preview_key});
  await admin.request('/api/auth/access.php',{action:'admin_upsert_access',p_email:originalMember.email,p_role:'player',p_active:true,p_player_id:originalMember.player_id});
  const assigned=await session().login('viewer');const identity=await assigned.request('/api/auth/access.php');assert.equal(identity.profile.role,'player');assert.equal(identity.profile.player_id,originalMember.player_id);
 } finally {await admin.request('/api/auth/access.php',{action:'admin_upsert_access',p_email:originalMember.email,p_role:originalMember.role,p_active:originalMember.active,p_player_id:originalMember.player_id});}
 console.log('PASS profile assignment to an existing player and restoration');
})().catch(e=>{console.error(e);process.exitCode=1;});
