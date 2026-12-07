var WA="8801747045151";
function wa(t){return "https://wa.me/"+WA+"?text="+encodeURIComponent(t)}
function $(i){return document.getElementById(i)}
function taka(n){return "৳ "+Number(n).toLocaleString("bn-BD")}
/* shared widgets: cart drawer + chat */
var box=document.createElement("div");
box.innerHTML='<div class="ov" id="ov"></div><aside class="cart" id="cart" aria-label="কার্ট"><h3>আপনার কার্ট <button type="button" id="cx" aria-label="বন্ধ">×</button></h3><ul id="cl"></ul><div class="ft"><div class="tot" id="ct"></div><a class="btn" id="co" target="_blank" rel="noopener">WhatsApp-এ অর্ডার পাঠান</a></div></aside>'
+'<div class="chat" id="chat"><div class="chatbox"><div class="ch">WhatsApp-এ চ্যাট করুন</div><div class="cm"><div>কীভাবে সাহায্য করতে পারি?</div></div><form id="cf"><input id="cin" placeholder="আপনার মেসেজ লিখুন" autocomplete="off"><button aria-label="পাঠান">➤</button></form></div><button type="button" id="cb">যোগাযোগ করুন</button></div>';
document.body.appendChild(box);
$("cb").onclick=function(){$("chat").classList.toggle("on")};
$("cf").onsubmit=function(e){e.preventDefault();window.open(wa($("cin").value||"হ্যালো, আমি AD Wave সম্পর্কে জানতে চাই।"),"_blank")};
/* cart */
var cart=[];try{cart=JSON.parse(localStorage.getItem("cart")||"[]")}catch(e){}
function save(){try{localStorage.setItem("cart",JSON.stringify(cart))}catch(e){}}
function openCart(on){$("cart").classList.toggle("on",on);$("ov").classList.toggle("on",on)}
function renderCart(){
  var l=$("cl"),sum=0,n=0,msg="হ্যালো, আমি এগুলো অর্ডার করতে চাই:";l.textContent="";
  cart.forEach(function(it,i){
    n+=it.qty;sum+=it.price*it.qty;msg+="\n- "+it.name+" x"+it.qty+(it.price?" ("+taka(it.price*it.qty)+")":"");
    var li=document.createElement("li"),s=document.createElement("span"),m=document.createElement("button"),p=document.createElement("button");
    s.textContent=it.name+" x"+it.qty;m.textContent="−";p.textContent="+";m.setAttribute("aria-label","কমান");p.setAttribute("aria-label","বাড়ান");
    m.onclick=function(){it.qty--;if(it.qty<1)cart.splice(i,1);save();renderCart()};p.onclick=function(){it.qty++;save();renderCart()};
    li.append(s,m,p);l.appendChild(li);
  });
  if(!cart.length){var e=document.createElement("li");e.textContent="কার্ট ফাঁকা।";l.appendChild(e)}
  if(sum)msg+="\nমোট: "+taka(sum);
  $("ct").textContent=sum?"মোট: "+taka(sum):(cart.length?"দাম WhatsApp-এ জানানো হবে":"");
  $("co").href=wa(msg);$("co").style.display=cart.length?"block":"none";
  Array.prototype.forEach.call(document.querySelectorAll(".cartn"),function(x){x.textContent=n});
}
function addCart(p){var f=cart.filter(function(c){return c.name===p.name})[0];if(f)f.qty++;else cart.push({name:p.name,price:p.price||0,qty:1});save();renderCart();openCart(true)}
$("cx").onclick=$("ov").onclick=function(){openCart(false)};
Array.prototype.forEach.call(document.querySelectorAll(".cartbtn"),function(b){b.onclick=function(){openCart(true)}});
renderCart();
/* lead form */
var lf=$("leadForm");
if(lf)lf.addEventListener("submit",function(e){e.preventDefault();var f=new FormData(e.target);
  window.open(wa("হ্যালো, আমি "+f.get("name")+"।"+(f.get("biz")?"\nব্যবসা/পেজ: "+f.get("biz"):"")+"\nসার্ভিস: "+f.get("svc")+(f.get("budget")?"\nমাসিক বাজেট: "+f.get("budget")+" টাকা":"")+(f.get("msg")?"\n"+f.get("msg"):"")),"_blank")});
/* categories + shop */
var P=window.PRODUCTS||[],cats=[];P.forEach(function(p){if(cats.indexOf(p.cat)<0)cats.push(p.cat)});
var qs=new URLSearchParams(location.search),curCat=qs.get("cat")||"সব",q=(qs.get("q")||"").toLowerCase();
var cg=$("cats");
if(cg)cats.slice(0,5).forEach(function(k){
  var a=document.createElement(cg.dataset.link?"a":"button");a.className="cat";a.textContent=k;
  if(cg.dataset.link)a.href="store.html?cat="+encodeURIComponent(k);else a.onclick=function(){curCat=k;draw()};
  cg.appendChild(a)});
var grid=$("products");
function draw(){
  if(!grid)return;grid.textContent="";
  Array.prototype.forEach.call(document.querySelectorAll("#chips button"),function(b){b.className=b.textContent===curCat?"on":""});
  var list=P.filter(function(p){return(curCat==="সব"||p.cat===curCat)&&(!q||(p.name+p.desc+p.cat).toLowerCase().indexOf(q)>-1)});
  if(!list.length){var e=document.createElement("p");e.className="empty";e.textContent="কোনো প্রোডাক্ট পাওয়া যায়নি।";grid.appendChild(e)}
  list.forEach(function(p){
    var c=document.createElement("article");c.className="product";
    var th=document.createElement("div");th.className="th";th.textContent=p.name.charAt(0);
    var b=document.createElement("div");b.className="pb";
    var tg=document.createElement("span");tg.className="tag";tg.textContent=p.cat;
    var h=document.createElement("h3");h.textContent=p.name;
    var d=document.createElement("p");d.textContent=p.desc;
    var pr=document.createElement("div");pr.className="price";pr.textContent=p.price?taka(p.price):"দাম জানতে মেসেজ করুন";
    var a=document.createElement("button");a.type="button";a.className="btn primary";a.textContent="কার্টে যোগ করুন";a.onclick=function(){addCart(p)};
    b.append(tg,h,d,pr,a);c.append(th,b);grid.appendChild(c)});
}
var ch=$("chips");
if(ch){["সব"].concat(cats).forEach(function(k){var b=document.createElement("button");b.type="button";b.textContent=k;b.onclick=function(){curCat=k;draw()};ch.appendChild(b)});draw()}
/* banner slider */
var sl=$("slider");
if(sl){var S=sl.querySelectorAll(".slide"),si=0;
  function show(n){si=(n+S.length)%S.length;S.forEach(function(s,i){s.classList.toggle("on",i===si)})}
  $("sp").onclick=function(){show(si-1)};$("sn").onclick=function(){show(si+1)};show(0);
  if(!matchMedia("(prefers-reduced-motion:reduce)").matches){var t=setInterval(function(){show(si+1)},5000);sl.onmouseenter=function(){clearInterval(t)}}}
