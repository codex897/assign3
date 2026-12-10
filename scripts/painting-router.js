const provider = require('./data-provider.js');
const paintings = provider.paintings;


const handleAllPaintings = (app) => {
    app.get('/api/paintings', (req, resp) => {
        resp.json(paintings);
    });

};
const handlePaintingsByTitle = (app) => {
    app.get('/api/painting/title/:text', (req, resp) => {
        const text = req.params.text.toLowerCase();

        const results = paintings.filter(p =>
            p.title.toLowerCase().includes(text)
        );

        if (results.length > 0) {
            resp.json(results);
        } else {
            resp.json({ message: 'No paintings found with this title' });
        }
    });
};

const handlePaintingById = (app) => {
    app.get('/api/painting/:id', (req, resp) => {
        const id = parseInt(req.params.id);
        const painting = paintings.find(p => p.paintingID === id);

        if (painting) {
            resp.json(painting);

        } else {
            resp.json({ message: 'Painting not found' });
        }
    });

};

const handlePaintingsByArtist = (app) => {
    app.get('/api/painting/artist/:id', (req, resp) => {
        const id = parseInt(req.params.id);

        const results = paintings.filter(p => p.artist.artistID === id);

        if (results.length > 0) {
            resp.json(results);
        } else {
            resp.json({ message: 'No paintings found for this artist' });
        }
    });
};

const handlePaintingsByGallery = (app) => {
    app.get('/api/painting/gallery/:id', (req, resp) => {
        const id = parseInt(req.params.id);

        const results = paintings.filter(p => p.gallery.galleryID === id);

        if (results.length > 0) {
            resp.json(results);
        } else {
            resp.json({ message: 'No paintings found for this gallery' });
        }
    });
};

const handlePaintingsByYear = (app) => {
    app.get('/api/painting/year/:min/:max', (req, resp) => {
        const min = parseInt(req.params.min);
        const max = parseInt(req.params.max);

        const results = paintings.filter(p =>
            p.yearOfWork >= min && p.yearOfWork <= max
        );

        if (results.length > 0) {
            resp.json(results);
        } else {
            resp.json({ message: 'No paintings found in this year range' });
        }
    });
};

module.exports = {
    handleAllPaintings,
    handlePaintingById,
    handlePaintingsByGallery,
    handlePaintingsByArtist,
    handlePaintingsByYear,
    handlePaintingsByTitle

};