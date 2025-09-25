import catalogueDataMapper from "../datamappers/catalogue.datamappers.js";

const catalogueController = {
  async listCoffee(req, res) {
    try {
      const dataCoffee = await catalogueDataMapper.findAllCoffee();
      res.render(
        'catalogue',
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

export default catalogueController;