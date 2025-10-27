import * as React from 'react';
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import recipesData from "../data/recipes.json";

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

type RecipesData = {
  categories: Category[];
};

type RootStackParamList = {
  Category: { category: Category };
};

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [recipes, setRecipes] = useState<RecipesData | null>(null);

  useEffect(() => {
    setRecipes(recipesData);
  }, []);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🍲 Mano receptai</Text>
        <Text style={styles.subtitle}>Pasirinkite kategoriją</Text>
      </View>

      <View style={styles.content}>
        {recipes && recipes.categories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={styles.card}
            onPress={() => navigation.navigate('Category', { category: cat })}
          >
            <Text style={styles.cardTitle}>{cat.name}</Text>
            <Text style={styles.cardSubtitle}>
              {cat.recipes.length} recept{cat.recipes.length !== 1 ? 'ai' : 'as'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
  header: {
    backgroundColor: '#FFEEDB',
    paddingVertical: 40,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    alignItems: 'center',
    shadowColor: '#E6A157',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    color: '#4B3F35',
  },
  subtitle: {
    fontSize: 16,
    color: '#9B8775',
    marginTop: 6,
  },
  content: {
    padding: 24,
    gap: 20,
  },
  card: {
    backgroundColor: '#FFEEDB',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#4B3F35',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#9B8775',
    marginTop: 6,
  },
});
