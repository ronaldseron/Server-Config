import express, { json } from 'express';
import { config } from 'dotenv';
import cors from 'cors';
import pool, { runMigrations } from './db/index.js';

// Load environment variables
config();

// Create Express app
const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(json());

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Server is running!' });
});

// Database test route
app.get('/api/test-db', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ 
      success: true, 
      message: 'Database connection successful',
      timestamp: result.rows[0].now 
    });
  } catch (err) {
    console.error('Database error:', err);
    res.status(500).json({ 
      success: false, 
      message: 'Database connection failed',
      error: err.message 
    });
  }
});

// Start server
app.listen(port, async () => {
  
  // Run database migrations
  try {
    await runMigrations();
    console.log('Database migrations completed successfully');
  } catch (err) {
    console.error('Error running database migrations:', err);
  }
});