import client from '../db/client.js';

const catalogueDataMapper = {
  async findAllCoffee() {
    const result = await client.query(`
      SELECT
        coffee.*,
        coffee.name AS name_coffee,
        coffee.reference,
        coffee.price,
        country.name AS name_country
      FROM coffee
      JOIN country ON coffee.country_id = country.id
      `);
    return result.rows;
  }
};

export default catalogueDataMapper;