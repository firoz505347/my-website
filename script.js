document.getElementById("leadForm").addEventListener("submit",function(e){
  e.preventDefault();
  var f=new FormData(e.target);
  var m="হ্যালো, আমি "+f.get("name")+"।"
   +(f.get("biz")?"\nব্যবসা/পেজ: "+f.get("biz"):"")
   +"\nসার্ভিস: "+f.get("svc")
   +(f.get("budget")?"\nমাসিক বাজেট: "+f.get("budget")+" টাকা":"")
   +(f.get("msg")?"\n"+f.get("msg"):"");
  window.open("https://wa.me/8801747045151?text="+encodeURIComponent(m),"_blank");
});
