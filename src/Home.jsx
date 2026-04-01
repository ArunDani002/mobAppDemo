import React from 'react'
import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, Text, useColorScheme, ScrollView, View } from 'react-native';
import {
    SafeAreaProvider,
    useSafeAreaInsets,
} from 'react-native-safe-area-context';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import Banner from './Banner';
import ProductCarousel from './ProductCarousel';



const Home = ({navigation}) => {

    const safeAreaInsets = useSafeAreaInsets();


    return (
        <>
            <ScrollView>
                <View style={styles.container}>
                    <View style={{
                        paddingTop: safeAreaInsets.top,
                        paddingBottom: safeAreaInsets.bottom,
                        paddingLeft: safeAreaInsets.left,
                        paddingRight: safeAreaInsets.right,
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginStart: 20,
                        marginTop: 15,
                        // borderWidth: 1,
                    }}>
                        <View>
                            <MaterialIcons name="search" size={30} color="rgb(0, 0, 0)" />
                        </View>
                        <View
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'space-around',
                                alignItems: 'center',
                                width: 100,
                            }}
                        >
                            <MaterialIcons name="home" size={30} color="rgb(0, 0, 0)" />
                            <MaterialIcons name="person" size={30} color="rgb(0, 0, 0)" />
                        </View>
                    </View>

                    <View
                    >
                        <Banner />
                    </View>
                    <View>
                        <View
                            flexDirection="row"
                            justifyContent="space-between"
                            alignItems="center"
                            marginHorizontal={10}
                        >
                            <Text style={{
                                fontSize: 19,
                                fontWeight: 'bold',
                                marginStart: 20,
                                marginTop: 20,
                            }}>
                                Perfect for you
                            </Text>

                            <Text style={{
                                fontSize: 17,
                                fontWeight: 'bold',
                                color: 'rgb(61, 158, 255)',
                                marginStart: 20,
                                marginTop: 20,
                            }}>
                                See more
                            </Text>

                        </View>
                        <ProductCarousel navigation={navigation} />
                    </View>

                    <View>
                        <View
                            flexDirection="row"
                            justifyContent="space-between"
                            alignItems="center"
                            marginHorizontal={10}
                        >
                            <Text style={{
                                fontSize: 19,
                                fontWeight: 'bold',
                                marginStart: 20,
                                marginTop: 20,
                            }}>
                                For this summer
                            </Text>

                            <Text style={{
                                fontSize: 17,
                                fontWeight: 'bold',
                                color: 'rgb(61, 158, 255)',
                                marginStart: 20,
                                marginTop: 20,
                            }}>
                                See more
                            </Text>

                        </View>
                        <ProductCarousel />
                    </View>

                </View>
            </ScrollView>
            <View
                style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 60,
                    backgroundColor: '#fff',
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                    alignItems: 'center',
                    borderTopWidth: 1,
                    borderColor: '#ddd',
                }}
            >
                <View style={styles.alignCenter}>
                    <MaterialIcons name="home" size={25} color="rgb(159, 159, 159)" />
                    <Text>Home</Text>
                </View>
                <View style={styles.alignCenter}>
                    <MaterialIcons name="category" size={25} color="rgb(159, 159, 159)" />
                    <Text>Category</Text>
                </View>
                <View style={styles.alignCenter}>
                    <MaterialIcons name="store" size={25} color="rgb(159, 159, 159)" />
                    <Text>Store</Text>
                </View>
                <View style={styles.alignCenter}>
                    <MaterialIcons name="person" size={25} color="rgb(159, 159, 159)" />
                    <Text>Person</Text>
                </View>
            </View>
        </>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    alignCenter: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default Home