import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mysql from 'mysql2/promise';
import { dbConfig } from '../config/db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const galleryPath = path.join(__dirname, '../../public/img/gallery');

// Fix missing extensions in DB
async function fixExtensions() {
    console.log('Fixing file extensions...');

    const connection = await mysql.createConnection(dbConfig);

    try {
        // Get all photos
        const [photos] = await connection.query("SELECT id, url FROM photos");
        // Get all posts featured images
        const [posts] = await connection.query("SELECT id, featured_image FROM posts WHERE featured_image IS NOT NULL AND featured_image != ''");

        // Helper to process URL
        const processUrl = async (url, id, table, col) => {
            const filename = path.basename(url);
            if (!filename.includes('.')) {

                // Possible extensions to check
                const extensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
                let foundExt = null;

                // Check if file exists on disk with any extension
                for (const ext of extensions) {
                    if (fs.existsSync(path.join(galleryPath, filename + ext))) {
                        foundExt = ext;
                        break;
                    }
                }

                // Logic for renaming if file exists WITHOUT extension on disk (e.g. filename_jpg -> filename.jpg)
                if (!foundExt) {
                    let newFilename = filename;
                    if (filename.endsWith('_jpg')) newFilename += '.jpg';
                    else if (filename.endsWith('_png')) newFilename += '.png';
                    else if (filename.endsWith('_jpeg')) newFilename += '.jpeg';

                    if (newFilename !== filename) {
                        const oldPath = path.join(galleryPath, filename);
                        const newPath = path.join(galleryPath, newFilename);
                        if (fs.existsSync(oldPath)) {
                            fs.renameSync(oldPath, newPath);
                            foundExt = path.extname(newFilename);
                            console.log(`Renamed disk file: ${filename} -> ${newFilename}`);
                        }
                    }
                }

                if (foundExt) {
                    let newFilename = filename;
                    if (!filename.endsWith(foundExt)) newFilename = filename + foundExt;

                    const newUrl = `/img/gallery/${newFilename}`;
                    console.log(`Fixing DB (${table}.${id}): ${url} -> ${newUrl}`);

                    if (table === 'photos') {
                        await connection.query('UPDATE photos SET url = ? WHERE id = ?', [newUrl, id]);
                    } else if (table === 'posts') {
                        await connection.query('UPDATE posts SET featured_image = ? WHERE id = ?', [newUrl, id]);
                    }
                } else {
                    // console.log(`Could not find match for: ${filename}`);
                }
            }
        };

        for (const photo of photos) {
            if (photo.url) await processUrl(photo.url, photo.id, 'photos', 'url');
        }

        for (const post of posts) {
            if (post.featured_image) await processUrl(post.featured_image, post.id, 'posts', 'featured_image');
        }

    } catch (err) {
        console.error(err);
    } finally {
        await connection.end();
    }
}

fixExtensions();
