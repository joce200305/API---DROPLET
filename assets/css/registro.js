import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({
  contenedor: {
    flexGrow: 1,
    backgroundColor: '#141414',
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  contenedorFormulario: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    padding: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 10,
    borderWidth: 1,
    borderColor: '#333',
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#e50914',
    textAlign: 'center',
    marginBottom: 30,
    letterSpacing: 1,
  },
  fila: {
    flexDirection: 'row',
    marginBottom: 20,
    justifyContent: 'space-between',
  },
  columna: {
    flex: 0.48,
  },
  columnaCompleta: {
    flex: 1,
  },
  etiqueta: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: '#333333',
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#ffffff',
  },
  grupoRadio: {
    flexDirection: 'row',
    marginTop: 8,
  },
  opcionRadio: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 30,
  },
  radioExterno: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#e50914',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  radioInterno: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#e50914',
  },
  etiquetaRadio: {
    color: '#ffffff',
    fontSize: 16,
  },
  boton: {
    backgroundColor: '#e50914',
    borderRadius: 4,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#e50914',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 6,
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  contenedorLogin: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  textoLogin: {
    color: '#b3b3b3',
    fontSize: 15,
  },
  enlaceLogin: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});

export default estilos;