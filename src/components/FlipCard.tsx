import { Dimensions, Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Animated, { Extrapolation, interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window')

const HEIGHT_PORTRAIT = 380;
const WIDTH_PORTRAIT = SCREEN_WIDTH * 0.8;

const FLIP_CARD_HEIGHT = HEIGHT_PORTRAIT - 10;
const FLIP_CARD_WIDTH = WIDTH_PORTRAIT - 10;

// type FlipCardProps = {
//     width: number;
//     height: number;
// }

const FlipCard = () => {
    const spin = useSharedValue(0);
    const frontStyle = useAnimatedStyle(() => {
        const spinValue = interpolate(spin.value, [0, 1], [0, 180], Extrapolation.CLAMP);
        return {
            transform: [
                {
                    perspective: 1000,
                },
                { rotateY: withTiming(`${spinValue}deg`) }
            ]
        }
    }, []);

    const backStyle = useAnimatedStyle(() => {
        const spinValue = interpolate(spin.value, [0, 1], [180, 360], Extrapolation.CLAMP);
        return {
            transform: [
                {
                    perspective: 1000,
                },
                { rotateY: withTiming(`${spinValue}deg`) }
            ]
        }
    }, []);
    return (
        <View style={{
            height: FLIP_CARD_HEIGHT - 10,
            width: FLIP_CARD_WIDTH - 10,
            shadowColor: "#000",
            shadowOffset: {
                width: 0,
                height: 0,
            },
            shadowOpacity: 0.58,
            shadowRadius: 16.00,
            elevation: 10,
            borderRadius: 20,
            marginRight: 10
            // backgroundColor: 'red'
        }}>
            <Pressable onPress={() => spin.value = spin.value === 0 ? 1 : 0}>
                <Animated.View style={[{
                    ...styles.flipCard,
                    backfaceVisibility: spin.value === 0 ? 'visible' : 'hidden',
                }, frontStyle]}>
                    <View style={styles.row}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.title}>T-shirt Heavy Weight 5400</Text>
                            <Text style={styles.category}>Unisex</Text>
                        </View>
                    </View>
                    <View style={styles.row}>
                        <View style={{ flex: 1 }}>
                            <View
                                style={[styles.colors, { backgroundColor: 'green', marginVertical: 5 }]}
                            />
                            <View
                                style={[styles.colors, { backgroundColor: 'gray', marginVertical: 5 }]}
                            />
                            <View
                                style={[styles.colors, { backgroundColor: 'navy', marginVertical: 5 }]}
                            />
                            <View
                                style={[styles.colors, { backgroundColor: 'cyan', marginVertical: 5 }]}
                            />
                            <View
                                style={[styles.colors, { backgroundColor: 'pink', marginVertical: 5 }]}
                            />
                        </View>
                        <Image source={require('../assets/baju.png')} style={styles.image} />
                    </View>
                    <View style={[styles.row, { justifyContent: 'space-between', marginTop: 10 }]}>
                        <Text style={styles.price}>Rp. 87.000</Text>
                        <Pressable style={styles.button}>
                            <Text style={styles.textButton}>View Detail</Text>
                        </Pressable>
                    </View>
                </Animated.View>
                <Animated.View style={[{
                    ...styles.flipCard,
                    backfaceVisibility: spin.value === 1 ? 'visible' : 'hidden',
                }, backStyle]}>
                    <View style={[styles.back, { paddingHorizontal: 10 }]}>
                        <Text style={styles.title}>Made with our soft ring spun cotton and cotton blends, Hammer's double pique fabric is durable and ideal for embroidery</Text>
                        <Text style={[styles.category, { marginTop: 10 }]}>6.5 oz 90% Ring Spun Cotton</Text>
                    </View>
                </Animated.View>
            </Pressable>
        </View>
    )
}

export default FlipCard

const styles = StyleSheet.create({
    flipCard: {
        height: FLIP_CARD_HEIGHT - 10,
        width: FLIP_CARD_WIDTH - 10,
        borderRadius: 20,
        backgroundColor: 'white',
        position: 'absolute',
        borderWidth: 1,
        borderColor: 'whitesmoke',
        padding: 10
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10
    },
    image: {
        width: 150,
        height: 200,
        resizeMode: 'contain',
        transform: [{ scale: 1.2 }],
        marginRight: 20
    },
    colors: {
        width: 30,
        height: 30,
        borderRadius: 5,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: 'black'
    },
    category: {
        fontSize: 12,
        color: 'gray'
    },
    price: {
        fontSize: 16,
        fontWeight: '600',
        color: 'black'
    },
    button: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        backgroundColor: '#B5E935',
        borderRadius: 10
    },
    textButton: {
        fontSize: 16,
        fontWeight: '600',
        color: 'black'
    },
    back: {
        flex: 1,
        justifyContent: 'center'
    }
})
