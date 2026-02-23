const express = require('express');
const path = require('path');
const app = express();
const musicasRouter = require('./musicas');

app.use(express.json());
app.use('/musicas', musicasRouter);
app.use(express.static(path.join(__dirname, '..', 'frontend')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
