import catalogue from './../data/cafes.json' with { type: 'json'};

const catalogueController = {
  listCafes(req, res) {
    res.render('catalogue', {
      cafes: catalogue
    });
  }
};

export default catalogueController;