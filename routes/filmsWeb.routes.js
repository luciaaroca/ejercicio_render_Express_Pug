const router = require('express').Router();
const filmsControllers = require('../controllers/filmsWeb.controller')

//GET - se renderiza formulario de búsqueda
router.get("/", filmsControllers.renderHome);
//POST --POST a esta ruta cuando envías el formulario de búsqueda home.pug
router.post("/film", filmsControllers.searchFilm);
//GET--Debe renderizar film.pug
router.get("/film/:title", filmsControllers.renderFilm);

module.exports = router;