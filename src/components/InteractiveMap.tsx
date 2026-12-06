import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { WildlifeReport } from '../types';

export interface MapMarkerItem {
  id: string;
  lat: number;
  lng: number;
  title: string;
  subtitle?: string;
  status?: WildlifeReport['status'];
}

interface InteractiveMapProps {
  center?: [number, number];
  zoom?: number;
  heightClass?: string;
  pickerMode?: boolean;
  selectedPosition?: [number, number];
  onPickPosition?: (lat: number, lng: number) => void;
  markers?: MapMarkerItem[];
  onMarkerClick?: (id: string) => void;
}

const STATUS_COLOR: Record<string, string> = {
  Menunggu: '#D97706',
  Diproses: '#0284C7',
  Selesai: '#1B4D3E',
  Ditolak: '#DC2626',
};

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  center = [-1.5, 113.5],
  zoom = 5,
  heightClass = 'h-72',
  pickerMode = false,
  selectedPosition,
  onPickPosition,
  markers = [],
  onMarkerClick,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center,
      zoom,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerGroupRef.current = group;

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  // Attach click handler for picker mode
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !pickerMode || !onPickPosition) return;

    const handleClick = (e: L.LeafletMouseEvent) => {
      onPickPosition(Number(e.latlng.lat.toFixed(5)), Number(e.latlng.lng.toFixed(5)));
    };
    map.on('click', handleClick);
    return () => {
      map.off('click', handleClick);
    };
  }, [pickerMode, onPickPosition]);

  // Sync markers & selected position
  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    if (selectedPosition) {
      L.circleMarker(selectedPosition, {
        radius: 10,
        color: '#143D30',
        weight: 3,
        fillColor: '#2D6A4F',
        fillOpacity: 0.85,
      })
        .bindPopup(
          `<strong>Titik Lokasi</strong><br/>${selectedPosition[0].toFixed(
            4
          )}, ${selectedPosition[1].toFixed(4)}`
        )
        .addTo(group);

      map.setView(selectedPosition, Math.max(map.getZoom(), 9));
    }

    markers.forEach((m) => {
      const color = (m.status && STATUS_COLOR[m.status]) || '#1B4D3E';
      const circle = L.circleMarker([m.lat, m.lng], {
        radius: 9,
        color: '#FFFFFF',
        weight: 2,
        fillColor: color,
        fillOpacity: 0.92,
      });

      const popupContent = document.createElement('div');
      popupContent.className = 'text-xs space-y-1 min-w-[160px]';
      popupContent.innerHTML = `
        <div class="font-bold text-[#17261E]">${m.title}</div>
        ${m.subtitle ? `<div class="text-[#5A7265]">${m.subtitle}</div>` : ''}
        ${
          m.status
            ? `<div class="font-semibold" style="color:${color}">Status: ${m.status}</div>`
            : ''
        }
      `;
      if (onMarkerClick) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = 'Buka Detail & Verifikasi →';
        btn.className =
          'mt-1.5 text-xs font-semibold text-[#1B4D3E] underline cursor-pointer block';
        btn.onclick = () => onMarkerClick(m.id);
        popupContent.appendChild(btn);
      }

      circle.bindPopup(popupContent).addTo(group);
    });
  }, [selectedPosition, markers, onMarkerClick]);

  return (
    <div
      ref={containerRef}
      className={`w-full ${heightClass} rounded-xl border border-[#D4E0D7] bg-[#E8EFE9] overflow-hidden`}
    />
  );
};
