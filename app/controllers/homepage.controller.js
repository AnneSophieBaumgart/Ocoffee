import homepageDataMapper from "../datamappers/homepage.datamapper.js";


const homepageController = {
  async listCoffee(req, res) {
    try {
      const dataCoffee = await homepageDataMapper.findAllCoffee();
      res.render(
        'homepage',
        {
          coffee: dataCoffee,
        }
      );
    } catch (error) {
      console.error('Erreur lors de la récupération des cafés', error);
      res.status(500).send('Erreur lors de la récupération des cafés');
    }
  }
};

export default homepageController;