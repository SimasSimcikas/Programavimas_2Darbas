import * as React from 'react';
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Recipe = {
  id: number;
  title: string;
  ingredients: string[];
  instructions: string;
};

type Comment = {
  id: number;
  text: string;
  timestamp: string;
};

export default function RecipeScreen({ route }: { route: any }) {
  const { recipe }: { recipe: Recipe } = route.params;
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [showComments, setShowComments] = useState(true);

  const STORAGE_KEY = `recipe_comments_${recipe.id}`;

  useEffect(() => {
    loadComments();
  }, []);

  const loadComments = async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) setComments(JSON.parse(saved));
    } catch (err) {
      console.error(err);
    }
  };

  const saveComments = async (updated: Comment[]) => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const addComment = async () => {
    if (newComment.trim() === '') return Alert.alert('Įspėjimas', 'Įveskite komentarą!');
    const comment = {
      id: Date.now(),
      text: newComment.trim(),
      timestamp: new Date().toLocaleString(),
    };
    const updated = [...comments, comment];
    setComments(updated);
    await saveComments(updated);
    setNewComment('');
  };

  const removeComment = async (id: number) => {
    const updated = comments.filter(c => c.id !== id);
    setComments(updated);
    await saveComments(updated);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{recipe.title}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🧂 Ingredientai</Text>
        {recipe.ingredients.map((i, idx) => (
          <Text key={idx} style={styles.listItem}>• {i}</Text>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>👩‍🍳 Paruošimas</Text>
        <Text style={styles.instructions}>{recipe.instructions}</Text>
      </View>

      <View style={styles.section}>
        <View style={styles.commentsHeader}>
          <Text style={styles.sectionTitle}>💬 Komentarai ({comments.length})</Text>
          <TouchableOpacity onPress={() => setShowComments(!showComments)}>
            <Text style={styles.toggle}>{showComments ? 'Slėpti' : 'Rodyti'}</Text>
          </TouchableOpacity>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Įrašykite savo komentarą..."
          value={newComment}
          onChangeText={setNewComment}
        />
        <TouchableOpacity style={styles.addBtn} onPress={addComment}>
          <Text style={styles.addText}>Pridėti</Text>
        </TouchableOpacity>

        {showComments && comments.map((c) => (
          <View key={c.id} style={styles.commentCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.commentText}>{c.text}</Text>
              <Text style={styles.commentTime}>{c.timestamp}</Text>
            </View>
            <TouchableOpacity style={styles.delBtn} onPress={() => removeComment(c.id)}>
              <Text style={styles.delTxt}>✕</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF8F0',
    flex: 1,
    padding: 16,
  },
  header: {
    backgroundColor: '#9BBF83',
    borderRadius: 24,
    padding: 24,
    marginBottom: 20,
    alignItems: 'center',
  },
  title: {
    color: '#FFF',
    fontSize: 26,
    fontWeight: '700',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4B3F35',
    marginBottom: 10,
  },
  listItem: {
    color: '#4B3F35',
    marginLeft: 12,
    marginBottom: 6,
    fontSize: 16,
  },
  instructions: {
    backgroundColor: '#FFEEDB',
    padding: 16,
    borderRadius: 12,
    lineHeight: 22,
    color: '#4B3F35',
  },
  delTxt: {
  color: '#fff',
  fontSize: 18,
  fontWeight: 'bold',
  },
  commentsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggle: {
    color: '#E6A157',
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E6A157',
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
    fontSize: 16,
  },
  addBtn: {
    backgroundColor: '#E6A157',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  addText: {
    color: '#FFF',
    fontWeight: '700',
  },
  commentCard: {
    backgroundColor: '#FFEEDB',
    borderRadius: 16,
    padding: 12,
    marginTop: 12,
    flexDirection: 'row',
  },
  commentText: {
    color: '#4B3F35',
    fontSize: 16,
  },
  commentTime: {
    fontSize: 12,
    color: '#9B8775',
    marginTop: 4,
  },
  delBtn: {
    marginLeft: 12,
    backgroundColor: '#E57373',
  }
 });
