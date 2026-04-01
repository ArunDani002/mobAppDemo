import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

const ProductDetails = ({ route }) => {
    const { item } = route.params;

    const sizes = ['S', 'M', 'L', 'XL'];
    const colors = ['red', 'blue', 'black'];

    const [selectedSize, setSelectedSize] = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);

    return (
        <View style={styles.container}>
            <Image source={{ uri: item.image }} style={styles.image} />

            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>{item.price}</Text>

            <Text style={styles.label}>Select Size</Text>
            <View style={styles.row}>
                {sizes.map((size) => (
                    <TouchableOpacity
                        key={size}
                        style={[
                            styles.sizeBox,
                            selectedSize === size && styles.activeBox,
                        ]}
                        onPress={() => setSelectedSize(size)}
                    >
                        <Text>{size}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={styles.label}>Select Color</Text>
            <View style={styles.row}>
                {colors.map((color) => (
                    <TouchableOpacity
                        key={color}
                        style={[
                            styles.colorCircle,
                            { backgroundColor: color },
                            selectedColor === color && styles.activeColor,
                        ]}
                        onPress={() => setSelectedColor(color)}
                    />
                ))}
            </View>

            <Text style={styles.desc}>{item.desc}</Text>
        </View>
    );
};

export default ProductDetails;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 5,
    },
    image: {
        width: '100%',
        height: 450,
    },
    name: {
        fontSize: 25,
        marginLeft: 20,
        fontWeight: 'bold',
        marginTop: 10,
    },
    price: {
        fontSize: 18,
        color: 'green',
        marginTop: 5,
        marginLeft: 20,
    },
    desc: {
        marginTop: 10,
        fontSize: 16,
        marginLeft: 20,
        color: '#555',
    },
    label: {
        marginTop: 15,
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 20,
    },

    row: {
        flexDirection: 'row',
        marginLeft: 20,
        marginTop: 10,
    },

    sizeBox: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginRight: 10,
        borderRadius: 8,
    },

    activeBox: {
        borderColor: 'black',
        backgroundColor: '#eee',
    },

    colorCircle: {
        width: 30,
        height: 30,
        borderRadius: 15,
        marginRight: 10,
    },

    activeColor: {
        borderWidth: 2,
        borderColor: 'black',
    },
});