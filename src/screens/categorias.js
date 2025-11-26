import { View, Text, TouchableOpacity, ImageBackground, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import estilos from '../../assets/css/categorias.js';
import { obtenerUsuario, esAdministrador, cerrarSesion, debugUsuario } from './authUtils.js';

const PantallaCategorias = ({ navigation }) => {
  const [esAdmin, setEsAdmin] = useState(false);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    verificarRolUsuario();
  }, []);

  const verificarRolUsuario = async () => {
    try {
      await debugUsuario();
      
      const admin = await esAdministrador();
      console.log('¿Es admin?:', admin);
      setEsAdmin(admin);
    } catch (error) {
      console.error('Error al verificar rol:', error);
    } finally {
      setCargando(false);
    }
  };

  const manejarAventura = () => {
    navigation.navigate('PeliculasAventura');
  };

  const manejarInfantiles = () => {
    navigation.navigate('PeliculasInfantiles');
  };

  const manejarPopulares = () => {
    navigation.navigate('PeliculasPopulares');
  };

  const manejarAdmin = () => {
  navigation.navigate('GestionUsuarios');
};


  const manejarCerrarSesion = async () => {
    Alert.alert(
      "Cerrar sesión",
      "¿Estás seguro de que quieres cerrar sesión?",
      [
        {
          text: "Cancelar",
          style: "cancel"
        },
        {
          text: "Cerrar sesión",
          onPress: async () => {
            await cerrarSesion();
            navigation.reset({
              index: 0,
              routes: [{ name: 'Inicio' }],
            });
          },
          style: "destructive"
        }
      ]
    );
  };

  if (cargando) {
    return (
      <ImageBackground 
        source={require('../../assets/peli.jpg')} 
        style={estilos.fondo}
        resizeMode="cover"
      >
        <View style={estilos.overlay}>
          <View style={estilos.contenido}>
            <Text style={estilos.titulo}>Cargando...</Text>
          </View>
        </View>
      </ImageBackground>
    );
  }

  return (
    <ImageBackground 
      source={require('../../assets/peli.jpg')} 
      style={estilos.fondo}
      resizeMode="cover"
    >
      <View style={estilos.overlay}>
        <View style={estilos.contenido}>
          <Text style={estilos.titulo}>Categorías</Text>
          
          <View style={estilos.contenedorBotones}>
            <TouchableOpacity style={estilos.botonCategoria} onPress={manejarAventura}>
              <Text style={estilos.textoBotonCategoria}>Películas de aventura</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={estilos.botonCategoria} onPress={manejarInfantiles}>
              <Text style={estilos.textoBotonCategoria}>Películas infantiles</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={estilos.botonCategoria} onPress={manejarPopulares}>
              <Text style={estilos.textoBotonCategoria}>Películas populares</Text>
            </TouchableOpacity>

            {esAdmin && (
  <TouchableOpacity style={estilos.botonAdmin} onPress={manejarAdmin}>
    <Text style={estilos.textoBotonAdmin}>Gestionar usuarios</Text>
  </TouchableOpacity>
)}

            <TouchableOpacity style={estilos.botonCerrarSesion} onPress={manejarCerrarSesion}>
              <Text style={estilos.textoBotonCerrarSesion}>Cerrar sesión</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={estilos.pie}>
          <Text style={estilos.textoPie}>© 2025</Text>
        </View>
      </View>
    </ImageBackground>
  );
};

export default PantallaCategorias;