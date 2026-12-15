import { useObservedMapViewState } from '@mapconductor/js-sdk-vue/internal';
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
 * `reactive()` (a deep proxy would wrap the map controller it holds).
 * `state.cameraPosition`, `state.mapDesignType` and `state.uiSettings` are
 * reactive reads all the same: a template that reads one follows the map.
 */
export function useMapLibreViewState(params: MapLibreViewStateParams = {}): MapLibreViewStateInterface {
  return useObservedMapViewState(new MapLibreViewState(params));
}
