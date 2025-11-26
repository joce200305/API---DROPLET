import { View, Text, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { usePeliculas } from '../../usePeliculas.js';
import { ModalAgregarEditar, ModalEliminar } from '../components/ModalAventura.js';
import estilos from '../../assets/css/peliculas.js';

const PeliculasAventura = () => {
  const {
    peliculas,
    loading,
    error,
    esAdmin,
    addPelicula,
    updatePelicula,
    deletePelicula,
    refreshPeliculas
  } = usePeliculas('aventura', 'Aventura');

  const [modalVisible, setModalVisible] = useState(false);
  const [modalEliminarVisible, setModalEliminarVisible] = useState(false);
  const [peliculaEditando, setPeliculaEditando] = useState(null);
  const [peliculaEliminar, setPeliculaEliminar] = useState(null);
  const [tituloOriginal, setTituloOriginal] = useState('');
  const [nuevaPelicula, setNuevaPelicula] = useState({
    titulo: '',
    director: '',
    estreno: '',
    genero: 'Aventura',
    duracion: '',
    calificacion: '',
    imagen: ''
  });

  const abrirModalAgregar = () => {
    setPeliculaEditando(null);
    setTituloOriginal('');
    setNuevaPelicula({
      titulo: '',
      director: '',
      estreno: '',
      genero: 'Aventura',
      duracion: '',
      calificacion: '',
      imagen: ''
    });
    setModalVisible(true);
  };

  const abrirModalEditar = (pelicula) => {
    setPeliculaEditando(pelicula);
    setTituloOriginal(pelicula.titulo); 
    setModalVisible(true);
  };

  const abrirModalEliminar = (pelicula) => {
    setPeliculaEliminar(pelicula);
    setModalEliminarVisible(true);
  };

  const manejarCambioTexto = (campo, valor) => {
    if (peliculaEditando) {
      setPeliculaEditando({ ...peliculaEditando, [campo]: valor });
    } else {
      setNuevaPelicula({ ...nuevaPelicula, [campo]: valor });
    }
  };

  const manejarAgregar = async () => {
    try {
      const exito = await addPelicula(nuevaPelicula);
      if (exito) {
        setModalVisible(false);
        setNuevaPelicula({
          titulo: '',
          director: '',
          estreno: '',
          genero: 'Aventura',
          duracion: '',
          calificacion: '',
          imagen: ''
        });
      }
    } catch (error) {
      console.error('Error al agregar:', error);
    }
  };

  const manejarGuardar = async () => {
    try {
      const exito = await updatePelicula(tituloOriginal, peliculaEditando);
      if (exito) {
        setModalVisible(false);
        setPeliculaEditando(null);
        setTituloOriginal('');
      }
    } catch (error) {
      console.error('Error al editar:', error);
    }
  };

  const manejarEliminar = async () => {
    try {
      const exito = await deletePelicula(peliculaEliminar._id, peliculaEliminar.titulo);
      if (exito) {
        setModalEliminarVisible(false);
        setPeliculaEliminar(null);
      }
    } catch (error) {
      console.error('Error al eliminar:', error);
    }
  };

  if (loading) {
    return (
      <View style={estilos.contenedor}>
        <Text style={estilos.tituloCategoria}>Cargando películas...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={estilos.contenedor}>
        <Text style={estilos.tituloCategoria}>{error}</Text>
        <TouchableOpacity onPress={refreshPeliculas}>
          <Text style={{ color: '#007bff', textAlign: 'center', marginTop: 10 }}>
            Reintentar
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (peliculas.length === 0) {
    return (
      <View style={estilos.contenedor}>
        <Text style={estilos.tituloCategoria}>No hay películas disponibles</Text>
        {esAdmin && (
          <TouchableOpacity onPress={abrirModalAgregar} style={estilos.botonAgregar}>
            <Text style={estilos.textoBotonAgregar}>Agregar Película</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  return (
    <View style={estilos.contenedor}>
      <View style={estilos.header}>
        <Text style={estilos.tituloCategoria}>Películas de aventura</Text>
        {esAdmin && (
          <TouchableOpacity onPress={abrirModalAgregar} style={estilos.botonAgregar}>
            <Text style={estilos.textoBotonAgregar}>+ Agregar</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView style={estilos.lista}>
        {peliculas.map((pelicula) => (
          <View key={pelicula._id} style={estilos.tarjeta}>
            <Image 
              source={{ uri: pelicula.imagen }} 
              style={estilos.imagen}
              onError={() => console.log('Error cargando imagen:', pelicula.titulo)}
            />
            
            <View style={estilos.info}>
              <Text style={estilos.tituloPelicula}>{pelicula.titulo}</Text>
              <Text style={estilos.detalle}>Año: {pelicula.estreno}</Text>
              <Text style={estilos.detalle}>Duración: {pelicula.duracion}m</Text>
              <Text style={estilos.detalle}>Director: {pelicula.director}</Text>
              <Text style={estilos.detalle}>Género: {pelicula.genero}</Text>
              <Text style={estilos.calificacion}>⭐ {pelicula.calificacion}/10</Text>
              
              {esAdmin && (
                <View style={estilos.botonesAccion}>
                  <TouchableOpacity 
                    style={estilos.botonEditar}
                    onPress={() => abrirModalEditar(pelicula)}
                  >
                    <Text style={estilos.textoBoton}>Editar</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={estilos.botonEliminar}
                    onPress={() => abrirModalEliminar(pelicula)}
                  >
                    <Text style={estilos.textoBoton}>Eliminar</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View>
        ))}
      </ScrollView>

      <ModalAgregarEditar
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setTituloOriginal('');
        }}
        peliculaEditando={peliculaEditando}
        nuevaPelicula={nuevaPelicula}
        onCambiarTexto={manejarCambioTexto}
        onGuardar={manejarGuardar}
        onAgregar={manejarAgregar}
        esAventura={true}
      />

      <ModalEliminar
        visible={modalEliminarVisible}
        onClose={() => setModalEliminarVisible(false)}
        peliculaEliminar={peliculaEliminar}
        onEliminar={manejarEliminar}
      />
    </View>
  );
};

export default PeliculasAventura;