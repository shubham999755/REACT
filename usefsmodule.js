const fs = require('fs');

const file = 'data.txt';

function dataWrite() {
    fs.writeFileSync(file, "Hello, this is stored data");
    return "Data written successfully";
}

function dataRead() {
    if (fs.existsSync(file)) {
        return fs.readFileSync(file, 'utf-8');
    }
    return "No data found";
}

function dataDelete() {
    if (fs.existsSync(file)) {
        fs.unlinkSync(file);
        return "File deleted";
    }
    return "File not found";
}

module.exports = { dataWrite, dataRead, dataDelete };