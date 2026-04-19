import pkg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pkg;

// Create a new connection pool using our .env variables
const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
});

// A helper function to test the connection on startup
export const connectDB = async () => {
  try {
    const client = await pool.connect();
    console.log(`🗄️  PostgreSQL Connected: ${client.database}`);
    client.release(); // Return the client back to the pool
  } catch (error) {
    console.error(`❌ PostgreSQL Connection Error: ${error.message}`);
    process.exit(1); // Exit process with failure
  }
};

// Export the pool so we can use it in our routes/controllers to run queries
export default pool;