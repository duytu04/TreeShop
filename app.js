const express = require('express');
const app = express();
const mongoose = require('mongoose');
const treeRoutes = require('./routes/treeRoutes');

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

mongoose.connect('mongodb://localhost/TreeShop', { useNewUrlParser: true, useUnifiedTopology: true });

app.use('/', treeRoutes);

app.listen(3000, () => console.log('Server running on port 3000'));