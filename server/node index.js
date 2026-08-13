const dns = require('node:dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); 

require('dotenv').config(); 
const express = require('express'); 
const cors = require('cors'); 
const mongoose = require('mongoose'); 
const path = require('path'); 
const seedDatabase = require('./seed'); 

const app = express(); 
const port = process.env.PORT || 5000; 

app.use(cors()); 
app.use(express.json()); 

async function connectDatabase() { 
  const mongoUri = process.env.MONGO_URI || 'mongodb+srv://saimaliaaid_db_user:saim2004@ac-pugmapg.hrqyl4t.mongodb.net/codxcure?retryWrites=true&w=majority'; 
  
  console.log(`Connecting to MongoDB...`); 
  
  try { 
    await mongoose.connect(mongoUri); 
    console.log('✅ Connected to MongoDB Atlas Successfully!'); 
    await seedDatabase(); 
  } catch (err) { 
    console.error('Atlas connection error detail ❌:', err.message); 
    console.warn('⚠️ MongoDB not available — using file storage (dev mode)'); 
  } 
} 

connectDatabase(); 

app.get('/api/health', (req, res) => { 
  res.json({ 
    status: 'ok', 
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' 
  }); 
}); 

const apiRouter = require('./routes/api'); 
app.use('/api', apiRouter); 

if (process.env.NODE_ENV === 'production') { 
  const clientBuild = path.join(__dirname, '..', 'client', 'dist'); 
  app.use(express.static(clientBuild)); 
  app.get('*', (req, res) => { 
    res.sendFile(path.join(clientBuild, 'index.html')); 
  }); 
} 

app.listen(port, () => { 
  console.log(`🚀 Server listening on http://localhost:${port}`); 
});
