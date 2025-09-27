import React, { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const UrbanHeatMap = () => {
  useEffect(() => {
    const map = L.map("map", {
      center: [19.76, 78.85],
      zoom: 6,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    const geojsonData = {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          properties: {
            avgtemp: 35.5,
            division: "Vidharbha Nagpur",
            heatrisk: "Low",
          },
          geometry: {
            type: "Polygon",
            coordinates: [
              [
                [78.849684, 19.760122],
                [78.851038, 19.759455],
                [78.858981, 19.739123],
                [78.862320, 19.732457],
              ],
            ],
          },
        },
        {
          type: "Feature",
          properties: {
            avgtemp: 40.2,
            division: "Marathwada Aurangabad",
            heatrisk: "High",
          },
          geometry: {
            type: "Polygon",
            coordinates: [
              [
                [73.781638, 19.385971],
                [73.790483, 19.364638],
                [73.795628, 19.348389],
              ],
            ],
          },
        },
      ],
    };

    const getColor = (temp) => {
      return temp > 40
        ? "#FF5733"
        : temp > 37
        ? "#FF8D1A"
        : temp > 34
        ? "#FFC300"
        : temp > 31
        ? "#DAF7A6"
        : "#33FF57";
    };

    const style = (feature) => ({
      fillColor: getColor(feature.properties.avgtemp),
      weight: 2,
      opacity: 1,
      color: "black",
      fillOpacity: 0.7,
    });

    L.geoJSON(geojsonData, {
      style,
      onEachFeature: (feature, layer) => {
        const props = feature.properties;
        layer.bindPopup(
          `<b>Division:</b> ${props.division}<br/>
           <b>Avg Temp:</b> ${props.avgtemp} °C<br/>
           <b>Heat Risk:</b> ${props.heatrisk}`
        );
      },
    }).addTo(map);

    return () => {
      map.remove();
    };
  }, []);

  return <div id="map" style={{ height: "600px", width: "100%" }} />;
};

export default UrbanHeatMap;
