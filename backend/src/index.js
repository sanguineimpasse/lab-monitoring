import 'dotenv/config';
import app from "./app.js";
import db from "./db.js"
import { Room } from "./db/models.js";

//configs
const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await db.authenticate();
    await db.sync();

    console.log('Database ready');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error(error);
  }
}

start();