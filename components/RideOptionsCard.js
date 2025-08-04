import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View, Image } from "react-native";
import React from "react";
import { Icon } from "@rneui/themed";
import tw from "twrnc";
import { FlatList } from "react-native-gesture-handler";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";
import { useDispatch } from 'react-redux';
import { selectTravelTimeInformation, setSelectedRide } from "../slices/navSlice";

const data = [
  {
    id: "Uber-X-123",
    title: "UberX",
    multiplier: 1,
    image: "https://links.papareact.com/3pn",
  },
  {
    id: "Uber-XL-456",
    title: "Uber XL",
    multiplier: 1.2,
    image: "https://links.papareact.com/5w8",
  },
  {
    id: "Uber-LUX-789",
    title: "Uber LUX",
    multiplier: 1.75,
    image: "https://links.papareact.com/7pf",
  },
];

const SURGE_CHARGE_RATE = 1.5;

const RideOptionsCard = () => {
  const [selected, setSelected] = React.useState(null);
  const navigation = useNavigation();
  const dispatch = useDispatch(); // ✅ Inside the component
  const travelTimeInformation = useSelector(selectTravelTimeInformation);

  return (
    <SafeAreaView style={tw`bg-white flex-grow`}>
      {/* Back Button */}
      <View>
        <TouchableOpacity
          onPress={() => navigation.navigate("NavigateCard")}
          style={tw`absolute top-3 left-5 p-3 rounded-full`}
        >
          <Icon name="chevron-left" type="fontawesome" />
        </TouchableOpacity>
        <Text style={tw`text-center py-5 text-xl`}>Select A Ride - {travelTimeInformation?.distance.text}</Text>
      </View>

      {/* Rides List */}
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item: { id, title, multiplier, image }, item }) => (
          <TouchableOpacity
            onPress={() => setSelected(item)}
            style={[
              tw`flex-row items-center justify-between px-10`,
              id === selected?.id && tw`bg-gray-200`,
            ]}
          >
            <Image
              style={{
                width: 100,
                height: 100,
                resizeMode: "contain",
              }}
              source={{ uri: image }}
            />
            <View style={tw`-ml-6`}>
              <Text style={tw`text-xl font-semibold`}>{title}</Text>
              <Text style={tw`text-gray-500`}>
                {travelTimeInformation
                  ? travelTimeInformation.duration.text
                  : "Travel time..."}
              </Text>
            </View>
            <Text style={tw`text-xl`}>
              {travelTimeInformation
                ? new Intl.NumberFormat("en-ng", {
                    style: "currency",
                    currency: "NGN",
                  }).format(
                    (travelTimeInformation.duration.value *
                      SURGE_CHARGE_RATE *
                      multiplier) / 100
                  )
                : "₦ 9900"}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* Confirm Button */}
      <View>
        <TouchableOpacity
          disabled={!selected}
          style={[
            tw`py-3 m-3`,
            !selected ? tw`bg-gray-300` : tw`bg-black`,
          ]}
          onPress={() => {
            if (selected) {
              dispatch(setSelectedRide(selected)); // ✅ Save selected ride to Redux
              navigation.navigate("ConfirmScreen"); // navigate to next screen
            }
          }}
        >
          <Text style={tw`text-center text-white text-xl`}>
            {selected ? `Choose ${selected.title}` : "Choose a Ride"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default RideOptionsCard;

const styles = StyleSheet.create({});
