import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { FlatList } from 'react-native-gesture-handler';
import { TouchableOpacity } from "react-native";
import { Icon } from '@rneui/base';
import tw from 'twrnc';


const data = [{
    id: '123',
    icon: 'home',
    location: 'Home',
    destination: '123 Main St, Springfield, USA',
  },
  {
    id: '456',
    icon: 'briefcase',
    location: 'Work',
    destination: '456 Elm St, Springfield, USA',
    }];

const NavFavourites = () => {
    
  return <FlatList
    data={data}
    keyExtractor={(item) => item.id}
    ItemSeparatorComponent={() => (
      <View 
        style={[tw`bg-gray-200`, {height: 0.5}]}/>
    )}
    renderItem={({item : {location, destination, icon}}) =>(
        <TouchableOpacity style={tw `flex-row items-center p-5 border-b border-gray-200`}>
            <Icon 
            style={tw `mr-4 rounded-full bg-gray-200 p-3`}
              name={icon}
              type='ionicon'
              color='white'
              size={18}
            />
            <View>
              <Text>{location}</Text>
              <Text>{destination}</Text>
            </View>
        </TouchableOpacity>
    )}
  />;  
  
};

export default NavFavourites

const styles = StyleSheet.create({})