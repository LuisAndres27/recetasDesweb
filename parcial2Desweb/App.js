// App.js
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { getCategories, getRecipesByCategory, getRecipeDetails } from './lib/recetas';
import { Ionicons } from '@expo/vector-icons';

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
      <View style={styles.contenedorImagenCategoria}>
        <Image 
          source={{ uri: item.strCategoryThumb }} 
          style={styles.imagenCategoria} 
        />
        <View style={styles.overlayCategoria} />
      </View>
      <View style={styles.contenidoCategoria}>
        <Text style={styles.nombreCategoria}>{item.strCategory}</Text>
        <Text style={styles.descripcionCategoria} numberOfLines={2}>
          {item.strCategoryDescription}
        </Text>
        <View style={styles.botonVerMas}>
          <Text style={styles.textoBoton}>Ver recetas</Text>
          <Ionicons name="chevron-forward" size={16} color="#fff" />
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.contenedor}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.titulo}>Categorías de Recetas</Text>
        <Text style={styles.subtitulo}>Descubre platillos increíbles</Text>
      </View>
      <FlatList
        data={categorias}
        keyExtractor={(item) => item.idCategory}
        renderItem={renderCategoria}
        contentContainerStyle={styles.contenedorLista}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

// Pantalla de Recetas
function PantallaRecetas({ route, navigation }) {
  const [recetas, setRecetas] = useState([]);
  const { categoria } = route.params;

  useEffect(() => {
    getRecipesByCategory(categoria).then((data) => {
      setRecetas(data);
    });
  }, [categoria]);

  const renderReceta = ({ item }) => (
    <TouchableOpacity 
      style={styles.tarjetaReceta}
      onPress={() => navigation.navigate('DetallesReceta', { idReceta: item.idMeal })}
    >
      <View style={styles.contenedorImagenReceta}>
        <Image 
          source={{ uri: item.strMealThumb }} 
          style={styles.imagenReceta} 
        />
        <View style={styles.overlayReceta} />
      </View>
      <Text style={styles.nombreReceta}>{item.strMeal}</Text>
      <View style={styles.botonReceta}>
        <Ionicons name="restaurant" size={14} color="#fff" />
        <Text style={styles.textoBotonReceta}>Ver receta</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.contenedor}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.titulo}>Recetas de {categoria}</Text>
        <Text style={styles.subtitulo}>{recetas.length} recetas encontradas</Text>
      </View>
      <FlatList
        data={recetas}
        keyExtractor={(item) => item.idMeal}
        numColumns={2}
        renderItem={renderReceta}
        contentContainerStyle={styles.contenedorListaRecetas}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

