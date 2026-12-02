
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  Alert,
  ScrollView
} from 'react-native';

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Лічильник:', count);
  }, [count]);

  return (
    <View style={styles.block}>
      <Text style={styles.heading}>Лічильник</Text>

      <Text style={[
        styles.counter,
        count === 0 && styles.zero,
        count > 0 && count <= 10 && styles.positive,
        count > 10 && styles.warning
      ]}>
        {count}
      </Text>

      <View style={styles.buttons}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed
          ]}
          onPress={() => setCount(prev => prev + 1)}
        >
          <Text style={styles.buttonText}>+</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed
          ]}
          onPress={() => setCount(prev => Math.max(0, prev - 1))}
        >
          <Text style={styles.buttonText}>−</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.resetButton,
            pressed && styles.buttonPressed
          ]}
          onPress={() => setCount(0)}
        >
          <Text style={styles.buttonText}>Скинути</Text>
        </Pressable>
      </View>
    </View>
  );
}

function ProductCard({ title, price, image }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <Pressable
      style={styles.card}
      onLongPress={() =>
        Alert.alert(
          title,
          `Назва: ${title}\nЦіна: ${price} грн`
        )
      }
    >
      <Image
        source={{ uri: image }}
        style={styles.productImage}
      />

      <Text style={styles.productTitle}>{title}</Text>

      <Text style={styles.price}>{price} грн</Text>

      <Pressable
        style={({ pressed }) => [
          styles.favoriteButton,
          isFavorite && styles.favoriteActive,
          pressed && styles.buttonPressed
        ]}
        onPress={() => setIsFavorite(prev => !prev)}
      >
        <Text style={styles.buttonText}>
          {isFavorite ? 'В обраному' : 'В обране'}
        </Text>
      </Pressable>
    </Pressable>
  );
}

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <View style={styles.block}>
      <Text style={styles.heading}>Таймер</Text>

      <Text style={styles.timer}>{seconds} сек.</Text>

      <Pressable
        style={({ pressed }) => [
          styles.resetButton,
          pressed && styles.buttonPressed
        ]}
        onPress={() => setSeconds(0)}
      >
        <Text style={styles.buttonText}>Скинути таймер</Text>
      </Pressable>
    </View>
  );
}

export default function App() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>
        Практична робота №5
      </Text>

      <Text style={styles.subtitle}>
        Стан, події та стилізація в React Native
      </Text>

      <Counter />

      <Timer />

      <View style={styles.block}>
        <Text style={styles.heading}>Каталог товарів</Text>

        <View style={styles.products}>
          <ProductCard
            title="Смартфон"
            price={8500}
            image="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
          />

          <ProductCard
            title="Ноутбук"
            price={25000}
            image="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400"
          />

          <ProductCard
            title="Навушники"
            price={2200}
            image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
          />
        </View>
      </View>

      <Text style={styles.footer}>
        Парафін Іван | IT-32
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EEF2F7',
  },

  content: {
    padding: 16,
    gap: 20,
    alignItems: 'center',
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#1A365D',
    textAlign: 'center',
    marginTop: 30,
  },

  subtitle: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
  },

  block: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#D8E0EA',
    alignItems: 'center',
    gap: 12,
  },

  heading: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  counter: {
    fontSize: 48,
    fontWeight: 'bold',
  },

  zero: {
    color: '#808080',
  },

  positive: {
    color: '#239B56',
  },

  warning: {
    color: '#E74C3C',
  },

  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },

  button: {
    backgroundColor: '#2874A6',
    padding: 14,
    borderRadius: 10,
    minWidth: 55,
    alignItems: 'center',
  },

  resetButton: {
    backgroundColor: '#64748B',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  buttonPressed: {
    opacity: 0.5,
  },

  timer: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2874A6',
  },

  products: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
  },

  card: {
    width: '47%',
    backgroundColor: '#F8FAFC',
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D8E0EA',
    alignItems: 'center',
    gap: 8,
  },

  productImage: {
    width: '100%',
    height: 110,
    borderRadius: 8,
  },

  productTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  price: {
    fontSize: 15,
    color: '#2874A6',
    fontWeight: 'bold',
  },

  favoriteButton: {
    backgroundColor: '#2874A6',
    padding: 9,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },

  favoriteActive: {
    backgroundColor: '#239B56',
  },

  footer: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 25,
  },
});
