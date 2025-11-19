require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const votesRoutes = require('./routes/votes');
const bulletinRoutes = require('./routes/bulletinRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', votesRoutes);
app.use('/api/bulletin', bulletinRoutes);

const PORT = process.env.PORT || 4000;

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Mongo OK");
    app.listen(PORT, () => console.log("Backend listening", PORT));
  })
  .catch(err => console.error("Mongo error", err));
