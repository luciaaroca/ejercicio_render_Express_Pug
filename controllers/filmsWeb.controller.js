// Lee la API Key del archivo .env
const API_KEY =process.env.KEY;

// Renderiza la vista home.pug con el formulario
const renderHome = (req, res) => {
  res.render("home");
};


//recibe req.body.title desde el formulario POST y redirige a /film/:title
/*aqui NO RENDERIZAMOS nada, se va a redirigir a home (si no encuentra peli)
o a la ruta definida de /film/:title -> la de render film a */
const searchFilm = (req, res) => {
  const { title } = req.body;
  if (!title) return res.redirect("/");// Si no hay título, vuelve al home
  res.redirect(`/film/${encodeURIComponent(title)}`); //si hay título
};
//encodeURIComponent() es una función de JavaScript que convierte caracteres especiales en una URL segura.


// Hace fetch a la API y renderiza film.pug
const renderFilm = async (req, res) => {
  const { title } = req.params;

  try {
    const response = await fetch(`https://www.omdbapi.com/?t=${encodeURIComponent(title)}&apikey=${API_KEY}`);
    const filmData = await response.json();
    if (filmData.Response === "False") {
      return res.status(404).send("Película no encontrada");
    }
    res.render("film", { film: filmData }); //Pasa los datos a film.pug
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al obtener los datos de la película");
  }
};
module.exports = {
  renderHome,
  searchFilm,
  renderFilm,
};
