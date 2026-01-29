require('dotenv').config();
const { Client } = require('pg');

const client = new Client({
  user: process.env.DB_USERNAME || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: 'postgres', // Connect to default postgres DB to create new DB
  password: process.env.DB_PASSWORD, // Read from .env
  port: parseInt(process.env.DB_PORT || '5432'),
});

client.connect()
    .then(() => {
        return client.query(`CREATE DATABASE ${process.env.DB_DATABASE || 'flowershop'}`);
    })
    .then(() => {
        console.log(`Database ${process.env.DB_DATABASE || 'flowershop'} created successfully`);
    })
    .catch(err => {
        if (err.code === '42P04') {
            console.log(`Database ${process.env.DB_DATABASE || 'flowershop'} already exists`);
        } else {
            console.error('Error creating database:', err);
        }
    })
    .finally(() => {
        client.end();
    });
