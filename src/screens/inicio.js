import { View, Text, TouchableOpacity, ImageBackground } from 'react-native';
import estilos from '../../assets/css/inicio.js';

const PantallaInicio = ({ navigation }) => {
  const manejarLogin = () => {
    navigation.navigate('Login');
  };

  const manejarRegistro = () => {
    navigation.navigate('Registro');
  };

  return (
    <ImageBackground 
      source={require('../../assets/peli.jpg')} 
      style={estilos.fondo}
      resizeMode="cover"
    >
      <View style={estilos.overlay}>
        <View style={estilos.contenido}>
          <Text style={estilos.titulo}>Bienvenido</Text>
          
          <View style={estilos.contenedorBotones}>
            <TouchableOpacity style={estilos.botonPrincipal} onPress={manejarLogin}>
              <Text style={estilos.textoBotonPrincipal}>Iniciar sesión</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={estilos.botonSecundario} onPress={manejarRegistro}>
              <Text style={estilos.textoBotonSecundario}>Crear cuenta</Text>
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

export default PantallaInicio;