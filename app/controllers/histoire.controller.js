import histoire from '../data/histoire.json' with { type: 'json'};

export default {
  history: (req, res) => {
    res.render('histoire', { histoire });
  }
};