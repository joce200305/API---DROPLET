import { ScrollView, View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import estilos from '../../assets/css/registro.js';

const PantallaRegistro = () => {
  const navigation = useNavigation();
  const [datosFormulario, setDatosFormulario] = useState({
    nombre: '',
    usuario: '',
    password: ''
  });
  const [cargando, setCargando] = useState(false);
  const [errores, setErrores] = useState({
    nombre: '',
    usuario: '',
    password: ''
  });

  const manejarCambioInput = (campo, valor) => {
    setDatosFormulario({
      ...datosFormulario,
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
      nombre: '',
      usuario: '',
      password: ''
    };
    let esValido = true;

    
    if (!datosFormulario.nombre.trim()) {
      nuevosErrores.nombre = 'El nombre completo es requerido';
      esValido = false;
    } else if (datosFormulario.nombre.trim().length < 2) {
      nuevosErrores.nombre = 'El nombre debe tener al menos 2 caracteres';
      esValido = false;
    } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(datosFormulario.nombre.trim())) {
      nuevosErrores.nombre = 'El nombre solo puede contener letras y espacios';
      esValido = false;
    }

   
    if (!datosFormulario.usuario.trim()) {
      nuevosErrores.usuario = 'El usuario es requerido';
      esValido = false;
    } else if (datosFormulario.usuario.length < 3) {
      nuevosErrores.usuario = 'El usuario debe tener al menos 3 caracteres';
      esValido = false;
    } else if (!/^[a-zA-Z0-9_]+$/.test(datosFormulario.usuario)) {
      nuevosErrores.usuario = 'El usuario solo puede contener letras, números y guiones bajos';
      esValido = false;
    }

    // Validar contraseña
    if (!datosFormulario.password) {
      nuevosErrores.password = 'La contraseña es requerida';
      esValido = false;
    } else if (datosFormulario.password.length < 6) {
      nuevosErrores.password = 'La contraseña debe tener al menos 6 caracteres';
      esValido = false;
    } else if (!/(?=.*[a-zA-Z])(?=.*\d)/.test(datosFormulario.password)) {
      nuevosErrores.password = 'La contraseña debe contener letras y números';
      esValido = false;
    }

    setErrores(nuevosErrores);
    return esValido;
  };

  const manejarEnvio = async () => {
    
    if (!validarFormulario()) {
      Alert.alert("Error de validación", "Por favor corrige los errores en el formulario");
      return;
    }

    setCargando(true);

    try {
      const datosParaAPI = {
        nombre: datosFormulario.nombre.trim(),
        usuario: datosFormulario.usuario,
        password: datosFormulario.password,
        rol: 2,
        estado: "active" 
      };

      let respuesta = await fetch("https://novenosis.xyz:3014/usuarios/registro", {
        method: "POST",
        body: JSON.stringify(datosParaAPI),
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      let resultado = await respuesta.json();
      console.log(resultado);

      if (respuesta.ok) {
        Alert.alert("Éxito", "Usuario registrado correctamente");
        navigation.navigate('Login'); 
      } else {
        let mensajeError = "Error en el registro";
        if (resultado.mensaje) {
          mensajeError = resultado.mensaje;
        } else if (respuesta.status === 409) {
          mensajeError = "El usuario ya existe";
        } else if (respuesta.status >= 500) {
          mensajeError = "Error del servidor. Intenta más tarde";
        }
        Alert.alert("Error", mensajeError);
      }
    } catch (error) {
      console.error("Error en el registro:", error);
      let mensajeError = "No se pudo conectar con el servidor";
      if (error.message.includes('Network request failed')) {
        mensajeError = "Error de conexión. Verifica tu internet";
      }
      Alert.alert("Error", mensajeError);
    } finally {
      setCargando(false);
    }
  };

  const manejarIrALogin = () => {
    navigation.navigate('Login');
  };

  return (
    <ScrollView contentContainerStyle={estilos.contenedor}>
      <View style={estilos.contenedorFormulario}>
        <Text style={estilos.titulo}>Regístrate</Text>
        
        <View style={estilos.fila}>
          <View style={estilos.columnaCompleta}>
            <Text style={estilos.etiqueta}>Nombre completo</Text>
            <TextInput
              style={[
                estilos.input,
                errores.nombre && { borderColor: '#e50914', borderWidth: 1 }
              ]}
              value={datosFormulario.nombre}
              onChangeText={(texto) => manejarCambioInput('nombre', texto)}
              placeholder="Tu nombre completo"
              placeholderTextColor="#888"
            />
            {errores.nombre ? (
              <Text style={{ color: '#e50914', fontSize: 12, marginTop: 5 }}>
                {errores.nombre}
              </Text>
            ) : null}
          </View>
        </View>

        <View style={estilos.fila}>
          <View style={estilos.columnaCompleta}>
            <Text style={estilos.etiqueta}>Usuario</Text>
            <TextInput
              style={[
                estilos.input,
                errores.usuario && { borderColor: '#e50914', borderWidth: 1 }
              ]}
              value={datosFormulario.usuario}
              onChangeText={(texto) => manejarCambioInput('usuario', texto)}
              placeholder="Tu nombre de usuario"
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
        </View>

        <View style={estilos.fila}>
          <View style={estilos.columnaCompleta}>
            <Text style={estilos.etiqueta}>Contraseña</Text>
            <TextInput
              style={[
                estilos.input,
                errores.password && { borderColor: '#e50914', borderWidth: 1 }
              ]}
              value={datosFormulario.password}
              onChangeText={(texto) => manejarCambioInput('password', texto)}
              placeholder="Crea tu contraseña"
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
        </View>

        <View style={estilos.fila}>
          <View style={estilos.columnaCompleta}>
            <TouchableOpacity 
              style={[
                estilos.boton, 
                cargando && { opacity: 0.7 }
              ]} 
              onPress={manejarEnvio}
              disabled={cargando}
            >
              <Text style={estilos.textoBoton}>
                {cargando ? "Registrando..." : "Comenzar a ver"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={estilos.fila}>
          <View style={estilos.columnaCompleta}>
            <View style={estilos.contenedorLogin}>
              <Text style={estilos.textoLogin}>¿Ya tienes cuenta? </Text>
              <TouchableOpacity onPress={manejarIrALogin}>
                <Text style={estilos.enlaceLogin}>Inicia sesión</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

export default PantallaRegistro;