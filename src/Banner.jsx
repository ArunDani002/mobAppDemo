import React, { useState } from 'react';
import { View, ScrollView, Image, Dimensions, StyleSheet } from 'react-native';

const { width } = Dimensions.get('window');

const Banner = () => {

    const [activeIndex, setActiveIndex] = useState(0);

    const handleScroll = (event) => {
        const slide = Math.round(
            event.nativeEvent.contentOffset.x / width
        );
        setActiveIndex(slide);
    };


    return (
        <View style={styles.container}>

            <ScrollView
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={handleScroll}
                scrollEventThrottle={16}
            >
                <View style={styles.slide}>
                    <Image
                        source={{ uri: 'https://picsum.photos/id/1018/400/200' }}
                        style={styles.image}
                    />
                </View>

                <View style={styles.slide}>
                    <Image
                        source={{ uri: 'https://picsum.photos/id/1015/400/200' }}
                        style={styles.image}
                    />
                </View>

                <View style={styles.slide}>
                    <Image
                        source={{ uri: 'https://picsum.photos/id/1019/400/200' }}
                        style={styles.image}
                    />
                </View>
            </ScrollView>
            <View style={styles.dotsContainer}>
                {[0, 1, 2].map((index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            activeIndex === index && styles.activeDot,
                        ]}
                    />
                ))}
            </View>

        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'relative',
    },
    slide: {
        width: width,
        paddingHorizontal: 5,
    },
    image: {
        width: '100%',
        height: 250,
        resizeMode: 'cover',
    },
    dotsContainer: {
        position: 'absolute',
        bottom: 10,          
        alignSelf: 'center',
        flexDirection: 'row',
    },

    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'rgba(255,255,255,0.5)', 
        marginHorizontal: 4,
    },

    activeDot: {
        backgroundColor: 'white',
        width: 10,
        height: 10,
    },
});

export default Banner;