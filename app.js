//Lo que tenga * tiene que ver con pug
require('dotenv').config(); // Carga variables de entorno (.env)
const express = require("express"); // Importando express
const cowsay = require("cowsay");
const error404 = require("./middlewares/error404");

const app = express(); // Creando el servidor
const port = 3000; // Puerto de pruebas


//******Configurar PUG como motor de vistas**********
app.set('view engine', 'pug');
app.set('views','./views');
//************************************************** 

// Middlewares para parsear datos del formulario
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

//Visualizar archivos estatico de public***************
app.use(express.static('public')); // Para servir archivos estáticos del front CSS, JS, assets
//*******************************************************


//Rutas WEB******************************
const filmsWebRoutes = require("./routes/filmsWeb.routes");
app.use('/',filmsWebRoutes);
//*******************************************************





app.use(error404); // Manejo de rutas no encontradas

// Iniciar el servidor
app.listen(port, () => {
  console.log(
    cowsay.say({
      text: `Example app listening on port http://localhost:${port}`,
      f: "owl", // Use the owl ASCII art // owl
    })
  );
});

module.exports = app; // Exportar la app para usarla en tests