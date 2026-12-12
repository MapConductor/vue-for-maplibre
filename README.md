# @mapconductor/vue-for-maplibre

MapLibre provider for the MapConductor Vue SDK. The map logic is
`@mapconductor/js-for-maplibre`; this package adds `<MapLibreMapView>` /
`<MapLibreMapView2D>` and `useMapLibreViewState()`.

```vue
<script setup lang="ts">
import { createGeoPoint, createMapCameraPosition } from '@mapconductor/js-sdk-core';
import { Marker } from '@mapconductor/js-sdk-vue';
import { MapLibreDesign, MapLibreMapView, useMapLibreViewState } from '@mapconductor/vue-for-maplibre';
import '@mapconductor/vue-for-maplibre/style.css';

const tokyo = createGeoPoint({ latitude: 35.681, longitude: 139.767 });
const state = useMapLibreViewState({
  mapDesignType: MapLibreDesign.OsmBrightJa,
  cameraPosition: createMapCameraPosition({ position: tokyo, zoom: 12 }),
});
</script>

<template>
  <MapLibreMapView :state="state" style="height: 400px" @map-loaded="() => console.log('ready')">
    <Marker :position="tokyo" />
  </MapLibreMapView>
</template>
```

Same props as react-for-maplibre's `MapLibreMapView`, except: `class` / `style`
go on the outer element (no `className` / `containerStyle`), callbacks can be
written as `@map-click`, `@camera-move-end`, ..., and the children are the
default slot. A full example is in `../examples/basic`.
