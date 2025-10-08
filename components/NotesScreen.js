import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { Button, Image, ScrollView, Text, View } from "react-native";

export default function NotesScreen({ navigation }) {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    const loadPhotos = async () => {
      const stored = await AsyncStorage.getItem("photos");
      if (stored) setPhotos(JSON.parse(stored));
    };
    loadPhotos();
  }, []);

  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
      <Button title="Take New Photo" onPress={() => navigation.navigate("Camera")} />
      {photos.map((p, index) => (
        <View key={index} style={{ marginVertical: 15 }}>
          <Image source={{ uri: p.uri }} style={{ width: 200, height: 200 }} />
          <Text style={{ marginTop: 5 }}>{p.note}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
