export function initializeStorage() {
  if (!localStorage.getItem("esgData")) {
    localStorage.setItem("esgData", JSON.stringify([]));
  }
}

export function getStoredData() {
  return JSON.parse(localStorage.getItem("esgData") || "[]");
}

export function saveData(entry) {
  const current = getStoredData();
  localStorage.setItem("esgData", JSON.stringify([...current, entry]));
}

export function saveMultiple(entries) {
  const current = getStoredData();
  localStorage.setItem("esgData", JSON.stringify([...current, ...entries]));
}
