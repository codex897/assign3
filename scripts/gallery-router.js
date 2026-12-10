/*module will handle all the route handling for our API. It will export an object 
containing the different route handlers.*/

// error messages need to be returned in JSON format 
const jsonMessage = (msg) => {
    return { message: msg };
};

/* Module for handling specific requests/routes for galleries data  */
const provider = require('./data-provider.js'); 
const galleries = provider.galleries;

// Returns JSON for all galleries 
const handleAllGalleries = (app) => {
    app.get('/api/galleries', (req, resp) => { resp.json(galleries) });
};

//Returns JSON for all galleries from the specified country. This should be case insensitive
const handleGalleryCountry = (app) => {
    app.get('/api/galleries/:country', (req, resp) => {
        const country = req.params.country.toLowerCase();
        const match = galleries.filter((obj) => 
            obj.GalleryCountry.toLowerCase() === country);
        if (match.length > 0) {
            resp.json(match);
        } else {
            resp.json(jsonMessage(
                `No gallery matches found for ${country}`));
        } 
    });
};

module.exports = {
    handleAllGalleries,
    handleGalleryCountry
};