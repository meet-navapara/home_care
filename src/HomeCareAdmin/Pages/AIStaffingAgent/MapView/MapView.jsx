import {
  GoogleMap,
  InfoWindow,
  Marker,
  MarkerClusterer,
  Polyline,
  useLoadScript,
} from "@react-google-maps/api";
import React, { useCallback, useEffect, useState, useRef } from "react";
import hospitalIcon from "../../../../assets/images/hospital.webp";

const containerStyle = {
  width: "100%",
  height: "600px",
};

const googleMap_key = import.meta.env.VITE_GOOGLE_MAP_KEY;

export default function MapView({
  caregiverList,
  filterData,
  setFilterData,
  getCaregiverList,
  setSelectedCaregiverId,
  setCallAgentIds,
  TabType,
}) {
  const [mapInstance, setMapInstance] = useState(null);
  const [showRoutes, setShowRoutes] = useState(false);
  const [showHospitals, setShowHospitals] = useState(false);
  const [hospitals, setHospitals] = useState([]);
  const [routePaths, setRoutePaths] = useState([]);
  const [originLatLng, setOriginLatLng] = useState(null);
  const [selectedCaregiver, setSelectedCaregiver] = useState(null);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [clustererInstance, setClustererInstance] = useState(null);

  const [mapCenter, setMapCenter] = useState({ lat: 37.7749, lng: -122.4194 });
  const mapRef = useRef(null);

  const onMapLoad = useCallback((map) => {
    setMapInstance(map);
    mapRef.current = map;
  }, []);


  const getOriginQuery = () => {
    if (TabType == 2) {
      // Patient wale tab me wahi ZIP use hoga
      const pZip = filterData?.Patient?.zip || filterData?.Patient?.ZipCode;
      const pAddress =
        filterData?.Patient?.Address || filterData?.Patient?.address;

      if (pAddress && pZip) return `${pAddress}, ${pZip}`;
      return pAddress || pZip || null;
    }

    // Normal tab me Address + ZipCode from filterData
    const { ZipCode, Address } = filterData || {};
    if (Address && ZipCode) return `${Address}, ${ZipCode}`;
    return Address || ZipCode || null;
  };

  useEffect(() => {
    const query = getOriginQuery();
    console.log("center query", query);

    if (!query) return;
    if (!window.google || !window.google.maps) return;

    const geocoder = new window.google.maps.Geocoder();

    geocoder.geocode({ address: query }, (results, status) => {
      console.log("center geocode", results, status);
      if (status === "OK" && results[0]) {
        const loc = results[0].geometry.location;
        const nextCenter = { lat: loc.lat(), lng: loc.lng() };
        setMapCenter(nextCenter);

        if (mapInstance) {
          mapInstance.panTo(loc);
          mapInstance.setZoom(15);
        }
      }
    });
  }, [filterData, TabType, mapInstance]);

  // ✅ Handle Cluster Click - Auto Zoom + Expand
  const handleClusterClick = (cluster) => {
    if (!mapRef.current) return;

    const markers = cluster.markers || [];
    console.log(
      "markers",
      markers?.map((m) => {
        m?.position?.lat();
      })
    );

    if (!markers || markers.length === 0) return;
    // Calculate bounds of all markers in cluster
    const bounds = new window.google.maps.LatLngBounds();
    markers.forEach((marker) => {
      bounds.extend(marker.getPosition());
    });

    // Fit map to bounds with padding
    mapRef.current.fitBounds(bounds, {
      top: 100,
      bottom: 100,
      left: 100,
      right: 100,
    });

    // Optional: Set zoom limit (max zoom after cluster click)
    const listener = window.google.maps.event.addListener(
      mapRef.current,
      "zoom_changed",
      () => {
        const zoomLevel = mapRef.current.getZoom();
        if (zoomLevel > 18) {
          mapRef.current.setZoom(18);
        }
        window.google.maps.event.removeListener(listener);
      }
    );
  };

  console.log(filterData);

  // ✅ Hospitals UseEffect
  useEffect(() => {
    if (!showHospitals || !mapInstance) {
      setHospitals([]);
      return;
    }

    if (!window.google || !window.google.maps) return;

    const service = new window.google.maps.places.PlacesService(mapInstance);
    const geocoder = new window.google.maps.Geocoder();

    const searchHospitals = (lat, lng) => {
      const location = new window.google.maps.LatLng(lat, lng);
      const request = {
        location,
        radius: (filterData?.Radius ?? 5) * 1609.34,
        type: "hospital",
      };

      service.nearbySearch(request, (results, status) => {
        if (status === window.google.maps.places.PlacesServiceStatus.OK) {
          setHospitals(results);
        } else {
          console.error("❌ Places API Error:", status);
          setHospitals([]);
        }
      });
    };

    const query = getOriginQuery();
    console.log("hospital query", query);

    if (!query) {
      setHospitals([]);
      return;
    }

    geocoder.geocode({ address: query }, (results, status) => {
      if (status === "OK" && results?.length > 0) {
        const lat = results[0].geometry.location.lat();
        const lng = results[0].geometry.location.lng();
        searchHospitals(lat, lng);
      } else {
        setHospitals([]);
      }
    });
  }, [showHospitals, filterData, TabType, mapInstance]);

  // ✅ Routes UseEffect (multi-routes within radius from Address+Zip)
  useEffect(() => {
    if (!showRoutes || !mapInstance) {
      setRoutePaths([]);
      setOriginLatLng(null);
      return;
    }

    if (!window.google || !window.google.maps) return;

    const directionsService = new window.google.maps.DirectionsService();
    const geocoder = new window.google.maps.Geocoder();

    const { Radius } = filterData || {};
    const originQuery = getOriginQuery(); // 👈 yahi main change
    console.log("routes originQuery", originQuery);

    if (!originQuery) {
      setRoutePaths([]);
      setOriginLatLng(null);
      return;
    }

    const radiusMiles = Radius ?? 5;
    const radiusMeters = radiusMiles * 1609.34;

    const { geometry } = window.google.maps;

    geocoder.geocode({ address: originQuery }, (results, status) => {
      if (status === "OK" && results[0]) {
        const origin = results[0].geometry.location;
        setOriginLatLng(origin);

        const paths = [];

        const caregiverDestinations = Array.isArray(caregiverList?.data)
          ? caregiverList.data
              .filter(
                (c) =>
                  typeof c.Latitude === "number" &&
                  typeof c.Longitude === "number"
              )
              .map((c) => ({
                type: "caregiver",
                latLng: new window.google.maps.LatLng(c.Latitude, c.Longitude),
              }))
          : [];

        const patientDestinations =
          filterData?.DisplayCaregiversPatients &&
          Array.isArray(caregiverList?.Patients)
            ? caregiverList.Patients.filter(
                (p) =>
                  typeof p.Latitude === "number" &&
                  typeof p.Longitude === "number"
              ).map((p) => ({
                type: "patient",
                latLng: new window.google.maps.LatLng(p.Latitude, p.Longitude),
              }))
            : [];

        const allDestinations = [
          ...caregiverDestinations,
          ...patientDestinations,
        ];

        if (allDestinations.length === 0) {
          setRoutePaths([]);
          return;
        }

        const processNext = (index) => {
          if (index >= allDestinations.length) {
            setRoutePaths(paths);
            return;
          }

          const dest = allDestinations[index];
          const destLatLng = dest.latLng;

          const distanceMeters =
            geometry?.spherical?.computeDistanceBetween?.(origin, destLatLng) ??
            0;

          if (distanceMeters && distanceMeters <= radiusMeters) {
            directionsService.route(
              {
                origin,
                destination: destLatLng,
                travelMode: window.google.maps.TravelMode.DRIVING,
              },
              (result, dirStatus) => {
                if (dirStatus === "OK" && result.routes[0]) {
                  paths.push(result.routes[0].overview_path);
                } else {
                  console.error("Directions error: ", dirStatus);
                }
                processNext(index + 1);
              }
            );
          } else {
            processNext(index + 1);
          }
        };

        processNext(0);
      } else {
        console.error("Geocode failed:", status);
        setRoutePaths([]);
        setOriginLatLng(null);
      }
    });
  }, [showRoutes, filterData, TabType, mapInstance, caregiverList]);

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: googleMap_key,
    libraries: ["places", "geometry"], // 🔄 ADD: places + geometry
  });

  if (!isLoaded) return <div>Loading...</div>;

  const mapOptions = {
    mapTypeId: "roadmap", // ✅ Default roadmap (light)
    tilt: 0, // ✅ 3D buildings OFF (no tilt)
    heading: 0,
    rotateControl: false, // rotate + 3D gestures band
    gestureHandling: "greedy",
    streetViewControl: true,
    fullscreenControl: true,
    mapTypeControl: true,
  };

  return (
    <div className="p-0 relative rounded-lg overflow-hidden map-block h-100">
      {console.log(caregiverList, filterData)}
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={mapCenter}
        zoom={15}
        onLoad={onMapLoad}
        className="w-full h-full"
        options={mapOptions}
      >
        {/* ✅ CAREGIVER MARKERS - WITH CLUSTERING (Leaflet Style) */}
        <MarkerClusterer
          options={{
            maxZoom: 16,
            minimumClusterSize: 2,
            gridSize: 60,
            zoomOnClick: true, // Enable zoom on cluster click
          }}
          onClusteringBegin={(clusterer) => {
            setClustererInstance(clusterer);

            // Add click listener to clusters
            window.google.maps.event.addListener(
              clusterer,
              "clusterclick",
              (cluster) => {
                handleClusterClick(cluster);
              }
            );
          }}
        >
          {(clusterer) =>
            caregiverList?.data?.map((c, i) => (
              <Marker
                key={`caregiver-${c?.CaregiverID || i}`}
                position={{ lat: c?.Latitude, lng: c?.Longitude }}
                clusterer={clusterer}
                icon={{
                  url:
                    "data:image/svg+xml;charset=UTF-8," +
                    encodeURIComponent(`
      <svg width="12" height="12" viewBox="0 0 46 46" xmlns="http://www.w3.org/2000/svg">
        <circle cx="23" cy="23" r="20" fill="#46a2ffff" stroke="white" stroke-width="3"/>
        <text x="23" y="35" font-size="30" fill="#03539eff" text-anchor="middle" font-weight="bold" font-family="Poppins">
          C
        </text>
      </svg>
    `),
                  scaledSize: new window.google.maps.Size(20, 20),
                }}
                onClick={() => {
                  setSelectedCaregiver(c);
                  setSelectedPatient(null);
                  setSelectedHospital(null);
                }}
              />
            ))
          }
        </MarkerClusterer>

        {/* ✅ PATIENT MARKERS - NO CLUSTERING */}
        {filterData?.DisplayCaregiversPatients &&
          caregiverList?.Patients?.map((p, i) => (
            <Marker
              key={`patient-${p.AdmissionID || i}`}
              position={{ lat: p.Latitude, lng: p.Longitude }}
              icon={{
                url:
                  "data:image/svg+xml;charset=UTF-8," +
                  encodeURIComponent(`
      <svg width="12" height="12" viewBox="0 0 46 46" xmlns="http://www.w3.org/2000/svg">
        <circle cx="23" cy="23" r="20" fill="#46a2ffff" stroke="white" stroke-width="3"/>
        <text x="23" y="35" font-size="30" fill="#03539eff" text-anchor="middle" font-weight="bold" font-family="Poppins">
          P
        </text>
      </svg>
    `),
                scaledSize: new window.google.maps.Size(20, 20),
              }}
              onClick={() => {
                setSelectedPatient(p);
                setSelectedCaregiver(null);
                setSelectedHospital(null);
              }}
            />
          ))}

        {/* ✅ HOSPITAL MARKERS - NO CLUSTERING */}
        {showHospitals &&
          hospitals?.map((h, i) => (
            <Marker
              key={`hospital-${h.place_id || i}`}
              position={{
                lat: h.geometry.location.lat(),
                lng: h.geometry.location.lng(),
              }}
              icon={{
                url:
                  "data:image/svg+xml;charset=UTF-8," +
                  encodeURIComponent(`
      <svg width="12" height="12" viewBox="0 0 46 46" xmlns="http://www.w3.org/2000/svg">
        <circle cx="23" cy="23" r="20" fill="#cf1818ff" stroke="white" stroke-width="3"/>
        <text x="23" y="35" font-size="30" fill="#ffffffff" text-anchor="middle" font-weight="bold" font-family="Poppins">
          H
        </text>
      </svg>
    `),
                scaledSize: new window.google.maps.Size(20, 20),
              }}
              onClick={() => {
                setSelectedHospital(h);
                setSelectedCaregiver(null);
                setSelectedPatient(null);
              }}
            />
          ))}

        {/* ✅ ROUTE POLYLINES (MULTIPLE) */}
        {showRoutes &&
          routePaths.length > 0 &&
          routePaths.map((path, idx) => (
            <Polyline
              key={idx}
              path={path}
              options={{
                strokeColor: "#ff1e1eff",
                strokeOpacity: 0.9,
                strokeWeight: 4,
              }}
            />
          ))}

        {console.log(selectedCaregiver)}

        {/* ✅ CAREGIVER INFO WINDOW */}
        {selectedCaregiver && (
          <InfoWindow
            position={{
              lat: selectedCaregiver.Latitude,
              lng: selectedCaregiver.Longitude,
            }}
            onCloseClick={() => setSelectedCaregiver(null)}
          >
            <div style={{ minWidth: 200, maxWidth: 300 }}>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: 12,
                  marginBottom: 6,
                  color: "#1E90FF",
                }}
              >
                👤 Caregiver Details
              </div>
              <div style={{ fontWeight: 400, fontSize: 11, marginBottom: 4 }}>
                <b>Name:</b> {selectedCaregiver.FullName}
              </div>
              <div style={{ fontSize: 11, marginBottom: 2 }}>
                <b>Phone:</b>{" "}
                {selectedCaregiver.Phone || selectedCaregiver.Mobile}
              </div>
              <div style={{ fontSize: 11, marginBottom: 2 }}>
                <b>Code:</b> {selectedCaregiver.Code}
              </div>
              <div style={{ fontSize: 11 }}>
                <b>Address:</b> {selectedCaregiver.Address},{" "}
                {selectedCaregiver.ZipCode}
              </div>
              <div className="d-flex gap-1 mt-2">
                <button
                  type="button"
                  className="btn btn-sm btn-success"
                  data-bs-toggle="modal"
                  data-bs-target="#sendMessageList"
                  onClick={() => {
                    setSelectedCaregiverId(selectedCaregiver.CaregiverID);
                    setSelectedCaregiver(null);
                  }}
                >
                  <i className="ri-send-plane-line" />
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  data-bs-toggle="modal"
                  data-bs-target="#caregiverCallAgentModal"
                  onClick={() => {
                    setCallAgentIds([selectedCaregiver.CaregiverID]);
                    setSelectedCaregiver(null);
                  }}
                >
                  <i className="ri-robot-2-line" />
                </button>
              </div>
            </div>
          </InfoWindow>
        )}

        {/* ✅ PATIENT INFO WINDOW */}
        {selectedPatient && (
          <InfoWindow
            position={{
              lat: selectedPatient.Latitude,
              lng: selectedPatient.Longitude,
            }}
            onCloseClick={() => setSelectedPatient(null)}
          >
            <div style={{ minWidth: 200, maxWidth: 300 }}>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: 12,
                  marginBottom: 6,
                  color: "#28a745",
                }}
              >
                🏥 Patient Details
              </div>
              <div style={{ fontWeight: 400, fontSize: 11, marginBottom: 4 }}>
                <b>Name:</b> {selectedPatient.FullName}
              </div>
              <div style={{ fontSize: 11, marginBottom: 2 }}>
                <b>Phone:</b> {selectedPatient.Phone || selectedPatient.Mobile}
              </div>
              <div style={{ fontSize: 11, marginBottom: 2 }}>
                <b>Zip Code:</b> {selectedPatient.ZipCode}
              </div>
              {selectedPatient.Address && (
                <div style={{ fontSize: 11 }}>
                  <b>Address:</b> {selectedPatient.Address}
                </div>
              )}
            </div>
          </InfoWindow>
        )}

        {/* ✅ HOSPITAL INFO WINDOW */}
        {selectedHospital && (
          <InfoWindow
            position={{
              lat: selectedHospital.geometry.location.lat(),
              lng: selectedHospital.geometry.location.lng(),
            }}
            onCloseClick={() => setSelectedHospital(null)}
          >
            <div style={{ minWidth: 200, maxWidth: 300 }}>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: 12,
                  marginBottom: 6,
                  color: "#dc3545",
                }}
              >
                🏥 Hospital Details
              </div>
              <div style={{ fontWeight: 400, fontSize: 11, marginBottom: 4 }}>
                <b>Name:</b> {selectedHospital.name}
              </div>
              <div style={{ fontSize: 11, marginBottom: 2 }}>
                <b>Address:</b> {selectedHospital.vicinity}
              </div>
              {selectedHospital.rating && (
                <div style={{ fontSize: 11, marginBottom: 2 }}>
                  <b>Rating:</b> ⭐ {selectedHospital.rating} / 5
                </div>
              )}
              {selectedHospital.opening_hours && (
                <div style={{ fontSize: 11 }}>
                  <b>Status:</b>{" "}
                  <span
                    style={{
                      color: selectedHospital.opening_hours.open_now
                        ? "#28a745"
                        : "#dc3545",
                    }}
                  >
                    {selectedHospital.opening_hours.open_now
                      ? "Open Now"
                      : "Closed"}
                  </span>
                </div>
              )}
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      {/* ✅ CONTROL PANEL */}
      <div className="card absolute top-[12px] left-[12px] showDataMap">
        <div className="card-body px-2 pt-2">
          <div className="form-check mb-2">
            <input
              className="form-check-input"
              type="checkbox"
              id="ShowAides"
              checked={filterData.DisplayCaregiversPatients}
              onChange={(e) => {
                const checked = e.target.checked;
                setFilterData((prev) => {
                  const updated = {
                    ...prev,
                    DisplayCaregiversPatients: checked,
                  };
                  getCaregiverList(updated);
                  return updated;
                });
              }}
            />
            <label className="form-check-label" htmlFor="ShowAides">
              Display Caregivers/Patients
            </label>
          </div>
          <div className="form-check mb-2">
            <input
              className="form-check-input"
              type="checkbox"
              id="Trains"
              checked={showRoutes}
              onChange={(e) => {
                const checked = e.target.checked;
                setShowRoutes(checked);
                if (!checked) {
                  setRoutePaths([]);
                  setOriginLatLng(null);
                }
              }}
            />
            <label className="form-check-label" htmlFor="Trains">
              Display Travel Routes
            </label>
          </div>
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              id="busTrains"
              checked={showHospitals}
              onChange={(e) => {
                setShowHospitals(e.target.checked);
                if (!e.target.checked) {
                  setHospitals([]);
                  setSelectedHospital(null);
                }
              }}
            />
            <label className="form-check-label" htmlFor="busTrains">
              Display Hospitals
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
