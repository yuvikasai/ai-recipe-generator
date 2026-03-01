const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

const app = express();
app.use(cors());
// Serve frontend static files from project root (so you can open http://localhost:3000)
app.use(express.static(path.join(__dirname)));

const upload = multer({ storage: multer.memoryStorage() });

const USE_GOOGLE = process.env.USE_GOOGLE_VISION === 'true';
let visionClient = null;

if (USE_GOOGLE) {
  try {
    const vision = require('@google-cloud/vision');
    visionClient = new vision.ImageAnnotatorClient();
    console.log('Google Vision client initialized');
  } catch (e) {
    console.warn('Failed to initialize Google Vision client. To enable, set USE_GOOGLE_VISION=true and set GOOGLE_APPLICATION_CREDENTIALS to your service-account JSON path.');
    console.warn('Initialization error:', e.message);
    visionClient = null;
  }
}

const recipes = ['pizza','pasta','burger','salad','sushi'];

app.post('/api/recognize', upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No image uploaded' });

  try {
    // If Google Vision is configured and available, try label detection
    if (visionClient) {
      const [result] = await visionClient.labelDetection({ image: { content: req.file.buffer } });
      const labels = result.labelAnnotations || [];
      console.log('Vision labels:', labels.map(l => `${l.description}:${l.score.toFixed(2)}`).join(', '));

      // Try to match one of our recipe keywords in the labels
      for (const label of labels) {
        const desc = (label.description || '').toLowerCase();
        for (const r of recipes) {
          if (desc.includes(r)) {
            return res.json({ food: r, confidence: Math.round((label.score || 0) * 100), rawLabels: labels });
          }
        }
      }

      // If no direct match, return the top label (normalized)
      if (labels.length > 0) {
        const top = labels[0];
        return res.json({ food: (top.description || '').toLowerCase().replace(/\s+/g, '_'), confidence: Math.round((top.score || 0) * 100), rawLabels: labels });
      }
    }

    // Fallback: return a random recipe (mock)
    const random = recipes[Math.floor(Math.random() * recipes.length)];
    return res.json({ food: random, confidence: null, note: 'mock-fallback' });
  } catch (err) {
    console.error('Recognition error:', err);
    return res.status(500).json({ error: 'Recognition failed' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Recipe AI backend listening on http://localhost:${port}`));
