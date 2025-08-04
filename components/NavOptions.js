import React from "react";
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
} from "react-native";
import { Icon } from "@rneui/themed";
import { useNavigation } from "@react-navigation/native";
import { selectOrigin } from "../slices/navSlice";
import { useSelector } from "react-redux";

const data = [
  {
    id: "123",
    title: "Get a ride",
    image: "https://links.papareact.com/3pn",
    screen: "MapScreen",
  },
  {
    id: "456",
    title: "Order food",
    image: "https://links.papareact.com/28w",
    screen: "EatsScreen",
  },
  {
    id: "789",
    title: "Schedule a trip",
    image: "https://links.papareact.com/2y3",
    screen: "ScheduleScreen",
  },
];

const NavOptions = () => {
  const navigation = useNavigation();
  const origin = useSelector(selectOrigin);

  return (
    <FlatList
      data={data}
      horizontal
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() => navigation.navigate(item.screen)}
          style={styles.option}
          disabled={!origin}
        >
          <Image source={{ uri: item.image }} style={styles.image} />
          <Text style={styles.title}>{item.title}</Text>
          <Icon
            name="arrowright"
            color="white"
            type="antdesign"
            containerStyle={styles.icon}
          />
        </TouchableOpacity>
      )}
    />
  );
};

export default NavOptions;

const styles = StyleSheet.create({
  option: {
    backgroundColor: "#f0f0f0",
    padding: 10,
    marginHorizontal: 10,
    borderRadius: 10,
    alignItems: "center",
    width: 120,
  },
  image: {
    width: 80,
    height: 80,
    resizeMode: "contain",
  },
  title: {
    marginTop: 10,
    fontWeight: "bold",
    textAlign: "center",
  },
  icon: {
    marginTop: 10,
    backgroundColor: "#000",
    borderRadius: 20,
    padding: 5,
  },
});
