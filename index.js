const fs = require('fs');
fs.readdir('./', (err, files) => {
    let str = "";
    files.forEach(file => {
        str += file + "\n";
    })
    console.log(str);
});
