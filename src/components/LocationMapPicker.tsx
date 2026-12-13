import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  ColorScheme,
  Map as GoogleMap,
  MapMouseEvent,
  Pin,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  ExternalLink,
  LocateFixed,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  isQuotaError,
  useAutocompleteSuggestions,
} from '../hooks/useAutocompleteSuggestions';
import { UI_COPY } from '../i18n/translations';
import { Language } from '../types/portfolio';

export interface Coordinates {
  lat: number;
  lng: number;
}

interface LocationPreset {
  label: string;
  coords: Coordinates;
  zoom: number;
}

export const LOCATION_PRESETS: LocationPreset[] = [
  {
    label: 'Temerloh, Pahang',
    coords: { lat: 3.4506, lng: 102.4176 },
    zoom: 13,
  },
  {
    label: 'Kuantan, Pahang',
    coords: { lat: 3.8077, lng: 103.326 },
    zoom: 12,
  },
  {
    label: 'Genting / Karak, Pahang',
    coords: { lat: 3.4237, lng: 101.7932 },
    zoom: 12,
  },
  {
    label: 'Kuala Lumpur / Klang Valley',
    coords: { lat: 3.139, lng: 101.6869 },
    zoom: 12,
  },
];

const DEFAULT_CENTER: Coordinates = LOCATION_PRESETS[0].coords;
const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

interface ViewportCommand {
  seq: number;
  coords: Coordinates;
  zoom?: number;
  viewport?: google.maps.LatLngBounds | null;
}

function MapViewportSync({ command }: { command: ViewportCommand | null }) {
  const map = useMap();
  const lastSeqRef = useRef<number>(0);

  useEffect(() => {
    if (!map || !command || command.seq === lastSeqRef.current) return;
    lastSeqRef.current = command.seq;

    if (command.viewport) {
      map.fitBounds(command.viewport);
    } else {
      map.panTo(command.coords);
      if (command.zoom !== undefined) {
        map.setZoom(command.zoom);
      }
    }
  }, [map, command]);

  return null;
}

interface LocationMapPickerProps {
  lang: Language;
  locationName: string;
  coords: Coordinates | null;
  onChange: (nextLocationName: string, nextCoords: Coordinates | null) => void;
}

