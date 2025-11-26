import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({
  contenedor: {
    flexGrow: 1,
    backgroundColor: '#141414',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  contenedorFormulario: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    padding: 40,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 10,
    marginVertical: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  encabezado: {
    alignItems: 'center',
    marginBottom: 50,
  },
  titulo: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#e50914',
    marginBottom: 12,
    letterSpacing: 1,
  },
  subtitulo: {
    fontSize: 18,
    color: '#b3b3b3',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  formulario: {
    width: '100%',
  },
  grupoInput: {
    marginBottom: 25,
  },
  etiqueta: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: '#333333',
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: '#ffffff',
  },
  olvidoContrasena: {
    alignSelf: 'flex-end',
    marginBottom: 40,
  },
  textoOlvidoContrasena: {
    color: '#b3b3b3',
    fontSize: 14,
    fontWeight: '500',
  },
  botonLogin: {
    backgroundColor: '#e50914',
    borderRadius: 4,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 25,
    shadowColor: '#e50914',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 6,
  },
  textoBotonLogin: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  separador: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  lineaSeparador: {
    flex: 1,
    height: 1,
    backgroundColor: '#333',
  },
  textoSeparador: {
    color: '#666',
    paddingHorizontal: 16,
    fontSize: 14,
  },
  contenedorRegistro: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoRegistro: {
    color: '#b3b3b3',
    fontSize: 15,
  },
  enlaceRegistro: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});

export default estilos;