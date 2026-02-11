import React, { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';

declare global {
  interface Window {
    L: any;
  }
}

export const TrackingScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { activeOrder } = useApp();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    // Only initialize if we have the DOM element and Leaflet is loaded
    if (!mapContainerRef.current || !window.L || mapInstanceRef.current) return;

    const L = window.L;

    // Simulated Coordinates (New York City style)
    // Pickup: Somewhere in Lower Manhattan
    const pickupPos = [40.7258, -74.0060]; 
    // Dropoff: Midtown
    const destPos = [40.7488, -73.9857];
    
    // Initial center
    const centerPos = [40.7373, -73.9959];

    // Initialize Map
    const map = L.map(mapContainerRef.current, {
        zoomControl: false,
        attributionControl: false,
        dragging: true,
        scrollWheelZoom: true
    }).setView(centerPos, 13);

    mapInstanceRef.current = map;

    // Use CartoDB Dark Matter Tiles for dark theme
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        subdomains: 'abcd'
    }).addTo(map);

    // Custom Icons function
    const createCustomIcon = (iconName: string, colorClass: string, isDriver = false) => {
        return L.divIcon({
            className: 'custom-map-marker',
            html: `
                <div class="relative flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2">
                    ${isDriver ? '<div class="absolute inset-0 bg-primary/30 rounded-full animate-ping"></div>' : ''}
                    <div class="w-10 h-10 ${colorClass} rounded-full border-2 border-white flex items-center justify-center shadow-xl relative z-10">
                        <span class="material-icons-round text-white text-lg">${iconName}</span>
                    </div>
                </div>
            `,
            iconSize: [40, 40],
            iconAnchor: [20, 20] // Center
        });
    };

    const driverIcon = createCustomIcon('two_wheeler', 'bg-primary', true);
    const homeIcon = createCustomIcon('home', 'bg-[#333]');

    if (activeOrder) {
        // Driver Marker
        const driverMarker = L.marker(pickupPos, { icon: driverIcon }).addTo(map);
        
        // Destination Marker
        L.marker(destPos, { icon: homeIcon }).addTo(map);

        // Draw Route (Simulated Polyline)
        // A slightly curved path to look real
        const routePoints: [number, number][] = [
            pickupPos as [number, number],
            [40.7300, -74.0020], 
            [40.7350, -73.9980],
            [40.7420, -73.9900],
            destPos as [number, number]
        ];

        const polyline = L.polyline(routePoints, {
            color: '#ee8c2b',
            weight: 5,
            opacity: 0.9,
            lineCap: 'round'
        }).addTo(map);

        // Dashed line for remaining path (optional visual flair)
        L.polyline(routePoints, {
            color: 'white',
            weight: 2,
            opacity: 0.3,
            dashArray: '5, 10',
            lineCap: 'round'
        }).addTo(map);

        // Fit map to show route with padding for bottom sheet
        map.fitBounds(polyline.getBounds(), { 
            paddingTopLeft: [50, 50],
            paddingBottomRight: [50, 300] // Push up to avoid being covered by bottom sheet
        });

        // Animation Logic
        let startTime: number | null = null;
        const duration = 20000; // 20 seconds to simulate transit
        
        const animateDriver = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = (timestamp - startTime) / duration;
            
            if (progress < 1) {
                // Calculate position along polyline
                // Simple segment interpolation
                const totalSegments = routePoints.length - 1;
                const currentSegmentIndex = Math.floor(progress * totalSegments);
                const segmentProgress = (progress * totalSegments) - currentSegmentIndex;

                if (currentSegmentIndex < totalSegments) {
                    const start = routePoints[currentSegmentIndex];
                    const end = routePoints[currentSegmentIndex + 1];
                    
                    const lat = start[0] + (end[0] - start[0]) * segmentProgress;
                    const lng = start[1] + (end[1] - start[1]) * segmentProgress;
                    
                    driverMarker.setLatLng([lat, lng]);
                }
                
                animationRef.current = requestAnimationFrame(animateDriver);
            } else {
                driverMarker.setLatLng(destPos as [number, number]);
            }
        };
        
        animationRef.current = requestAnimationFrame(animateDriver);

    } else {
        // No active order, just show home
        L.marker(centerPos, { icon: homeIcon }).addTo(map);
    }

    return () => {
        if (animationRef.current) cancelAnimationFrame(animationRef.current);
        if (mapInstanceRef.current) {
            mapInstanceRef.current.remove();
            mapInstanceRef.current = null;
        }
    };
  }, [activeOrder]);

  return (
    <div className="h-full w-full bg-[#161616] relative text-white">
        {/* Map Container */}
        <div ref={mapContainerRef} className="absolute inset-0 z-0 bg-[#121212]" />

        {activeOrder ? (
          <>
            {/* Top Floating Card */}
            <div className="absolute top-12 left-4 right-4 bg-[#1e1e1e]/90 backdrop-blur-md p-4 rounded-2xl border border-white/10 shadow-lg z-20 animate-slide-up">
                <div className="flex justify-between items-start mb-1">
                    <h2 className="text-gray-400 text-xs font-bold uppercase tracking-wider">Order {activeOrder.id}</h2>
                    <span className="bg-orange-500/20 text-primary text-xs font-bold px-2 py-1 rounded">In Transit</span>
                </div>
                <h1 className="text-xl font-bold">Arriving Soon</h1>
                <p className="text-xs text-gray-400 mt-1">{activeOrder.items.length} items • ${activeOrder.total.toFixed(2)}</p>
                <div className="w-full bg-gray-700 h-1 mt-3 rounded-full overflow-hidden">
                    <div className="bg-primary h-full w-3/4 animate-pulse"></div>
                </div>
            </div>

            {/* Bottom Rider Sheet */}
            <div className="absolute bottom-6 left-4 right-4 bg-[#1e1e1e] p-5 rounded-3xl border border-white/5 shadow-2xl z-20 animate-slide-up" style={{animationDelay: '0.2s'}}>
                <div className="flex justify-center mb-4">
                    <div className="w-10 h-1 bg-gray-700 rounded-full"></div>
                </div>
                
                <div className="flex items-center gap-4 mb-6">
                    <div className="relative">
                        <img src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=100&auto=format&fit=crop" alt="Rider" className="w-14 h-14 rounded-full border-2 border-primary object-cover" />
                        <div className="absolute -bottom-1 -right-1 bg-white text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-gray-200">★ {activeOrder.driver?.rating}</div>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg">{activeOrder.driver?.name}</h3>
                        <p className="text-sm text-gray-400">{activeOrder.driver?.vehicle}</p>
                    </div>
                    <div className="ml-auto text-right">
                        <p className="text-xs text-gray-400">Estimated</p>
                        <p className="text-primary font-bold text-lg">11:15 AM</p>
                    </div>
                </div>

                <div className="flex gap-3">
                    <button className="flex-1 bg-primary text-white h-12 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-primary-dark transition-colors">
                        <span className="material-icons-round text-sm">call</span> Call
                    </button>
                    <button className="flex-1 bg-[#333] text-white h-12 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-[#444] transition-colors">
                        <span className="material-icons-round text-sm">chat</span> Chat <span className="w-2 h-2 rounded-full bg-red-500"></span>
                    </button>
                </div>
            </div>
          </>
        ) : (
            <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                <div className="bg-black/80 backdrop-blur-md p-6 rounded-2xl text-center">
                    <span className="material-icons-round text-4xl text-gray-500 mb-2">fact_check</span>
                    <p className="text-gray-300">No active orders</p>
                </div>
            </div>
        )}

        {/* Back Button Overlay */}
        <button onClick={onBack} className="absolute top-12 left-4 z-50 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white backdrop-blur-sm shadow-lg border border-white/10 hover:bg-black/70 transition-colors pointer-events-auto">
            <span className="material-icons-round">arrow_back</span>
        </button>
    </div>
  );
};