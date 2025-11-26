import AsyncStorage from '@react-native-async-storage/async-storage';

export const guardarDatosUsuario = async (token, usuario) => {
  try {
    await AsyncStorage.setItem('token', token);
    const usuarioCompleto = {
      _id: usuario._id,
      nombre: usuario.nombre,
      usuario: usuario.usuario,
      rol: usuario.rol,
      estado: usuario.estado || 'activo' 
    };
    await AsyncStorage.setItem('usuario', JSON.stringify(usuarioCompleto));
    console.log('Usuario guardado en AsyncStorage:', usuarioCompleto);
  } catch (error) {
    console.error('Error guardando datos:', error);
  }
};
export const obtenerToken = async () => {
  try {
    return await AsyncStorage.getItem('token');
  } catch (error) {
    console.error('Error obteniendo token:', error);
    return null;
  }
};

export const obtenerUsuario = async () => {
  try {
    const usuario = await AsyncStorage.getItem('usuario');
    const usuarioParseado = usuario ? JSON.parse(usuario) : null;
    console.log('Usuario obtenido de AsyncStorage:', usuarioParseado);
    return usuarioParseado;
  } catch (error) {
    console.error('Error obteniendo usuario:', error);
    return null;
  }
};

export const esAdministrador = async () => {
  try {
    const usuario = await obtenerUsuario();
    return usuario && usuario.rol === 1;
  } catch (error) {
    console.error('Error verificando rol:', error);
    return false;
  }
};

export const debugUsuario = async () => {
  try {
    const usuario = await obtenerUsuario();
    const token = await obtenerToken();
    console.log('=== DEBUG USUARIO ===');
    console.log('Usuario:', usuario);
    console.log('Token:', token ? 'Sí existe' : 'No existe');
    console.log('Rol:', usuario?.rol);
    console.log('ID:', usuario?._id);
    console.log('=== FIN DEBUG ===');
    return usuario;
  } catch (error) {
    console.error('Error en debug:', error);
  }
};

export const cerrarSesion = async () => {
  try {
    await AsyncStorage.multiRemove(['token', 'usuario']);
    console.log('Sesión cerrada correctamente');
  } catch (error) {
    console.error('Error cerrando sesión:', error);
  }
};

export const actualizarUsuarioStorage = async (usuarioActualizado) => {
  try {
    await AsyncStorage.setItem('usuario', JSON.stringify(usuarioActualizado));
    console.log('Usuario actualizado en AsyncStorage:', usuarioActualizado);
  } catch (error) {
    console.error('Error actualizando usuario:', error);
  }
};