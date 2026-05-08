import fetch from 'node-fetch';

const urls = [
  "https://i.imgur.com/3d7UNbo.png",
  "https://i.imgur.com/7Xu8Sp2.png",
  "https://i.imgur.com/zotxRRm.png",
  "https://i.imgur.com/ZiRErR1.png",
  "https://i.imgur.com/sfKnXh8.png"
];

async function run() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.log("No API key");
    return;
  }
  
  for (const url of urls) {
    const res = await fetch(url);
    const buffer = await res.arrayBuffer();
    const b64 = Buffer.from(buffer).toString('base64');
    
    const apiRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: 'Does this image contain the text "Marina" or "Marina M"? Answer with the word YES or NO.' },
              { inlineData: { mimeType: 'image/png', data: b64 } }
            ]
          }
        ]
      })
    });
    const data = await apiRes.json();
    try {
      console.log(url, data.candidates[0].content.parts[0].text.trim());
    } catch(e) {
      console.log(url, data);
    }
  }
}
run();
