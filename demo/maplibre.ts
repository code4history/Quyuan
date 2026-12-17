/// <reference types="vite/client" />
import 'maplibre-gl/dist/maplibre-gl.css';
import * as maplibregl from 'maplibre-gl';
// maplibre-gl 6 は既定では worker を自分の置き場所から相対 URL で読む。vite の事前バンドル（開発）や
// build（配備）ではその場所に worker が無く、GeoJSON の印が誤りを出さずに描かれない。worker を vite に束ねさせて渡す
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import { Feature, FeatureCollection, Point } from 'geojson';
import result from './quyuan';

interface CustomProperties {
  name: string;
  type: string;
  cho: string;
  images: any[];
  icon: string;
  popup_html: string;
}

maplibregl.setWorkerUrl(maplibreWorkerUrl);

const main = async () => {
  const map = new maplibregl.Map({
    container: 'map',
    style: {
      version: 8,
      sources: {
        osm: {
          type: 'raster',
          tiles: ['https://a.tile.openstreetmap.org/{z}/{x}/{y}.png'],
          tileSize: 256,
          attribution: '&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors',
        },
      },
      layers: [
        {
          id: 'osm',
          type: 'raster',
          source: 'osm',
        },
      ],
    },
    center: [139.53341, 36.23569],
    zoom: 13,
  });

  const data = await result();
  
  // データ構造を単純化
  const simplifiedData: FeatureCollection<Point, CustomProperties> = {
    type: 'FeatureCollection',
    features: data.features.map((feature: any): Feature<Point, CustomProperties> => ({
      type: 'Feature',
      geometry: feature.geometry,
      properties: {
        ...feature.properties,
        icon: feature.result?.icon,
        popup_html: feature.result?.html
      }
    }))
  };

  // 使用されているアイコンのパスを収集
  const iconPaths = new Set<string>();
  simplifiedData.features.forEach((feature) => {
    if (feature.properties.icon) {
      iconPaths.add(feature.properties.icon);
    }
  });

  // 既定の maxWidth（240px）は外し、幅は maplibre.css で画面に収める。
  // MapLibre は Leaflet・OpenLayers の autoPan に当たる動きを持たないので、地点を横の中央へ寄せ、
  // 縦は上に出るポップアップ（閉じるボタンを含む）の上端が画面の上から 12px 以上離れる位置まで下げる
  const POPUP_TOP_MARGIN = 12;
  const POPUP_TIP = 12; // 地点とポップアップの下端の間（吹き出しの先）
  const openPopup = (coordinates: maplibregl.LngLatLike, html: string) => {
    const popup = new maplibregl.Popup({ maxWidth: 'none', anchor: 'bottom' })
      .setLngLat(coordinates)
      .setHTML(html)
      .addTo(map);
    const height = popup.getElement().getBoundingClientRect().height;
    const half = map.getContainer().clientHeight / 2;
    // 地点の画面上の高さ＝中央＋dy。ポップアップの上端（地点−高さ−先）が余白より下になる dy にする
    const dy = Math.min(half - POPUP_TIP, Math.max(0, POPUP_TOP_MARGIN + height + POPUP_TIP - half));
    map.easeTo({ center: coordinates, offset: [0, dy], duration: 250 });
    return popup;
  };

  map.on('load', async () => {
    try {
      // アイコンの読み込み
      for (const iconPath of iconPaths) {
        try {
          const response = await map.loadImage(iconPath);
          if (!map.hasImage(iconPath)) {
            map.addImage(iconPath, response.data);
          }
        } catch (error) {
          console.error(`Failed to load image: ${iconPath}`, error);
        }
      }

      map.addSource('places', {
        type: 'geojson',
        data: simplifiedData,
        generateId: true
      });

      map.addLayer({
        id: 'places',
        type: 'symbol',
        source: 'places',
        layout: {
          'icon-image': ['get', 'icon'],
          'icon-size': ['interpolate', ['linear'], ['zoom'],
            0, 64/256,  // 256はMapLibre GLのデフォルトアイコンサイズ
            22, 64/256
          ],
          'icon-allow-overlap': true,
          'icon-ignore-placement': true
        }
      });

      // マウスイベントハンドラ
      // ポインターカーソル
      map.on('mouseenter', 'places', () => {
        map.getCanvas().style.cursor = 'pointer';
      });

      map.on('mouseleave', 'places', () => {
        map.getCanvas().style.cursor = '';
      });

      // クリックイベントハンドラ
      map.on('click', 'places', (e) => {
        if (!e.features || e.features.length === 0) return;
        
        const coordinates = (e.features[0].geometry as Point).coordinates.slice() as maplibregl.LngLatLike;
        const html = e.features[0].properties.popup_html;

        if (html) openPopup(coordinates, html);
      });
      // 試験（e2e）から n 番目の地点のポップアップを開くための入口。地図の画素を当てずに開ける
      (window as any).quyuanDemo = {
        map,
        openPopup: (i: number) => {
          const feature = simplifiedData.features[i];
          if (feature) openPopup(feature.geometry.coordinates as maplibregl.LngLatLike, feature.properties.popup_html);
        }
      };

    } catch (error) {
      console.error('Error in map initialization:', error);
    }
  });
};

main().catch(error => {
  console.error('Failed to initialize map:', error);
});