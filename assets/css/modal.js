import { StyleSheet } from 'react-native';

const estilosModal = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 20,
  },
  
  modalContent: {
    backgroundColor: '#1e1e1e',
    borderRadius: 15,
    padding: 25,
    width: '100%',
    maxHeight: '85%',
    borderWidth: 2,
    borderColor: '#333',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  
  modalTitulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  
  inputContainer: {
    marginBottom: 15,
  },
  
  inputLabel: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 5,
    marginLeft: 5,
  },
  
  input: {
    backgroundColor: '#2d2d2d',
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 10,
    padding: 15,
    color: '#fff',
    fontSize: 16,
    marginBottom: 5,
  },
  
  inputError: {
    borderColor: '#ff4757',
  },
  
  textoError: {
    color: '#ff4757',
    fontSize: 12,
    marginLeft: 5,
    marginTop: 2,
  },
  
  textoInfo: {
    color: '#888',
    fontSize: 12,
    marginLeft: 5,
    marginTop: 2,
  },
  
  botonesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
    gap: 15,
  },
  botonPrimario: {
  flex: 1,
  backgroundColor: '#dc3545', 
  paddingVertical: 15,
  borderRadius: 10,
  alignItems: 'center',
  shadowColor: '#dc3545', 
  shadowOffset: {
    width: 0,
    height: 2,
  },
  shadowOpacity: 0.3,
  shadowRadius: 4,
  elevation: 4,
},
  
  botonSecundario: {
    flex: 1,
    backgroundColor: '#6c757d',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  
  botonPeligroso: {
    flex: 1,
    backgroundColor: '#dc3545',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#dc3545',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  
  textoBoton: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  
  contenidoEliminar: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  
  iconoAdvertencia: {
    fontSize: 48,
    color: '#ffa502',
    marginBottom: 15,
  },
  
  textoConfirmacion: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
    lineHeight: 22,
  },
  
  tituloPeliculaEliminar: {
    color: '#ffa502',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    fontStyle: 'italic',
  },
  
  textoAdvertencia: {
    color: '#ff4757',
    fontSize: 14,
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: 20,
  },
  
  scrollContent: {
    flexGrow: 1,
  },
  
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    paddingBottom: 15,
  },
  
  botonCerrar: {
    padding: 5,
  },
  
  textoCerrar: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
inputDisabled: {
  backgroundColor: '#f5f5f5',
  color: '#666',
},
});

export default estilosModal;