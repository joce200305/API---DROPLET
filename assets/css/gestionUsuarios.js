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
    marginBottom: 20,
  },
  botonCrear: {
    backgroundColor: '#dc3545',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  textoBotonCrear: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  textoCargando: {
    color: '#fff',
    textAlign: 'center',
    marginTop: 10,
    fontSize: 16,
  },
  textoError: {
    color: '#dc3545',
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 20,
  },
  listaUsuarios: {
    flex: 1,
    marginBottom: 20,
  },
  tarjetaUsuario: {
    backgroundColor: '#2d2d2d',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoUsuario: {
    flex: 1,
  },
  nombreUsuario: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  detalleUsuario: {
    color: '#cccccc',
    fontSize: 14,
    marginBottom: 2,
  },
  estadoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  estado: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  estadoActivo: {
    color: '#28a745',
  },
  estadoInactivo: {
    color: '#dc3545',
  },
  botonesAccion: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: 5,
  },
  botonEditar: {
    backgroundColor: '#007bff',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 5,
    minWidth: 70,
    alignItems: 'center',
  },
  botonEstado: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 5,
    minWidth: 70,
    alignItems: 'center',
  },
  botonActivar: {
    backgroundColor: '#28a745',
  },
  botonDesactivar: {
    backgroundColor: '#dc3545',
  },
  botonEliminar: {
    backgroundColor: '#6c757d',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 5,
    minWidth: 70,
    alignItems: 'center',
  },
  textoBotonAccion: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  botonReintentar: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  botonCerrar: {
    backgroundColor: '#6c757d',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  textoBoton: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  textoBotonCerrar: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default estilos;