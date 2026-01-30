import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function testUpload() {
    console.log('Testing upload...');

    // Create dummy file
    const testFilePath = path.join(__dirname, 'test_image.jpg');
    fs.writeFileSync(testFilePath, 'fake image content');

    const form = new FormData();
    form.append('title', 'Test Upload Post ' + Date.now());
    form.append('content', 'Test content');
    form.append('category', 'aktualnosci');
    form.append('featuredImageFile', fs.createReadStream(testFilePath));
    form.append('galleryImages', fs.createReadStream(testFilePath));
    form.append('galleryImages', fs.createReadStream(testFilePath)); // Two files

    try {
        // Assume auth is bypassed or handled?? I need a token.
        // Wait, I can't easily mock auth without login.
        // I will just rely on manually checking logs if user interacts, or see if I can login.

        // Login first
        console.log('Logging in...');
        const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
            username: 'admin',
            password: 'secret123'
        });
        const token = loginRes.data.token;
        console.log('Got token.');

        console.log('Sending Post request...');
        const res = await axios.post('http://localhost:5000/api/posts', form, {
            headers: {
                ...form.getHeaders(),
                'Authorization': `Bearer ${token}`
            }
        });

        console.log('Response:', res.data);

    } catch (e) {
        console.error('Error:', e.response ? e.response.data : e.message);
    } finally {
        fs.unlinkSync(testFilePath);
    }
}

testUpload();
