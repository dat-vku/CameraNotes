import * as MediaLibrary from "expo-media-library";
import { useEffect, useState } from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";

export default function NotesScreen() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    (async () => {
      const { assets } = await MediaLibrary.getAssetsAsync({
        mediaType: "photo",
        sortBy: ["creationTime"],
        first: 50,
      });
      setPhotos(assets);
    })();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🖼 Your Saved Photos</Text>
      <FlatList
        data={photos}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Image source={{ uri: item.uri }} style={styles.image} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  title: { fontSize: 20, fontWeight: "bold", textAlign: "center", marginBottom: 10 },
  image: { width: "48%", height: 150, margin: "1%" },
});
