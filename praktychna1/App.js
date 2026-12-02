
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  Alert
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Мій перший мобільний застосунок
      </Text>

      <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500'
        }}
        style={styles.image}
      />

      <Text style={styles.name}>
        Тарасюк Назар
      </Text>

      <Text style={styles.group}>
        Група: IT-32
      </Text>

      <Text style={styles.description}>
        Це мій перший мобільний застосунок,
        створений за допомогою React Native та Expo.
      </Text>

      <Pressable
        style={styles.button}
        onPress={() =>
          Alert.alert(
            'Вітаю!',
            'Ви створили свій перший застосунок!'
          )
        }
      >
        <Text style={styles.buttonText}>
          Привітатися
        </Text>
      </Pressable>

      <Pressable
        style={styles.secondButton}
        onPress={() =>
          Alert.alert(
            'Про застосунок',
            'Застосунок створений у межах практичної роботи №1 з використанням React Native та Expo.'
          )
        }
      >
        <Text style={styles.buttonText}>
          Про застосунок
        </Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF2F8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#1A5276',
    textAlign: 'center',
    marginBottom: 25,
  },

  image: {
    width: 200,
    height: 150,
    borderRadius: 15,
    marginBottom: 20,
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#17202A',
    marginBottom: 8,
  },

  group: {
    fontSize: 18,
    color: '#2874A6',
    marginBottom: 15,
  },

  description: {
    fontSize: 16,
    color: '#566573',
    textAlign: 'center',
    marginBottom: 25,
  },

  button: {
    backgroundColor: '#2874A6',
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 10,
    marginBottom: 12,
  },

  secondButton: {
    backgroundColor: '#239B56',
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 10,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
