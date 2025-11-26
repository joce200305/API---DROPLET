import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal, ScrollView, Alert } from 'react-native';
import estilosModal from '../../assets/css/modal.js';

export const ModalAgregarEditar = ({
  visible,
  onClose,
  peliculaEditando,
  nuevaPelicula,
  onCambiarTexto,
  onGuardar,
  onAgregar,
  esAventura = false,
  esInfantiles = false
}) => {
  const esEdicion = !!peliculaEditando;
  const [errores, setErrores] = useState({});

  const validarFormulario = () => {
    const nuevosErrores = {};
    const datos = esEdicion ? peliculaEditando : nuevaPelicula;

    if (!datos.titulo?.trim()) {
      nuevosErrores.titulo = 'El título es requerido';
    }

    if (!datos.director?.trim()) {
      nuevosErrores.director = 'El director es requerido';
    }
    
    if (!datos.estreno) {
      nuevosErrores.estreno = 'El año de estreno es requerido';
    } else if (isNaN(datos.estreno) || datos.estreno < 1900 || datos.estreno > new Date().getFullYear() + 1) {
      nuevosErrores.estreno = `Año inválido (1900-${new Date().getFullYear() + 1})`;
    }
    
    if (!datos.duracion) {
      nuevosErrores.duracion = 'La duración es requerida';
    } else if (isNaN(datos.duracion) || datos.duracion <= 0 || datos.duracion > 500) {
      nuevosErrores.duracion = 'Duración inválida (1-500 minutos)';
    }
    
    if (datos.calificacion) {
      if (isNaN(datos.calificacion) || datos.calificacion < 0 || datos.calificacion > 10) {
        nuevosErrores.calificacion = 'Calificación inválida (0-10)';
      }
    }

    if (!esAventura && !esInfantiles && !datos.genero?.trim()) {
      nuevosErrores.genero = 'El género es requerido';
    }

    // VALIDACIÓN DE IMAGEN OBLIGATORIA
    if (!datos.imagen?.trim()) {
      nuevosErrores.imagen = 'La URL de la imagen es requerida';
    } else if (!datos.imagen.startsWith('http://') && !datos.imagen.startsWith('https://')) {
      nuevosErrores.imagen = 'La URL debe comenzar con http:// o https://';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarGuardar = () => {
    if (!validarFormulario()) {
      Alert.alert('Error', 'Por favor corrige los errores en el formulario');
      return;
    }
    
    if (esEdicion) {
      onGuardar();
    } else {
      onAgregar();
    }
  };

  const manejarCambioTexto = (campo, valor) => {
    if (errores[campo]) {
      setErrores(prev => ({ ...prev, [campo]: '' }));
    }
    onCambiarTexto(campo, valor);
  };

  useEffect(() => {
    if (!visible) {
      setErrores({});
    }
  }, [visible]);

  const datos = esEdicion ? peliculaEditando : nuevaPelicula;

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
            <Text style={estilosModal.modalTitulo}>
              {esEdicion ? 'Editar Película' : 'Agregar Película'}
            </Text>
            <TouchableOpacity style={estilosModal.botonCerrar} onPress={onClose}>
              <Text style={estilosModal.textoCerrar}>×</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={estilosModal.scrollContent} showsVerticalScrollIndicator={false}>
            <View style={estilosModal.inputContainer}>
              <Text style={estilosModal.inputLabel}>TÍTULO *</Text>
              <TextInput
                style={[
                  estilosModal.input,
                  errores.titulo && estilosModal.inputError
                ]}
                placeholder="Ingresa el título de la película"
                placeholderTextColor="#888"
                value={datos.titulo}
                onChangeText={(text) => manejarCambioTexto('titulo', text)}
              />
              {errores.titulo && (
                <Text style={estilosModal.textoError}>{errores.titulo}</Text>
              )}
            </View>

            <View style={estilosModal.inputContainer}>
              <Text style={estilosModal.inputLabel}>DIRECTOR *</Text>
              <TextInput
                style={[
                  estilosModal.input,
                  errores.director && estilosModal.inputError
                ]}
                placeholder="Nombre del director"
                placeholderTextColor="#888"
                value={datos.director}
                onChangeText={(text) => manejarCambioTexto('director', text)}
              />
              {errores.director && (
                <Text style={estilosModal.textoError}>{errores.director}</Text>
              )}
            </View>

            <View style={estilosModal.inputContainer}>
              <Text style={estilosModal.inputLabel}>AÑO DE ESTRENO *</Text>
              <TextInput
                style={[
                  estilosModal.input,
                  errores.estreno && estilosModal.inputError
                ]}
                placeholder={`Ej: 2024 (1900-${new Date().getFullYear() + 1})`}
                placeholderTextColor="#888"
                keyboardType="numeric"
                value={datos.estreno ? datos.estreno.toString() : ''}
                onChangeText={(text) => manejarCambioTexto('estreno', text)}
              />
              {errores.estreno && (
                <Text style={estilosModal.textoError}>{errores.estreno}</Text>
              )}
            </View>

            <View style={estilosModal.inputContainer}>
              <Text style={estilosModal.inputLabel}>DURACIÓN (MINUTOS) *</Text>
              <TextInput
                style={[
                  estilosModal.input,
                  errores.duracion && estilosModal.inputError
                ]}
                placeholder="Ej: 120 (1-500 minutos)"
                placeholderTextColor="#888"
                keyboardType="numeric"
                value={datos.duracion ? datos.duracion.toString() : ''}
                onChangeText={(text) => manejarCambioTexto('duracion', text)}
              />
              {errores.duracion && (
                <Text style={estilosModal.textoError}>{errores.duracion}</Text>
              )}
            </View>

            <View style={estilosModal.inputContainer}>
              <Text style={estilosModal.inputLabel}>CALIFICACIÓN</Text>
              <TextInput
                style={[
                  estilosModal.input,
                  errores.calificacion && estilosModal.inputError
                ]}
                placeholder="Ej: 8.5 (0-10)"
                placeholderTextColor="#888"
                keyboardType="numeric"
                value={datos.calificacion ? datos.calificacion.toString() : ''}
                onChangeText={(text) => manejarCambioTexto('calificacion', text)}
              />
              {errores.calificacion ? (
                <Text style={estilosModal.textoError}>{errores.calificacion}</Text>
              ) : (
                <Text style={estilosModal.textoInfo}>Opcional - Valor entre 0 y 10</Text>
              )}
            </View>

            {(esAventura || esInfantiles) ? (
              <View style={estilosModal.inputContainer}>
                <Text style={estilosModal.inputLabel}>GÉNERO</Text>
                <TextInput
                  style={[estilosModal.input, estilosModal.inputDisabled]}
                  value={esAventura ? 'Aventura' : 'Infantil'}
                  editable={false}
                  placeholderTextColor="#888"
                />
                <Text style={estilosModal.textoInfo}>
                  Género fijo para esta categoría
                </Text>
              </View>
            ) : (
              <View style={estilosModal.inputContainer}>
                <Text style={estilosModal.inputLabel}>GÉNERO *</Text>
                <TextInput
                  style={[
                    estilosModal.input,
                    errores.genero && estilosModal.inputError
                  ]}
                  placeholder="Género de la película"
                  placeholderTextColor="#888"
                  value={datos.genero}
                  onChangeText={(text) => manejarCambioTexto('genero', text)}
                />
                {errores.genero && (
                  <Text style={estilosModal.textoError}>{errores.genero}</Text>
                )}
              </View>
            )}

            <View style={estilosModal.inputContainer}>
              <Text style={estilosModal.inputLabel}>URL DE LA IMAGEN *</Text>
              <TextInput
                style={[
                  estilosModal.input,
                  errores.imagen && estilosModal.inputError
                ]}
                placeholder="https://ejemplo.com/imagen.jpg"
                placeholderTextColor="#888"
                value={datos.imagen}
                onChangeText={(text) => manejarCambioTexto('imagen', text)}
              />
              {errores.imagen ? (
                <Text style={estilosModal.textoError}>{errores.imagen}</Text>
              ) : (
                <Text style={estilosModal.textoInfo}>
                  URL de la imagen de la película (debe comenzar con http:// o https://)
                </Text>
              )}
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
              <Text style={estilosModal.textoBoton}>
                {esEdicion ? 'Guardar Cambios' : 'Agregar Película'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export const ModalEliminar = ({
  visible,
  onClose,
  peliculaEliminar,
  onEliminar
}) => {
  if (!peliculaEliminar) return null;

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
            <Text style={estilosModal.modalTitulo}>Confirmar Eliminación</Text>
            
            <Text style={estilosModal.textoConfirmacion}>
              ¿Estás seguro de que quieres eliminar la película:
            </Text>
            
            <Text style={estilosModal.tituloPeliculaEliminar}>
              "{peliculaEliminar.titulo}"?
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
  ModalAgregarEditar,
  ModalEliminar
};