import React from "react";
import {Pressable, Text, StyleSheet, View, PressableProps} from "react-native";

type ButtonProps = {
    children: React.ReactNode,
}

const Button: React.FC<ButtonProps> = ({children, ...props}) => {
    return (
        <Pressable {...props} style={styles.button}>
            <Text style={styles.textButton}>{children}</Text>
        </Pressable>
    );
}

export default Button;

const styles = StyleSheet.create({
    button: {
        paddingVertical: 16,
        paddingHorizontal: 10,
        borderRadius: 10,
        backgroundColor: '#B5E935'
    },
    textButton: {
        fontSize: 14,
        fontWeight: 'bold',
        color: 'black'
    }
});