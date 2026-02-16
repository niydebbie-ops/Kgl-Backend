require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');

const procurementRoutes = require('./routes/procurementRoutes');
const salesRoutes = require('./routes/salesRoutes');
const userRoutes = require('./routes/userRoutes');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

const app = express();

// Middleware
app.use(express.json());

// Connect DB
connectDB();

// Routers
app.use('/procurement', procurementRoutes);
app.use('/sales', salesRoutes);
app.use('/users', userRoutes);

// Swagger Docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
