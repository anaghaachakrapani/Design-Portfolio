// Fill these in once. Anything left empty ("") is not shown on the page.
(function(){
  var d={email:"",portfolio:""};   // a personal email address, and "https://..."
  var p=document.getElementById("contact"),add=function(h,t){if(p.childNodes.length)p.append(" \u00b7 ");var a=document.createElement("a");a.href=h;a.textContent=t;p.append(a)};
  if(d.email)add("mailto:"+d.email,d.email);
  if(d.portfolio)add(d.portfolio,d.portfolio.replace(/^https?:\/\//,""));
  p.hidden=!p.childNodes.length;
})();
