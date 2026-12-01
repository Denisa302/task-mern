const connectDB = require('./connect/database');
const app = require('./app');

const port = process.env.PORT || 5000;

connectDB();

app.listen(port, () => console.log(`Server listening on ${port}`));