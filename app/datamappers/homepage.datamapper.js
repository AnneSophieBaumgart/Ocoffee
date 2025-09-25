import client from '../db/client.js';


const homepageDataMapper = {
  async findAllCoffee() {
    const result = await client.query(`
      SELECT
        name, reference
      FROM coffee
      LIMIT 3;
      `);
    return result.rows;
  }
};


export default homepageDataMapper;