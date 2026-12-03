(function () {
  "use strict";

  var STORAGE_KEY = "cosmos";

  // Reset hook: clear saved data when ?reset=1 is present, then clean URL without reloading.
  var params = new URLSearchParams(window.location.search);
  if (params.get("reset") === "1") {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {
      // Ignore storage restrictions
    }
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }

  var SAMPLE_HOTELS = [
    {
      id: "sample-1",
      isSample: true,
      name: "Malabar Crescent Dine",
      address: "34 Kaloor-Kadavanthra Road, Kaloor, Kochi, Kerala 682017",
      city: "Kochi",
      lat: 9.9942,
      lng: 76.2918,
      seatingCapacity: 72,
      foodItems: ["Malabar Chicken Biryani", "Beef Roast & Porotta", "Chicken Kuzhimandhi", "Sulaimani Tea"],
      halalAvailability: "100% Halal Kitchen (Owner Declared)",
      contact: "+91 484 234 0008 (Sample)",
      certificateStatus: "pending",
      swiggyUrl: "https://www.swiggy.com/search?query=Malabar+Crescent+Dine+Kochi",
      zomatoUrl: "https://www.zomato.com/kochi"
    },
    {
      id: "sample-2",
      isSample: true,
      name: "Al-Reem Arabian Mandi",
      address: "18 NH Bypass, Near Lulu Mall, Edappally, Kochi, Kerala 682024",
      city: "Kochi",
      lat: 10.0261,
      lng: 76.3125,
      seatingCapacity: 96,
      foodItems: ["Kuzhi Mandhi", "Al-Faham Chicken", "Mutton Madfoon", "Kunafa"],
      halalAvailability: "Halal Chicken & Mutton Available",
      contact: "+91 484 234 0009 (Sample)",
      certificateStatus: "pending",
      swiggyUrl: "https://www.swiggy.com/search?query=Al-Reem+Arabian+Mandi+Kochi",
      zomatoUrl: "https://www.zomato.com/kochi"
    },
    {
      id: "sample-3",
      isSample: true,
      name: "Fort Spice Heritage Hotel",
      address: "51 Princess Street, Fort Kochi, Kochi, Kerala 682001",
      city: "Kochi",
      lat: 9.9658,
      lng: 76.2421,
      seatingCapacity: 44,
      foodItems: ["Thalassery Dum Biryani", "Ghee Rice & Chicken Curry", "Appam & Mutton Stew"],
      halalAvailability: "Halal Poultry & Meat (Owner Declared)",
      contact: "+91 484 234 0010 (Sample)",
      certificateStatus: "not_available",
      swiggyUrl: "",
      zomatoUrl: ""
    },
    {
      id: "sample-4",
      isSample: true,
      name: "Kakkanad Zaika Kitchen",
      address: "77 Seaport-Airport Road, Kakkanad, Kochi, Kerala 682030",
      city: "Kochi",
      lat: 10.0159,
      lng: 76.3419,
      seatingCapacity: 58,
      foodItems: ["Chicken Shawarma", "Charcoal Grilled Chicken", "Neychoru & Beef Fry", "Mint Lime"],
      halalAvailability: "100% Halal Menu (Owner Declared)",
      contact: "+91 484 234 0011 (Sample)",
      certificateStatus: "not_available",
      swiggyUrl: "https://www.swiggy.com/search?query=Kakkanad+Zaika+Kitchen+Kochi",
      zomatoUrl: ""
    },
    {
      id: "sample-5",
      isSample: true,
      name: "Crescent Spice Kitchen",
      address: "14 Mosque Road, Frazer Town, Bengaluru, Karnataka 560005",
      city: "Bengaluru",
      lat: 13.0007,
      lng: 77.6145,
      seatingCapacity: 64,
      foodItems: ["Mutton Dum Biryani", "Chicken Shawarma", "Seekh Kebab", "Butter Naan"],
      halalAvailability: "100% Halal Kitchen (Owner Declared)",
      contact: "+91 80 4123 0001 (Sample)",
      certificateStatus: "pending",
      swiggyUrl: "https://www.swiggy.com/search?query=Crescent+Spice+Kitchen+Bengaluru",
      zomatoUrl: "https://www.zomato.com/bangalore"
    },
    {
      id: "sample-6",
      isSample: true,
      name: "Madina Heritage Dine",
      address: "27 Triplicane High Road, Royapettah, Chennai, Tamil Nadu 600014",
      city: "Chennai",
      lat: 13.0569,
      lng: 80.2683,
      seatingCapacity: 80,
      foodItems: ["Ambur Mutton Biryani", "Chicken Tandoori", "Parotta & Salna"],
      halalAvailability: "100% Halal Kitchen (Owner Declared)",
      contact: "+91 44 2848 0006 (Sample)",
      certificateStatus: "pending",
      swiggyUrl: "https://www.swiggy.com/search?query=Madina+Heritage+Dine+Chennai",
      zomatoUrl: "https://www.zomato.com/chennai"
    },
    {
      id: "sample-7",
      isSample: true,
      name: "Charminar Royal Kitchen",
      address: "12 Tolichowki Main Road, Hyderabad, Telangana 500008",
      city: "Hyderabad",
      lat: 17.3987,
      lng: 78.4146,
      seatingCapacity: 110,
      foodItems: ["Hyderabadi Zafrani Biryani", "Mutton Marag", "Irani Chai"],
      halalAvailability: "100% Halal Menu (Owner Declared)",
      contact: "+91 40 2356 0007 (Sample)",
      certificateStatus: "pending",
      swiggyUrl: "https://www.swiggy.com/search?query=Charminar+Royal+Kitchen+Hyderabad",
      zomatoUrl: "https://www.zomato.com/hyderabad"
    }
  ];

  var KNOWN_LOCATIONS = {
    kochi: { lat: 9.9816, lng: 76.2999, terms: ["kochi", "cochin", "ernakulam"] },
    cochin: { lat: 9.9816, lng: 76.2999, terms: ["kochi", "cochin", "ernakulam"] },
    ernakulam: { lat: 9.9816, lng: 76.2999, terms: ["kochi", "cochin", "ernakulam"] },
    kaloor: { lat: 9.9942, lng: 76.2918, terms: ["kaloor", "kochi"] },
    edappally: { lat: 10.0261, lng: 76.3125, terms: ["edappally", "kochi"] },
    "fort kochi": { lat: 9.9658, lng: 76.2421, terms: ["fort kochi", "kochi"] },
    kakkanad: { lat: 10.0159, lng: 76.3419, terms: ["kakkanad", "kochi"] },
    bengaluru: { lat: 12.9716, lng: 77.5946, terms: ["bengaluru", "bangalore"] },
    bangalore: { lat: 12.9716, lng: 77.5946, terms: ["bengaluru", "bangalore"] },
    "frazer town": { lat: 13.0007, lng: 77.6145, terms: ["frazer town", "bengaluru"] },
    chennai: { lat: 13.0827, lng: 80.2707, terms: ["chennai", "madras"] },
    madras: { lat: 13.0827, lng: 80.2707, terms: ["chennai", "madras"] },
    royapettah: { lat: 13.0569, lng: 80.2683, terms: ["royapettah", "chennai"] },
    triplicane: { lat: 13.0569, lng: 80.2683, terms: ["triplicane", "chennai"] },
    hyderabad: { lat: 17.385, lng: 78.4867, terms: ["hyderabad"] },
    tolichowki: { lat: 17.3987, lng: 78.4146, terms: ["tolichowki", "hyderabad"] }
  };

  var activeQuery = "";
  var activeGeoCoords = null;

  function loadAppData() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return {
            ownerHotels: Array.isArray(parsed.ownerHotels) ? parsed.ownerHotels : [],
            reviews: Array.isArray(parsed.reviews) ? parsed.reviews : []
          };
        }
      }
    } catch (_) {
      // Ignore parse errors
    }
    return { ownerHotels: [], reviews: [] };
  }

  function saveAppData(data) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          ownerHotels: Array.isArray(data.ownerHotels) ? data.ownerHotels : [],
          reviews: Array.isArray(data.reviews) ? data.reviews : []
        })
      );
      return true;
    } catch (_) {
      return false;
    }
  }

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getStatusMeta(status) {
    if (status === "verified") {
      return { label: "Verified", cls: "status-verified" };
    }
    if (status === "pending") {
      return { label: "Pending", cls: "status-pending" };
    }
    return { label: "Not available", cls: "status-none" };
  }

  function getCertificateNote(status) {
    if (status === "verified") {
      return "Verified: Confirmed with an official certifying source.";
    }
    if (status === "pending") {
      return "Pending: Certificate image was uploaded, but no hotel is marked Verified without an official source check.";
    }
    return "Not available: No certificate image was uploaded. No hotel is marked Verified without an official source check.";
  }

  function buildSampleCertificateDataUrl(hotel) {
    var safeName = escapeHtml(hotel.name);
    var safeCity = escapeHtml(hotel.city || "");
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="520" height="320" viewBox="0 0 520 320">' +
      '<rect width="520" height="320" rx="12" fill="#f8fafc" stroke="#15803d" stroke-width="4"/>' +
      '<rect x="14" y="14" width="492" height="292" rx="8" fill="#ffffff" stroke="#bbf7d0" stroke-width="2"/>' +
      '<text x="260" y="54" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#14532d">UPLOADED CERTIFICATE PREVIEW (SAMPLE)</text>' +
      '<text x="260" y="102" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#0f172a">' + safeName + "</text>" +
      '<text x="260" y="132" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#475569">' + safeCity + "</text>" +
      '<rect x="110" y="160" width="300" height="44" rx="8" fill="#fef3c7" stroke="#f59e0b"/>' +
      '<text x="260" y="187" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#92400e">STATUS: PENDING CHECK</text>' +
      '<text x="260" y="242" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#475569">Uploaded by owner for review. Not officially verified.</text>' +
      '<text x="260" y="272" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#64748b">COSMOS Prototype Sample Preview</text>' +
      "</svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function haversineKm(lat1, lng1, lat2, lng2) {
    var toRad = function (deg) {
      return (deg * Math.PI) / 180;
    };
    var earthRadiusKm = 6371;
    var dLat = toRad(lat2 - lat1);
    var dLng = toRad(lng2 - lng1);
    var a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) *
        Math.cos(toRad(lat2)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return earthRadiusKm * c;
  }

  function formatDistanceKm(distanceKm) {
    if (typeof distanceKm !== "number" || !isFinite(distanceKm)) {
      return null;
    }
    if (distanceKm < 10) {
      return distanceKm.toFixed(1) + " km";
    }
    return Math.round(distanceKm) + " km";
  }

  function resolveSearchContext(query, geoCoords, hotels) {
    if (geoCoords && typeof geoCoords.lat === "number" && typeof geoCoords.lng === "number") {
      var gpsItems = hotels.map(function (hotel) {
        var dist =
          typeof hotel.lat === "number" && typeof hotel.lng === "number"
            ? haversineKm(geoCoords.lat, geoCoords.lng, hotel.lat, hotel.lng)
            : null;
        return { hotel: hotel, isMatch: dist !== null, distanceKm: dist };
      });

      gpsItems.sort(function (a, b) {
        if (a.distanceKm !== null && b.distanceKm !== null) {
          return a.distanceKm - b.distanceKm;
        }
        if (a.distanceKm !== null) {
          return -1;
        }
        if (b.distanceKm !== null) {
          return 1;
        }
        return 0;
      });

      return {
        hasQuery: true,
        isGps: true,
        query: "your location",
        refCoords: geoCoords,
        matchCount: gpsItems.length,
        items: gpsItems
      };
    }

    var normalized = String(query || "").trim().toLowerCase();
    if (!normalized) {
      return {
        hasQuery: false,
        isGps: false,
        query: "",
        refCoords: null,
        matchCount: 0,
        items: hotels.map(function (hotel) {
          return { hotel: hotel, isMatch: false, distanceKm: null };
        })
      };
    }

    var known = KNOWN_LOCATIONS[normalized] || null;
    var searchTerms = known ? known.terms : [normalized];

    var items = hotels.map(function (hotel) {
      var haystack = [hotel.city, hotel.address, hotel.name]
        .join(" ")
        .toLowerCase();
      var isMatch = searchTerms.some(function (term) {
        return haystack.indexOf(term) !== -1;
      });
      return { hotel: hotel, isMatch: isMatch, distanceKm: null };
    });

    var refCoords = known ? { lat: known.lat, lng: known.lng } : null;
    if (!refCoords) {
      var matchedWithCoords = items.filter(function (item) {
        return (
          item.isMatch &&
          typeof item.hotel.lat === "number" &&
          typeof item.hotel.lng === "number"
        );
      });
      if (matchedWithCoords.length > 0) {
        var latSum = 0;
        var lngSum = 0;
        matchedWithCoords.forEach(function (item) {
          latSum += item.hotel.lat;
          lngSum += item.hotel.lng;
        });
        refCoords = {
          lat: latSum / matchedWithCoords.length,
          lng: lngSum / matchedWithCoords.length
        };
      }
    }

    if (refCoords) {
      items.forEach(function (item) {
        if (typeof item.hotel.lat === "number" && typeof item.hotel.lng === "number") {
          item.distanceKm = haversineKm(
            refCoords.lat,
            refCoords.lng,
            item.hotel.lat,
            item.hotel.lng
          );
        }
      });
    }

    items.sort(function (a, b) {
      if (a.isMatch !== b.isMatch) {
        return a.isMatch ? -1 : 1;
      }
      if (a.distanceKm !== null && b.distanceKm !== null) {
        return a.distanceKm - b.distanceKm;
      }
      if (a.distanceKm !== null) {
        return -1;
      }
      if (b.distanceKm !== null) {
        return 1;
      }
      return 0;
    });

    var matchCount = items.filter(function (item) {
      return item.isMatch;
    }).length;

    return {
      hasQuery: true,
      isGps: false,
      query: String(query || "").trim(),
      refCoords: refCoords,
      matchCount: matchCount,
      items: items
    };
  }

  function renderHotels() {
    var listEl = document.getElementById("hotelList");
    var summaryEl = document.getElementById("listSummary");
    var data = loadAppData();
    var allHotels = data.ownerHotels.concat(SAMPLE_HOTELS);
    var result = resolveSearchContext(activeQuery, activeGeoCoords, allHotels);

    if (!result.hasQuery) {
      summaryEl.textContent = "Showing all " + result.items.length + " listed hotels";
    } else if (result.isGps) {
      summaryEl.textContent =
        "Showing all " +
        result.items.length +
        " listed hotels sorted by distance from your phone GPS";
    } else if (result.matchCount > 0) {
      summaryEl.textContent =
        "Showing " +
        result.matchCount +
        ' nearby hotel(s) for "' +
        result.query +
        '" first, sorted by distance';
    } else if (result.refCoords) {
      summaryEl.textContent =
        'No listed hotels in "' +
        result.query +
        '". Showing all ' +
        result.items.length +
        " hotels sorted by distance";
    } else {
      summaryEl.textContent =
        'No listed hotels found for "' +
        result.query +
        '". Showing all ' +
        result.items.length +
        " listed hotels";
    }

    listEl.innerHTML = result.items
      .map(function (entry) {
        var hotel = entry.hotel;
        var status = getStatusMeta(hotel.certificateStatus);
        var distanceText = formatDistanceKm(entry.distanceKm);
        var hotelReviews = data.reviews.filter(function (rev) {
          return rev.hotelId === hotel.id;
        });
        var reviewSummaryText = "No customer reviews yet";
        if (hotelReviews.length > 0) {
          var ratingTotal = hotelReviews.reduce(function (sum, rev) {
            return sum + Number(rev.rating || 0);
          }, 0);
          var avgRating = (ratingTotal / hotelReviews.length).toFixed(1);
          reviewSummaryText =
            hotelReviews.length +
            (hotelReviews.length === 1 ? " review" : " reviews") +
            " (" +
            avgRating +
            " / 5 stars)";
        }

        var swiggyAction =
          hotel.swiggyUrl && isSafeHttpUrl(hotel.swiggyUrl)
            ? '<a class="btn-order btn-swiggy" href="' +
              escapeHtml(hotel.swiggyUrl) +
              '" target="_blank" rel="noopener noreferrer">Order on Swiggy</a>'
            : '<button type="button" class="btn-order btn-disabled" disabled>Order on Swiggy (No link added)</button>';

        var zomatoAction =
          hotel.zomatoUrl && isSafeHttpUrl(hotel.zomatoUrl)
            ? '<a class="btn-order btn-zomato" href="' +
              escapeHtml(hotel.zomatoUrl) +
              '" target="_blank" rel="noopener noreferrer">Order on Zomato</a>'
            : '<button type="button" class="btn-order btn-disabled" disabled>Order on Zomato (No link added)</button>';

        var foods = (hotel.foodItems || [])
          .map(function (item) {
            return '<span class="food-chip">' + escapeHtml(item) + "</span>";
          })
          .join("");

        return (
          '<article class="hotel-card' + (entry.isMatch ? " is-match" : "") + '">' +
          '  <div class="hotel-top">' +
          "    <div>" +
          "      <h3>" + escapeHtml(hotel.name) + "</h3>" +
          '      <div class="badge-row">' +
          (hotel.isSample
            ? '<span class="badge-sample">Sample Data</span>'
            : '<span class="badge-owner">Owner Added</span>') +
          (distanceText ? '<span class="badge-distance">' + escapeHtml(distanceText) + " away</span>" : "") +
          "      </div>" +
          "    </div>" +
          '    <span class="status-badge ' + status.cls + '">' + escapeHtml(status.label) + "</span>" +
          "  </div>" +
          '  <div class="detail-line"><strong>Address:</strong> ' + escapeHtml(hotel.address) + "</div>" +
          (distanceText
            ? '<div class="detail-line"><strong>Distance:</strong> ' + escapeHtml(distanceText) + " from " + escapeHtml(result.query) + "</div>"
            : "") +
          '  <div class="detail-line"><strong>Seating:</strong> ' + escapeHtml(hotel.seatingCapacity) + " seats</div>" +
          '  <div class="detail-line"><strong>Contact:</strong> ' + escapeHtml(hotel.contact) + "</div>" +
          '  <div class="halal-box">' + escapeHtml(hotel.halalAvailability) + "</div>" +
          '  <div class="food-list">' + foods + "</div>" +
          '  <div class="detail-line"><strong>Reviews:</strong> ' + escapeHtml(reviewSummaryText) + "</div>" +
          '  <div class="card-actions">' +
          '    <button type="button" class="btn-secondary view-cert-btn" data-hotel-id="' + escapeHtml(hotel.id) + '">View Certificate</button>' +
          swiggyAction +
          zomatoAction +
          "  </div>" +
          "</article>"
        );
      })
      .join("");
  }

  function getAllHotels() {
    var data = loadAppData();
    return data.ownerHotels.concat(SAMPLE_HOTELS);
  }

  function openCertificateModal(hotelId) {
    var modal = document.getElementById("certModal");
    var titleEl = document.getElementById("certModalTitle");
    var metaEl = document.getElementById("certModalHotelMeta");
    var statusEl = document.getElementById("certModalStatus");
    var previewEl = document.getElementById("certPreviewBox");
    var noteEl = document.getElementById("certHonestyNote");

    if (!modal) {
      return;
    }

    var hotel = getAllHotels().find(function (h) {
      return h.id === hotelId;
    });
    if (!hotel) {
      return;
    }

    var status = getStatusMeta(hotel.certificateStatus);
    titleEl.textContent = hotel.name + " - Certificate";
    metaEl.textContent = hotel.address;
    statusEl.textContent = status.label;
    statusEl.className = "status-badge " + status.cls;
    noteEl.textContent = getCertificateNote(hotel.certificateStatus);

    if (hotel.certificateImage) {
      previewEl.innerHTML =
        '<img class="cert-preview-img" src="' +
        escapeHtml(hotel.certificateImage) +
        '" alt="Uploaded halal certificate for ' +
        escapeHtml(hotel.name) +
        '">';
    } else if (hotel.isSample && hotel.certificateStatus === "pending") {
      previewEl.innerHTML =
        '<img class="cert-preview-img" src="' +
        buildSampleCertificateDataUrl(hotel) +
        '" alt="Sample pending certificate preview for ' +
        escapeHtml(hotel.name) +
        '">';
    } else {
      previewEl.innerHTML =
        '<div class="cert-empty-box">No certificate image has been uploaded for this hotel yet.</div>';
    }

    modal.hidden = false;
  }

  function closeCertificateModal() {
    var modal = document.getElementById("certModal");
    if (modal) {
      modal.hidden = true;
    }
  }

  function setupCertificateModal() {
    var listEl = document.getElementById("hotelList");
    var modal = document.getElementById("certModal");
    var closeBtn = document.getElementById("closeCertModalBtn");

    if (listEl) {
      listEl.addEventListener("click", function (event) {
        var btn = event.target.closest(".view-cert-btn");
        if (btn) {
          openCertificateModal(btn.getAttribute("data-hotel-id"));
        }
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", closeCertificateModal);
    }

    if (modal) {
      modal.addEventListener("click", function (event) {
        if (event.target === modal) {
          closeCertificateModal();
        }
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeCertificateModal();
      }
    });
  }

  function populateReviewHotelSelect() {
    var selectEl = document.getElementById("reviewHotelSelect");
    if (!selectEl) {
      return;
    }
    var previousValue = selectEl.value;
    var hotels = getAllHotels();
    selectEl.innerHTML =
      '<option value="">Choose a hotel</option>' +
      hotels
        .map(function (hotel) {
          return '<option value="' + escapeHtml(hotel.id) + '">' + escapeHtml(hotel.name) + "</option>";
        })
        .join("");

    if (previousValue && hotels.some(function (h) { return h.id === previousValue; })) {
      selectEl.value = previousValue;
    }
  }

  function renderReviews() {
    var headingEl = document.getElementById("reviewsCountHeading");
    var listEl = document.getElementById("reviewsList");
    if (!headingEl || !listEl) {
      return;
    }

    var data = loadAppData();
    var reviews = data.reviews.slice().reverse();
    var count = reviews.length;
    headingEl.textContent = "Reviews (" + count + (count === 1 ? " review)" : " reviews)");

    if (count === 0) {
      listEl.innerHTML = '<div class="card muted">No customer reviews yet.</div>';
      return;
    }

    var hotelsById = {};
    getAllHotels().forEach(function (hotel) {
      hotelsById[hotel.id] = hotel;
    });

    listEl.innerHTML = reviews
      .map(function (rev) {
        var hotel = hotelsById[rev.hotelId];
        var hotelName = hotel ? hotel.name : rev.hotelName || "Listed Hotel";
        return (
          '<article class="review-card">' +
          '  <div class="review-card-top">' +
          "    <strong>" + escapeHtml(hotelName) + "</strong>" +
          '    <span class="review-stars">' + escapeHtml(rev.rating) + " / 5 stars</span>" +
          "  </div>" +
          '  <div class="detail-line"><strong>Reviewer:</strong> ' + escapeHtml(rev.reviewerName) + "</div>" +
          '  <div class="detail-line"><strong>Halal feedback:</strong> ' + escapeHtml(rev.halalFeedback) + "</div>" +
          "  <div>" + escapeHtml(rev.comment) + "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function setupReviewForm() {
    var form = document.getElementById("reviewForm");
    var hotelSelect = document.getElementById("reviewHotelSelect");
    var nameInput = document.getElementById("reviewerNameInput");
    var ratingSelect = document.getElementById("reviewRatingSelect");
    var halalSelect = document.getElementById("reviewHalalSelect");
    var commentInput = document.getElementById("reviewCommentInput");
    var messageEl = document.getElementById("reviewFormMessage");

    if (!form) {
      return;
    }

    function showMessage(text, isError) {
      if (!messageEl) {
        return;
      }
      messageEl.textContent = text;
      messageEl.className = "form-message " + (isError ? "is-error" : "is-success");
      messageEl.hidden = false;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var hotelId = hotelSelect.value.trim();
      var reviewerName = nameInput.value.trim();
      var rating = Number(ratingSelect.value);
      var halalFeedback = halalSelect.value.trim() || "Halal food confirmed";
      var comment = commentInput.value.trim();

      if (!hotelId || !reviewerName || !rating || !comment) {
        showMessage("Please choose a hotel, enter your name, pick a star rating, and write a comment.", true);
        return;
      }

      var hotel = getAllHotels().find(function (h) {
        return h.id === hotelId;
      });
      var data = loadAppData();
      data.reviews.push({
        id: "rev-" + Date.now(),
        hotelId: hotelId,
        hotelName: hotel ? hotel.name : "",
        reviewerName: reviewerName,
        rating: rating,
        halalFeedback: halalFeedback,
        comment: comment,
        createdAt: new Date().toISOString()
      });
      if (!saveAppData(data)) {
        showMessage("Could not save review in browser storage.", true);
        return;
      }

      nameInput.value = "";
      ratingSelect.value = "";
      commentInput.value = "";
      showMessage("Review saved on this phone.", false);

      renderReviews();
      renderHotels();
    });
  }

  function isSafeHttpUrl(url) {
    var trimmed = String(url || "").trim();
    if (!trimmed) {
      return true;
    }
    return /^https?:\/\//i.test(trimmed);
  }

  function readCertificateImage(file, callback) {
    if (!file) {
      callback("");
      return;
    }
    var reader = new FileReader();
    reader.onload = function () {
      var result = typeof reader.result === "string" ? reader.result : "";
      if (!result || result.length <= 280000) {
        callback(result);
        return;
      }
      var img = new Image();
      img.onload = function () {
        var maxWidth = 800;
        var scale = img.width > maxWidth ? maxWidth / img.width : 1;
        var canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        var ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          callback(canvas.toDataURL("image/jpeg", 0.75));
        } else {
          callback(result);
        }
      };
      img.onerror = function () {
        callback(result);
      };
      img.src = result;
    };
    reader.onerror = function () {
      callback("");
    };
    reader.readAsDataURL(file);
  }

  function setupAddHotelForm() {
    var form = document.getElementById("addHotelForm");
    var nameInput = document.getElementById("hotelNameInput");
    var addressInput = document.getElementById("hotelAddressInput");
    var cityInput = document.getElementById("hotelCityInput");
    var seatingInput = document.getElementById("hotelSeatingInput");
    var foodsInput = document.getElementById("hotelFoodsInput");
    var halalInput = document.getElementById("hotelHalalInput");
    var contactInput = document.getElementById("hotelContactInput");
    var certInput = document.getElementById("hotelCertFileInput");
    var swiggyInput = document.getElementById("hotelSwiggyInput");
    var zomatoInput = document.getElementById("hotelZomatoInput");
    var messageEl = document.getElementById("addHotelMessage");

    if (!form) {
      return;
    }

    function showMessage(text, isError) {
      if (!messageEl) {
        return;
      }
      messageEl.textContent = text;
      messageEl.className = "form-message " + (isError ? "is-error" : "is-success");
      messageEl.hidden = false;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = nameInput.value.trim();
      var address = addressInput.value.trim();
      var city = cityInput.value.trim();
      var seating = Number(seatingInput.value);
      var foodsRaw = foodsInput.value.trim();
      var halalAvailability = halalInput.value.trim();
      var contact = contactInput.value.trim();
      var swiggyUrl = swiggyInput.value.trim();
      var zomatoUrl = zomatoInput.value.trim();

      var foodItems = foodsRaw
        .split(",")
        .map(function (item) {
          return item.trim();
        })
        .filter(Boolean);

      if (
        !name ||
        !address ||
        !city ||
        !isFinite(seating) ||
        seating < 1 ||
        foodItems.length === 0 ||
        !halalAvailability ||
        !contact
      ) {
        showMessage(
          "Please fill in all required fields: hotel name, address, city, seating capacity, food items, halal availability, and contact details.",
          true
        );
        return;
      }

      if (!isSafeHttpUrl(swiggyUrl) || !isSafeHttpUrl(zomatoUrl)) {
        showMessage("Swiggy and Zomato links must start with http:// or https://.", true);
        return;
      }

      var file = certInput && certInput.files && certInput.files[0] ? certInput.files[0] : null;
      if (file && file.type && file.type.indexOf("image/") !== 0) {
        showMessage("Please select an image file for the halal certificate photo.", true);
        return;
      }

      readCertificateImage(file, function (certificateImage) {
        var knownCity = KNOWN_LOCATIONS[city.toLowerCase()] || null;
        var hasCert = Boolean(certificateImage);
        var newHotel = {
          id: "owner-" + Date.now(),
          isSample: false,
          name: name,
          address: address,
          city: city,
          lat: knownCity ? knownCity.lat : null,
          lng: knownCity ? knownCity.lng : null,
          seatingCapacity: Math.round(seating),
          foodItems: foodItems,
          halalAvailability: halalAvailability,
          contact: contact,
          certificateImage: certificateImage,
          certificateStatus: hasCert ? "pending" : "not_available",
          swiggyUrl: swiggyUrl,
          zomatoUrl: zomatoUrl
        };

        var data = loadAppData();
        data.ownerHotels.push(newHotel);
        if (!saveAppData(data)) {
          showMessage("Could not save hotel listing. Try a smaller certificate image.", true);
          return;
        }

        form.reset();
        showMessage("Hotel listing saved on this phone.", false);
        populateReviewHotelSelect();
        renderHotels();
      });
    });
  }

  function setupLocationSearch() {
    var form = document.getElementById("locationSearchForm");
    var input = document.getElementById("locationInput");
    var gpsBtn = document.getElementById("useMyLocationBtn");
    var statusEl = document.getElementById("locationStatusMessage");
    if (!form || !input) {
      return;
    }

    function showLocationStatus(text, isError) {
      if (!statusEl) {
        return;
      }
      if (!text) {
        statusEl.hidden = true;
        statusEl.textContent = "";
        return;
      }
      statusEl.textContent = text;
      statusEl.className = "form-message location-status " + (isError ? "is-error" : "is-success");
      statusEl.hidden = false;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      activeGeoCoords = null;
      showLocationStatus("", false);
      activeQuery = input.value.trim();
      renderHotels();
    });

    if (gpsBtn) {
      gpsBtn.addEventListener("click", function () {
        if (!navigator.geolocation) {
          activeGeoCoords = null;
          showLocationStatus("Phone GPS location is not supported in this browser. Type a city name instead.", true);
          renderHotels();
          return;
        }

        gpsBtn.disabled = true;
        showLocationStatus("Checking your phone GPS location...", false);

        navigator.geolocation.getCurrentPosition(
          function (position) {
            gpsBtn.disabled = false;
            activeQuery = "";
            input.value = "";
            activeGeoCoords = {
              lat: position.coords.latitude,
              lng: position.coords.longitude
            };
            showLocationStatus("Sorted hotels using your phone GPS location.", false);
            renderHotels();
          },
          function (error) {
            gpsBtn.disabled = false;
            activeGeoCoords = null;
            var msg = "Could not access your phone location. Type a city name instead.";
            if (error && error.code === 1) {
              msg = "Location access was blocked. Allow location permission or type a city name.";
            } else if (error && error.code === 2) {
              msg = "Phone GPS location is unavailable right now. Type a city name instead.";
            } else if (error && error.code === 3) {
              msg = "Location request timed out. Try again or type a city name.";
            }
            showLocationStatus(msg, true);
            renderHotels();
          },
          { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
        );
      });
    }
  }

  function setupNavigation() {
    var buttons = document.querySelectorAll(".nav-btn[data-section]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-section");
        buttons.forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        document.querySelectorAll(".page-section").forEach(function (sec) {
          sec.classList.toggle("active", sec.id === "section-" + target);
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    populateReviewHotelSelect();
    setupReviewForm();
    setupAddHotelForm();
    setupLocationSearch();
    setupCertificateModal();
    setupNavigation();
    renderHotels();
    renderReviews();
  });
})();
