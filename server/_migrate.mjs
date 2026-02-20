import mysql from 'mysql2/promise';

const c = await mysql.createConnection({
    host: 'localhost', user: 'root', password: '', database: 'mdk5lab',
    multipleStatements: true
});

console.log('Migrating mdk5lab database...');

// 1. Create users table if not exists
await c.query(`
    CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) UNIQUE NOT NULL,
        email VARCHAR(255),
        password_hash VARCHAR(255) NOT NULL,
        full_name VARCHAR(255) DEFAULT 'Redakcja',
        role ENUM('HEAD_ADMIN','ADMIN','EDITOR') DEFAULT 'EDITOR',
        avatar VARCHAR(500),
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB;
`);
console.log('  ✓ users table');

// 2. Create user_permissions table if not exists
await c.query(`
    CREATE TABLE IF NOT EXISTS user_permissions (
        user_id INT PRIMARY KEY,
        can_create_posts TINYINT(1) DEFAULT 1,
        can_edit_own_posts TINYINT(1) DEFAULT 1,
        can_edit_others_posts TINYINT(1) DEFAULT 0,
        can_delete_own_posts TINYINT(1) DEFAULT 1,
        can_delete_others_posts TINYINT(1) DEFAULT 0,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB;
`);
console.log('  ✓ user_permissions table');

// 3. Add missing columns to posts (if they don't exist)
const addColumnIfMissing = async (table, column, definition) => {
    const [cols] = await c.query(`SHOW COLUMNS FROM ${table} LIKE '${column}'`);
    if (cols.length === 0) {
        await c.query(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
        console.log(`  ✓ Added ${table}.${column}`);
    } else {
        console.log(`  - ${table}.${column} already exists`);
    }
};

await addColumnIfMissing('posts', 'slug', 'VARCHAR(300) AFTER title');
await addColumnIfMissing('posts', 'excerpt', 'VARCHAR(500) AFTER content');
await addColumnIfMissing('posts', 'featured_image', 'VARCHAR(500) AFTER excerpt');
await addColumnIfMissing('posts', 'author_id', 'INT AFTER featured_image');
await addColumnIfMissing('posts', 'published_at', 'DATETIME DEFAULT CURRENT_TIMESTAMP AFTER author_id');
await addColumnIfMissing('posts', 'gallery_images', 'TEXT AFTER featured_image');

// 4. Add missing columns to photos
await addColumnIfMissing('photos', 'url', 'VARCHAR(500) AFTER src');
await addColumnIfMissing('photos', 'title', 'VARCHAR(255) AFTER url');
await addColumnIfMissing('photos', 'author', 'VARCHAR(255) AFTER title');
await addColumnIfMissing('photos', 'tags', 'TEXT AFTER author');

// 5. Populate slug from title for existing posts
const [posts] = await c.query('SELECT id, title, slug FROM posts');
for (const post of posts) {
    if (!post.slug) {
        const slug = post.title.toLowerCase()
            .replace(/[ąĄ]/g, 'a').replace(/[ćĆ]/g, 'c').replace(/[ęĘ]/g, 'e')
            .replace(/[łŁ]/g, 'l').replace(/[ńŃ]/g, 'n').replace(/[óÓ]/g, 'o')
            .replace(/[śŚ]/g, 's').replace(/[źŹżŻ]/g, 'z')
            .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + post.id;
        await c.query('UPDATE posts SET slug = ? WHERE id = ?', [slug, post.id]);
        console.log(`  ✓ Slug for post ${post.id}: ${slug}`);
    }
}

// 6. Copy created_at to published_at where null
await c.query('UPDATE posts SET published_at = created_at WHERE published_at IS NULL');
console.log('  ✓ Populated published_at from created_at');

// 7. Copy excerpt from summary where null
await c.query('UPDATE posts SET excerpt = summary WHERE excerpt IS NULL AND summary IS NOT NULL');
console.log('  ✓ Populated excerpt from summary');

// 8. Copy photos.url from photos.src where null
await c.query('UPDATE photos SET url = src WHERE url IS NULL AND src IS NOT NULL');
console.log('  ✓ Populated photos.url from photos.src');

// 9. Copy photos.title from photos.caption where null
await c.query('UPDATE photos SET title = caption WHERE title IS NULL AND caption IS NOT NULL');
console.log('  ✓ Populated photos.title from photos.caption');

console.log('\n✅ Migration complete!');
await c.end();
