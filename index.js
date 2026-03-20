const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database.js');
const noteRoutes = require('./routes/noteRoutes.js');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/notes', noteRoutes);

const PORT = process.env.PORT || 3000;

sequelize.sync()
    .then(() => {
        console.log('Database connected');
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch(err => console.log('Error: ' + err));