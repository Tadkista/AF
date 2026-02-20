import mysql from 'mysql2/promise';
import fs from 'fs';

const conn = await mysql.createConnection({
    host: 'gateway01.eu-central-1.prod.aws.tidbcloud.com',
    port: 4000,
    user: 'RnoVU6PriPPKUfX.root',
    password: 'sMjTN9WARUKll4Ix',
    database: 'af',
    ssl: { rejectUnauthorized: true },
    multipleStatements: true
});

console.log('Connected to TiDB Cloud');

// Read the SQL file
let sql = fs.readFileSync('./mdk5lab.sql', 'utf8');

// TiDB compatibility fixes:
// 1. Remove ENGINE=InnoDB and COLLATE clauses that might cause issues
// 2. Remove /*!...*/ conditional comments
// 3. current_timestamp() -> CURRENT_TIMESTAMP
sql = sql.replace(/ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci/g, 'DEFAULT CHARSET=utf8mb4');
sql = sql.replace(/DEFAULT current_timestamp\(\)/g, 'DEFAULT CURRENT_TIMESTAMP');
sql = sql.replace(/current_timestamp\(\)/g, 'CURRENT_TIMESTAMP');
sql = sql.replace(/ON UPDATE current_timestamp\(\)/g, 'ON UPDATE CURRENT_TIMESTAMP');

// Drop existing tables in reverse order (to handle FK constraints)
console.log('Dropping existing tables...');
try {
    await conn.query('SET FOREIGN_KEY_CHECKS = 0');
    await conn.query('DROP TABLE IF EXISTS photo_keywords');
    await conn.query('DROP TABLE IF EXISTS user_permissions');
    await conn.query('DROP TABLE IF EXISTS photos');
    await conn.query('DROP TABLE IF EXISTS posts');
    await conn.query('DROP TABLE IF EXISTS keywords');
    await conn.query('DROP TABLE IF EXISTS users');
    await conn.query('SET FOREIGN_KEY_CHECKS = 1');
    console.log('Tables dropped');
} catch (e) {
    console.log('Drop warning:', e.message);
}

// Execute SQL
console.log('Executing SQL...');
try {
    await conn.query(sql);
    console.log('SQL executed successfully');
} catch (e) {
    console.error('SQL error:', e.message);
    // Try statement by statement
    console.log('Trying statement by statement...');
    const statements = sql.split(';').filter(s => s.trim() && !s.trim().startsWith('/*!') && !s.trim().startsWith('--'));
    let success = 0;
    let failed = 0;
    for (const stmt of statements) {
        const clean = stmt.trim();
        if (!clean || clean === 'COMMIT' || clean.startsWith('SET SQL_MODE') || clean.startsWith('START TRANSACTION')) continue;
        try {
            await conn.query(clean);
            success++;
        } catch (err) {
            console.error(`Failed: ${clean.substring(0, 80)}...`);
            console.error(`  Error: ${err.message}`);
            failed++;
        }
    }
    console.log(`Done: ${success} succeeded, ${failed} failed`);
}

// Verify
const [tables] = await conn.query('SHOW TABLES');
console.log('\nTables:', tables.map(t => Object.values(t)[0]).join(', '));

const [posts] = await conn.query('SELECT COUNT(*) as c FROM posts');
const [photos] = await conn.query('SELECT COUNT(*) as c FROM photos');
const [users] = await conn.query('SELECT COUNT(*) as c FROM users');
console.log(`Posts: ${posts[0].c}, Photos: ${photos[0].c}, Users: ${users[0].c}`);

await conn.end();
console.log('\nDone!');
