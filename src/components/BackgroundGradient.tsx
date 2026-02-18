import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useMemo } from 'react'
import {
    BlurMask, Canvas, RoundedRect, SweepGradient, vec
} from '@shopify/react-native-skia';
import { useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

type BackgroundGradientProps = {
    width: number;
    height: number;
};

const BackgroundGradient: React.FC<BackgroundGradientProps> = React.memo(({ width, height }) => {
    const canvasPadding = 40;

    return (
        <Canvas style={{ width: width + canvasPadding, height: height + canvasPadding }}>
            <RoundedRect
                x={canvasPadding / 2}
                y={canvasPadding / 2}
                width={width}
                height={height}
                // color="white"
                r={20}
            />
            <SweepGradient
                c={vec((width + canvasPadding) / 2, (height + canvasPadding) / 2)}
                colors={['cyan', 'magenta', 'yellow', 'cyan']}
            />
            <BlurMask
                blur={10}
                style="solid"
            />
        </Canvas>
    );
});

export default BackgroundGradient;

const styles = StyleSheet.create({});