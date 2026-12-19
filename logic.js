"use strict";
function plan(input,cols,rows){
if(!Number.isInteger(cols)||cols<1||cols>12||!Number.isInteger(rows)||rows<1||rows>30)throw Error("Choose 1–12 seats across and 1–30 rows.");
let students=input.trim().split(/\r?\n/).filter(x=>x.trim()).map((s,i)=>{let x=s.split(",").map(v=>v.trim());if(x.length!==2||!x[0]||!x[1])throw Error("Check line "+(i+1)+": use Class, Roll.");return {group:x[0],roll:x[1]};});
if(!students.length)throw Error("Enter at least one student.");if(students.length>cols*rows)throw Error("Room capacity is "+cols*rows+"; "+students.length+" students entered.");
let ids=new Set();for(let s of students){let id=JSON.stringify([s.group,s.roll]);if(ids.has(id))throw Error("Duplicate student: "+s.group+" / "+s.roll);ids.add(id);}
let buckets=new Map();students.forEach(s=>{if(!buckets.has(s.group))buckets.set(s.group,[]);buckets.get(s.group).push(s);});let seats=[],conflicts=0;
for(let i=0;i<students.length;i++){let above=seats[i-cols]?.group,left=i%cols?seats[i-1]?.group:null;let options=[...buckets].filter(([g,b])=>b.length).sort((a,b)=>{let penalty=x=>Number(x[0]===above)+Number(x[0]===left);return penalty(a)-penalty(b)||b[1].length-a[1].length||a[0].localeCompare(b[0]);});let s=options[0][1].shift();conflicts+=Number(s.group===above)+Number(s.group===left);seats.push(s);}
return {seats,conflicts,cols,rows};}
if(typeof module!=="undefined"&&module.exports)module.exports={plan};
