import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Dimensions,
  TouchableOpacity ,
  Image,
  StyleSheet,
} from 'react-native';

const { width } = Dimensions.get('window');

const products = [
  {
    id: 1,
    name: 'Apple iPhone 15',
    price: '₹79,999',
    desc: 'Latest Apple smartphone with powerful A16 chip and amazing camera.',
    image: 'https://picsum.photos/id/1018/400/200',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24',
    price: '₹74,999',
    desc: 'Flagship Android phone with high performance and AI features.',
    image: 'https://picsum.photos/id/1018/400/200',
  },
  {
    id: 3,
    name: 'OnePlus 12',
    price: '₹64,999',
    desc: 'Fast and smooth performance with premium design and display.',
    image: 'https://picsum.photos/id/1018/400/200',
  },
];

const ProductCarousel = ({navigation}) => {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        // pagingEnabled
        showsHorizontalScrollIndicator={false}
      >
        {products.map((item) => (
          <TouchableOpacity  key={item.id} style={styles.cardParent}
            onPress={() => navigation.navigate('ProductDetails', { item })}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.card}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price}</Text>
            </View>

          </TouchableOpacity >
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },

  card: {
    backgroundColor: '#fff',
    shadowColor: '#000',
    justifyContent: 'center',
    paddingHorizontal: 10,
    marginTop: 10,
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },
  cardParent: {
    width: width * 0.6,
    marginBottom: 10,
    marginHorizontal: 10,
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  image: {
    width: '100%',
    height: 130,
    resizeMode: 'cover',
  },

  price: {
    fontSize: 16,
    color: 'green',
    marginBottom: 10,
  },

  desc: {
    fontSize: 14,
    color: '#555',
  },
});

export default ProductCarousel;