import { View, Text, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '@/contexts/ThemeContext';
import { Camera, X } from 'lucide-react-native';

interface MediaPickerProps {
  media: string[];
  onMediaChange: (media: string[]) => void;
  maxSelection?: number;
}

export function MediaPicker({ media, onMediaChange, maxSelection = 5 }: MediaPickerProps) {
  const { colors } = useTheme();

  const pickImage = async () => {
    if (media.length >= maxSelection) {
      Alert.alert('Limit Reached', `You can only select up to ${maxSelection} files`);
      return;
    }

    Alert.alert(
      'Select Media',
      'Choose how to add media',
      [
        { text: 'Camera', onPress: openCamera },
        { text: 'Photo Library', onPress: openLibrary },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const openCamera = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'Camera permission is needed to take photos');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      onMediaChange([...media, result.assets[0].uri]);
    }
  };

  const openLibrary = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'Media library permission is needed to select photos');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      onMediaChange([...media, result.assets[0].uri]);
    }
  };

  const removeMedia = (index: number) => {
    const newMedia = media.filter((_, i) => i !== index);
    onMediaChange(newMedia);
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.text }]}>
        Photos & Videos ({media.length}/{maxSelection})
      </Text>
      
      <View style={styles.mediaGrid}>
        {media.map((uri, index) => (
          <View key={index} style={styles.mediaItem}>
            <Image source={{ uri }} style={styles.media} />
            <TouchableOpacity
              style={[styles.removeButton, { backgroundColor: colors.error }]}
              onPress={() => removeMedia(index)}>
              <X size={16} color="white" />
            </TouchableOpacity>
          </View>
        ))}
        
        {media.length < maxSelection && (
          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: colors.border }]}
            onPress={pickImage}>
            <Camera size={24} color={colors.textSecondary} />
            <Text style={[styles.addText, { color: colors.textSecondary }]}>Add Media</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 12,
  },
  mediaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  mediaItem: {
    position: 'relative',
  },
  media: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  removeButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButton: {
    width: 80,
    height: 80,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  addText: {
    fontSize: 10,
    fontFamily: 'Inter-Medium',
    textAlign: 'center',
  },
});