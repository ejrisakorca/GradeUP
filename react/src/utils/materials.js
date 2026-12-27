function runRequest(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function openStore(mode) {
  const request = indexedDB.open("gradeup-study-materials", 1);
  request.onupgradeneeded = () => {
    request.result.createObjectStore("materials", { keyPath: "id", autoIncrement: true });
  };

  const database = await runRequest(request);
  return database.transaction("materials", mode).objectStore("materials");
}

export async function getMaterials() {
  const store = await openStore("readonly");
  const materials = await runRequest(store.getAll());
  return materials.sort((a, b) => b.createdAt - a.createdAt);
}

export async function addMaterial(material) {
  const store = await openStore("readwrite");
  return runRequest(store.add(material));
}

export async function deleteMaterial(id) {
  const store = await openStore("readwrite");
  return runRequest(store.delete(id));
}

export function formatSize(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}