import * as React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';

type Recipe = {
  id: number;
  title: string;
  ingredients: string[];
  instructions: string;
};

type Category = {
  id: number;
  name: string;
  recipes: Recipe[];
};

type RootStackParamList = {
  Recipe: { recipe: Recipe };
};

export default function CategoryScreen({ route }: { route: any }) {
  const { category }: { category: Category } = route.params;
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{category.name}</Text>
        <Text style={styles.subtitle}>{category.recipes.length} receptai</Text>
      </View>

      <View style={styles.grid}>
        {category.recipes.map((recipe) => (
          <TouchableOpacity
            key={recipe.id}
            style={styles.recipeCard}
            onPress={() => navigation.navigate('Recipe', { recipe })}
          >
            <Text style={styles.recipeEmoji}>🍽️</Text>
            <Text style={styles.recipeTitle}>{recipe.title}</Text>
            <Text style={styles.recipeDetail}>
              {recipe.ingredients.length} ingredientai
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF8F0',
    flex: 1,
  },
  header: {
    backgroundColor: '#E6A157',
    paddingVertical: 32,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 30,
    color: '#FFF',
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#FFF7E6',
    fontSize: 15,
    marginTop: 6,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  recipeCard: {
    width: '47%',
    backgroundColor: '#FFEEDB',
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 12,
    marginBottom: 18,
    alignItems: 'center',
    shadowColor: '#4B3F35',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  recipeEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  recipeTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4B3F35',
    textAlign: 'center',
  },
  recipeDetail: {
    color: '#9B8775',
    fontSize: 13,
    marginTop: 4,
  },
});
