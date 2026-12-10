const fs = require('fs');
const path = require('path');
const localData = (filename) => {

    const jsonPath = path.join(__dirname, '../data', filename);
    const jsonData = fs.readFileSync(jsonPath, 'utf8');
    return JSON.parse(jsonData);
};

const paintings = localData('paintings-nested.json');
const artists = localData('artists.json');
const galleries = localData('galleries.json');

module.exports = {
    paintings,
    artists,
    galleries
};