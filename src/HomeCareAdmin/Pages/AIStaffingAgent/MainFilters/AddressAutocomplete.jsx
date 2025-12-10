import { useEffect, useRef } from "react";

// 🔒 GLOBAL SCRIPT LOADING STATE - Prevents multiple script loads
let googleMapsPromise = null;

const AddressAutocomplete = ({
  register,
  errors,
  disableAddress,
  setFilterData,
  setValue,
}) => {
  const addressInputRef = useRef(null);
  const autocompleteRef = useRef(null);
  const containerRef = useRef(null);

  // ✅ Step 1: Load Google Maps Script ONCE globally
  useEffect(() => {
    const apiKey = import.meta.env.VITE_GOOGLE_MAP_KEY;
    if (!apiKey) {
      console.error("❌ API key missing");
      return;
    }

    // Return existing promise if already loading/loaded
    if (!googleMapsPromise) {
      googleMapsPromise = loadGoogleMapsScript(apiKey);
    }

    googleMapsPromise
      .then(() => {
        console.log("✅ Google Maps Script loaded successfully");
      })
      .catch((err) => {
        console.error("❌ Google Maps load error:", err);
        // Reset on failure so next mount can retry
        googleMapsPromise = null;
      });
  }, []);

  // ✅ Step 2: Initialize Autocomplete with Web Component (Modern Approach)
  useEffect(() => {
    if (!addressInputRef.current) {
      console.log("⏳ Input ref not ready");
      return;
    }

    // Wait for script to load
    if (!googleMapsPromise) return;

    googleMapsPromise
      .then(() => {
        // Check if Autocomplete already initialized on this element
        if (autocompleteRef.current) {
          console.log("✅ Autocomplete already initialized");
          return;
        }

        // Verify places library is ready
        if (!window.google?.maps?.places) {
          console.log("testing⏳ Places library not ready yet");
          return;
        }

        // ✅ Initialize Classic Autocomplete (with deprecation workaround)
        try {
          console.log("🚀 testing Initializing Autocomplete...");

          const autocomplete = new window.google.maps.places.Autocomplete(
            addressInputRef.current,
            {
              fields: ["formatted_address", "geometry", "address_components"],
              types: ["geocode"],
              componentRestrictions: { country: "us" },
            }
          );
          console.log("testing", autocomplete);

          autocompleteRef.current = autocomplete;
          console.log("✅ testing Autocomplete instance created");

          // ✅ Handle place selection
          autocomplete.addListener("place_changed", () => {
            console.log("✅ testing Event listener triggered");
            handlePlaceChange(autocomplete);
          });

          console.log("✅ Event listener attached");
        } catch (err) {
          console.error("❌ Autocomplete initialization failed:", err);
        }
      })
      .catch((err) => {
        console.error("❌ Script loading failed:", err);
      });
  }, []);

  // ✅ Handle place selection
  const handlePlaceChange = (autocomplete) => {
    const place = autocomplete?.getPlace?.();

    console.log("testing⚠️ No place selected");
    if (!place) {
      console.log("testing⚠️ No place selected");
      return;
    }

    if (!place.geometry) {
      console.log("testing⚠️ No geometry in place object");
      return;
    }

    const formatted = place.formatted_address || "";
    const lat = place.geometry.location.lat?.() || place.geometry.location.lat;
    const lng = place.geometry.location.lng?.() || place.geometry.location.lng;

    console.log("📍 Place selected:", {
      address: formatted,
      lat,
      lng,
    });

    // Update form
    if (setValue) {
      setValue("Address", formatted, {
        shouldValidate: true,
        shouldDirty: true,
      });
    }

    // Update parent state
    if (setFilterData) {
      setFilterData((prev) => ({
        ...prev,
        Address: formatted,
        Latitude: lat,
        Longitude: lng,
      }));
    }
  };

  // ✅ Proper cleanup
  useEffect(() => {
    return () => {
      if (autocompleteRef.current) {
        try {
          if (window.google?.maps?.event) {
            // Classic Autocomplete cleanup
            window.google.maps.event.clearInstanceListeners(
              autocompleteRef.current
            );
          } else if (autocompleteRef.current.remove) {
            // PlaceAutocompleteElement cleanup
            autocompleteRef.current.remove();
          }
          autocompleteRef.current = null;
          console.log("✅ Cleanup complete");
        } catch (err) {
          console.log("testing⚠️ Cleanup warning:", err);
        }
      }
    };
  }, []);

  const { ref: registerRef, ...registerProps } = register("Address");

  return (
    <div ref={containerRef} className="address-autocomplete-wrapper">
      <input
        type="text"
        id="address"
        placeholder="Enter Address"
        className={`form-control form-control-sm ${
          errors?.Address ? "is-invalid" : ""
        }`}
        disabled={disableAddress}
        {...registerProps}
        ref={(el) => {
          addressInputRef.current = el;
          registerRef(el);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
          }
        }}
        autoComplete="off"
      />
      {errors?.Address && (
        <div className="invalid-feedback d-block">{errors.Address.message}</div>
      )}
    </div>
  );
};

// ✅ IMPROVED Script Loader - Prevents Multiple Loads
function loadGoogleMapsScript(apiKey) {
  if (!apiKey) return Promise.reject(new Error("API key missing"));

  // 1. Check if already loaded in window
  if (
    window.google?.maps?.places?.Autocomplete ||
    window.google?.maps?.places?.PlaceAutocompleteElement
  ) {
    console.log("✅ Google Maps already loaded");
    return Promise.resolve();
  }

  // 2. Check if script tag already exists
  const existing = document.querySelector('script[src*="maps.googleapis.com"]');
  if (existing) {
    console.log("✅ Script tag already exists, waiting for load...");
    return new Promise((resolve, reject) => {
      if (window.google?.maps?.places?.Autocomplete) {
        resolve();
      } else {
        const checkInterval = setInterval(() => {
          if (
            window.google?.maps?.places?.Autocomplete ||
            window.google?.maps?.places?.PlaceAutocompleteElement
          ) {
            clearInterval(checkInterval);
            resolve();
          }
        }, 100);

        // Timeout after 10 seconds
        setTimeout(() => {
          clearInterval(checkInterval);
          reject(new Error("Script load timeout"));
        }, 10000);
      }
    });
  }

  // 3. Load new script
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");

    // ⭐ FIX: Add callback parameter for proper initialization
    script.src =
      `https://maps.googleapis.com/maps/api/js?` +
      `key=${apiKey}` +
      `&libraries=places,geometry,visualization` +
      `&loading=async`; // Modern loading parameter

    script.async = true;
    script.defer = true;
    script.setAttribute("data-google-maps", "true");

    script.onload = () => {
      console.log("✅ Script loaded successfully");
      resolve();
    };

    script.onerror = (err) => {
      console.error("❌ Script load failed:", err);
      reject(err);
    };

    document.head.appendChild(script);

    // Timeout fallback
    setTimeout(() => {
      if (
        !window.google?.maps?.places?.Autocomplete &&
        !window.google?.maps?.places?.PlaceAutocompleteElement
      ) {
        reject(new Error("Script load timeout after 10s"));
      }
    }, 10000);
  });
}

export default AddressAutocomplete;
