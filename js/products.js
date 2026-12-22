/* Buildsify: new products, add-your-shop form, approval queue.
   Sample only: everything is saved in this browser (localStorage), nothing is sent anywhere. */
(function(){
var ML={
"New products":"പുതിയ ഉൽപ്പന്നങ്ങൾ","Fresh on the shelf.":"പുതുതായി എത്തിയവ.",
"New products from shops and brands across Kerala. Prices are sample ranges.":"കേരളത്തിലെ കടകളിൽ നിന്നും ബ്രാൻഡുകളിൽ നിന്നുമുള്ള പുതിയ ഉൽപ്പന്നങ്ങൾ. വിലകൾ മാതൃകാ പരിധികളാണ്.",
"Search products or brands":"ഉൽപ്പന്നം അല്ലെങ്കിൽ ബ്രാൻഡ് തിരയുക","Get a quote":"വില ചോദിക്കുക","See suppliers":"വിതരണക്കാരെ കാണുക","NEW":"പുതിയത്","Featured":"ഫീച്ചർഡ്",
"Feature on home page":"ഹോം പേജിൽ കാണിക്കുക","Remove from home page":"ഹോം പേജിൽ നിന്ന് നീക്കുക","Waiting for approval":"അംഗീകാരത്തിനായി കാത്തിരിക്കുന്നു","Approve":"അംഗീകരിക്കുക","Reject":"നിരസിക്കുക",
"New shops and brands":"പുതിയ കടകളും ബ്രാൻഡുകളും","Selling something?":"എന്തെങ്കിലും വിൽക്കുന്നുണ്ടോ?","Add your shop, brand or product":"നിങ്ങളുടെ കട, ബ്രാൻഡ്, ഉൽപ്പന്നം ചേർക്കുക",
"Shops, dealers and brands can add themselves. The Buildsify team checks each one before it goes live.":"കടകൾക്കും ഡീലർമാർക്കും ബ്രാൻഡുകൾക്കും സ്വയം ചേരാം. ലൈവ് ആകുന്നതിന് മുമ്പ് Buildsify ടീം ഓരോന്നും പരിശോധിക്കും.",
"Shop or supplier":"കട അല്ലെങ്കിൽ വിതരണക്കാരൻ","Brand":"ബ്രാൻഡ്","Product":"ഉൽപ്പന്നം",
"Shop name":"കടയുടെ പേര്","Owner name":"ഉടമയുടെ പേര്","Phone number":"ഫോൺ നമ്പർ","What do you sell?":"എന്താണ് വിൽക്കുന്നത്?","Town":"സ്ഥലം","GST number (optional)":"GST നമ്പർ (ഐച്ഛികം)","About your shop":"നിങ്ങളുടെ കടയെക്കുറിച്ച്",
"Brand name":"ബ്രാൻഡിന്റെ പേര്","What does the brand make?":"ബ്രാൻഡ് എന്താണ് നിർമ്മിക്കുന്നത്?","Where is it sold? (districts)":"എവിടെ ലഭിക്കും? (ജില്ലകൾ)","Dealer enquiry phone or email":"ഡീലർ അന്വേഷണത്തിനുള്ള ഫോൺ / ഇമെയിൽ","About the brand":"ബ്രാൻഡിനെക്കുറിച്ച്",
"Product name":"ഉൽപ്പന്നത്തിന്റെ പേര്","Category":"വിഭാഗം","Price from (₹)":"വില തുടങ്ങുന്നത് (₹)","Price to (₹)":"വില അവസാനം (₹)","Sold per (bag, tonne, sq ft...)":"യൂണിറ്റ് (ബാഗ്, ടൺ, ചതുരശ്ര അടി...)","Your shop or brand":"നിങ്ങളുടെ കട / ബ്രാൻഡ്","Short description":"ചെറിയ വിവരണം","Photo (optional)":"ഫോട്ടോ (ഐച്ഛികം)",
"Send for approval":"അംഗീകാരത്തിനായി അയയ്ക്കുക","Thank you. It is waiting for approval.":"നന്ദി. അംഗീകാരത്തിനായി കാത്തിരിക്കുന്നു.",
"In this sample, it is saved only in this browser. Switch on Admin view to approve it.":"ഈ മാതൃകയിൽ ഇത് ഈ ബ്രൗസറിൽ മാത്രം സേവ് ചെയ്യുന്നു. അംഗീകരിക്കാൻ അഡ്മിൻ വ്യൂ ഓണാക്കൂ.",
"Approved":"അംഗീകരിച്ചു","Rejected":"നിരസിച്ചു","Nothing matches. Try another word.":"ഒന്നും ചേരുന്നില്ല. മറ്റൊരു വാക്ക് നോക്കൂ.","All":"എല്ലാം",
"Add":"ചേർക്കുക","Sample products. Names, brands and prices are made up.":"മാതൃകാ ഉൽപ്പന്നങ്ങൾ. പേരുകളും ബ്രാൻഡുകളും വിലകളും സാങ്കൽപ്പികമാണ്.","See all new products":"എല്ലാ പുതിയ ഉൽപ്പന്നങ്ങളും കാണുക"
};
Object.keys(ML).forEach(function(k){MLMAP[k]=ML[k]});

var P=[
['p1','Low-carbon blended cement','Sample brand A','cementsteel','₹350 to ₹390','per 50 kg bag','Lower heat, good for roof slabs and plastering.','Sree Traders','Kozhikode',1],
['p2','TMT Fe 550D bars','Sample brand B','cementsteel','₹62 to ₹68','per kg','Earthquake-resistant bars, cut and bent to your bar bending schedule.','Malabar Traders','Kochi',1],
['p3','Interlocking earth blocks','Sample brand C','bricks','₹38 to ₹46','per block','Compressed blocks that need less cement and plaster.','Kairali Suppliers','Thrissur',1],
['p4','Washed M-sand, plastering grade','Sample brand D','bricks','₹4,200 to ₹5,000','per load of 3 tonnes','Washed and graded, with a free sample bag.','Royal Suppliers','Palakkad',0],
['p5','Large-format vitrified tiles 1200 x 600','Sample brand E','tileshop','₹95 to ₹160','per sq ft','Slim large slabs, fewer joints, in marble and stone looks.','Pearl Tiles','Kozhikode',1],
['p6','Wall-hung toilet with concealed cistern','Sample brand F','tileshop','₹14,500 to ₹22,000','per set','Water-saving dual flush with a soft-close seat.','Metro Tiles','Kochi',1],
['p7','Anti-skid wood-look bathroom tiles','Sample brand A','tileshop','₹48 to ₹72','per sq ft','Grip for wet floors, looks like timber.','Al Noor Tiles','Malappuram',0],
['p8','Weather-proof exterior emulsion','Sample brand B','painthw','₹4,800 to ₹6,300','per 20 litre','Algae-resistant coat made for the monsoon, with a 10 year warranty.','Lakshmi Hardware','Kannur',1],
['p9','Cordless drill, 18 V','Sample brand C','painthw','₹3,900 to ₹5,600','per piece','Two batteries, carry case and a full bit set.','Southern Hardware','Kottayam',0],
['p10','Marine plywood, 19 mm, BWP grade','Sample brand D','timber','₹150 to ₹210','per sq ft','Boil-proof ply for kitchens and bathroom cabinets.','St. Thomas Timbers','Kottayam',1],
['p11','Engineered wood flooring planks','Sample brand E','timber','₹180 to ₹320','per sq ft','Real wood top layer, click-lock fitting.','Sree Timbers','Thiruvananthapuram',0],
['p12','Smart Wi-Fi switch set, 6 module','Sample brand F','elecplumb','₹5,500 to ₹8,500','per set','Control lights and fans from your phone.','Metro Agencies','Kochi',1],
['p13','CPVC pipes and fittings','Sample brand A','elecplumb','₹65 to ₹140','per metre','Hot and cold water lines, 50 year design life.','Pearl Agencies','Thrissur',0],
['p14','Solar water heater, 200 litre','Sample brand B','elecplumb','₹24,000 to ₹33,000','per unit','Suits a family of 5, with a 5 year tank warranty.','Kairali Agencies','Kozhikode',1],
['p15','Mini excavator with operator','Sample brand C','rental','₹7,500 to ₹11,000','per day','Good for plot levelling and foundation trenches.','Royal Hire Services','Malappuram',0],
['p16','Mobile concrete pump','Sample brand D','rental','₹9,000 to ₹14,000','per pour','For slabs where the truck cannot reach.','Malabar Hire Services','Kochi',1],
['p17','Crystalline waterproofing coat','Sample brand E','waterproofing','₹1,900 to ₹2,700','per 20 kg','Seals tiny cracks from inside the concrete.','Metro Agencies','Kannur',1],
['p18','UPVC sliding window system','Sample brand F','glass','₹520 to ₹780','per sq ft','Termite-proof frames with a mesh shutter.','Southern Hardware','Thrissur',0]
].map(function(a){return {id:a[0],name:a[1],brand:a[2],cat:a[3],price:a[4],unit:a[5],desc:a[6],shop:a[7],city:a[8],isNew:!!a[9]}});

ST.pf=ST.pf||{};
var PAGE_=document.body.dataset.page,REALP=[],NEWS=[];

function allProducts(){
  var real=REALP.map(function(r){return {id:'r'+r.id,rid:r.id,real:true,name:r.name,brand:r.brand||'',cat:byId(r.cat)?r.cat:'cementsteel',price:r.price_from?('₹'+r.price_from+(r.price_to?' to ₹'+r.price_to:'')):'',unit:r.unit?'per '+r.unit:'',desc:r.descr||'',shop:r.shop||'',city:r.district||'',isNew:true,img:r.img,feat:!!r.featured}});
  return real.concat(BS.sample?P:[]);
}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function isFeat(p){return p.real?p.feat:ST.pf[p.id]}
function pcard(p){
  var c=byId(p.cat)||{name:'',id:p.cat},bg=p.img?p.img:'img/trades/'+p.cat+'.jpg',feat=isFeat(p);
  return '<article class="prod'+(feat?' feat':'')+'"><div class="pimg" style="background-image:url('+esc(bg)+')">'+(p.isNew?'<span class="newb">NEW</span>':'')+(feat?'<span class="newb fb2">Featured</span>':'')+'</div><div class="pbd"><span class="mono mute">'+esc(c.name)+'</span><h3>'+esc(p.name)+'</h3><p class="pm">'+esc(p.brand)+(p.shop&&p.shop!=p.brand?' · '+esc(p.shop):'')+(p.city?', '+esc(tr(p.city)):'')+'</p><p class="pd">'+esc(p.desc)+'</p><div class="price"><b>'+esc(p.price)+'</b> <span>'+esc(p.unit)+'</span></div><div class="row"><button class="p" data-quote="'+esc(p.id)+'">Get a quote</button><a class="btn" href="trade.html?c='+esc(p.cat)+'">See suppliers</a></div>'+
  (admin?'<div class="adm"><button data-pf="'+esc(p.id)+'">'+(feat?'Remove from home page':'Feature on home page')+'</button></div>':'')+'</div></article>';
}
var pcat='All';
function sorted(){return allProducts().sort(function(a,b){return (isFeat(b)?1:0)-(isFeat(a)?1:0)})}

function renderHome(){
  var e=$('homeProd');if(e===DUM)return;
  var l=sorted().slice(0,4);$('newprod').hidden=!l.length;
  e.innerHTML=l.map(pcard).join('');tx(e);
}
function renderPage(){
  if(PAGE_!='products')return;
  var q=($('pq2').value||'').toLowerCase(),list=sorted(),cats={};
  list.forEach(function(p){cats[p.cat]=1});
  $('pchips').innerHTML=['All'].concat(Object.keys(cats)).map(function(id){var n=id=='All'?'All':byId(id).name;return '<button class="chip" aria-pressed="'+(id==pcat)+'" data-pc="'+id+'">'+n+'</button>'}).join('');
  list=list.filter(function(p){return (pcat=='All'||p.cat==pcat)&&(!q||(p.name+' '+p.brand+' '+p.shop+' '+(byId(p.cat)||{}).name).toLowerCase().indexOf(q)>=0)});
  $('pgrid').innerHTML=list.length?list.map(pcard).join(''):'<p class="none" style="padding:24px;background:var(--bg)">Nothing matches. Try another word.</p>';
  $('queue').hidden=!admin;
  $('newShops').hidden=!NEWS.length;
  $('nsl').innerHTML=NEWS.map(function(x){return '<div class="qi"><div><span class="mono mute">'+x.t+'</span><h4>'+esc(x.name)+'</h4><p>'+esc(x.line)+'</p></div></div>'}).join('');
  tx();
}
window.onAdmin=function(){renderPage();renderHome()};

document.addEventListener('click',function(e){
  var t=e.target.closest('button');if(!t)return;
  if(t.dataset.pc){pcat=t.dataset.pc;renderPage()}
  else if(t.dataset.pf){
    var id=t.dataset.pf,p=allProducts().filter(function(x){return x.id==id})[0];
    if(p&&p.real){BSAPI.api('PATCH','products?id=eq.'+p.rid,{featured:!p.feat},'return=minimal').then(function(){REALP.forEach(function(r){if(r.id==p.rid)r.featured=!r.featured});toast(!p.feat?'Now featured on the home page':'Removed from the home page');renderPage();renderHome()}).catch(function(x){toast('Not saved: '+x.message)})}
    else{ST.pf[id]=!ST.pf[id];if(!ST.pf[id])delete ST.pf[id];saveSt();toast(ST.pf[id]?'Now featured on the home page':'Removed from the home page');renderPage();renderHome()}
  }
  else if(t.dataset.quote){
    var id2=t.dataset.quote,p2=allProducts().filter(function(x){return x.id==id2})[0];
    if(p2&&p2.real)quoteBox(p2);else toast('Sample only: nothing was sent');
  }
  else if(t.dataset.tab){showTab(t.dataset.tab)}
  else if(t.id=='qsend'){
    var n=$('qn').value.trim(),ph=$('qp').value.trim(),m=$('qm').value.trim(),p3=window.quoteP;
    if(n.length<2||ph.length<6){toast(L('Please add your name and phone number.','പേരും ഫോൺ നമ്പറും ചേർക്കൂ.'));return}
    BSAPI.api('POST','enquiries',{target_kind:'product',target_id:p3.rid,target_name:p3.name,from_name:n,from_phone:ph,message:m},'return=minimal').then(function(){$('ov').hidden=true;toast(L('Sent. The Buildsify team will pass it on.','അയച്ചു. Buildsify ടീം ഇത് കൈമാറും.'))}).catch(function(x){toast('Not sent: '+x.message)});
  }
});
function quoteBox(p){window.quoteP=p;$('panel').innerHTML='<button class="x" id="cl">Close</button><h3 style="margin-top:46px">'+esc(p.name)+'</h3><p>'+L('Ask for a price. The Buildsify team passes your request to the seller.','വില ചോദിക്കൂ. നിങ്ങളുടെ അഭ്യർത്ഥന Buildsify ടീം വിൽപ്പനക്കാരന് കൈമാറും.')+'</p><div class="contact enqf"><input id="qn" placeholder="'+L('Your name','നിങ്ങളുടെ പേര്')+'"><input id="qp" type="tel" placeholder="'+L('Your phone number','നിങ്ങളുടെ ഫോൺ നമ്പർ')+'"><textarea id="qm" placeholder="'+L('How many, and where to deliver?','എത്ര വേണം, എവിടെ എത്തിക്കണം?')+'"></textarea><button class="btn acc" id="qsend">'+L('Send','അയയ്ക്കുക')+'</button></div>';$('ov').hidden=false;tx($('panel'))}
if($('pq2')!==DUM)$('pq2').addEventListener('input',renderPage);

/* add.html */
function showTab(n){
  ['shop','brand','product'].forEach(function(k){var f=$('f-'+k);if(f!==DUM)f.hidden=(k!=n);var b=document.querySelector('[data-tab="'+k+'"]');if(b)b.setAttribute('aria-pressed',k==n)});
  $('done').hidden=true;
}
if(PAGE_=='add'){
  document.querySelectorAll('select[data-mats]').forEach(function(s){s.innerHTML=CATS.filter(function(c){return c.m}).map(function(c){return '<option value="'+c.id+'">'+c.name+'</option>'}).join('')});
  document.querySelectorAll('select[data-all]').forEach(function(s){s.innerHTML=CATS.map(function(c){return '<option value="'+c.id+'">'+c.name+'</option>'}).join('')});
  var h=(location.hash||'#shop').slice(1);showTab(['shop','brand','product'].indexOf(h)>=0?h:'shop');
}

/* load real products, new shops and brands */
function loadP(){
  var a=BSAPI.api('GET','products?select=*&status=eq.approved&order=created_at.desc&limit=500').then(function(r){REALP=r||[]}).catch(function(){});
  var b=PAGE_=='products'?Promise.all([BSAPI.api('GET','brands?select=name,makes,sold_in&status=eq.approved&order=created_at.desc&limit=12'),BSAPI.api('GET','listings?select=name,cat,district&kind=eq.shop&status=eq.approved&order=created_at.desc&limit=12')]).then(function(x){
    NEWS=(x[1]||[]).map(function(r){return {t:'Shop or supplier',name:r.name,line:[(byId(r.cat)||{}).name,r.district].filter(Boolean).join(' · ')}}).concat((x[0]||[]).map(function(r){return {t:'Brand',name:r.name,line:[r.makes,r.sold_in].filter(Boolean).join(' · ')}}))}).catch(function(){}):Promise.resolve();
  return Promise.all([a,b]);
}
renderPage();renderHome();
loadP().then(function(){return BSAPI.ready}).then(function(){renderPage();renderHome()});
})();
