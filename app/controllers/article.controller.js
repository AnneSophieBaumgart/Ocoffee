import articleDataMapper from "../datamappers/article.datamappers.js";

const articleController = {
  async detailCoffee(req, res) {
    const articleId = parseInt(req.params.id, 10);
    try {
      const coffee = await articleDataMapper.findAllDetail(articleId);
      if (!coffee) {
        return res.stauts(404).send('Café non trouvé');
      }
      console.log(coffee);
      res.render(
        'article', { coffee: coffee }
      );
    } catch (error) {
      console.error('Erreur lors de la récupération des détails du café', error);
      res.status(500).send('Erreur lors de la récupération des détails du café');
    }
  }
};

export default articleController;