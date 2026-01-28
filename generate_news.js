import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, 'src', 'data');

// Read existing data
const photosPath = path.join(dataDir, 'photos.json');
const authorsPath = path.join(dataDir, 'authors.json');

const photos = JSON.parse(fs.readFileSync(photosPath, 'utf8'));
const authors = JSON.parse(fs.readFileSync(authorsPath, 'utf8'));

const news = [];

const newsTitles = [
    "Warsztaty Fotogrfii Analogowej",
    "Nowa Wystawa: Cienie Miasta",
    "Spotkanie Autorskie",
    "Modernizacja Ciemni",
    "Konkurs Fotograficzny 2026",
    "Dni Otwarte MDK5",
    "Plener Fotograficzny - Góry",
    "Sesja Portretowa - Backstage",
    "Recenzja Nowego Sprzętu",
    "Historia Fotografii cz. IV",
    "Cyfrowe vs Analogowe",
    "Wernisaż Młodych Talentów",
    "Zajęcia dla Początkujących",
    "Eksperymenty z  Double Exposure",
    "Fotografia Uliczna - Poradnik",
    "Renowacja Starych Aparatów",
    "Noc Muzeów w MDK",
    "Laboratorium Koloru",
    "Gość Specjalny: John Doe",
    "Podsumowanie Rroku 2025"
];

for (let i = 0; i < 20; i++) {
    const author = authors[i % authors.length];

    // Random images from photos (1 to 5 images)
    const numImages = Math.floor(Math.random() * 5) + 1;
    const postImages = [];
    const shuffledPhotos = [...photos].sort(() => 0.5 - Math.random());

    for (let k = 0; k < numImages; k++) {
        postImages.push(shuffledPhotos[k]);
    }

    // Random date in last year
    const date = new Date(2025, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);

    news.push({
        id: `news-${i + 1}`,
        slug: `news-${i + 1}-${newsTitles[i].toLowerCase().replace(/ /g, '-').replace(/[ąćęłńóśźż]/g, 'x')}`,
        title: newsTitles[i],
        excerpt: "Krótki opis wydarzenia lub artykułu. Kliknij aby przeczytać więcej i zobaczyć zdjęcia.",
        content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. \n\nDuis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`,
        date: date.toISOString().split('T')[0],
        authorId: author.id,
        authorName: author.name,
        images: postImages
    });
}

// Sort by date descending
news.sort((a, b) => new Date(b.date) - new Date(a.date));

fs.writeFileSync(path.join(dataDir, 'news.json'), JSON.stringify(news, null, 2));

console.log('News data generated successfully used ' + photos.length + ' photos.');
