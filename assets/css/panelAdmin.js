import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
    marginTop: 20,
  },
  subtitulo: {
    fontSize: 16,
    color: '#cccccc',
    textAlign: 'center',
    marginBottom: 30,
  },
  listaOpciones: {
    flex: 1,
  },
  opcion: {
    backgroundColor: '#2d2d2d',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#007bff',
  },
  textoOpcion: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  opcionCerrar: {
    backgroundColor: '#dc3545',
    padding: 20,
    borderRadius: 10,
    marginTop: 20,
  },
  textoCerrar: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  textoNoPermiso: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
    marginBottom: 20,
  },
  botonVolver: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 50,
  },
  textoBotonVolver: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default estilos;