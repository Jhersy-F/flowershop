
const { Client } = require('pg');
require('dotenv').config();

const client = new Client({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  user: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
});

async function checkFlowers() {
  try {
    await client.connect();
    const res = await client.query('SELECT id, name, "imageUrl" FROM flower');
    console.log('Flowers in DB:', JSON.stringify(res.rows, null, 2));
    await client.end();
  } catch (err) {
    console.error('Error:', err);
    await client.end();
  }
}

checkFlowers();
