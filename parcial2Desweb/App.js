// App.js
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, FlatList, TouchableOpacity } from 'react-native';
import { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { getCategories, getRecipesByCategory } from './lib/recetas';

const Stack = createStackNavigator();

// Pantalla de Categorías
function PantallaCategorias({ navigation }) {
  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    getCategories().then((data) => {
      setCategorias(data);
    });
  }, []);

  const renderCategoria = ({ item }) => (
    <TouchableOpacity 
      style={styles.tarjetaCategoria}
      onPress={() => navigation.navigate('Recetas', { categoria: item.strCategory })}
    >
      <Image 
        source={{ uri: item.strCategoryThumb }} 
        style={styles.imagenCategoria} 
      />
      <Text style={styles.nombreCategoria}>{item.strCategory}</Text>
      <Text style={styles.descripcionCategoria} numberOfLines={2}>
        {item.strCategoryDescription}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.contenedor}>
      <StatusBar style="light" />
      <Text style={styles.titulo}>Categorías de Recetas</Text>
      <FlatList
        data={categorias}
        keyExtractor={(item) => item.idCategory}
        renderItem={renderCategoria}
        contentContainerStyle={styles.contenedorLista}
      />
    </View>
  );
}

// Pantalla de Recetas
function PantallaRecetas({ route }) {
  const [recetas, setRecetas] = useState([]);
  const { categoria } = route.params;

  useEffect(() => {
    getRecipesByCategory(categoria).then((data) => {
      setRecetas(data);
    });
  }, [categoria]);

  const renderReceta = ({ item }) => (
    <View style={styles.tarjetaReceta}>
      <Image 
        source={{ uri: item.strMealThumb }} 
        style={styles.imagenReceta} 
      />
      <Text style={styles.nombreReceta}>{item.strMeal}</Text>
    </View>
  );

  return (
    <View style={styles.contenedor}>
      <StatusBar style="light" />
      <Text style={styles.titulo}>Recetas de {categoria}</Text>
      <FlatList
        data={recetas}
        keyExtractor={(item) => item.idMeal}
        numColumns={2}
        renderItem={renderReceta}
        contentContainerStyle={styles.contenedorLista}
      />
    </View>
  );
}

// Componente principal con navegación
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Categorias"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#ff6b6b',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Categorias" 
          component={PantallaCategorias} 
          options={{ title: 'Categorías de Recetas' }}
        />
        <Stack.Screen 
          name="Recetas" 
          component={PantallaRecetas} 
          options={({ route }) => ({ title: `Recetas de ${route.params.categoria}` })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingTop: 20,
  },
  contenedorLista: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 15,
    color: '#333',
  },
  tarjetaCategoria: {
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  imagenCategoria: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 10,
  },
  nombreCategoria: {
    color: '#ff6b6b',
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 5,
    textAlign: 'center',
  },
  descripcionCategoria: {
    color: '#666',
    fontSize: 14,
    textAlign: 'center',
  },
  tarjetaReceta: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 15,
    padding: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    maxWidth: '45%',
  },
  imagenReceta: {
    width: '100%',
    height: 120,
    borderRadius: 10,
    marginBottom: 10,
  },
  nombreReceta: {
    color: '#333',
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
  },
});