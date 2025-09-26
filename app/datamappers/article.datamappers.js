import client from '../db/client.js';

const articleDataMapper = {
  async findAllDetail(id) {
    const result = await client.query({
      text: `
      SELECT 
      coffee.*,
      country.name AS name_country,
      STRING_AGG(flavor.name,', ') AS name_flavor
      FROM coffee
      JOIN country ON coffee.country_id = country.id
      JOIN coffee_has_flavor ON coffee.id = coffee_has_flavor.coffee_id
      JOIN flavor ON coffee_has_flavor.flavor_id = flavor.id
      WHERE coffee.id = $1
      GROUP  BY coffee.id, country.name, coffee.name, coffee.description, coffee.available, coffee.reference, coffee.price;
      `,
      values: [id]
    });
    return result.rows[0];
  }
};

export default articleDataMapper;