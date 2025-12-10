import { View, Text, Button } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { useState } from 'react';

export default function UploadScreen() {
  const [file, setFile] = useState(null);

  const pickFile = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: [
        'application/pdf',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/msword',
        'application/vnd.ms-powerpoint',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation'
      ]
    });

    if (result.assets) {
      setFile(result.assets[0]);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>Dosya Yükle</Text>

      <Button title="PDF / Word / Slayt Seç" onPress={pickFile} />

      {file && (
        <Text style={{ marginTop: 20 }}>
          Seçilen Dosya: {file.name}
        </Text>
      )}

      {file && (
        <View style={{ marginTop: 20 }}>
          <Button
            title="Soruları Oluştur"
            onPress={() => alert("Burada soruları oluşturacağız EFENDİMİZ")}
          />
        </View>
      )}
    </View>
  );
}
