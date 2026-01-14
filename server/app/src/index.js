const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use('/imgs', express.static(path.join(__dirname, '../imgs')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


const brandRoutes = require('./routes/brand.route');
const modelRoutes = require('./routes/model.route');
const authRoutes = require('./routes/auth.route');
const reviewRoutes = require('./routes/review.route');
const orderRoutes = require('./routes/order.route');

app.use('/brands', brandRoutes);
app.use('/models', modelRoutes);
app.use('/auth', authRoutes);
app.use('/reviews', reviewRoutes);
app.use('/order', orderRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
	console.log(`Server running on port ${PORT}...`);
});
