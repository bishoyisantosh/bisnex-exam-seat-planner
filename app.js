"use strict";
const by=id=>document.getElementById(id),val=id=>by(id).value;
const el=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=String(text);return node;};
const bind=(id,fn)=>by(id).addEventListener("click",fn);
function output(items){let out=by("out");out.replaceChildren();let m=el("div","metrics");items.forEach(([k,v])=>{let d=el("div","metric");d.append(el("span","",k),el("strong","",v));m.append(d);});out.append(m);}
function heading(t){by("out").append(el("h3","",t));}
function note(t){by("out").append(el("p","note",t));}
function error(t){by("out").replaceChildren(el("p","error",t));}
function list(items){let ul=el("ol","");items.forEach(t=>ul.append(el("li","",t)));by("out").append(ul);}
function table(headers,rows){if(!rows.length){note("No records to display.");return;}let wrap=el("div","table-wrap"),t=el("table",""),thead=el("thead",""),tr=el("tr","");headers.forEach(h=>{let th=el("th","",h);th.scope="col";tr.append(th)});thead.append(tr);t.append(thead);let tbody=el("tbody","");for(let row of rows){let r=el("tr","");row.forEach(v=>r.append(el("td","",v)));tbody.append(r);}t.append(tbody);wrap.append(t);by("out").append(wrap);}
function download(name,contents,type){let url=URL.createObjectURL(new Blob([contents],{type:type+";charset=utf-8"})),a=el("a","");a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function csvDownload(name,rows){const safe=v=>{let s=String(v??"");if(/^[\s]*[=+@-]/.test(s)&&!/^[-+]?\d+(?:\.\d+)?$/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};download(name,rows.map(r=>r.map(safe).join(",")).join("\r\n"),"text/csv");}
let latest=[];function run(){latest=[];try{let x=plan(val("students"),Number(val("cols")),Number(val("rows")));output([["Room",val("room")||"Not set"],["Assigned",x.seats.length],["Empty seats",x.cols*x.rows-x.seats.length],["Adjacent same-class pairs",x.conflicts]]);heading("Seating grid");let grid=[];for(let r=0;r<x.rows;r++)grid.push(Array.from({length:x.cols},(_,c)=>{let s=x.seats[r*x.cols+c];return s?s.group+" · "+s.roll:"Empty"}));table(Array.from({length:x.cols},(_,i)=>"Seat "+(i+1)),grid);latest=x.seats.map((s,i)=>[val("room"),Math.floor(i/x.cols)+1,i%x.cols+1,s.group,s.roll]);note("Confirm room capacity and seating rules before use.");}catch(e){error(e.message)}}bind("run",run);bind("download",()=>csvDownload("seating.csv",[["Room","Row","Column","Class","Roll"],...latest]));bind("print",()=>window.print());run();
