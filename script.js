var WA="8801747045151";
var lf=document.getElementById("leadForm");
if(lf){lf.addEventListener("submit",function(e){
  e.preventDefault();
  var f=new FormData(e.target);
  var m="হ্যালো, আমি "+f.get("name")+"।"
   +(f.get("biz")?"\nব্যবসা/পেজ: "+f.get("biz"):"")
   +"\nসার্ভিস: "+f.get("svc")
   +(f.get("budget")?"\nমাসিক বাজেট: "+f.get("budget")+" টাকা":"")
   +(f.get("msg")?"\n"+f.get("msg"):"");
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(m),"_blank");
});}
var grid=document.getElementById("products");
if(grid&&window.PRODUCTS){
  var chips=document.getElementById("chips"),cur="সব";
  function draw(){
    grid.textContent="";
    window.PRODUCTS.filter(function(p){return cur==="সব"||p.cat===cur}).forEach(function(p){
      var c=document.createElement("article");c.className="product";
      var th=document.createElement("div");th.className="th";th.textContent=p.name.charAt(0);
      var b=document.createElement("div");b.className="pb";
      var tg=document.createElement("span");tg.className="tag";tg.textContent=p.cat;
      var h=document.createElement("h3");h.textContent=p.name;
      var d=document.createElement("p");d.textContent=p.desc;
      var pr=document.createElement("div");pr.className="price";pr.textContent=p.price?p.price:"দাম জানতে মেসেজ করুন";
      var a=document.createElement("a");a.className="btn primary";a.target="_blank";a.rel="noopener";a.textContent="অর্ডার করুন";
      a.href="https://wa.me/"+WA+"?text="+encodeURIComponent("হ্যালো, আমি \""+p.name+"\" নিতে চাই।");
      b.append(tg,h,d,pr,a);c.append(th,b);grid.appendChild(c);
    });
  }
  var cats=["সব"];window.PRODUCTS.forEach(function(p){if(cats.indexOf(p.cat)<0)cats.push(p.cat)});
  cats.forEach(function(k){
    var bt=document.createElement("button");bt.type="button";bt.textContent=k;if(k===cur)bt.className="on";
    bt.onclick=function(){cur=k;Array.prototype.forEach.call(chips.children,function(x){x.className=x===bt?"on":""});draw()};
    chips.appendChild(bt);
  });
  draw();
}