// Pantalla de Detalles de Receta
function PantallaDetallesReceta({ route }) {
  const [receta, setReceta] = useState(null);
  const { idReceta } = route.params;

  useEffect(() => {
    getRecipeDetails(idReceta).then((data) => {
      setReceta(data);
    });
  }, [idReceta]);

  if (!receta) {
    return (
      <View style={[styles.contenedor, styles.centrado]}>
        <Ionicons name="restaurant" size={50} color="#ff6b6b" />
        <Text style={styles.cargando}>Cargando receta...</Text>
      </View>
    );
  }

  // Extraer ingredientes y medidas
  const ingredientes = [];
  for (let i = 1; i <= 20; i++) {
    if (receta[`strIngredient${i}`] && receta[`strIngredient${i}`].trim() !== '') {
      ingredientes.push({
        ingrediente: receta[`strIngredient${i}`],
        medida: receta[`strMeasure${i}`] || ''
      });
    }
  }

  return (
    <ScrollView style={styles.contenedorDetalles} showsVerticalScrollIndicator={false}>
      <StatusBar style="light" />
      <View style={styles.contenedorImagenDetalle}>
        <Image 
          source={{ uri: receta.strMealThumb }} 
          style={styles.imagenDetalle} 
        />
        <View style={styles.overlayDetalle} />
        <View style={styles.badgeCategoria}>
          <Text style={styles.textoBadge}>{receta.strCategory}</Text>
        </View>
      </View>
      
      <View style={styles.contenidoDetalle}>
        <Text style={styles.tituloDetalle}>{receta.strMeal}</Text>
        
        <View style={styles.infoContainer}>
          <View style={styles.infoItem}>
            <Ionicons name="compass" size={20} color="#ff6b6b" />
            <Text style={styles.infoTexto}>{receta.strArea}</Text>
          </View>
          <View style={styles.separador} />
          <View style={styles.infoItem}>
            <Ionicons name="time" size={20} color="#ff6b6b" />
            <Text style={styles.infoTexto}>45 min</Text>
          </View>
        </View>

        <View style={styles.seccion}>
          <Text style={styles.subtituloDetalle}>
            <Ionicons name="list" size={20} color="#ff6b6b" />
            Ingredientes
          </Text>
          <View style={styles.listaIngredientes}>
            {ingredientes.map((item, index) => (
              <View key={index} style={styles.ingredienteItem}>
                <View style={styles.punto} />
                <Text style={styles.ingrediente}>
                  {item.ingrediente} {item.medida && `- ${item.medida}`}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.seccion}>
          <Text style={styles.subtituloDetalle}>
            <Ionicons name="book" size={20} color="#ff6b6b" />
            Instrucciones
          </Text>
          <Text style={styles.instrucciones}>{receta.strInstructions}</Text>
        </View>
        
        {receta.strYoutube && (
          <View style={styles.seccion}>
            <Text style={styles.subtituloDetalle}>
              <Ionicons name="videocam" size={20} color="#ff6b6b" />
              Video Tutorial
            </Text>
            <View style={styles.botonYoutube}>
              <Ionicons name="logo-youtube" size={20} color="#fff" />
              <Text style={styles.textoBotonYoutube}>Ver en YouTube</Text>
            </View>
          </View>
        )}
      </View>
    </ScrollView>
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
            elevation: 0,
            shadowOpacity: 0,
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
          headerTitleAlign: 'center',
        }}
      >
        <Stack.Screen 
          name="Categorias" 
          component={PantallaCategorias} 
          options={{ 
            title: 'Categorías',
            headerLeft: () => (
              <Ionicons name="restaurant" size={24} color="#fff" style={{ marginLeft: 15 }} />
            ),
          }}
        />
        <Stack.Screen 
          name="Recetas" 
          component={PantallaRecetas} 
          options={({ route }) => ({ 
            title: route.params.categoria,
          })}
        />
        <Stack.Screen 
          name="DetallesReceta" 
          component={PantallaDetallesReceta} 
          options={{ 
            title: 'Detalles',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  centrado: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2d3436',
    marginBottom: 5,
  },
  subtitulo: {
    fontSize: 16,
    color: '#636e72',
    marginBottom: 15,
  },
  contenedorLista: {
    paddingHorizontal: 15,
    paddingBottom: 20,
  },
  contenedorListaRecetas: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  // Estilos para categorías
  tarjetaCategoria: {
    backgroundColor: '#8ad332ff',
    marginBottom: 15,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  contenedorImagenCategoria: {
    position: 'relative',
    height: 150,
  },
  imagenCategoria: {
    width: '100%',
    height: '100%',
  },
  overlayCategoria: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  contenidoCategoria: {
    padding: 20,
  },
  nombreCategoria: {
    color: '#2d3436',
    fontWeight: 'bold',
    fontSize: 20,
    marginBottom: 8,
  },
  descripcionCategoria: {
    color: '#636e72',
    fontSize: 14,
    marginBottom: 15,
    lineHeight: 20,
  },
  botonVerMas: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ff6b6b',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  textoBoton: {
    color: '#fff',
    fontWeight: '600',
    marginRight: 5,
  },
  // Estilos para recetas
  tarjetaReceta: {
    flex: 1,
    backgroundColor: '#8ad332ff',
    margin: 8,
    borderRadius: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  contenedorImagenReceta: {
    position: 'relative',
    height: 120,
  },
  imagenReceta: {
    width: '100%',
    height: '100%',
  },
  overlayReceta: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  nombreReceta: {
    color: '#2d3436',
    fontWeight: '600',
    fontSize: 14,
    margin: 10,
    textAlign: 'center',
  },
  botonReceta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ff6b6b',
    paddingVertical: 6,
    margin: 10,
    borderRadius: 15,
  },
  textoBotonReceta: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 5,
  },
  // Estilos para detalles
  contenedorDetalles: {
    flex: 1,
    backgroundColor: '#8ad332ff',
  },
  contenedorImagenDetalle: {
    position: 'relative',
    height: 250,
  },
  imagenDetalle: {
    width: '100%',
    height: '100%',
  },
  overlayDetalle: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  badgeCategoria: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: '#ff6b6b',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 15,
  },
  textoBadge: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
  contenidoDetalle: {
    padding: 20,
  },
  tituloDetalle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2d3436',
    marginBottom: 15,
    textAlign: 'center',
  },
  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoTexto: {
    color: '#636e72',
    marginLeft: 5,
    fontWeight: '500',
  },
  separador: {
    width: 1,
    height: 20,
    backgroundColor: '#ddd',
    marginHorizontal: 15,
  },
  seccion: {
    marginBottom: 25,
  },
  subtituloDetalle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2d3436',
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  listaIngredientes: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  ingredienteItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  punto: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ff6b6b',
    marginRight: 10,
  },
  ingrediente: {
    color: '#2d3436',
    fontSize: 15,
    flex: 1,
  },
  instrucciones: {
    fontSize: 16,
    color: '#2d3436',
    lineHeight: 24,
    textAlign: 'justify',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  botonYoutube: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ff0000',
    paddingVertical: 12,
    borderRadius: 10,
  },
  textoBotonYoutube: {
    color: '#fff',
    fontWeight: '600',
    marginLeft: 8,
  },
  cargando: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 15,
    color: '#636e72',
  },
});