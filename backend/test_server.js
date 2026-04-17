const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const multer = require('multer');
const fs = require('fs');
const bcrypt = require('bcryptjs');

const app = express();
app.use(express.json());

const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + ext);
  }
});
const upload = multer({ storage });

app.post('/test', upload.single('profilePic'), async (req, res) => {
  try {
    const { username, password } = req.body;
    console.log("req.body:", req.body);
    console.log("req.file:", req.file);

    if (!username || !password) {
      throw new Error("Missing username or password");
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    res.json({ ok: true, username, file: req.file });
  } catch (err) {
    console.log("Error inside route:", err);
    res.status(500).json({ error: err.stack });
  }
});

app.listen(5001, () => {
  console.log("Listening on 5001");
  (async () => {
    const formData = new FormData();
    formData.append('username', 'testing_user_500');
    formData.append('password', '1234');
    
    const res = await fetch('http://127.0.0.1:5001/test', {
      method: 'POST',
      body: formData
    });
    const text = await res.text();
    console.log("Response:", text);
    process.exit(0);
  })();
});
