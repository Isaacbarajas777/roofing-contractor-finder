import type { ServiceKey } from "./search-copy";

export const SEARCH_EVENT = "rcf:search";

export interface SearchRequest {
  service?: ServiceKey;
  focus?: boolean;
}

/** Ask the hero search to preselect a service and scroll into view. */
export function requestSearch(detail: SearchRequest) {
  window.dispatchEvent(new CustomEvent<SearchRequest>(SEARCH_EVENT, { detail }));
}
