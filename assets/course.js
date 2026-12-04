var C=window.COURSE,S=C.sections,QZ=C.quiz,KEY=C.key,st={done:{},chk:{},cur:0};
try{var s=localStorage.getItem(KEY);if(s)st=JSON.parse(s)}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
function chkHTML(el,spec,idx){
  var p=spec.split("|"),h="";
  for(var i=0;i<p.length;i+=2){var id=p[i],c=st.chk[id];
    h+='<label class="chk'+(c?' d':'')+'"><input type="checkbox" data-id="'+id+'"'+(c?' checked':'')+'><span>'+p[i+1]+'</span></label>'}
  el.innerHTML=h;
}
function pct(){
  var tot=0,dn=0;S.forEach(function(s){var m=s.h.match(/data-chk="([^"]+)"/);var n=m?m[1].split("|").length/2:0;if(s.proj)n+=s.proj.split("|").length/2;tot+=n});
  for(var k in st.chk)if(st.chk[k])dn++;
  return Math.round(dn/tot*100);
}
function secDone(i){
  var s=S[i],ids=[],m=s.h.match(/data-chk="([^"]+)"/);
  if(m){var p=m[1].split("|");for(var j=0;j<p.length;j+=2)ids.push(p[j])}
  if(s.proj){var q=s.proj.split("|");for(var j=0;j<q.length;j+=2)ids.push(q[j])}
  return ids.length>0&&ids.every(function(x){return st.chk[x]});
}
function upd(){
  var p=pct();document.getElementById("pb").style.width=p+"%";document.getElementById("ptx").textContent=p+"% done";
  document.querySelectorAll("#nav button").forEach(function(b,i){b.classList.toggle("done",secDone(i))});
}
function drawNav(){
  var n=document.getElementById("nav");n.innerHTML="";
  S.forEach(function(s,i){var b=document.createElement("button");b.textContent=s.t;b.className=i===st.cur?"on":"";
    b.onclick=function(){go(i)};n.appendChild(b)});
}
function go(i){
  st.cur=i;save();var m=document.getElementById("main");
  m.innerHTML=S[i].h+'<div class="nx"><button class="g" id="pv">← Back</button><button id="nt">Next →</button></div>';
  var dc=m.querySelector("[data-chk]");if(dc)chkHTML(dc,dc.getAttribute("data-chk"));
  if(S[i].proj){var pe=document.getElementById("proj");chkHTML(pe,S[i].proj)}
  m.querySelectorAll("pre").forEach(function(pr){var b=document.createElement("button");b.className="cp";b.textContent="Copy";
    b.onclick=function(){var t=pr.querySelector("code").innerText;
      try{navigator.clipboard.writeText(t).then(function(){b.textContent="Copied!"},function(){b.textContent="Select text"})}catch(e){b.textContent="Select text"}
      setTimeout(function(){b.textContent="Copy"},1500)};pr.appendChild(b)});
  m.querySelectorAll("input[data-id]").forEach(function(c){c.onchange=function(){st.chk[c.dataset.id]=c.checked;c.parentNode.classList.toggle("d",c.checked);save();upd()}});
  if(i===S.length-1)drawQuiz();
  document.getElementById("pv").style.visibility=i?"visible":"hidden";
  document.getElementById("nt").style.visibility=i<S.length-1?"visible":"hidden";
  document.getElementById("pv").onclick=function(){go(i-1)};document.getElementById("nt").onclick=function(){go(i+1)};
  drawNav();upd();window.scrollTo(0,0);
  var on=document.querySelector("#nav .on");if(on)on.scrollIntoView({inline:"center",block:"nearest"});
}
function drawQuiz(){
  var q=document.getElementById("quiz"),score=0,ans=0;q.innerHTML="";
  var res=document.createElement("div");res.className="mk";
  QZ.forEach(function(x){
    var d=document.createElement("div");d.className="q";d.innerHTML="<p>"+x[0]+"</p>";
    x[1].forEach(function(o,i){var b=document.createElement("button");b.textContent=o;
      b.onclick=function(){if(d.dataset.a)return;d.dataset.a=1;ans++;
        var bs=d.querySelectorAll("button");bs[x[2]].classList.add("ok");
        if(i===x[2])score++;else b.classList.add("no");
        res.textContent="Score: "+score+" / "+ans+" answered (of "+QZ.length+")"};d.appendChild(b)});
    q.appendChild(d)});
  q.appendChild(res);
}
document.getElementById("rs").onclick=function(){st={done:{},chk:{},cur:0};save();go(0)};
go(Math.min(st.cur||0,S.length-1));
