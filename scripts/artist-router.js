/*module will handle all the route handling for our API. It will export an object 
containing the different route handlers.*/

// error messages need to be returned in JSON format 
const jsonMessage = (msg) => {
    return { message: msg };
};

/* Module for handling specific requests/routes for artist data  */
const provider = require('./data-provider.js'); 
const artists = provider.artists;

// Returns JSON for all artists 
const handleAllArtists = (app) => {
    app.get('/api/artists', (req, resp) => { resp.json(artists) });
};

//Returns JSON for all artists from the specified country. This should be case insensitive
const handleArtistCountry = (app) => {
    app.get('/api/artists/:country', (req, resp) => {
        const country = req.params.country.toLowerCase();
        const match = artists.filter((obj) => 
            obj.Nationality.toLowerCase() === country);
        if (match.length > 0) {
            resp.json(match);
        } else {
            resp.json(jsonMessage(
                `No artists matches found for ${country}`));
        } 
    });
};

//Returns JSON for all artists from the specified
//country whose years are between the two provided
//years. This should be case insensitive.
const handleYearCountry = (app) => {
 app.get('/api/artists/year/:country/:min/:max', (req, resp) => {
        const min = Number(req.params.min);
        const max = Number(req.params.max);
        const country = req.params.country.toLowerCase();
        const matches = artists.filter((obj) => 
           (Number(obj.YearOfBirth) >= min && Number(obj.YearOfBirth) <= max) && obj.Nationality.toLowerCase() === country);
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(
                `No artist matches found for ${country} from years ${min} to ${max}`));
        } 
    });
};

module.exports = {
    handleAllArtists,
    handleArtistCountry,
    handleYearCountry
};