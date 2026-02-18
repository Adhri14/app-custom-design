import React from "react";
import {View, Text, StyleSheet} from "react-native";
import Button from "../components/Button.tsx";
import {HomeScreenNavigationProp} from "../routes";

const HomeScreen: React.FC<HomeScreenNavigationProp> = ({navigation}) => {
    return (
        <View style={styles.page}>
            <Text style={styles.text}>App Custom Design</Text>
            <View style={styles.gap} />
            <Button onPress={() => navigation.navigate('CardAnimation')}>
                Card Animation Screen
            </Button>
            <View style={styles.gap} />
            <Button onPress={() => navigation.navigate('ModelThreeScreen')}>
                3D Model Screen
            </Button>
        </View>
    );
}

export default HomeScreen;

const styles = StyleSheet.create({
    page: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    text: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'black'
    },
    gap: {
        height: 20
    }
});