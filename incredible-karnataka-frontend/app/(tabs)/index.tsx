import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, FlatList } from "react-native";
import MapView, { Marker } from "react-native-maps";

export default function HomeScreen() {

  const [search, setSearch] = useState("");
  const [selectedPlace, setSelectedPlace] = useState<any>(null);

  const places = [
    { id: 1, name: "Bangalore Cafe", latitude: 12.9716, longitude: 77.5946, type: "Food" },
    { id: 2, name: "Mysore Palace", latitude: 12.3052, longitude: 76.6552, type: "Heritage" },
    { id: 3, name: "Coorg Coffee Estate", latitude: 12.3375, longitude: 75.8069, type: "Nature" },
    { id: 4, name: "Agumbe Sunset Point", latitude: 13.5077, longitude: 75.0903, type: "Hidden Gem" },
    { id: 5, name: "Gokarna Beach", latitude: 14.5479, longitude: 74.3188, type: "Beach" },
    { id: 6, name: "Hampi Ruins", latitude: 15.335, longitude: 76.46, type: "Heritage" },
    { id: 7, name: "Mullayanagiri Peak", latitude: 13.391, longitude: 75.721, type: "Mountain" },
    { id: 8, name: "Kudremukh Trek", latitude: 13.131, longitude: 75.251, type: "Nature" },

    { id: 9, name: "Nandi Hills Sunrise Point", latitude: 13.3702, longitude: 77.6835, type: "Nature" },
    { id: 10, name: "Chitradurga Fort", latitude: 14.225, longitude: 76.398, type: "Heritage" },
    { id: 11, name: "Jog Falls", latitude: 14.2294, longitude: 74.8097, type: "Nature" },
    { id: 12, name: "Dandeli Wildlife Sanctuary", latitude: 15.236, longitude: 74.617, type: "Nature" },
    { id: 13, name: "Yana Caves", latitude: 14.595, longitude: 74.563, type: "Hidden Gem" },
    { id: 14, name: "Murudeshwar Temple", latitude: 14.0943, longitude: 74.4845, type: "Heritage" },
    { id: 15, name: "Udupi Krishna Temple", latitude: 13.341, longitude: 74.742, type: "Heritage" },
    { id: 16, name: "St Mary's Island", latitude: 13.377, longitude: 74.675, type: "Beach" },
    { id: 17, name: "Badami Cave Temples", latitude: 15.914, longitude: 75.676, type: "Heritage" },
    { id: 18, name: "Aihole Temples", latitude: 16.019, longitude: 75.882, type: "Heritage" },
    { id: 19, name: "Pattadakal UNESCO Site", latitude: 15.949, longitude: 75.816, type: "Heritage" },
    { id: 20, name: "Kemmangundi Hill Station", latitude: 13.553, longitude: 75.736, type: "Mountain" },
    { id: 21, name: "Sakleshpur Coffee Trails", latitude: 12.893, longitude: 75.73, type: "Nature" },
    { id: 22, name: "Bandipur National Park", latitude: 11.665, longitude: 76.628, type: "Wildlife" },
    { id: 23, name: "Kabini River Lodge", latitude: 11.842, longitude: 76.365, type: "Nature" },
    { id: 24, name: "Maravanthe Beach Road", latitude: 13.65, longitude: 74.64, type: "Beach" }
  ];

  const filteredPlaces = places.filter((place) =>
    place.name.toLowerCase().includes(search.toLowerCase())
  );

  const getMarkerColor = (type: string) => {
    switch (type) {
      case "Food": return "orange";
      case "Nature": return "green";
      case "Heritage": return "purple";
      case "Beach": return "blue";
      case "Mountain": return "brown";
      case "Wildlife": return "darkgreen";
      case "Hidden Gem": return "red";
      default: return "gray";
    }
  };

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Incredible Karnataka</Text>
        <Text style={styles.subtitle}>Explore Hidden Gems</Text>
      </View>

      {/* Search */}
      <TextInput
        style={styles.search}
        placeholder="Search places..."
        value={search}
        onChangeText={setSearch}
      />

      {/* Map */}
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 13.0,
          longitude: 76.0,
          latitudeDelta: 4,
          longitudeDelta: 4,
        }}
      >
        {filteredPlaces.map((place) => (
          <Marker
            key={place.id}
            coordinate={{
              latitude: place.latitude,
              longitude: place.longitude,
            }}
            title={place.name}
            pinColor={getMarkerColor(place.type)}
            onPress={() => setSelectedPlace(place)}
          />
        ))}
      </MapView>

      {/* Suggestions */}
      {search.length > 0 && (
        <View style={styles.searchResults}>
          <FlatList
            data={filteredPlaces}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <Text
                style={styles.resultItem}
                onPress={() => {
                  setSelectedPlace(item);
                  setSearch("");
                }}
              >
                {item.name}
              </Text>
            )}
          />
        </View>
      )}

      {/* Bottom Card */}
      {selectedPlace && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{selectedPlace.name}</Text>
          <Text style={styles.cardType}>{selectedPlace.type}</Text>
          <Text style={styles.cardDesc}>
            One of Karnataka’s beautiful places loved by travelers.
          </Text>
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({

  container: { flex: 1 },

  map: { flex: 1 },

  header: {
    position: "absolute",
    top: 50,
    alignSelf: "center",
    backgroundColor: "white",
    padding: 14,
    borderRadius: 12,
    elevation: 5,
    zIndex: 2,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 12,
    color: "gray",
    textAlign: "center",
  },

  search: {
    position: "absolute",
    top: 110,
    alignSelf: "center",
    width: "90%",
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    elevation: 5,
    zIndex: 2,
  },

  searchResults: {
    position: "absolute",
    top: 160,
    width: "90%",
    alignSelf: "center",
    backgroundColor: "white",
    borderRadius: 10,
    elevation: 5,
    maxHeight: 150,
    zIndex: 2,
  },

  resultItem: {
    padding: 10,
    borderBottomWidth: 0.5,
    borderColor: "#ccc",
  },

  card: {
    position: "absolute",
    bottom: 30,
    alignSelf: "center",
    width: "90%",
    backgroundColor: "white",
    padding: 18,
    borderRadius: 15,
    elevation: 8,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },

  cardType: {
    color: "#ff6b00",
    marginTop: 4,
  },

  cardDesc: {
    marginTop: 6,
    color: "#555",
  },

});