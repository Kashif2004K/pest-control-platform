import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import leadRoutes from './routes/leadRoutes.js'; // Import routes

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Mount API Routes
app.use('/api/leads', leadRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('🍃 MongoDB connected seamlessly!'))
  .catch((err) => console.error('❌ Database connection error:', err));

app.get('/', (req, res) => {
  res.send('Pest Control API Server is running smoothly!');
});

app.listen(PORT, () => {
  console.log(`🚀 Server spinning cleanly on http://localhost:${PORT}`);
});