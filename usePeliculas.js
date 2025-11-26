import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { obtenerToken, esAdministrador } from './src/screens/authUtils';

export const usePeliculas = (categoria, generoFijo = null) => {
  const [peliculas, setPeliculas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [esAdmin, setEsAdmin] = useState(false);
  
  const API_URL = `https://novenosis.xyz:3014/peliculas_${categoria}`;

  const getHeaders = async () => {
    const token = await obtenerToken();
    if (!token) {
      throw new Error("No hay token de autenticación disponible");
    }
    return {
      "Content-Type": "application/json",
      "Autorizacion": `Back ${token}`,
    };
  };

  const verificarPermisos = async () => {
    const admin = await esAdministrador();
    setEsAdmin(admin);
    return admin;
  };

  const fetchPeliculas = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(API_URL);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Error al cargar las películas");
      }

      const data = await response.json();
      setPeliculas(data);
    } catch (err) {
      setError(err.message);
      Alert.alert("Error", "No se pudo cargar el catálogo de películas");
    } finally {
      setLoading(false);
    }
  };

  const verificarPeliculaUnica = (titulo, tituloOriginal = null) => {
    return !peliculas.some(pelicula => 
      pelicula.titulo.toLowerCase() === titulo.toLowerCase() && 
      pelicula.titulo !== tituloOriginal
    );
  };

  const addPelicula = async (newPelicula) => {
    try {
      const tienePermiso = await verificarPermisos();
      if (!tienePermiso) {
        Alert.alert("Error", "No tienes permisos para agregar películas");
        return false;
      }

      if (!verificarPeliculaUnica(newPelicula.titulo)) {
        Alert.alert("Error", "Ya existe una película con ese título");
        return false;
      }

      const headers = await getHeaders();
      
      const datosPelicula = {
        titulo: newPelicula.titulo,
        director: newPelicula.director,
        estreno: Number(newPelicula.estreno),
        genero: generoFijo || newPelicula.genero, 
        duracion: Number(newPelicula.duracion),
        calificacion: Number(newPelicula.calificacion) || 0,
        imagen: newPelicula.imagen || "",
      };

      console.log('=== DEBUG AGREGAR ===');
      console.log('URL:', API_URL);
      console.log('Datos:', datosPelicula);
      
      const response = await fetch(API_URL, {
        method: "POST",
        headers: headers,
        body: JSON.stringify(datosPelicula),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Error al agregar película");
      }

      await fetchPeliculas();
      Alert.alert("¡Éxito!", `${newPelicula.titulo} se ha agregado correctamente`);
      return true;
    } catch (err) {
      console.log('Error en agregar:', err);
      Alert.alert("Error", err.message);
      return false;
    }
  };

  const updatePelicula = async (tituloOriginal, updatedPelicula) => {
    try {
      const tienePermiso = await verificarPermisos();
      if (!tienePermiso) {
        Alert.alert("Error", "No tienes permisos para editar películas");
        return false;
      }

      if (!verificarPeliculaUnica(updatedPelicula.titulo, tituloOriginal)) {
        Alert.alert("Error", "Ya existe una película con ese título");
        return false;
      }

      const headers = await getHeaders();
      
      const url = `${API_URL}/${tituloOriginal}`;
      
      const datosPelicula = {
        titulo: updatedPelicula.titulo,
        director: updatedPelicula.director,
        estreno: Number(updatedPelicula.estreno),
        genero: generoFijo || updatedPelicula.genero, 
        duracion: Number(updatedPelicula.duracion),
        calificacion: Number(updatedPelicula.calificacion) || 0,
        imagen: updatedPelicula.imagen || "",
      };
      
      console.log('=== DEBUG ACTUALIZAR ===');
      console.log('URL:', url);
      console.log('Datos:', datosPelicula);
      
      const response = await fetch(url, {
        method: "PUT",
        headers: headers,
        body: JSON.stringify(datosPelicula),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Error al actualizar película");
      }

      await fetchPeliculas();
      Alert.alert("¡Actualizado!", `${updatedPelicula.titulo} ha sido modificada`);
      return true;
    } catch (err) {
      console.log('Error en actualizar:', err);
      Alert.alert("Error", err.message);
      return false;
    }
  };

  const deletePelicula = async (id, tituloPelicula) => {
    try {
      const tienePermiso = await verificarPermisos();
      if (!tienePermiso) {
        Alert.alert("Error", "No tienes permisos para eliminar películas");
        return false;
      }

      const headers = await getHeaders();
      
      const url = `${API_URL}/${tituloPelicula}`;
      
      console.log('=== DEBUG ELIMINAR ===');
      console.log('URL:', url);
      console.log('Título a eliminar:', tituloPelicula);
      
      const response = await fetch(url, {
        method: "DELETE",
        headers: headers,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Error al eliminar película");
      }

      await fetchPeliculas();
      Alert.alert("¡Eliminado!", `${tituloPelicula} ha sido removida del catálogo`);
      return true;
    } catch (err) {
      console.log('Error en eliminar:', err);
      Alert.alert("Error", err.message);
      return false;
    }
  };

  useEffect(() => {
    fetchPeliculas();
    verificarPermisos();
  }, []);

  return {
    peliculas,
    loading,
    error,
    esAdmin,
    addPelicula,
    updatePelicula,
    deletePelicula,
    refreshPeliculas: fetchPeliculas,
  };
};