import React, { useState } from 'react';
import { View, Text, Image, TextInput, Button, StyleSheet } from 'react-native';

export interface PostType {
  id: number;
  title: string;
  image: string;
  summary: string;
  comments: string[];
}

interface PostProps {
  post: PostType;
  onAddComment: (postId: number, comment: string) => void;
}

const Post: React.FC<PostProps> = ({ post, onAddComment }) => {
  const [comment, setComment] = useState<string>('');

  const handleAddComment = () => {
    if (comment.trim()) {
      onAddComment(post.id, comment);
      setComment('');
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{post.title}</Text>
      <Image source={{ uri: post.image }} style={styles.image} />
      <Text style={styles.summary}>{post.summary}</Text>
      <TextInput
        value={comment}
        placeholder="Adicionar comentário..."
        onChangeText={setComment}
        style={styles.input}
      />
      <Button title="Comentar" onPress={handleAddComment} />
      <View style={styles.comments}>
        {post.comments.map((c, idx) => (
          <Text key={idx} style={styles.comment}>{c}</Text>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    margin: 8,
    padding: 8,
    borderRadius: 8,
    elevation: 2,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  image: {
    height: 100,
    width: '100%',
    marginVertical: 8,
  },
  summary: {
    fontSize: 14,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 4,
    marginTop: 8,
    marginBottom: 4,
  },
  comments: {
    marginTop: 8,
  },
  comment: {
    fontSize: 13,
    color: '#555',
    paddingVertical: 2,
  },
});

export default Post;
