import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import PantallaLogin from '../screens/Login.js';
import PantallaRegistro from '../screens/Registro.js';
import PantallaInicio from '../screens/inicio.js';
import PantallaCategorias from '../screens/categorias.js';
import PeliculasAventura from '../screens/aventuras.js';
import PeliculasInfantiles from '../screens/infantiles.js';
import PeliculasPopulares from '../screens/populares.js';
import PanelAdministrador from '../screens/PanelAdministrador.js';
import GestionUsuarios from '../screens/GestionUsuarios.js';


const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator 
      initialRouteName="Inicio"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#141414',
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="Inicio" 
        component={PantallaInicio}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="Login" 
        component={PantallaLogin}
        options={{ title: 'Iniciar sesión' }}
      />
      <Stack.Screen 
        name="Registro" 
        component={PantallaRegistro}
        options={{ title: 'Registro' }}
      />
      <Stack.Screen 
        name="Categorias" 
        component={PantallaCategorias}
        options={{ 
          title: 'Categorías de películas',
          headerShown: true 
        }}
      />
      <Stack.Screen 
        name="PeliculasAventura" 
        component={PeliculasAventura}
        options={{ title: 'Películas de aventura' }}
      />
      <Stack.Screen 
        name="PeliculasInfantiles" 
        component={PeliculasInfantiles}
        options={{ title: 'Películas infantiles' }}
      />
      <Stack.Screen 
        name="PeliculasPopulares" 
        component={PeliculasPopulares}
        options={{ title: 'Películas populares' }}
      />
      <Stack.Screen 
        name="PanelAdministrador" 
        component={PanelAdministrador}
        options={{ 
          title: 'Panel de administrador',
          headerShown: true 
        }}
      />
      <Stack.Screen 
        name="GestionUsuarios" 
        component={GestionUsuarios}
        options={{ 
          title: 'Gestión de usuarios',
          headerShown: true 
        }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;