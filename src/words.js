const fs=require('fs'),vm=require('vm'),c={Error};vm.createContext(c);
vm.runInContext(['projects.js','design.js'].map(f=>fs.readFileSync('src/'+f,'utf8')).join('\n').replace(/^const /gm,'var '),c);
for(const k of['GROUPS','SUBS','PICKS','RESULTS','PROJECTS','ABOUT','CLIENTS','PLACES','PRICE','PRAISE','HELLO'])console.log(`const ${k}=${JSON.stringify(c[k])};`);