function LocationMapInner({
  lang,
  locationName,
  coords,
  onChange,
}: LocationMapPickerProps) {
  const t = UI_COPY[lang].enquire;
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');

  const [searchQuery, setSearchQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [locating, setLocating] = useState(false);
  const [geoMessage, setGeoMessage] = useState<string | null>(null);
  const [viewportCmd, setViewportCmd] = useState<ViewportCommand | null>(null);
  const seqRef = useRef(0);

  const activeCoords = coords ?? DEFAULT_CENTER;

  const { suggestions, isLoading, error, retry, resetSession } =
    useAutocompleteSuggestions(searchQuery, {
      includedRegionCodes: ['my'],
      locationBias: {
        center: DEFAULT_CENTER,
        radius: 50000,
      },
    });

  const issueViewportMove = useCallback(
    (
      nextCoords: Coordinates,
      zoom?: number,
      viewport?: google.maps.LatLngBounds | null
    ) => {
      seqRef.current += 1;
      setViewportCmd({
        seq: seqRef.current,
        coords: nextCoords,
        zoom,
        viewport,
      });
    },
    []
  );

  const isPresetOrAutoLabel = (val: string) => {
    const trimmed = val.trim();
    if (!trimmed) return true;
    if (LOCATION_PRESETS.some((p) => p.label === trimmed)) return true;
    return (
      trimmed.startsWith('Pinned Location (') ||
      trimmed.startsWith('Lokasi Dipin (')
    );
  };

  const formatAutoPinLabel = (pt: Coordinates) => {
    const formatted = `${pt.lat.toFixed(5)}, ${pt.lng.toFixed(5)}`;
    return lang === 'ms'
      ? `Lokasi Dipin (${formatted})`
      : `Pinned Location (${formatted})`;
  };

  const handleSelectSuggestion = async (
    suggestion: google.maps.places.AutocompleteSuggestion
  ) => {
    if (!placesLib || !suggestion.placePrediction) return;
    const place = suggestion.placePrediction.toPlace();

    try {
      await place.fetchFields({
        fields: ['displayName', 'formattedAddress', 'location', 'viewport'],
      });

      const loc = place.location;
      const nextCoords: Coordinates | null = loc
        ? { lat: loc.lat(), lng: loc.lng() }
        : coords;

      const displayName = place.displayName?.trim() || '';
      const formattedAddress = place.formattedAddress?.trim() || '';
      const resolvedLabel =
        displayName && formattedAddress
          ? formattedAddress
              .toLowerCase()
              .startsWith(displayName.toLowerCase())
            ? formattedAddress
            : `${displayName}, ${formattedAddress}`
          : displayName ||
            formattedAddress ||
            suggestion.placePrediction.text.text;

      onChange(resolvedLabel, nextCoords);
      setSearchQuery('');
      setDropdownOpen(false);
      setGeoMessage(null);
      resetSession();

      if (nextCoords) {
        issueViewportMove(nextCoords, 15, place.viewport ?? null);
      }
    } catch (err) {
      if (isQuotaError(err)) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
      console.error('Failed to load place details:', err);
    }
  };

  const handleMapClick = async (ev: MapMouseEvent) => {
    const clickedLatLng = ev.detail.latLng;
    if (!clickedLatLng) return;

    const nextCoords: Coordinates = {
      lat: clickedLatLng.lat,
      lng: clickedLatLng.lng,
    };
    setDropdownOpen(false);
    setGeoMessage(null);

    if (ev.detail.placeId && placesLib) {
      try {
        const place = new placesLib.Place({ id: ev.detail.placeId });
        await place.fetchFields({
          fields: ['displayName', 'formattedAddress', 'location'],
        });
        const precise = place.location
          ? { lat: place.location.lat(), lng: place.location.lng() }
          : nextCoords;
        const displayName = place.displayName?.trim() || '';
        const formattedAddress = place.formattedAddress?.trim() || '';
        const label =
          displayName && formattedAddress
            ? formattedAddress
                .toLowerCase()
                .startsWith(displayName.toLowerCase())
              ? formattedAddress
              : `${displayName}, ${formattedAddress}`
            : displayName || formattedAddress || formatAutoPinLabel(precise);

        onChange(label, precise);
        return;
      } catch (err) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        console.error('Failed to resolve clicked place:', err);
      }
    }

    const nextName = isPresetOrAutoLabel(locationName)
      ? formatAutoPinLabel(nextCoords)
      : locationName;
    onChange(nextName, nextCoords);
  };

  const handleMarkerDragEnd = (ev: google.maps.MapMouseEvent) => {
    if (!ev.latLng) return;
    const nextCoords: Coordinates = {
      lat: ev.latLng.lat(),
      lng: ev.latLng.lng(),
    };
    setGeoMessage(null);
    const nextName = isPresetOrAutoLabel(locationName)
      ? formatAutoPinLabel(nextCoords)
      : locationName;
    onChange(nextName, nextCoords);
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setGeoMessage(t.mapGeoError);
      return;
    }
    setLocating(true);
    setGeoMessage(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        const nextCoords: Coordinates = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
        const nextName = isPresetOrAutoLabel(locationName)
          ? formatAutoPinLabel(nextCoords)
          : locationName;
        onChange(nextName, nextCoords);
        issueViewportMove(nextCoords, 15);
      },
      () => {
        setLocating(false);
        setGeoMessage(t.mapGeoError);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handleSelectPreset = (preset: LocationPreset) => {
    setGeoMessage(null);
    setDropdownOpen(false);
    onChange(preset.label, preset.coords);
    issueViewportMove(preset.coords, preset.zoom);
  };

  const mapFailed =
    apiStatus === APILoadingStatus.AUTH_FAILURE ||
    apiStatus === APILoadingStatus.FAILED;

  return (
    <div className="space-y-3">
      {/* Label */}
      <label
        htmlFor="shoot-location"
        className="block text-xs font-medium text-neutral-400"
      >
        {t.locationLabel}
        <span className="text-red-500 ml-0.5" aria-hidden="true">
          *
        </span>
      </label>

      {/* Primary Editable Venue / Location Text Input */}
      <div className="relative">
        <MapPin
          className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          id="shoot-location"
          type="text"
          required
          value={locationName}
          onChange={(e) => onChange(e.target.value, coords)}
          placeholder={t.locationPlaceholder}
          className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border border-neutral-800 bg-[#121212] text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-white"
        />
      </div>

      {/* Quick Regional Presets */}
      <div className="flex flex-wrap items-center gap-2">
        {LOCATION_PRESETS.map((preset) => {
          const isSelected = locationName === preset.label;
          return (
            <button
              key={preset.label}
              type="button"
              onClick={() => handleSelectPreset(preset)}
              className={`px-2.5 py-1 text-xs rounded-lg border transition-colors cursor-pointer ${
                isSelected
                  ? 'border-white text-black bg-white font-medium'
                  : 'border-neutral-800 text-neutral-400 hover:text-white'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Interactive Google Map Panel */}
      {!mapFailed && (
        <div className="rounded-xl border border-neutral-800 bg-[#0d0d0d] overflow-hidden">
          {/* Map Search Bar + Current Location */}
          <div className="p-2.5 border-b border-neutral-800 flex flex-col sm:flex-row gap-2 bg-[#111111]">
            <div className="relative flex-1">
              <Search
                className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setDropdownOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setDropdownOpen(true);
                }}
                placeholder={t.mapSearchPlaceholder}
                aria-label={t.mapSearchPlaceholder}
                className="w-full pl-8 pr-8 py-2 text-xs rounded-lg border border-neutral-800 bg-[#0A0A0A] text-white placeholder:text-neutral-500 focus:outline-none focus:ring-1 focus:ring-white"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setDropdownOpen(false);
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}

              {/* Autocomplete Suggestions Dropdown */}
              {dropdownOpen &&
                (suggestions.length > 0 || isLoading || error) && (
                  <div className="absolute left-0 right-0 top-full mt-1.5 z-30 rounded-lg border border-neutral-700 bg-[#141414] shadow-2xl overflow-hidden max-h-56 overflow-y-auto">
                    {isLoading && (
                      <div className="px-3 py-2.5 text-xs text-neutral-400">
                        {lang === 'ms' ? 'Mencari lokasi...' : 'Searching places...'}
                      </div>
                    )}
                    {error && (
                      <div className="px-3 py-2.5 text-xs text-neutral-300 flex items-center justify-between gap-2">
                        <span>
                          {lang === 'ms'
                            ? 'Carian gagal dimuatkan.'
                            : 'Could not load place suggestions.'}
                        </span>
                        <button
                          type="button"
                          onClick={retry}
                          className="underline text-white hover:text-neutral-300 cursor-pointer"
                        >
                          {lang === 'ms' ? 'Cuba lagi' : 'Retry'}
                        </button>
                      </div>
                    )}
                    {!isLoading &&
                      !error &&
                      suggestions.map((suggestion) => {
                        const pred = suggestion.placePrediction;
                        if (!pred) return null;
                        return (
                          <button
                            key={pred.placeId || pred.text.text}
                            type="button"
                            onClick={() => void handleSelectSuggestion(suggestion)}
                            className="w-full text-left px-3 py-2.5 text-xs text-neutral-200 hover:bg-neutral-800 border-b border-neutral-800/70 last:border-b-0 flex items-start gap-2 transition-colors cursor-pointer"
                          >
                            <MapPin
                              className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span className="leading-snug">{pred.text.text}</span>
                          </button>
                        );
                      })}
                  </div>
                )}
            </div>

            <button
              type="button"
              onClick={handleUseCurrentLocation}
              disabled={locating}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-neutral-800 bg-[#0A0A0A] text-neutral-200 hover:border-white hover:text-white transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
            >
              <LocateFixed className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{locating ? t.mapLocating : t.mapUseCurrent}</span>
            </button>
          </div>

          {geoMessage && (
            <div className="px-3 py-2 text-xs text-neutral-300 bg-neutral-900 border-b border-neutral-800">
              {geoMessage}
            </div>
          )}

          {/* Map Canvas — explicit height required (CF2) */}
          <div className="w-full h-64 sm:h-72 relative bg-neutral-950">
            <GoogleMap
              mapId="DEMO_MAP_ID"
              defaultCenter={activeCoords}
              defaultZoom={13}
              colorScheme={ColorScheme.DARK}
              gestureHandling="greedy"
              streetViewControl={false}
              mapTypeControl={false}
              fullscreenControl={true}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              onClick={(ev) => void handleMapClick(ev)}
              style={{ width: '100%', height: '100%' }}
            >
              <MapViewportSync command={viewportCmd} />
              <AdvancedMarker
                position={activeCoords}
                draggable={true}
                onDragEnd={handleMarkerDragEnd}
                title={locationName || 'RASAGRAPH Shoot Pin'}
              >
                <Pin
                  background="#ffffff"
                  borderColor="#171717"
                  glyphColor="#000000"
                />
              </AdvancedMarker>
            </GoogleMap>
          </div>

          {/* Bottom Coordinate & Helper Footer */}
          <div className="px-3 py-2.5 bg-[#111111] border-t border-neutral-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <p className="text-neutral-400">{t.mapHint}</p>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] text-neutral-300 tabular-nums">
                {t.mapPinnedCoords}: {activeCoords.lat.toFixed(5)},{' '}
                {activeCoords.lng.toFixed(5)}
              </span>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${activeCoords.lat},${activeCoords.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white hover:text-neutral-300 underline"
              >
                <span>{t.mapOpenPreview}</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function LocationMapPicker(props: LocationMapPickerProps) {
  const t = UI_COPY[props.lang].enquire;
  const initialLangRef = useRef(props.lang === 'ms' ? 'ms' : 'en');

  if (!MAPS_API_KEY) {
    return (
      <div className="space-y-3">
        <label
          htmlFor="shoot-location"
          className="block text-xs font-medium text-neutral-400"
        >
          {t.locationLabel}
          <span className="text-red-500 ml-0.5" aria-hidden="true">
            *
          </span>
        </label>
        <input
          id="shoot-location"
          type="text"
          required
          value={props.locationName}
          onChange={(e) => props.onChange(e.target.value, props.coords)}
          placeholder={t.locationPlaceholder}
          className="w-full px-4 py-3 text-sm rounded-xl border border-neutral-800 bg-[#121212] text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-white"
        />
        <div className="flex flex-wrap items-center gap-2">
          {LOCATION_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => props.onChange(preset.label, preset.coords)}
              className={`px-2.5 py-1 text-xs rounded-lg border transition-colors cursor-pointer ${
                props.locationName === preset.label
                  ? 'border-white text-black bg-white font-medium'
                  : 'border-neutral-800 text-neutral-400 hover:text-white'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={MAPS_API_KEY}
      libraries={['places', 'marker']}
      language={initialLangRef.current}
      region="MY"
    >
      <LocationMapInner {...props} />
    </APIProvider>
  );
}
