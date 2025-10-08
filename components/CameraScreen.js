import AsyncStorage from "@react-native-async-storage/async-storage";
import { Camera } from "expo-camera";
import * as MediaLibrary from "expo-media-library";
import { useEffect, useRef, useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function CameraScreen({ navigation }) {
  const [hasPermission, setHasPermission] = useState(null);
  const [note, setNote] = useState("");
  const cameraRef = useRef(null);

  useEffect(() => {
    (async () => {
      const cameraStatus = await Camera.requestCameraPermissionsAsync();
      const mediaStatus = await MediaLibrary.requestPermissionsAsync();
      setHasPermission(cameraStatus.status === "granted" && mediaStatus.status === "granted");
    })();
  }, []);

  const takePhoto = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync();
      const savedPhoto = await MediaLibrary.createAssetAsync(photo.uri);

      const existing = await AsyncStorage.getItem("photos");
      const photos = existing ? JSON.parse(existing) : [];
      photos.push({ uri: savedPhoto.uri, note });
      await AsyncStorage.setItem("photos", JSON.stringify(photos));

      navigation.goBack(); // ← đúng cách (không bị undefined)
    }
  };

  if (hasPermission === null) {
    return <View />;
  }

  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }

  return (
    <View style={{ flex: 1 }}>
      <Camera ref={cameraRef} style={{ flex: 1 }} />
      <View style={styles.controls}>
        <TextInput
          style={styles.input}
          placeholder="Enter note..."
          value={note}
          onChangeText={setNote}
        />
        <Button title="Save Photo" onPress={takePhoto} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  controls: {
    position: "absolute",
    bottom: 20,
    alignSelf: "center",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    width: "90%",
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: "#999",
    marginBottom: 10,
    padding: 5,
  },
});
