import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CameraScreen from "./components/CameraScreen";
import NotesScreen from "./components/NotesScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Notes">
        <Stack.Screen name="Notes" component={NotesScreen} options={{ title: "My Notes" }} />
        <Stack.Screen name="Camera" component={CameraScreen} options={{ title: "Take a Photo" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
