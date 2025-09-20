// lib/recetas.js
// Archivo para manejar las llamadas a la API de TheMealDB

// Obtiene todas las categorías de recetas
export async function getCategories() {
  const CATEGORIAS_API = 'https://www.themealdb.com/api/json/v1/1/categories.php';

  try {
    const respuesta = await fetch(CATEGORIAS_API);
    const datos = await respuesta.json();
    return datos.categories;
  } catch (error) {
    console.error('Error al obtener categorías:', error);
    return [];
  }
}

// Obtiene recetas filtradas por categoría
export async function getRecipesByCategory(categoria) {
  const RECETAS_API = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoria}`;

  try {
    const respuesta = await fetch(RECETAS_API);
    const datos = await respuesta.json();
    return datos.meals || [];
  } catch (error) {
    console.error('Error al obtener recetas:', error);
    return [];
  }
}

// Obtiene detalles de una receta por ID
export async function getRecipeDetails(id) {
  const DETALLES_RECETA_API = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`;

  try {
    const respuesta = await fetch(DETALLES_RECETA_API);
    const datos = await respuesta.json();
    return datos.meals[0];
  } catch (error) {
    console.error('Error al obtener detalles de la receta:', error);
    return null;
  }
}