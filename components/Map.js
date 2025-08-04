import { StyleSheet } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import MapView, { Marker, Polyline } from "react-native-maps";
import { useSelector, useDispatch } from "react-redux";
import {
  selectOrigin,
  selectDestination,
  setTravelTimeInformation,
} from "../slices/navSlice";
import { API_KEY } from "@env";

const Map = () => {
  const origin = useSelector(selectOrigin);
  const destination = useSelector(selectDestination);
  const [routeCoords, setRouteCoords] = useState([]);
  const mapRef = useRef(null);
  const dispatch = useDispatch();

  // Fetch TomTom route coordinates when origin and destination are set
  useEffect(() => {
    if (!origin || !destination) return;

    const fetchRoute = async () => {
      try {
        const url = `https://api.tomtom.com/routing/1/calculateRoute/${origin.location.lat},${origin.location.lng}:${destination.location.lat},${destination.location.lng}/json?key=${API_KEY}&routeRepresentation=polyline&computeBestOrder=true&traffic=false`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.routes && data.routes.length > 0) {
          // Extract route points
          const points = data.routes[0].legs[0].points.map((p) => ({
            latitude: p.latitude,
            longitude: p.longitude,
          }));

          setRouteCoords(points);

          // Fit map to coordinates
          if (mapRef.current && points.length > 0) {
            mapRef.current.fitToCoordinates(points, {
              edgePadding: {
                top: 100,
                right: 50,
                bottom: 100,
                left: 50,
              },
              animated: true,
            });
          }
        } else {
          setRouteCoords([]);
        }
      } catch (error) {
        console.error("TomTom Routing Error:", error);
        setRouteCoords([]);
      }
    };

    fetchRoute();
  }, [origin, destination]);

  // Fetch travel time and distance summary
  useEffect(() => {
    if (!origin || !destination) return;

    const getTravelTime = async () => {
      try {
        const response = await fetch(
          `https://api.tomtom.com/routing/1/calculateRoute/${origin.location.lat},${origin.location.lng}:${destination.location.lat},${destination.location.lng}/json?key=${API_KEY}&travelMode=car&routeRepresentation=summary`
        );
        const data = await response.json();

        if (data.routes && data.routes.length > 0) {
          const summary = data.routes[0].summary;

          dispatch(
            setTravelTimeInformation({
              distance: {
                text: `${(summary.lengthInMeters / 1000).toFixed(1)} km`,
                value: summary.lengthInMeters,
              },
              duration: {
                text: `${Math.ceil(summary.travelTimeInSeconds / 60)} mins`,
                value: summary.travelTimeInSeconds,
              },
            })
          );
        }
      } catch (error) {
        console.error("TomTom Travel Time Error:", error);
      }
    };

    getTravelTime();
  }, [origin, destination, API_KEY]);

  return (
    <MapView
      ref={mapRef}
      style={styles.map}
      mapType="mutedStandard"
      initialRegion={{
        latitude: origin?.location?.lat || 37.78825,
        longitude: origin?.location?.lng || -122.4324,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
      }}
    >
      {/* Draw route if available */}
      {origin && destination && routeCoords.length > 0 && (
        <Polyline
          coordinates={routeCoords}
          strokeWidth={4}
          strokeColor="black"
        />
      )}

      {/* Origin marker */}
      {origin && (
        <Marker
          coordinate={{
            latitude: origin.location.lat,
            longitude: origin.location.lng,
          }}
          title="Origin"
          description={origin.description}
        />
      )}

      {/* Destination marker */}
      {destination && (
        <Marker
          coordinate={{
            latitude: destination.location.lat,
            longitude: destination.location.lng,
          }}
          title="Destination"
          description={destination.description}
          pinColor="green"
        />
      )}
    </MapView>
  );
};

export default Map;

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
});
