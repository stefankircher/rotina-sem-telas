import { createWorker } from 'tesseract.js';

const urls = [
  "https://i.imgur.com/3d7UNbo.png",
  "https://i.imgur.com/7Xu8Sp2.png",
  "https://i.imgur.com/zotxRRm.png",
  "https://i.imgur.com/ZiRErR1.png",
  "https://i.imgur.com/sfKnXh8.png"
];

async function run() {
  const worker = await createWorker('por');
  for (const url of urls) {
    const ret = await worker.recognize(url);
    if (ret.data.text.toLowerCase().includes('marina')) {
      console.log('FOUND MARINA M:', url);
    } else {
      console.log('Not Marina:', url);
    }
  }
  await worker.terminate();
}

run();
