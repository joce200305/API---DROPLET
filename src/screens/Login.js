import { ScrollView, View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { guardarDatosUsuario } from './authUtils.js';
import estilos from '../../assets/css/login.js';

const PantallaLogin = () => {
  const navigation = useNavigation();
  const [datosLogin, setDatosLogin] = useState({
    usuario: '',
    password: ''
  });
  const [cargando, setCargando] = useState(false);
  const [errores, setErrores] = useState({
    usuario: '',
    password: ''
  });

  const manejarCambioInput = (campo, valor) => {
    setDatosLogin({
      ...datosLogin,
      [campo]: valor
    });
    
    if (errores[campo]) {
      setErrores({
        ...errores,
        [campo]: ''
      });
    }
  };

  const validarFormulario = () => {
    const nuevosErrores = {
      usuario: '',
      password: ''
    };
    let esValido = true;

    if (!datosLogin.usuario.trim()) {
      nuevosErrores.usuario = 'El usuario es requerido';
      esValido = false;
    } else if (datosLogin.usuario.length < 3) {
      nuevosErrores.usuario = 'El usuario debe tener al menos 3 caracteres';
      esValido = false;
    }
    
    if (!datosLogin.password) {
      nuevosErrores.password = 'La contraseña es requerida';
      esValido = false;
    }

    setErrores(nuevosErrores);
    return esValido;
  };

  const manejarLogin = async () => {
    if (!validarFormulario()) {
      Alert.alert("Error de validación", "Por favor corrige los errores en el formulario");
      return;
    }

    setCargando(true);

    try {
      let respuesta = await fetch("https://novenosis.xyz:3014/usuarios/login", {
        method: "POST",
        body: JSON.stringify({
          "usuario": datosLogin.usuario,
          "password": datosLogin.password
        }),
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      let resultado = await respuesta.json();
      console.log(resultado);

      if (respuesta.ok) {
        if (resultado.estado === 'inactivo' || resultado.estado === 'deshabilitado') {
          Alert.alert(
            "Usuario desactivado", 
            "Tu cuenta está desactivada. Contacta al administrador para reactivarla."
          );
          setCargando(false);
          return;
        }

        console.log('Respuesta completa del login:', resultado);
    
        await guardarDatosUsuario(resultado.token, {
          _id: resultado._id,
          nombre: resultado.nombre,
          usuario: resultado.usuario,
          rol: resultado.rol,
          estado: resultado.estado
        });

        Alert.alert("Éxito", "Inicio de sesión exitoso");
        
        navigation.reset({
          index: 0,
          routes: [{ name: 'Categorias' }],
        });
        
      } else {
        let mensajeError = "Error en el login";
        if (resultado.mensaje) {
          mensajeError = resultado.mensaje;
        } else if (respuesta.status === 401) {
          mensajeError = "Credenciales incorrectas. Verifica tu usuario y contraseña";
        } else if (respuesta.status === 404) {
          mensajeError = "Usuario no encontrado";
        } else if (respuesta.status >= 500) {
          mensajeError = "Error del servidor. Intenta más tarde";
        }
        Alert.alert("Error de autenticación", mensajeError);
      }
    } catch (error) {
      console.error("Error en el login:", error);
      let mensajeError = "No se pudo conectar con el servidor";
      if (error.message.includes('Network request failed')) {
        mensajeError = "Error de conexión. Verifica tu internet";
      } else if (error.message.includes('timeout')) {
        mensajeError = "Tiempo de espera agotado. Intenta nuevamente";
      }
      Alert.alert("Error de conexión", mensajeError);
    } finally {
      setCargando(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={estilos.contenedor}>
      <View style={estilos.contenedorFormulario}>
        <View style={estilos.formulario}>
          <View style={estilos.grupoInput}>
            <Text style={estilos.etiqueta}>Usuario</Text>
            <TextInput
              style={[
                estilos.input,
                errores.usuario && { borderColor: '#e50914', borderWidth: 1 }
              ]}
              value={datosLogin.usuario}
              onChangeText={(texto) => manejarCambioInput('usuario', texto)}
              placeholder="usuario"
              placeholderTextColor="#888"
              keyboardType="email-address"
              autoCapitalize="none"
            />
            {errores.usuario ? (
              <Text style={{ color: '#e50914', fontSize: 12, marginTop: 5 }}>
                {errores.usuario}
              </Text>
            ) : null}
          </View>

          <View style={estilos.grupoInput}>
            <Text style={estilos.etiqueta}>Contraseña</Text>
            <TextInput
              style={[
                estilos.input,
                errores.password && { borderColor: '#e50914', borderWidth: 1 }
              ]}
              value={datosLogin.password}
              onChangeText={(texto) => manejarCambioInput('password', texto)}
              placeholder="••••••••"
              placeholderTextColor="#888"
              secureTextEntry
              autoCapitalize="none"
            />
            {errores.password ? (
              <Text style={{ color: '#e50914', fontSize: 12, marginTop: 5 }}>
                {errores.password}
              </Text>
            ) : null}
          </View>

          <TouchableOpacity 
            style={[
              estilos.botonLogin, 
              cargando && { opacity: 0.7 }
            ]} 
            onPress={manejarLogin}
            disabled={cargando}
          >
            <Text style={estilos.textoBotonLogin}>
              {cargando ? "Iniciando sesión..." : "Iniciar sesión"}
            </Text>
          </TouchableOpacity>

          <View style={estilos.separador}>
            <View style={estilos.lineaSeparador} />
            <Text style={estilos.textoSeparador}>o</Text>
            <View style={estilos.lineaSeparador} />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

export default PantallaLogin;