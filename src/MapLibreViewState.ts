import {
  MapLibreViewState,
  type MapLibreViewStateInterface,
  type MapLibreViewStateParams,
} from '@mapconductor/js-for-maplibre';

/**
 * Creates the view state for a `<MapLibreMapView>`. The Vue counterpart of
 * react-for-maplibre's `useMapLibreViewState`: call it once in `setup()`.
 *
 * The state is a plain object on purpose. Keep it out of `ref()` /
 * `reactive()` (a deep proxy would wrap the map controller it holds); to
 * follow the camera, use `@camera-move-end` or read `state.cameraPosition`
 * in a handler.
 */
export function useMapLibreViewState(params: MapLibreViewStateParams = {}): MapLibreViewStateInterface {
  return new MapLibreViewState(params);
}
