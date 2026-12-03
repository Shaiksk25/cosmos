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
      certificateStatus: "pending"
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
      certificateStatus: "pending"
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
      certificateStatus: "not_available"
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
      certificateStatus: "not_available"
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
      certificateStatus: "pending"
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
      certificateStatus: "pending"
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
      certificateStatus: "pending"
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

  function resolveSearchContext(query, hotels) {
    var normalized = String(query || "").trim().toLowerCase();
    if (!normalized) {
      return {
        hasQuery: false,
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
    var result = resolveSearchContext(activeQuery, allHotels);

    if (!result.hasQuery) {
      summaryEl.textContent = "Showing all " + result.items.length + " listed hotels";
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
          (hotel.isSample ? '<span class="badge-sample">Sample Data</span>' : "") +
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
          '  <div class="detail-line"><strong>Reviews:</strong> No customer reviews yet</div>' +
          '  <div class="card-actions">' +
          '    <button type="button" class="btn-secondary view-cert-btn" data-hotel-id="' + escapeHtml(hotel.id) + '">View Certificate</button>' +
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

  function setupLocationSearch() {
    var form = document.getElementById("locationSearchForm");
    var input = document.getElementById("locationInput");
    if (!form || !input) {
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      activeQuery = input.value.trim();
      renderHotels();
    });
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
    setupLocationSearch();
    setupCertificateModal();
    setupNavigation();
    renderHotels();
  });
})();
