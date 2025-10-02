import React, { useState } from 'react';
import { FlatList, View, StyleSheet } from 'react-native';
import Post, { PostType } from './Post';

const generatePosts = (count: number): PostType[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    title: `Post #${i + 1}`,
    image: 'https://via.placeholder.com/150',
    summary: `Resumo do post ${i + 1}`,
    comments: [],
  }));
};

export default function App() {
  const [posts, setPosts] = useState<PostType[]>(generatePosts(500));

  const addComment = (postId: number, comment: string) => {
    setPosts((currentPosts) =>
      currentPosts.map((post) =>
        post.id === postId
          ? { ...post, comments: [...post.comments, comment] }
          : post
      )
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Post post={item} onAddComment={addComment} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 40,
  },
});
