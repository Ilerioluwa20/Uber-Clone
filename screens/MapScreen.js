import { StyleSheet, Text, View } from "react-native";
import React from "react";
import tw from "twrnc";
import Map from "../components/Map"; // or correct relative path
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useDispatch, useSelector } from "react-redux"; // ✅ Import it here
import NavigateCard from "../components/NavigateCard"; // adjust path
import RideOptionsCard from "../components/RideOptionsCard";

import { createStackNavigator } from "@react-navigation/native-stack";


const MapScreen = () => {
  const dispatch = useDispatch();
  const Stack = createNativeStackNavigator();
  return (
    <View>
      

      <View style={tw`h-1/2`}>
        <Map />
      </View>

      <View style={tw`h-1/2`}>
        <Stack.Navigator>
          <Stack.Screen
            name="NavigateCard"
            component={NavigateCard} // Ensure this
            options={{
              headerShown: false,
            }}
          ></Stack.Screen>

          <Stack.Screen
            name="RideOptionsCard"
            component={RideOptionsCard} // ✅ Correct name
            options={{
              headerShown: false,
            }}
          />
        </Stack.Navigator>
      </View>
    </View>
  );
};

export default MapScreen;

const styles = StyleSheet.create({});
