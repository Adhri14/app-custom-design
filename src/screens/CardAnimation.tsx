import {Dimensions, ScrollView, StyleSheet, View} from 'react-native';
import React from 'react';
import {Extrapolation, interpolate, useAnimatedStyle, useSharedValue, withTiming} from 'react-native-reanimated';
import {Gesture, GestureHandlerRootView} from 'react-native-gesture-handler';
import FlipCard from "../components/FlipCard.tsx";

const { width: SCREEN_WIDTH } = Dimensions.get('window')
const HEIGHT = 256;
const WIDTH = SCREEN_WIDTH * 0.9;

const CARD_HEIGHT = HEIGHT - 5;
const CARD_WIDTH = WIDTH - 5;

const HEIGHT_PORTRAIT = 350;
const WIDTH_PORTRAIT = WIDTH * 0.8;

const FLIP_CARD_HEIGHT = HEIGHT_PORTRAIT - 10;
const FLIP_CARD_WIDTH = WIDTH_PORTRAIT - 10;

const CardAnimation = () => {
    const rotateX = useSharedValue(0);
    const rotateY = useSharedValue(0);
    const spin = useSharedValue(0);
    const gesture = Gesture.Pan().onBegin((event) => {
        rotateX.value = withTiming(interpolate(
            event.y,
            [0, CARD_HEIGHT],
            [10, -10],
            Extrapolation.CLAMP
        ));
        rotateY.value = withTiming(interpolate(
            event.x,
            [0, CARD_WIDTH],
            [-10, 10],
            Extrapolation.CLAMP
        ));
    }).onUpdate((event) => {
        // topLeft (10deg, -10deg)
        // topRight (10deg, 10deg)
        // bottomRight (-10deg, 10deg)
        // bottomLeft (-10deg, -10deg)
        rotateX.value = interpolate(
            event.y,
            [0, CARD_HEIGHT],
            [10, -10],
            Extrapolation.CLAMP
        );
        rotateY.value = interpolate(
            event.x,
            [0, CARD_WIDTH],
            [-10, 10],
            Extrapolation.CLAMP
        );
    }).onFinalize(() => {
        rotateX.value = withTiming(0);
        rotateY.value = withTiming(0);
    });

    const rStyle = useAnimatedStyle(() => {
        const rotateXValue = `${rotateX.value}deg`;
        const rotateYValue = `${rotateY.value}deg`;

        return {
            transform: [
                {
                    perspective: 300,
                },
                { rotateX: rotateXValue },
                { rotateY: rotateYValue }
            ]
        }
    }, []);

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <View style={styles.page}>
                {/* <View style={{ width: 'auto' }}>
                    <BackgroundGradient width={WIDTH} height={HEIGHT} />
                    <GestureDetector gesture={gesture}>
                        <Animated.View style={[{
                            height: CARD_HEIGHT,
                            width: CARD_WIDTH,
                            backgroundColor: 'black',
                            borderRadius: 20,
                            position: 'absolute',
                            zIndex: 300,
                            justifyContent: 'flex-end',
                            top: 23,
                            left: 23,
                            right: 0,
                            bottom: 0
                        }, rStyle]}>
                            <View style={styles.row}>
                                <View style={{ width: 60, height: 60, borderRadius: 60 / 2, backgroundColor: '#272f46' }} />
                                <View style={{ flex: 1, marginLeft: 10 }}>
                                    <View style={{ width: 150, height: 20, borderRadius: 20 / 2, backgroundColor: '#272f46', marginBottom: 10 }} />
                                    <View style={{ width: 200, height: 15, borderRadius: 15 / 2, backgroundColor: '#272f46' }} />
                                </View>
                            </View>
                        </Animated.View>
                    </GestureDetector>
                </View> */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ padding: 20 }}>
                    {Array(5).fill(0).map((_?: any, index?: number) => (
                        <FlipCard key={index} />
                    ))}
                </ScrollView>

            </View>
        </GestureHandlerRootView>
    );
}

export default CardAnimation;


const styles = StyleSheet.create({
    page: {
        flex: 1,
        backgroundColor: 'whitesmoke',
        justifyContent: 'center',
        alignItems: 'center',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20
    }
});