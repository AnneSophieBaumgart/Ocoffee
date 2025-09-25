import 'dotenv/config';

import router from './app/routes/index.route.js';
import express from 'express';

const app = express();

// je configure mon moteur de template EJS
app.set('view engine', 'ejs');
// je spécifie le dossier contenant les vues
app.set('views', './app/views');

// variable d'environnement PORT sinon 3000
const PORT = process.env.PORT || 3000;

// ajout du dossier public comme dossier statique
app.use(express.static('./app/public'));

// ajout du middleware qui va passer le corps dse requêtes HTPP
app.use(express.urlencoded({ exetended: true }));

//importation des routes
app.use(router);


app.listen(PORT, () => {
  console.log(`Le serveur est en cours d'exécution sur http://localhost:${PORT}"`);
});