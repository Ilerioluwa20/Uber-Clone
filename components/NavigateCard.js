import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TextInput,
  FlatList,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import tw from "twrnc";
import { useNavigation } from "@react-navigation/native";
import { useDispatch } from "react-redux";
import { setDestination } from "../slices/navSlice";
import { API_KEY } from "@env";
import NavFavourites from "./NavFavourites";
import { Icon } from "@rneui/themed";

const NavigateCard = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const navigation = useNavigation();
  const dispatch = useDispatch();

  // Query params for TomTom Search API
  const queryParams = {
    key: API_KEY,
    language: "en-US",
    limit: 5,
  };

  // TomTom search for destination
  const searchPlaces = async (text) => {
    setQuery(text);
    if (text.length < 3) {
      setResults([]);
      return;
    }

    try {
      // Build query string from queryParams
      const queryString = new URLSearchParams(queryParams).toString();

      const url = `https://api.tomtom.com/search/2/search/${encodeURIComponent(
        text
      )}.json?${queryString}`;

      console.log("Request URL:", url); // Debugging

      const response = await fetch(url);
      const data = await response.json();

      if (data.results && data.results.length > 0) {
        setResults(data.results);
      } else {
        setResults([]);
      }
    } catch (error) {
      console.error("TomTom Search Error:", error);
      setResults([]);
    }
  };

  return (
    <SafeAreaView style={tw`bg-white flex-1`}>
      <Text style={tw`text-center py-5 text-xl`}>Good Morning User</Text>

      {/* Destination Input */}
      <View style={tw`border-t border-gray-200 px-5`}>
        <TextInput
          placeholder="Where to?"
          style={styles.input}
          value={query}
          onChangeText={searchPlaces}
        />

        {/* Dropdown list of destinations */}
        {results && results.length > 0 && (
          <FlatList
            data={results}
            keyExtractor={(item, index) => item.id || index.toString()}
            style={styles.dropdown}
            renderItem={({ item }) => (
              <TouchableOpacity
              fetchDetails={true}
                style={styles.item}
                onPress={() => {
                  // Save the destination in Redux
                  dispatch(
                    setDestination({
                      location: {
                        lat: item.position.lat,
                        lng: item.position.lon,
                      },
                      description: item.address.freeformAddress,
                    })
                  );

                  setQuery(item.address.freeformAddress);
                  setResults([]);

                  // Navigate to RideOptionsCard
                  navigation.navigate("RideOptionsCard");
                }}
              >
                <Text style={styles.itemText}>
                  {item.address?.freeformAddress || "No Address"}
                </Text>
              </TouchableOpacity>
            )}
          />
        )}
      </View>
      <NavFavourites />

      <View style={tw`flex-row bg-white justify-evenly py-2 mt-auto border-t border-gray-100`}>

        <TouchableOpacity 
        onPress={()=> navigation.navigate("RideOptionsCard")}
         style={tw`flex flex-row bg-black w-24 px-4 py-3`}>
        
          <Icon name="car" type="font-awesome" color="white" size={16} />
          <Text style={tw`text-center text-white text-center`}>Rides</Text>
        </TouchableOpacity>

         <TouchableOpacity style={tw`flex flex-row bg-white w-24 px-4 py-3`}>
          <Icon name="fast-food-outline" type="ionicon" color="black" size={16} />
          <Text style={tw`text-center text-center -text-black`}>Eats</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default NavigateCard;

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#f3f3f3",
    padding: 10,
    borderRadius: 5,
    fontSize: 18,
    marginVertical: 10,
  },
  dropdown: {
    backgroundColor: "#fff",
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 5,
    maxHeight: 150,
    marginBottom: 10,
  },
  item: {
    padding: 10,
    borderBottomColor: "#eee",
    borderBottomWidth: 1,
  },
  itemText: {
    fontSize: 16,
  },
});
