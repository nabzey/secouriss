import { useState, useEffect, useRef } from "react";
import { MapPin, Navigation, X } from "lucide-react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface Place {
  name: string;
  type: string;
  distance: string;
  lat: number;
  lng: number;
}

const MapPage = () => {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const [userPos, setUserPos] = useState<[number, number] | null>(null);
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [loading, setLoading] = useState(true);
  const [mapReady, setMapReady] = useState(false);

  // Coordonnées de Dakar comme position par défaut
  const defaultCenter: [number, number] = [14.6937, -17.4441];

  // Exemples d'adresses de centres de santé à Dakar
  const getPlaces = (lat: number, lng: number): Place[] => [
    { name: "Hôpital Principal de Dakar (HPD)", type: "Urgences 24h", distance: "1.5 km", lat: 14.7137, lng: -17.4341 },
    { name: "Clinique Cheikh Anta Diop", type: "Clinique privée", distance: "2.3 km", lat: 14.6837, lng: -17.4541 },
    { name: "Centre Médical de Fann", type: "Centre de soins", distance: "3.2 km", lat: 14.7037, lng: -17.4241 },
    { name: "Pharmacie de Garde de Pikine", type: "Pharmacie 24h", distance: "0.8 km", lat: 14.6987, lng: -17.4491 },
    { name: "Hôpital de Pikine", type: "Urgences 24h", distance: "4.1 km", lat: 14.6737, lng: -17.4641 },
    { name: "Clinique du Plateau", type: "Clinique privée", distance: "1.8 km", lat: 14.6987, lng: -17.4391 },
  ];

  const center = userPos || defaultCenter;
  const places = getPlaces(center[0], center[1]);

  // Geolocation - Tentative de récupération de la position exacte du téléphone
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserPos([pos.coords.latitude, pos.coords.longitude]);
          setLoading(false);
        },
        (error) => {
          console.error("Erreur de géolocalisation:", error);
          setLoading(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 0
        }
      );
    } else {
      setLoading(false);
    }
  }, []);

  // Initialize map
  useEffect(() => {
    if (loading || !mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, { zoomControl: false }).setView(center, 14);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
    }).addTo(map);

    // User marker (red)
    if (userPos) {
      const redIcon = L.icon({
        iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
        shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
        iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41],
      });
      L.marker(userPos, { icon: redIcon }).addTo(map).bindPopup("Votre position");
    }

    // Place markers (blue)
    const blueIcon = L.icon({
      iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
      shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
      iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41],
    });

    const markers: L.Marker[] = [];
    places.forEach((place) => {
      const m = L.marker([place.lat, place.lng], { icon: blueIcon })
        .addTo(map)
        .bindPopup(`<strong>${place.name}</strong><br/>${place.type}`);
      markers.push(m);
    });
    markersRef.current = markers;
    mapRef.current = map;
    setMapReady(true);

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading]);

  // Fly to selected place
  useEffect(() => {
    if (selectedPlace && mapRef.current) {
      mapRef.current.flyTo([selectedPlace.lat, selectedPlace.lng], 16, { duration: 1 });
    }
  }, [selectedPlace]);

  const handlePlaceClick = (place: Place) => {
    setSelectedPlace(place);
  };

  return (
    <div className="px-4 pt-6 pb-4">
      <h1 className="text-2xl font-bold text-foreground mb-1">Centres de santé</h1>
      <p className="text-sm text-muted-foreground mb-4">Trouvez les hôpitaux proches</p>

      {/* Map */}
      <div className="w-full h-56 rounded-2xl overflow-hidden mb-4 border border-border relative">
        {loading ? (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <div className="text-center">
              <Navigation className="w-8 h-8 text-muted-foreground mx-auto mb-2 animate-pulse" />
              <p className="text-sm text-muted-foreground">Localisation en cours...</p>
            </div>
          </div>
        ) : (
          <div ref={mapContainerRef} style={{ height: "100%", width: "100%" }} />
        )}
      </div>

      {/* Selected place banner */}
      {selectedPlace && (
        <div className="mb-4 p-3 rounded-xl bg-[hsl(var(--emergency-blue))]/10 border border-[hsl(var(--emergency-blue))]/20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[hsl(var(--emergency-blue))]" />
            <span className="text-sm font-medium text-foreground">{selectedPlace.name}</span>
          </div>
          <button onClick={() => setSelectedPlace(null)}>
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      )}

      {/* Nearby locations */}
      <h2 className="text-base font-semibold text-foreground mb-3">À proximité</h2>
      <div className="space-y-3">
        {places.map((place, i) => (
          <button
            key={i}
            onClick={() => handlePlaceClick(place)}
            className={`flex items-center gap-4 w-full p-4 rounded-xl bg-card border transition-shadow text-left ${
              selectedPlace?.name === place.name
                ? "border-[hsl(var(--emergency-blue))] shadow-md"
                : "border-border hover:shadow-md"
            }`}
          >
            <div className="w-10 h-10 rounded-lg bg-[hsl(var(--emergency-blue))]/10 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-[hsl(var(--emergency-blue))]" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-foreground">{place.name}</h3>
              <p className="text-xs text-muted-foreground">{place.type}</p>
            </div>
            <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded-full">
              {place.distance}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MapPage;
