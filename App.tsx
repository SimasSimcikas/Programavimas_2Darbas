import * as React from 'react';
import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './pages/Index';
import CategoryScreen from './pages/category';
import RecipeScreen from './pages/recipe';

const RootStack = createNativeStackNavigator({
  screens: {
    Index: {
      screen: HomeScreen,
      options: { title: 'Receptų knyga' },
    },
    Category: {
      screen: CategoryScreen,
      options: { title: 'Kategorijos' },
    },
    Recipe: {
      screen: RecipeScreen,
      options: { title: 'Receptas' },
    },
  }
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return <Navigation />;
}