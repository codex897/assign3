const express = require('express');
const app = express();

const artistRouter = require('./scripts/artist-router.js');
const galleryRouter = require('./scripts/gallery-router.js');
const paintingRouter = require('./scripts/painting-router.js');



app.get('/', (req, resp) => {
    resp.json({ message: 'Art API is running' });
});

paintingRouter.handleAllPaintings(app);
paintingRouter.handlePaintingById(app);
paintingRouter.handlePaintingsByGallery(app);
paintingRouter.handlePaintingsByArtist(app);
paintingRouter.handlePaintingsByYear(app);
paintingRouter.handlePaintingsByTitle(app);

artistRouter.handleAllArtists(app);
artistRouter.handleArtistCountry(app);
artistRouter.handleYearCountry(app);

galleryRouter.handleAllGalleries(app);
galleryRouter.handleGalleryCountry(app);

const port = process.env.PORT || 8080;

app.listen(port, () => {
    console.log("Server running at port =" + port);
});