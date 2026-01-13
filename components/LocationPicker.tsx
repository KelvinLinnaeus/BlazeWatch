import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import * as Location from 'expo-location';
import { useTheme } from '@/contexts/ThemeContext';
import { MapPin, Navigation } from 'lucide-react-native';

interface LocationData {
  latitude: number;
  longitude: number;
  address: string;
}

interface LocationPickerProps {
  currentLocation: LocationData | null;
  onLocationSelect: (location: LocationData) => void;
}

export function LocationPicker({ currentLocation, onLocationSelect }: LocationPickerProps) {
  const { colors } = useTheme();

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Location permission is required');
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const address = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      const addressString = address[0] ? 
        `${address[0].street || ''} ${address[0].city || ''} ${address[0].region || ''}`.trim() :
        'Current Location';

      onLocationSelect({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        address: addressString,
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to get current location');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.text }]}>Location</Text>
      
      <View style={[styles.locationContainer, { backgroundColor: colors.background, borderColor: colors.border }]}>
        <MapPin size={20} color={colors.textSecondary} />
        <Text style={[styles.locationText, { color: colors.text }]} numberOfLines={2}>
          {currentLocation?.address || 'No location selected'}
        </Text>
        
        <TouchableOpacity
          style={[styles.refreshButton, { backgroundColor: colors.primary + '20' }]}
          onPress={getCurrentLocation}>
          <Navigation size={16} color={colors.primary} />
        </TouchableOpacity>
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
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  locationText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    flex: 1,
  },
  refreshButton: {
    padding: 8,
    borderRadius: 8,
  },
});