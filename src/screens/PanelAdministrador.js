import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { esAdministrador, cerrarSesion, obtenerUsuario, debugUsuario } from './authUtils.js';
import estilos from '../../assets/css/panelAdmin.js';

const PanelAdministrador = () => {
  const navigation = useNavigation();
  const [esAdmin, setEsAdmin] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    verificarPermisos();
  }, []);

  const verificarPermisos = async () => {
    try {
      await debugUsuario();
      
      const admin = await esAdministrador();
      const usuarioActual = await obtenerUsuario();
      
      console.log('PanelAdmin - ¿Es admin?:', admin);
      console.log('PanelAdmin - Usuario:', usuarioActual);
      
      setEsAdmin(admin);
      setUsuario(usuarioActual);
    } catch (error) {
      console.error('Error verificando permisos:', error);
    } finally {
      setCargando(false);
    }
  };

  const manejarCerrarSesion = async () => {
    await cerrarSesion();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Inicio' }],
    });
  };

  if (cargando) {
    return (
      <View style={estilos.contenedor}>
        <Text style={{ color: '#fff', textAlign: 'center' }}>Cargando...</Text>
      </View>
    );
  }

  if (!esAdmin) {
    return (
      <View style={estilos.contenedor}>
        <Text style={estilos.textoNoPermiso}>
          No tienes permisos para acceder al panel de administrador
        </Text>
        <TouchableOpacity 
          style={estilos.botonVolver}
          onPress={() => navigation.navigate('Categorias')}
        >
          <Text style={estilos.textoBotonVolver}>Volver a Categorías</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Panel de Administrador</Text>
      
      {usuario && (
        <Text style={estilos.subtitulo}>
          Bienvenido, {usuario.nombre || usuario.usuario}
        </Text>
      )}
      
      <ScrollView style={estilos.listaOpciones}>
        <TouchableOpacity 
          style={estilos.opcion}
          onPress={() => navigation.navigate('GestionUsuarios')} 
        >
          <Text style={estilos.textoOpcion}>Gestionar Usuarios</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={estilos.opcionCerrar}
          onPress={manejarCerrarSesion}
        >
          <Text style={estilos.textoCerrar}>Cerrar Sesión</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default PanelAdministrador;