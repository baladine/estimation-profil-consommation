const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3010;

// Servir les fichiers statiques (index.html, assets/)
app.use(express.static(path.join(__dirname)));

app.listen(PORT, () => {
    console.log(`\n  Estimateur de Profil de Consommation PVsyst`);
    console.log(`  Serveur demarre sur http://localhost:${PORT}\n`);
});
