import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal, ScrollView, Alert } from 'react-native';
import estilosModal from '../../assets/css/modalUsuarios.js';

const estaActivo = (estado) => {
  return estado !== 'deshabilitado';
};

const validarNombre = (nombre) => {
  const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
  return regex.test(nombre);
};

const validarUsuario = (usuario) => {
  const regex = /^[a-zA-Z]+$/;
  return regex.test(usuario);
};

export const ModalCrearUsuario = ({
  visible,
  onClose,
  onCrear,
  usuarioActual
}) => {
  const [nuevoUsuario, setNuevoUsuario] = useState({
    nombre: '',
    usuario: '',
    password: '',
    rol: 2,
    estado: 'activo'
  });
  const [errores, setErrores] = useState({});

  const validarFormulario = () => {
    const nuevosErrores = {};

    if (!nuevoUsuario?.nombre?.trim()) {
      nuevosErrores.nombre = 'El nombre es requerido';
    } else if (!validarNombre(nuevoUsuario.nombre)) {
      nuevosErrores.nombre = 'El nombre solo puede contener letras y espacios';
    }

    if (!nuevoUsuario?.usuario?.trim()) {
      nuevosErrores.usuario = 'El usuario es requerido';
    } else if (nuevoUsuario.usuario.length < 3) {
      nuevosErrores.usuario = 'El usuario debe tener al menos 3 caracteres';
    } else if (!validarUsuario(nuevoUsuario.usuario)) {
      nuevosErrores.usuario = 'El usuario solo puede contener letras (sin números ni símbolos)';
    }

    if (!nuevoUsuario?.password?.trim()) {
      nuevosErrores.password = 'La contraseña es requerida para nuevos usuarios';
    } else if (nuevoUsuario.password.length < 6) {
      nuevosErrores.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    if (nuevoUsuario.rol && (nuevoUsuario.rol < 1 || nuevoUsuario.rol > 2)) {
      nuevosErrores.rol = 'Rol inválido (1-2)';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarCrear = () => {
    if (!validarFormulario()) {
      Alert.alert('Error', 'Por favor corrige los errores en el formulario');
      return;
    }
    
    onCrear(nuevoUsuario);
  };

  const manejarCambioTexto = (campo, valor) => {
    if (errores[campo]) {
      setErrores(prev => ({ ...prev, [campo]: '' }));
    }
    
    setNuevoUsuario(prev => ({ ...prev, [campo]: valor }));
  };

  const obtenerEstadoVisual = (estadoBackend) => {
    return estadoBackend === 'activo' ? 'activo' : 'inactivo';
  };

  useEffect(() => {
    if (!visible) {
      setNuevoUsuario({
        nombre: '',
        usuario: '',
        password: '',
        rol: 2,
        estado: 'activo'
      });
      setErrores({});
    }
  }, [visible]);

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={estilosModal.modalContainer}>
        <View style={estilosModal.modalContent}>
          <View style={estilosModal.modalHeader}>
            <Text style={estilosModal.modalTitulo}>Crear Nuevo Usuario</Text>
            <TouchableOpacity style={estilosModal.botonCerrar} onPress={onClose}>
              <Text style={estilosModal.textoCerrar}>×</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={estilosModal.scrollContent} showsVerticalScrollIndicator={false}>
            <View style={estilosModal.inputContainer}>
              <Text style={estilosModal.inputLabel}>NOMBRE COMPLETO *</Text>
              <TextInput
                style={[
                  estilosModal.input,
                  errores.nombre && estilosModal.inputError
                ]}
                placeholder="Nombre completo del usuario"
                placeholderTextColor="#888"
                value={nuevoUsuario.nombre}
                onChangeText={(text) => manejarCambioTexto('nombre', text)}
              />
              {errores.nombre && (
                <Text style={estilosModal.textoError}>{errores.nombre}</Text>
              )}
            </View>

            <View style={estilosModal.inputContainer}>
              <Text style={estilosModal.inputLabel}>USUARIO *</Text>
              <TextInput
                style={[
                  estilosModal.input,
                  errores.usuario && estilosModal.inputError
                ]}
                placeholder="Nombre de usuario (solo letras)"
                placeholderTextColor="#888"
                value={nuevoUsuario.usuario}
                onChangeText={(text) => manejarCambioTexto('usuario', text)}
                autoCapitalize="none"
              />
              {errores.usuario && (
                <Text style={estilosModal.textoError}>{errores.usuario}</Text>
              )}
              <Text style={estilosModal.textoInfo}>
                Solo letras, sin números ni símbolos
              </Text>
            </View>

            <View style={estilosModal.inputContainer}>
              <Text style={estilosModal.inputLabel}>CONTRASEÑA *</Text>
              <TextInput
                style={[
                  estilosModal.input,
                  errores.password && estilosModal.inputError
                ]}
                placeholder="Contraseña del usuario"
                placeholderTextColor="#888"
                secureTextEntry
                value={nuevoUsuario.password}
                onChangeText={(text) => manejarCambioTexto('password', text)}
              />
              {errores.password && (
                <Text style={estilosModal.textoError}>{errores.password}</Text>
              )}
              <Text style={estilosModal.textoInfo}>
                La contraseña debe tener al menos 6 caracteres
              </Text>
            </View>

            <View style={estilosModal.inputContainer}>
              <Text style={estilosModal.inputLabel}>ROL *</Text>
              <View style={estilosModal.radioContainer}>
                <TouchableOpacity 
                  style={[
                    estilosModal.radioOption,
                    nuevoUsuario.rol === 1 && estilosModal.radioSelected
                  ]}
                  onPress={() => manejarCambioTexto('rol', 1)}
                >
                  <Text style={[
                    estilosModal.radioText,
                    nuevoUsuario.rol === 1 && estilosModal.radioTextSelected
                  ]}>
                    Administrador (1)
                  </Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[
                    estilosModal.radioOption,
                    nuevoUsuario.rol === 2 && estilosModal.radioSelected
                  ]}
                  onPress={() => manejarCambioTexto('rol', 2)}
                >
                  <Text style={[
                    estilosModal.radioText,
                    nuevoUsuario.rol === 2 && estilosModal.radioTextSelected
                  ]}>
                    Usuario Normal (2)
                  </Text>
                </TouchableOpacity>
              </View>
              {errores.rol && (
                <Text style={estilosModal.textoError}>{errores.rol}</Text>
              )}
            </View>

            <View style={estilosModal.inputContainer}>
              <Text style={estilosModal.inputLabel}>ESTADO *</Text>
              <View style={estilosModal.radioContainer}>
                <TouchableOpacity 
                  style={[
                    estilosModal.radioOption,
                    obtenerEstadoVisual(nuevoUsuario.estado) === 'activo' && estilosModal.radioSelected
                  ]}
                  onPress={() => manejarCambioTexto('estado', 'activo')}
                >
                  <Text style={[
                    estilosModal.radioText,
                    obtenerEstadoVisual(nuevoUsuario.estado) === 'activo' && estilosModal.radioTextSelected
                  ]}>
                    Activo
                  </Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[
                    estilosModal.radioOption,
                    obtenerEstadoVisual(nuevoUsuario.estado) === 'inactivo' && estilosModal.radioSelected
                  ]}
                  onPress={() => manejarCambioTexto('estado', 'inactivo')}
                >
                  <Text style={[
                    estilosModal.radioText,
                    obtenerEstadoVisual(nuevoUsuario.estado) === 'inactivo' && estilosModal.radioTextSelected
                  ]}>
                    Inactivo
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>

          <View style={estilosModal.botonesContainer}>
            <TouchableOpacity 
              style={estilosModal.botonSecundario}
              onPress={onClose}
            >
              <Text style={estilosModal.textoBoton}>Cancelar</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={estilosModal.botonPrimario}
              onPress={manejarCrear}
            >
              <Text style={estilosModal.textoBoton}>Crear Usuario</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export const ModalEditarUsuario = ({
  visible,
  onClose,
  usuarioEditando,
  onCambiarTexto,
  onGuardar,
  usuarioActual 
}) => {
  const [errores, setErrores] = useState({});

  const validarFormulario = () => {
    const nuevosErrores = {};

    if (!usuarioEditando?.nombre?.trim()) {
      nuevosErrores.nombre = 'El nombre es requerido';
    } else if (!validarNombre(usuarioEditando.nombre)) {
      nuevosErrores.nombre = 'El nombre solo puede contener letras y espacios';
    }

    if (!usuarioEditando?.usuario?.trim()) {
      nuevosErrores.usuario = 'El usuario es requerido';
    } else if (usuarioEditando.usuario.length < 3) {
      nuevosErrores.usuario = 'El usuario debe tener al menos 3 caracteres';
    } else if (!validarUsuario(usuarioEditando.usuario)) {
      nuevosErrores.usuario = 'El usuario solo puede contener letras (sin números ni símbolos)';
    }

    if (usuarioEditando.rol && (usuarioEditando.rol < 1 || usuarioEditando.rol > 2)) {
      nuevosErrores.rol = 'Rol inválido (1-2)';
    }

    if (usuarioEditando.password && usuarioEditando.password.length < 6) {
      nuevosErrores.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarGuardar = () => {
    if (!validarFormulario()) {
      Alert.alert('Error', 'Por favor corrige los errores en el formulario');
      return;
    }
    
    if (usuarioActual && usuarioEditando && 
        usuarioActual._id === usuarioEditando._id && 
        usuarioEditando.rol === 2) {
      Alert.alert(
        "Advertencia", 
        "Estás cambiando tu propio rol a usuario normal. Esto cerrará tu sesión automáticamente.",
        [
          {
            text: "Cancelar",
            style: "cancel"
          },
          {
            text: "Continuar",
            onPress: () => onGuardar()
          }
        ]
      );
    } else {
      onGuardar();
    }
  };

  const manejarCambioTexto = (campo, valor) => {
    if (errores[campo]) {
      setErrores(prev => ({ ...prev, [campo]: '' }));
    }
    
    if (campo === 'estado') {
      const estadoParaBackend = valor === 'activo' ? 'activo' : 'deshabilitado';
      onCambiarTexto(campo, estadoParaBackend);
    } else {
      onCambiarTexto(campo, valor);
    }
  };

  const obtenerEstadoVisual = (estadoBackend) => {
    return estaActivo(estadoBackend) ? 'activo' : 'inactivo';
  };

  useEffect(() => {
    if (!visible) {
      setErrores({});
    }
  }, [visible]);

  if (!usuarioEditando) return null;

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={estilosModal.modalContainer}>
        <View style={estilosModal.modalContent}>
          <View style={estilosModal.modalHeader}>
            <Text style={estilosModal.modalTitulo}>Editar usuario</Text>
            <TouchableOpacity style={estilosModal.botonCerrar} onPress={onClose}>
              <Text style={estilosModal.textoCerrar}>×</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={estilosModal.scrollContent} showsVerticalScrollIndicator={false}>
            <View style={estilosModal.inputContainer}>
              <Text style={estilosModal.inputLabel}>NOMBRE COMPLETO *</Text>
              <TextInput
                style={[
                  estilosModal.input,
                  errores.nombre && estilosModal.inputError
                ]}
                placeholder="Nombre completo del usuario"
                placeholderTextColor="#888"
                value={usuarioEditando.nombre}
                onChangeText={(text) => manejarCambioTexto('nombre', text)}
              />
              {errores.nombre && (
                <Text style={estilosModal.textoError}>{errores.nombre}</Text>
              )}
            </View>

            <View style={estilosModal.inputContainer}>
              <Text style={estilosModal.inputLabel}>USUARIO *</Text>
              <TextInput
                style={[
                  estilosModal.input,
                  errores.usuario && estilosModal.inputError
                ]}
                placeholder="Nombre de usuario (solo letras)"
                placeholderTextColor="#888"
                value={usuarioEditando.usuario}
                onChangeText={(text) => manejarCambioTexto('usuario', text)}
                autoCapitalize="none"
              />
              {errores.usuario && (
                <Text style={estilosModal.textoError}>{errores.usuario}</Text>
              )}
              <Text style={estilosModal.textoInfo}>
                Solo letras, sin números ni símbolos
              </Text>
            </View>

            <View style={estilosModal.inputContainer}>
              <Text style={estilosModal.inputLabel}>ROL *</Text>
              <View style={estilosModal.radioContainer}>
                <TouchableOpacity 
                  style={[
                    estilosModal.radioOption,
                    usuarioEditando.rol === 1 && estilosModal.radioSelected
                  ]}
                  onPress={() => manejarCambioTexto('rol', 1)}
                >
                  <Text style={[
                    estilosModal.radioText,
                    usuarioEditando.rol === 1 && estilosModal.radioTextSelected
                  ]}>
                    Administrador (1)
                  </Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[
                    estilosModal.radioOption,
                    usuarioEditando.rol === 2 && estilosModal.radioSelected
                  ]}
                  onPress={() => manejarCambioTexto('rol', 2)}
                >
                  <Text style={[
                    estilosModal.radioText,
                    usuarioEditando.rol === 2 && estilosModal.radioTextSelected
                  ]}>
                    Usuario Normal (2)
                  </Text>
                </TouchableOpacity>
              </View>
              {errores.rol && (
                <Text style={estilosModal.textoError}>{errores.rol}</Text>
              )}
            </View>

            <View style={estilosModal.inputContainer}>
              <Text style={estilosModal.inputLabel}>ESTADO *</Text>
              <View style={estilosModal.radioContainer}>
                <TouchableOpacity 
                  style={[
                    estilosModal.radioOption,
                    obtenerEstadoVisual(usuarioEditando.estado) === 'activo' && estilosModal.radioSelected
                  ]}
                  onPress={() => manejarCambioTexto('estado', 'activo')}
                >
                  <Text style={[
                    estilosModal.radioText,
                    obtenerEstadoVisual(usuarioEditando.estado) === 'activo' && estilosModal.radioTextSelected
                  ]}>
                    Activo
                  </Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[
                    estilosModal.radioOption,
                    obtenerEstadoVisual(usuarioEditando.estado) === 'inactivo' && estilosModal.radioSelected
                  ]}
                  onPress={() => manejarCambioTexto('estado', 'inactivo')}
                >
                  <Text style={[
                    estilosModal.radioText,
                    obtenerEstadoVisual(usuarioEditando.estado) === 'inactivo' && estilosModal.radioTextSelected
                  ]}>
                    Inactivo
                  </Text>
                </TouchableOpacity>
              </View>
              <Text style={estilosModal.textoInfo}>
                Estado actual en sistema: {usuarioEditando.estado}
              </Text>
            </View>

            <View style={estilosModal.inputContainer}>
              <Text style={estilosModal.inputLabel}>CONTRASEÑA</Text>
              <TextInput
                style={[
                  estilosModal.input,
                  errores.password && estilosModal.inputError
                ]}
                placeholder="Dejar vacío para mantener la actual"
                placeholderTextColor="#888"
                secureTextEntry
                onChangeText={(text) => manejarCambioTexto('password', text)}
              />
              {errores.password && (
                <Text style={estilosModal.textoError}>{errores.password}</Text>
              )}
              <Text style={estilosModal.textoInfo}>
                Solo llena este campo si quieres cambiar la contraseña (mínimo 6 caracteres)
              </Text>
            </View>
          </ScrollView>

          <View style={estilosModal.botonesContainer}>
            <TouchableOpacity 
              style={estilosModal.botonSecundario}
              onPress={onClose}
            >
              <Text style={estilosModal.textoBoton}>Cancelar</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={estilosModal.botonPrimario}
              onPress={manejarGuardar}
            >
              <Text style={estilosModal.textoBoton}>Guardar cambios</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export const ModalEliminarUsuario = ({
  visible,
  onClose,
  usuarioEliminar,
  onEliminar
}) => {
  if (!usuarioEliminar) return null;

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={estilosModal.modalContainer}>
        <View style={estilosModal.modalContent}>
          <View style={estilosModal.contenidoEliminar}>
            <Text style={estilosModal.iconoAdvertencia}>⚠️</Text>
            <Text style={estilosModal.modalTitulo}>Confirmar eliminación</Text>
            
            <Text style={estilosModal.textoConfirmacion}>
              ¿Estás seguro de que quieres eliminar al usuario:
            </Text>
            
            <Text style={estilosModal.nombreUsuarioEliminar}>
              "{usuarioEliminar.nombre}"?
            </Text>
            
            <Text style={estilosModal.detalleUsuarioEliminar}>
              Usuario: {usuarioEliminar.usuario}
            </Text>
            
            <Text style={estilosModal.textoAdvertencia}>
              ⚠️ Esta acción no se puede deshacer
            </Text>
          </View>

          <View style={estilosModal.botonesContainer}>
            <TouchableOpacity 
              style={estilosModal.botonSecundario}
              onPress={onClose}
            >
              <Text style={estilosModal.textoBoton}>Cancelar</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={estilosModal.botonPeligroso}
              onPress={onEliminar}
            >
              <Text style={estilosModal.textoBoton}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default {
  ModalCrearUsuario,
  ModalEditarUsuario,
  ModalEliminarUsuario
};