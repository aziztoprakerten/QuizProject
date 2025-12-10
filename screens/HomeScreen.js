import { View, Text, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Quiz Uygulaması</Text>

      <Button
        title="PDF / Word Yükle"
        onPress={() => navigation.navigate("Upload")}
      />

      <View style={{ height: 10 }} />

      <Button
        title="Quiz Lobisine Git"
        onPress={() => navigation.navigate("Lobby")}
      />
    </View>
  );
}
