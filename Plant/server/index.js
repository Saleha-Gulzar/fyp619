const express = require('express');
const app = express();
require('dotenv').config();
require('./Models/db');
const bodyParser = require('body-parser');
const cors = require('cors');
const AuthRouter = require('./Routes/AuthRouter');    
const UserRouter = require('./Routes/UserRouter');
const PlantRouter = require('./Routes/PlantRouter');
const GrowthRouter = require('./Routes/GrowthRouter');
const GroupsRouter = require('./Routes/GroupsRouter');
const partnerStoreRoutes = require('./Routes/StoresRouter');
const ResourcesRoutes = require('./Routes/ResourcesRouter');
const PlantsDatabaseRoutes = require('./Routes/PlantDatabaseRouter');

const PORT = process.env.PORT || 8080;



app.use(bodyParser.json());
app.get('/', (req, res) => {
    res.send('hello world')
});
app.use(cors());
app.use('/auth', AuthRouter);
app.use('/user', UserRouter);
app.use('/plant', PlantRouter);
app.use('/growth', GrowthRouter);
app.use('/groups', GroupsRouter);
app.use('/stores', partnerStoreRoutes);
app.use('/resources', ResourcesRoutes);
app.use('/plantDatabase', PlantsDatabaseRoutes);

app.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}`);
    
})
// gardenMongo