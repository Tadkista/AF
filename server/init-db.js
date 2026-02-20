import mysql from 'mysql2/promise';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = dirname(fileURLToPath(import.meta.url));

async function initDb() {
    // Connect without database first to create it
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        port: parseInt(process.env.DB_PORT || '3306'),
        multipleStatements: true,
    });

    console.log('📦 Connected to MySQL');

    const schema = readFileSync(join(__dirname, 'schema.sql'), 'utf-8');

    try {
        await connection.query(schema);
        console.log('✅ Database and tables created successfully!');
        console.log('✅ Seed data inserted!');
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            console.log('⚠️  Seed data already exists, skipping...');
        } else {
            console.error('❌ Error:', err.message);
        }
    }

    await connection.end();
    process.exit(0);
}

initDb();
