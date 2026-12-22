/* Buildsify live connection (Supabase). Public key only: safe in the browser, because the database rules
   let visitors read approved rows and send new ones, and only the admin email can change anything. */
(function(){
var BS={url:'https://bqwlliitmnsqmbxytbwx.supabase.co',key:'sb_publishable_wSP1C4NIcjrtAnll2mREag_3ytI0J8Z',
  sample:true /* true: show the made-up sample listings under the real ones. Set to false at launch. */};
window.BS=BS;
var AUTH=null,IS_ADMIN=false,SK='bs-auth';

function jwt(t){try{return JSON.parse(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))}catch(e){return {}}}
function saveAuth(){try{if(AUTH)localStorage.setItem(SK,JSON.stringify(AUTH));else localStorage.removeItem(SK)}catch(e){}}
function hdr(extra){var h={apikey:BS.key,'Content-Type':'application/json'};if(AUTH&&AUTH.at)h.Authorization='Bearer '+AUTH.at;if(extra)for(var k in extra)h[k]=extra[k];return h}
function api(method,path,body,prefer){
  var o={method:method,headers:hdr(prefer?{Prefer:prefer}:null)};if(body!==undefined)o.body=JSON.stringify(body);
  return fetch(BS.url+'/rest/v1/'+path,o).then(function(r){
    if(r.status==204||r.status==201&&!prefer)return null;
    return r.text().then(function(t){var j=null;try{j=t?JSON.parse(t):null}catch(e){}if(!r.ok)throw new Error((j&&j.message)||('HTTP '+r.status));return j});
  });
}
function readHash(){
  var h=location.hash;if(h.indexOf('access_token=')<0)return;
  var p=new URLSearchParams(h.slice(1)),at=p.get('access_token'),rt=p.get('refresh_token');if(!at)return;
  var c=jwt(at);AUTH={at:at,rt:rt,exp:c.exp||0,email:c.email||''};saveAuth();
  history.replaceState(null,'',location.pathname+location.search);
}
function loadAuth(){try{AUTH=JSON.parse(localStorage.getItem(SK))||null}catch(e){AUTH=null}readHash()}
function refresh(){
  if(!AUTH||!AUTH.rt)return Promise.resolve();
  if(AUTH.exp&&AUTH.exp*1000>Date.now()+60000)return Promise.resolve();
  return fetch(BS.url+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:BS.key,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:AUTH.rt})})
   .then(function(r){return r.json()}).then(function(j){if(j&&j.access_token){var c=jwt(j.access_token);AUTH={at:j.access_token,rt:j.refresh_token,exp:c.exp||0,email:c.email||''};saveAuth()}else{AUTH=null;saveAuth()}}).catch(function(){});
}
function checkAdmin(){
  if(!AUTH)return Promise.resolve(false);
  return refresh().then(function(){return AUTH?api('GET','admins?select=email'):[]}).then(function(r){IS_ADMIN=!!(r&&r.length);return IS_ADMIN}).catch(function(){IS_ADMIN=false;return false});
}
function sendLink(email){
  var redirect=new URL('admin.html',location.href).href;
  return fetch(BS.url+'/auth/v1/otp?redirect_to='+encodeURIComponent(redirect),{method:'POST',headers:{apikey:BS.key,'Content-Type':'application/json'},body:JSON.stringify({email:email,create_user:true})})
   .then(function(r){return r.text().then(function(t){if(!r.ok){var j={};try{j=JSON.parse(t)}catch(e){}throw new Error(j.msg||j.error_description||j.message||('HTTP '+r.status))}})});
}
function logout(){AUTH=null;IS_ADMIN=false;saveAuth()}

window.BSAPI={api:api,isAdmin:function(){return IS_ADMIN},email:function(){return AUTH&&AUTH.email},sendLink:sendLink,logout:logout,checkAdmin:checkAdmin,ready:null};
loadAuth();
var adminReady=checkAdmin();BSAPI.ready=adminReady;

