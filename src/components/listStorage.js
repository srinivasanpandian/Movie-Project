export const LIST_STORAGE_KEY = 'moviestream_my_list_v1';

export function readMyList() {
  try {
    const raw = localStorage.getItem(LIST_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function writeMyList(items) {
  try {
    localStorage.setItem(LIST_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
}

export function addToMyList(item) {
  const list = readMyList();
  const exists = list.some((x) => x.mediaType === item.mediaType && x.id === item.id);
  if (!exists) {
    list.push(item);
    writeMyList(list);
  }
  return list;
}

export function removeFromMyList(mediaType, id) {
  const list = readMyList();
  const next = list.filter((x) => !(x.mediaType === mediaType && x.id === id));
  writeMyList(next);
  return next;
}

export function isInMyList(mediaType, id) {
  const list = readMyList();
  return list.some((x) => x.mediaType === mediaType && x.id === id);
}
