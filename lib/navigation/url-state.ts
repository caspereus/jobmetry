export function replaceUrlSearchParams(
  pathname: string,
  searchParams: URLSearchParams,
) {
  const queryString = searchParams.toString();
  const href = queryString ? `${pathname}?${queryString}` : pathname;
  window.history.replaceState(window.history.state, "", href);
}
