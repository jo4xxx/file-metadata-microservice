require('dotenv').config();

const express = require('express');
const cors = require('cors');
const multer = require('multer');

const app = express();

// Configure Multer
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 }
});

// Enable CORS
app.use(cors());

// Serve static files
app.use('/public', express.static(process.cwd() + '/public'));

// Homepage
app.get('/', function(req, res) {
    res.sendFile(process.cwd() + '/views/index.html');
});

// File Metadata Microservice
app.post('/api/fileanalyse', upload.single('upfile'), function(req, res) {

    if (!req.file) {
        return res.json({ error: 'No file uploaded' });
    }

    res.json({
        name: req.file.originalname,
        type: req.file.mimetype,
        size: req.file.size
    });
});

// Start server
const port = process.env.PORT || 3000;

app.listen(port, function() {
    console.log('Your app is listening on port ' + port);
});