/* ---------- real listings into the existing directory ---------- */
function clean(s){return s==null?'':String(s)}
function mapListing(r){
  var c=byId(r.cat);if(!c)return null;
  var svc=clean(r.services).split(/\n|,/).map(function(x){return x.trim()}).filter(Boolean);
  return {real:true,rid:r.id,kind:r.kind,name:r.name,owner:r.owner||'',role:r.role||c.subs[0],firm:r.name,city:r.city||r.district||'Kerala',district:r.district||'',
   years:r.years||0,projects:0,rating:0,ver:!!r.verified,feat:!!r.featured,lic:r.licence||'',phone:r.phone,email:r.email||'',proj:[],svc:svc.length?svc:c.svc.slice(0,3),about:clean(r.about),img:r.img||'',cat:r.cat};
}
function loadReal(){
  return api('GET','listings?select=*&status=eq.approved&order=created_at.desc&limit=1000').then(function(rows){
    CATS.forEach(function(c){DATA[c.id]=DATA[c.id].filter(function(p){return !p.real})});
    (rows||[]).forEach(function(r){var p=mapListing(r);if(p)DATA[r.cat].push(p)});
    window.REAL_COUNT=(rows||[]).length;
    if(!BS.sample){CATS.forEach(function(c){DATA[c.id]=DATA[c.id].filter(function(p){return p.real})})}
    renderTiles();if(PAGE=='trade'&&cur)renderCards();
  }).catch(function(){});
}
window.bsReloadReal=loadReal;

/* ---------- admin view toggle (needs a real admin login) ---------- */
function loginPanel(msg){
  $('panel').innerHTML='<button class="x" id="cl">Close</button><h3 style="margin-top:46px">Admin login</h3><p>'+L('Enter the admin email. We will send you a login link.','അഡ്മിൻ ഇമെയിൽ നൽകൂ. ഞങ്ങൾ ലോഗിൻ ലിങ്ക് അയയ്ക്കും.')+'</p><div class="contact enqf"><input id="lgE" type="email" placeholder="admin@email" autocomplete="email"><button class="btn acc" id="lgGo">'+L('Send login link','ലോഗിൻ ലിങ്ക് അയയ്ക്കുക')+'</button></div><p id="lgMsg" class="mono mute">'+(msg||'')+'</p>';
  $('ov').hidden=false;
}
window.bsAdminToggle=function(){
  $('mn').hidden=true;
  adminReady.then(function(){
    if(!IS_ADMIN){
      if(AUTH&&AUTH.email)loginPanel(L('You are signed in as '+AUTH.email+', but this email is not the admin. Use the admin email.','നിങ്ങൾ '+AUTH.email+' ആയി ലോഗിൻ ചെയ്തിരിക്കുന്നു, പക്ഷേ ഇത് അഡ്മിൻ ഇമെയിൽ അല്ല.'));else loginPanel();
      return;
    }
    admin=!admin;ST.a=admin?1:0;saveSt();syncAdmin();if(PAGE=='trade')renderCards();renderTiles();if(window.onAdmin)onAdmin();
  });
};
document.addEventListener('click',function(e){
  var t=e.target.closest('button');if(!t)return;
  if(t.id=='lgGo'){var em=($('lgE').value||'').trim();if(!/^\S+@\S+\.\S+$/.test(em)){$('lgMsg').textContent=L('Enter a valid email.','ശരിയായ ഇമെയിൽ നൽകൂ.');return}
    $('lgMsg').textContent=L('Sending...','അയയ്ക്കുന്നു...');
    sendLink(em).then(function(){$('lgMsg').textContent=L('Done. Open the link in the email we sent to '+em+' on this device.',em+'-ലേക്ക് അയച്ച ഇമെയിലിലെ ലിങ്ക് ഈ ഉപകരണത്തിൽ തുറക്കൂ.')}).catch(function(x){$('lgMsg').textContent=L('Could not send: '+x.message,'അയയ്ക്കാനായില്ല: '+x.message)})}
  else if(t.dataset.rpr||t.dataset.rvf){
    var z=(t.dataset.rpr||t.dataset.rvf).split(':'),p=DATA[z[0]][+z[1]],patch=t.dataset.rpr?{featured:!p.feat}:{verified:!p.ver};
    api('PATCH','listings?id=eq.'+p.rid,patch,'return=minimal').then(function(){if(t.dataset.rpr)p.feat=!p.feat;else p.ver=!p.ver;toast(t.dataset.rpr?(p.feat?'Now featured':'Promotion removed'):(p.ver?'Marked as verified':'Verification removed'));if(PAGE=='trade')renderCards();renderTiles()}).catch(function(x){toast('Not saved: '+x.message)});
  }
  else if(t.id=='enq'){
    var n=($('eqn')||{}).value,ph=($('eqp')||{}).value,m=($('eqm')||{}).value,p=window.curProf;
    if(!p){toast('Sample only: nothing was sent');return}
    if(!n||n.trim().length<2||!ph||ph.trim().length<6){toast(L('Please add your name and phone number.','പേരും ഫോൺ നമ്പറും ചേർക്കൂ.'));return}
    if(!p.real){toast('Sample only: nothing was sent');return}
    api('POST','enquiries',{target_kind:p.kind||'pro',target_id:p.rid,target_name:p.name,from_name:n.trim(),from_phone:ph.trim(),message:(m||'').trim()},'return=minimal')
     .then(function(){$('ov').hidden=true;toast(L('Sent. The Buildsify team will pass it on.','അയച്ചു. Buildsify ടീം ഇത് കൈമാറും.'))}).catch(function(x){toast('Not sent: '+x.message)});
  }
},true);

