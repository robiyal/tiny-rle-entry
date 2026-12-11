F=require('fs'),i=F.readdirSync('/input')[0]
F.writeFileSync('/output/'+i.slice(0,-2)+'out',F.readFileSync('/input/'+i,'utf8').replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
