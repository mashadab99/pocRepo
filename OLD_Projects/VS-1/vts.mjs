import fetch from 'node-fetch';
import express from 'express';
import multer from 'multer';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { fileURLToPath } from 'url';

const app = express();
const port = 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


// Set up view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, 'public/uploads/');
    },
    filename: (req, file, cb) => {
      const extension = path.extname(file.originalname);
      const uniqueSuffix = uuidv4();
      cb(null, uniqueSuffix + extension);
    },
  });

  const upload = multer({ storage: storage });

// Render the form view
app.get('/', (req, res) => {
  res.render('form');
});

// Handle form submission
app.post('/process', upload.single('video'), async (req, res) => {
   
    const text_prompt = req.body.text;
  
  const payload = {
      "input_face": "https://cdn.ezmall.com/0/dummy/123/videos/f51bae4b-5252-4ec4-a9db-21e0f7d0bcf0.mp4",
      "text_prompt": text_prompt,
      "google_voice_name": "en-IN-Wavenet-B"
    };
   
    const response = await fetch("https://api.gooey.ai/v2/LipsyncTTS/", {
        method: "POST",
        headers: {
            "Authorization": "Bearer " + "sk-SsFVFCnSE2ofCWR3JWCMkoyfuvTVvyqrVi4oYy6HzKJ67Zlc",
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      console.log(response.status, result);

    const downloadUrl = result.output.output_video;

  
    res.json({ downloadUrl });
  });
  
  // Start the server
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
