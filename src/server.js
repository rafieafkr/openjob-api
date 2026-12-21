import 'dotenv/config';
import app from './server/index.js';

const host = process.env.HOST || 'localhost';
const port = process.env.PORT || 3000;

app.listen(port, host, () => {
  console.log(`Server berjalan pada http://${host}:${port}`);
});
