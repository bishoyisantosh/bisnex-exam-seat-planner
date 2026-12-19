const {plan}=require("./logic.js");
const assert=require("node:assert/strict");
let count=0;const check=(x)=>{assert.ok(x);count++;};
let p=plan("A,1\nB,1\nA,2\nB,2",2,2);check(p.seats.length===4&&p.conflicts===0);check(plan("A,1\nA,2",2,1).conflicts===1);let pass=false;try{plan("A,1\nA,2",1,1)}catch(e){pass=true}check(pass);
console.log("Passed "+count+" assertions.");
