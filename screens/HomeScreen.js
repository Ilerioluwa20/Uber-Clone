import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Image,
  TextInput,
  FlatList,
  TouchableOpacity,
} from "react-native";
import tw from "twrnc";
import NavOptions from "../components/NavOptions";

import { API_KEY } from "@env";
import { setDestination, setOrigin } from "../slices/navSlice";
import { useDispatch } from "react-redux";
import NavFavourites from "../components/NavFavourites";

const HomeScreen = () => {
  const dispatch = useDispatch();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const searchPlaces = async (text) => {
    setQuery(text);

    if (text.length < 3) {
      setResults([]);
      return;
    }

    try {
      const url = `https://api.tomtom.com/search/2/search/${encodeURIComponent(
        text
      )}.json?key=${API_KEY}&limit=5&language=en-US`;

      const response = await fetch(url);
      const data = await response.json();

      // Debug
      console.log("API Response:", data);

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
    <SafeAreaView style={tw`bg-white h-full`}>
      <View style={tw`p-5`}>
        <Image
          style={{
            width: 100,
            height: 100,
            resizeMode: "contain",
          }}
          source={{ uri: "https://links.papareact.com/gzs" }}
        />

        {/* Search Bar */}
        <TextInput
          placeholder="Search for places"
          value={query}
          onChangeText={searchPlaces}
          style={styles.input}
        />

        {/* Dropdown */}
        {results && results.length > 0 && (
          <FlatList
            data={results}
            keyExtractor={(item, index) => item.id || index.toString()}
            style={styles.dropdown}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.item}
                onPress={() => {
                  // Dispatch the origin using TomTom coordinates and address
                  dispatch(
                    setOrigin({
                      location: {
                        lat: item.position.lat, // TomTom lat
                        lng: item.position.lon, // TomTom lon
                      },
                      description: item.address?.freeformAddress, // address description
                    })
                  );

                  // Reset destination when selecting a new origin
                  dispatch(setDestination(null));

                  // Update the search bar and close the dropdown
                  setQuery(item.address?.freeformAddress || "");
                  console.log("Selected:", item.address?.freeformAddress);
                  console.log("Coordinates:", item.position);
                  setResults([]);
                }}
              >
                <Text style={styles.itemText}>
                  {item.address?.freeformAddress || "No Address"}
                </Text>
              </TouchableOpacity>
            )}
          />
        )}

        <NavOptions />
        <NavFavourites />
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  input: {
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginVertical: 10,
    backgroundColor: "#f8f8f8",
    fontSize: 16,
  },
  dropdown: {
    backgroundColor: "#fff",
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 5,
    maxHeight: 150,
    marginBottom: 10,
    zIndex: 10, // Ensures it's above other elements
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
