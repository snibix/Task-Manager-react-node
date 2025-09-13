const express = require('express');
const cors = require("cors");
const fs = require('fs');
const app = express();
const PORT = 8080;

const taskRoutes = require('./routes/tasks');
const authRoutes = require("./routes/auth");


app.use(cors());

function readUsers(){
  try {
    const data = fs.readFileSync(userFilesPath,"utf8");
    return JSON.parse(data);
  }
  catch (e) {
    return [];
  }
}

// Middleware pour lire le JSON
app.use(express.json());

app.use("/api/tasks",taskRoutes);

app.use("/api/auth",authRoutes);

// Route test
app.get('/', (req, res) => {
  res.send('API Task Manager fonctionne ✅');
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
