f=require('fs');n=f.readdirSync('/input')[0];b=f.readFileSync('/input/'+n);b.forEach((c,i)=>b[i]=c>64&c<91?c+32:c>96&c<123?c-32:c);f.writeFileSync('/output/'+n.replace(/in$/,'out'),b);