/* ---------- forms ---------- */
function small(file,cb){
  if(!file){cb('');return}
  var fr=new FileReader();fr.onload=function(){var im=new Image();im.onload=function(){var w=Math.min(520,im.width),h=Math.round(im.height*w/im.width),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);cb(c.toDataURL('image/jpeg',.6))};im.onerror=function(){cb('')};im.src=fr.result};fr.onerror=function(){cb('')};fr.readAsDataURL(file);
}
function val(f,n){var e=f.elements[n];return e?String(e.value||'').trim():''}
var MAP={
 join:function(f,img){return ['listings',{kind:'pro',cat:val(f,'cat'),role:val(f,'role')||null,name:val(f,'name'),phone:val(f,'phone'),district:val(f,'district'),city:val(f,'district'),licence:val(f,'licence')||null,about:val(f,'about')||null,img:img||null}]},
 shop:function(f,img){return ['listings',{kind:'shop',cat:val(f,'cat'),role:null,name:val(f,'name'),owner:val(f,'owner')||null,phone:val(f,'phone'),district:val(f,'district'),city:val(f,'town')||val(f,'district'),licence:val(f,'gst')||null,about:val(f,'about')||null,img:img||null}]},
 brand:function(f){return ['brands',{name:val(f,'name'),makes:val(f,'makes')||null,sold_in:val(f,'where')||null,contact:val(f,'contact')||null,about:val(f,'about')||null}]},
 product:function(f,img){return ['products',{name:val(f,'name'),brand:val(f,'shop')||null,shop:val(f,'shop')||null,cat:val(f,'cat'),district:val(f,'district')||null,price_from:val(f,'pfrom')||null,price_to:val(f,'pto')||null,unit:val(f,'unit')||null,descr:val(f,'desc')||null,img:img||null}]},
 job:function(f){return ['jobs',{name:val(f,'name'),phone:val(f,'phone'),cat:val(f,'cat')||null,district:val(f,'district')||null,details:val(f,'details')||null}]}
};
document.addEventListener('submit',function(e){
  var f=e.target,kind=f.getAttribute&&f.getAttribute('data-own');if(!kind||!MAP[kind])return;
  e.preventDefault();
  if(f.elements.website&&f.elements.website.value)return; // honeypot: bots fill it
  var btn=f.querySelector('button[type=submit]');if(btn)btn.disabled=true;
  var file=f.querySelector('input[type=file]'),fl=file&&file.files&&file.files[0];
  small(fl,function(img){
    var m=MAP[kind](f,img);
    api('POST',m[0],m[1],'return=minimal').then(function(){
      f.reset();var d=$('done');d.hidden=false;if(d.scrollIntoView)d.scrollIntoView({behavior:'smooth',block:'center'});tx(d);toast(L('Sent. Thank you.','അയച്ചു. നന്ദി.'));
    }).catch(function(x){toast('Not sent: '+x.message)}).then(function(){if(btn)btn.disabled=false});
  });
},true);
/* honeypot field + role select that follows the trade */
document.querySelectorAll('form[data-own]').forEach(function(f){var h=document.createElement('input');h.name='website';h.tabIndex=-1;h.autocomplete='off';h.setAttribute('aria-hidden','true');h.style.cssText='position:absolute;left:-9999px;opacity:0;height:0;width:0';f.appendChild(h)});
document.querySelectorAll('select[name=role]').forEach(function(rs){
  var f=rs.form,cs=f&&f.elements.cat;function fill(){var c=byId(cs.value);rs.innerHTML=c?c.subs.map(function(s){return '<option>'+s+'</option>'}).join(''):'';tx(rs)}
  if(cs){cs.addEventListener('change',fill);fill()}
});

/* ---------- start ---------- */
loadReal().then(function(){return adminReady}).then(function(){
  if(!IS_ADMIN&&admin){admin=false;ST.a=0;saveSt();syncAdmin();renderTiles();if(PAGE=='trade')renderCards()}
  else{syncAdmin();renderTiles();if(PAGE=='trade')renderCards()}
  if(window.onAdmin)onAdmin();
});
})();
