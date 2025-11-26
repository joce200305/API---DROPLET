import { View, Text, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { obtenerToken, cerrarSesion, obtenerUsuario, debugUsuario, actualizarUsuarioStorage } from './authUtils.js';
import { ModalCrearUsuario, ModalEditarUsuario, ModalEliminarUsuario } from '../components/ModalUsuarios.js';
import estilos from '../../assets/css/gestionUsuarios.js';

const GestionUsuarios = () => {
  const navigation = useNavigation();
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [usuarioActual, setUsuarioActual] = useState(null);
  
  const [modalCrearVisible, setModalCrearVisible] = useState(false);
  const [modalEditarVisible, setModalEditarVisible] = useState(false);
  const [modalEliminarVisible, setModalEliminarVisible] = useState(false);
  const [usuarioEditando, setUsuarioEditando] = useState(null);
  const [usuarioEliminar, setUsuarioEliminar] = useState(null);

  const API_URL = "https://novenosis.xyz:3014/usuarios/admin";

  useEffect(() => {
    const cargarUsuarioActual = async () => {
      console.log('Cargando usuario actual...');
      const usuario = await obtenerUsuario();
      
      if (usuario && !usuario.estado) {
        usuario.estado = 'activo';
        await actualizarUsuarioStorage(usuario);
      }
      
      console.log('Usuario actual cargado en estado:', usuario);
      setUsuarioActual(usuario);
    };
    cargarUsuarioActual();
  }, []);

  const obtenerUsuarios = async () => {
    try {
      setCargando(true);
      setError(null);
      
      const token = await obtenerToken();
      if (!token) {
        throw new Error("No hay token de autenticación");
      }

      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Autorizacion": `Back ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.mensaje || "Error al cargar usuarios");
      }

      const data = await response.json();
      setUsuarios(data);
    } catch (err) {
      setError(err.message);
      Alert.alert("Error", err.message);
    } finally {
      setCargando(false);
    }
  };

  const verificarUsuarioUnico = (usuario, usuarioId = null) => {
    return !usuarios.some(u => 
      u.usuario.toLowerCase() === usuario.toLowerCase() && 
      u._id !== usuarioId
    );
  };

  const crearUsuario = async (nuevoUsuario) => {
    try {
      const token = await obtenerToken();
      if (!token) {
        throw new Error("No hay token de autenticación");
      }

      if (!verificarUsuarioUnico(nuevoUsuario.usuario)) {
        Alert.alert("Error", "El nombre de usuario ya existe");
        return false;
      }

      const usuarioParaBackend = {
        nombre: nuevoUsuario.nombre,
        usuario: nuevoUsuario.usuario,
        password: nuevoUsuario.password,
        rol: nuevoUsuario.rol,
        estado: nuevoUsuario.estado === 'activo' ? 'activo' : 'deshabilitado'
      };

      const response = await fetch("https://novenosis.xyz:3014/usuarios/registro", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Autorizacion": `Back ${token}`,
        },
        body: JSON.stringify(usuarioParaBackend),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.mensaje || "Error al crear usuario");
      }

      Alert.alert("Éxito", "Usuario creado correctamente");
      setModalCrearVisible(false);
      await obtenerUsuarios();
      return true;
    } catch (err) {
      Alert.alert("Error", err.message);
      return false;
    }
  };

  const verificarAutoEdicion = (usuarioEditado) => {
    if (!usuarioActual || !usuarioEditado) {
      console.log('Falta usuarioActual o usuarioEditado');
      return false;
    }
    
    console.log('=== DEBUG AUTOEDICIÓN ===');
    console.log('usuarioActual:', usuarioActual);
    console.log('usuarioEditado:', usuarioEditado);
    
    const esMismoUsuario = usuarioActual.usuario === usuarioEditado.usuario;
    const cambioDeAdminAUsuario = Number(usuarioActual.rol) === 1 && Number(usuarioEditado.rol) === 2;
    
    const estadoActual = usuarioActual.estado || 'activo';
    const cambioDeActivoAInactivo = estadoActual === 'activo' && usuarioEditado.estado === 'deshabilitado';
    
    console.log('Resultados:', {
      esMismoUsuario,
      cambioDeAdminAUsuario,
      cambioDeActivoAInactivo,
      usuarioActualEstado: estadoActual,
      usuarioEditadoEstado: usuarioEditado.estado
    });
    
    return esMismoUsuario && (cambioDeAdminAUsuario || cambioDeActivoAInactivo);
  };

  const actualizarUsuario = async (usuarioOriginal, usuarioActualizado) => {
    try {
      console.log('=== INICIANDO ACTUALIZACIÓN ===');
      console.log('usuarioOriginal:', usuarioOriginal);
      console.log('usuarioActualizado:', usuarioActualizado);

      const token = await obtenerToken();
      if (!token) {
        throw new Error("No hay token de autenticación");
      }

      if (!verificarUsuarioUnico(usuarioActualizado.usuario, usuarioOriginal._id)) {
        Alert.alert("Error", "El nombre de usuario ya existe");
        return false;
      }

      const datosActualizacion = {
        nombre: usuarioActualizado.nombre,
        usuario: usuarioActualizado.usuario,
        rol: usuarioActualizado.rol,
        estado: usuarioActualizado.estado
      };

      if (usuarioActualizado.password) {
        datosActualizacion.password = usuarioActualizado.password;
      }

      console.log('Datos a enviar al backend:', datosActualizacion);

      const response = await fetch(`https://novenosis.xyz:3014/usuarios/actualizar/${usuarioOriginal._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Autorizacion": `Back ${token}`,
        },
        body: JSON.stringify(datosActualizacion),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.mensaje || "Error al actualizar usuario");
      }

      console.log('Usuario actualizado exitosamente en el backend');

      if (usuarioActual && usuarioActual.usuario === usuarioActualizado.usuario) {
        console.log('Actualizando usuario actual en estado...');
        const usuarioActualizadoCompleto = {
          ...usuarioActual,
          nombre: usuarioActualizado.nombre,
          usuario: usuarioActualizado.usuario,
          rol: usuarioActualizado.rol,
          estado: usuarioActualizado.estado
        };
        await actualizarUsuarioStorage(usuarioActualizadoCompleto);
        setUsuarioActual(usuarioActualizadoCompleto);
      }

      const esAutoEdicion = verificarAutoEdicion(usuarioActualizado);
      console.log('¿Es autoedición?', esAutoEdicion);
      
      if (esAutoEdicion) {
        console.log(' DETECTADO: Autoedición que requiere cierre de sesión');
        
        let mensajeCierreSesion = "";
        if (Number(usuarioActual.rol) === 1 && Number(usuarioActualizado.rol) === 2) {
          mensajeCierreSesion = "Tu rol ha cambiado a usuario normal. Serás redirigido al inicio.";
        } else {
          mensajeCierreSesion = "Tu cuenta ha sido desactivada. Serás redirigido al inicio.";
        }
        
        setModalEditarVisible(false);
        setUsuarioEditando(null);
        
        console.log('Cerrando sesión en 500ms...');
        
        setTimeout(async () => {
          try {
            await cerrarSesion();
            console.log('✅ Sesión cerrada por autoedición');
            
            Alert.alert(
              "Sesión cerrada", 
              mensajeCierreSesion,
              [
                {
                  text: "OK",
                  onPress: () => {
                    console.log('Redirigiendo a inicio...');
                    navigation.reset({
                      index: 0,
                      routes: [{ name: 'Inicio' }],
                    });
                  }
                }
              ]
            );
          } catch (error) {
            console.error('Error al cerrar sesión:', error);
          }
        }, 500);
        
        return true;
      }

      Alert.alert("Éxito", "Usuario actualizado correctamente");
      await obtenerUsuarios();
      return true;
    } catch (err) {
      console.error('Error en actualizarUsuario:', err);
      Alert.alert("Error", err.message);
      return false;
    }
  };

  const eliminarUsuario = async (usuario) => {
    try {
      const token = await obtenerToken();
      if (!token) {
        throw new Error("No hay token de autenticación");
      }

      const response = await fetch(`https://novenosis.xyz:3014/usuarios/eliminar/${usuario._id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "Autorizacion": `Back ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.mensaje || "Error al eliminar usuario");
      }

      Alert.alert("Éxito", "Usuario eliminado correctamente");
      await obtenerUsuarios();
      return true;
    } catch (err) {
      Alert.alert("Error", err.message);
      return false;
    }
  };

  const abrirModalCrear = () => {
    setModalCrearVisible(true);
  };

  const abrirModalEditar = (usuario) => {
    console.log('Abriendo edición para usuario:', usuario);
    setUsuarioEditando({...usuario});
    setModalEditarVisible(true);
  };

  const abrirModalEliminar = (usuario) => {
    setUsuarioEliminar(usuario);
    setModalEliminarVisible(true);
  };

  const manejarCambioTexto = (campo, valor) => {
    setUsuarioEditando({ ...usuarioEditando, [campo]: valor });
  };

  const manejarCrear = async (nuevoUsuario) => {
    await crearUsuario(nuevoUsuario);
  };

  const manejarGuardar = async () => {
    console.log('=== EJECUTANDO MANEJAR GUARDAR ===');
    console.log('Usuario editando:', usuarioEditando);
    
    const exito = await actualizarUsuario(usuarioEditando, usuarioEditando);
    
    if (exito && !verificarAutoEdicion(usuarioEditando)) {
      setModalEditarVisible(false);
      setUsuarioEditando(null);
    }
  };

  const manejarEliminar = async () => {
    const exito = await eliminarUsuario(usuarioEliminar);
    if (exito) {
      setModalEliminarVisible(false);
      setUsuarioEliminar(null);
    }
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
          }
        }
      ]
    );
  };

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  if (cargando) {
    return (
      <View style={estilos.contenedor}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text style={estilos.textoCargando}>Cargando usuarios...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={estilos.contenedor}>
        <Text style={estilos.textoError}>{error}</Text>
        <TouchableOpacity style={estilos.botonReintentar} onPress={obtenerUsuarios}>
          <Text style={estilos.textoBoton}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Gestión de usuarios</Text>
      <Text style={estilos.subtitulo}>Total de usuarios: {usuarios.length}</Text>

      <TouchableOpacity 
        style={estilos.botonCrear}
        onPress={abrirModalCrear}
      >
        <Text style={estilos.textoBotonCrear}>+ Agregar usuario</Text>
      </TouchableOpacity>

      <ScrollView style={estilos.listaUsuarios}>
        {usuarios.map((usuario) => (
          <View key={usuario._id} style={estilos.tarjetaUsuario}>
            <View style={estilos.infoUsuario}>
              <Text style={estilos.nombreUsuario}>{usuario.nombre}</Text>
              <Text style={estilos.detalleUsuario}>Usuario: {usuario.usuario}</Text>
              <Text style={estilos.detalleUsuario}>Rol: {usuario.rol === 1 ? 'Administrador' : 'Usuario normal'}</Text>
              <Text style={estilos.detalleUsuario}>
                Estado: {usuario.estado === 'deshabilitado' ? 'inactivo' : 'activo'}
              </Text>
            </View>
            
            <View style={estilos.botonesAccion}>
              <TouchableOpacity 
                style={estilos.botonEditar}
                onPress={() => abrirModalEditar(usuario)}
              >
                <Text style={estilos.textoBotonAccion}>Editar</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity 
        style={estilos.botonCerrar}
        onPress={manejarCerrarSesion}
      >
        <Text style={estilos.textoBotonCerrar}>Cerrar sesión</Text>
      </TouchableOpacity>

      <ModalCrearUsuario
        visible={modalCrearVisible}
        onClose={() => setModalCrearVisible(false)}
        onCrear={manejarCrear}
        usuarioActual={usuarioActual}
      />

      <ModalEditarUsuario
        visible={modalEditarVisible}
        onClose={() => {
          setModalEditarVisible(false);
          setUsuarioEditando(null);
        }}
        usuarioEditando={usuarioEditando}
        onCambiarTexto={manejarCambioTexto}
        onGuardar={manejarGuardar}
        usuarioActual={usuarioActual}
      />

      <ModalEliminarUsuario
        visible={modalEliminarVisible}
        onClose={() => setModalEliminarVisible(false)}
        usuarioEliminar={usuarioEliminar}
        onEliminar={manejarEliminar}
      />
    </View>
  );
};

export default GestionUsuarios;