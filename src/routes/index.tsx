import React from "react";
import {NavigationContainer, NavigationProp} from "@react-navigation/native";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen.tsx";
import CardAnimation from "../screens/CardAnimation.tsx";
import ModelThreeScreen from "../screens/ModelThreeScreen.tsx";

export type StackParamList = {
    HomeScreen: undefined;
    CardAnimation: undefined;
    ModelThreeScreen: undefined;
}

export type HomeScreenNavigationProp = NavigationProp<StackParamList, 'HomeScreen'>;
// export type CardAnimationScreenNavigationProp = NavigationProp<StackParamList, 'CardAnimation'>;
export type ModelThreeScreenNavigationProp = NavigationProp<StackParamList, 'ModelThreeScreen'>;

const Stack = createNativeStackNavigator();

const Router: React.FC = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen name="HomeScreen" component={HomeScreen} />
            <Stack.Screen name="CardAnimation" component={CardAnimation} />
            <Stack.Screen name="ModelThreeScreen" component={ModelThreeScreen} />
        </Stack.Navigator>
    );
}

export default Router;