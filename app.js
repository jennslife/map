/**
 * Life Map — Application Logic
 * Initializes the Leaflet map, renders custom markers, timeline, and handles filtering.
 */

(function () {
    'use strict';

    // ── Sort locations chronologically ────────────────────
    const sortedLocations = [...LOCATIONS].sort((a, b) => a.sortDate - b.sortDate);

    // ── Map Initialization ────────────────────────────────
    const map = L.map('map', {
        center: [25, 0],
        zoom: 3,
        minZoom: 2,
        maxZoom: 18,
        zoomControl: true,
        attributionControl: true,
        worldCopyJump: true
    });

    // Dark tile layer — CartoDB Dark Matter
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
    }).addTo(map);

    // Move zoom control to bottom-right on desktop
    map.zoomControl.setPosition('bottomright');

    // ── Color helpers ─────────────────────────────────────
    function getColor(type) {
        return type === 'lived' ? '#a855f7' : '#22d3ee';
    }

    // ── Marker Creation ───────────────────────────────────
    const allMarkers = [];
    const markersByIndex = {};  // sortedLocations index → marker
    const markerLayers = {
        lived: L.layerGroup().addTo(map),
        visited: L.layerGroup().addTo(map)
    };

    /**
     * Creates a custom HTML icon for a marker
     */
    function createMarkerIcon(type) {
        const html = `
            <div class="custom-marker">
                <div class="marker-pulse ${type}"></div>
                <div class="marker-dot ${type}"></div>
            </div>
        `;
        return L.divIcon({
            html: html,
            className: 'custom-div-icon',
            iconSize: [26, 26],
            iconAnchor: [13, 13],
            popupAnchor: [0, -16]
        });
    }

    /**
     * Builds the popup HTML for a location
     */
    function createPopupContent(location) {
        return `
            <div class="popup-card">
                <div class="popup-image-wrapper">
                    <img class="popup-image" src="${location.image}" alt="${location.title}" loading="lazy" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 200%22><rect fill=%22%23181825%22 width=%22400%22 height=%22200%22/><text x=%2250%%22 y=%2250%%22 fill=%22%23555%22 font-size=%2216%22 text-anchor=%22middle%22 dy=%22.3em%22>Image Placeholder</text></svg>'">
                    <div class="popup-image-overlay"></div>
                    <span class="popup-type-badge ${location.type}">
                        ${location.type === 'lived' ? '🏠 Lived' : '✈️ Visited'}
                    </span>
                </div>
                <div class="popup-body">
                    <h3 class="popup-title">${location.title}</h3>
                    <div class="popup-dates">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                        ${location.dates}
                    </div>
                    <p class="popup-blurb">${location.blurb}</p>
                </div>
            </div>
        `;
    }

    /**
     * Adds a single location marker to the map
     */
    function addMarker(location, sortedIndex) {
        const marker = L.marker(location.coords, {
            icon: createMarkerIcon(location.type)
        });

        marker.bindPopup(createPopupContent(location), {
            maxWidth: 300,
            minWidth: 250,
            closeButton: true,
            className: 'dark-popup'
        });

        marker.locationData = location;
        marker.sortedIndex = sortedIndex;
        markerLayers[location.type].addLayer(marker);
        allMarkers.push(marker);
        markersByIndex[sortedIndex] = marker;
    }

    // Render all markers (using sorted order)
    sortedLocations.forEach((loc, i) => addMarker(loc, i));

    // ── Stats Counter ─────────────────────────────────────
    const livedCount = LOCATIONS.filter(l => l.type === 'lived').length;
    const visitedCount = LOCATIONS.filter(l => l.type === 'visited').length;

    function animateCounter(element, target) {
        let current = 0;
        const duration = 1200;
        const stepTime = Math.max(duration / target, 50);

        const timer = setInterval(() => {
            current++;
            element.textContent = current;
            if (current >= target) clearInterval(timer);
        }, stepTime);
    }

    // Delay counter animation for entrance effect
    setTimeout(() => {
        animateCounter(document.getElementById('lived-count'), livedCount);
        animateCounter(document.getElementById('visited-count'), visitedCount);
    }, 1000);

    // ── Filter Controls ───────────────────────────────────
    const filterButtons = document.querySelectorAll('.filter-btn');
    let currentFilter = 'all';

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            currentFilter = btn.dataset.filter;

            if (currentFilter === 'all') {
                map.addLayer(markerLayers.lived);
                map.addLayer(markerLayers.visited);
            } else if (currentFilter === 'lived') {
                map.addLayer(markerLayers.lived);
                map.removeLayer(markerLayers.visited);
            } else if (currentFilter === 'visited') {
                map.removeLayer(markerLayers.lived);
                map.addLayer(markerLayers.visited);
            }

            // Update timeline visibility
            updateTimelineVisibility();
        });
    });

    function updateTimelineVisibility() {
        document.querySelectorAll('.timeline-event').forEach(el => {
            const type = el.dataset.type;
            if (currentFilter === 'all' || type === currentFilter) {
                el.style.opacity = '1';
                el.style.pointerEvents = 'auto';
            } else {
                el.style.opacity = '0.25';
                el.style.pointerEvents = 'none';
            }
        });

        document.querySelectorAll('.timeline-connector').forEach(el => {
            if (currentFilter === 'all') {
                el.style.opacity = '1';
            } else {
                el.style.opacity = '0.25';
            }
        });
    }

    // ── Timeline ──────────────────────────────────────────
    const timelineTrack = document.getElementById('timeline-track');
    const timelineToggle = document.getElementById('timeline-toggle');
    const timelinePanel = document.getElementById('timeline-panel');
    let activeTimelineIndex = -1;

    // Build timeline items
    sortedLocations.forEach((loc, i) => {
        // Event card
        const event = document.createElement('div');
        event.className = 'timeline-event';
        event.dataset.index = i;
        event.dataset.type = loc.type;

        event.innerHTML = `
            <div class="timeline-node ${loc.type}"></div>
            <div class="timeline-label">
                <div class="timeline-title">${loc.title}</div>
                <div class="timeline-date">${loc.dates}</div>
                <span class="timeline-type-tag ${loc.type}">${loc.type === 'lived' ? '🏠 Lived' : '✈️ Visited'}</span>
            </div>
        `;

        event.addEventListener('click', () => {
            activateTimelineEvent(i);
        });

        timelineTrack.appendChild(event);

        // Connector line between events (except after the last one)
        if (i < sortedLocations.length - 1) {
            const connector = document.createElement('div');
            connector.className = 'timeline-connector';

            const nextLoc = sortedLocations[i + 1];
            const fromColor = getColor(loc.type);
            const toColor = getColor(nextLoc.type);

            connector.innerHTML = `
                <div class="timeline-connector-line" style="--connector-color-from: ${fromColor}; --connector-color-to: ${toColor};"></div>
            `;

            timelineTrack.appendChild(connector);
        }
    });

    // Timeline toggle (collapse/expand)
    timelineToggle.addEventListener('click', () => {
        timelinePanel.classList.toggle('collapsed');
    });

    /**
     * Activate a timeline event: highlight it, pan map, open popup
     */
    function activateTimelineEvent(index) {
        const loc = sortedLocations[index];
        const marker = markersByIndex[index];

        // Update active state in timeline
        document.querySelectorAll('.timeline-event').forEach(el => {
            el.classList.remove('active');
        });
        const activeEl = document.querySelector(`.timeline-event[data-index="${index}"]`);
        if (activeEl) {
            activeEl.classList.add('active');
            // Scroll the timeline to center this event
            activeEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }

        // Pan map to marker and open popup
        map.flyTo(loc.coords, Math.max(map.getZoom(), 5), {
            duration: 1.2
        });

        setTimeout(() => {
            if (marker) marker.openPopup();
        }, 800);

        activeTimelineIndex = index;
    }

    // Reset timeline active state when popup closes
    map.on('popupclose', () => {
        document.querySelectorAll('.timeline-event').forEach(el => {
            el.classList.remove('active');
        });
        activeTimelineIndex = -1;
    });

    // Link marker clicks to timeline highlighting
    allMarkers.forEach(marker => {
        marker.on('click', () => {
            const idx = marker.sortedIndex;
            const activeEl = document.querySelector(`.timeline-event[data-index="${idx}"]`);
            if (activeEl) {
                document.querySelectorAll('.timeline-event').forEach(el => el.classList.remove('active'));
                activeEl.classList.add('active');
                activeEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            }
            activeTimelineIndex = idx;
        });
    });

    // ── Fit Bounds ────────────────────────────────────────
    const allCoords = LOCATIONS.map(l => l.coords);
    if (allCoords.length > 0) {
        map.fitBounds(allCoords, {
            padding: [60, 60],
            maxZoom: 5
        });
    }

})();
