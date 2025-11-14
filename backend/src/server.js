import express from 'express';
import noteRouter from './routes/notesRoutes.js'; // Note .js extension
import connectDB from './config/db.js';
import rateLimiter from './middleware/rateLimiter.js';
import dotenv from 'dotenv';
import cors from 'cors';
// const express = require('express');
// const noteRouter = require('./routes/notesRoutes');
// const connectDB = require('./config/db');
// const rateLimiter = require('./middleware/rateLimiter');
// const dotenv = require('dotenv');

dotenv.config();

// console.log("MongoDB URI:", process.env.MONGO_URI);

const app = express();
const PORT = process.env.PORT || 3001;

// middleware - helps to access` req.body
app.use(cors({
  origin: 'http://localhost:5173', // Allow requests from this origin
}))
app.use(express.json());
app.use(rateLimiter); // Apply rate limiter middleware

// app.use(cors())

app.use("/api/notes", noteRouter);

//first connect data then only server will start
connectDB().then(() => {
  app.listen(PORT, () => {
  console.log('Server is running on port', PORT);
}); 
});

