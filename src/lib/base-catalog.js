import { programData, themesData } from "../data.js";

const RAW_BASE =
  "https://raw.githubusercontent.com/linuxthemes/base/refs/heads/base";
const listCache = new Map();

async function fetchList(name) {
  if (!listCache.has(name)) {
    listCache.set(
      name,
      (async () => {
        const response = await fetch(`${RAW_BASE}/${name}`);
        if (response.status === 404) {
          return null;
        }
        if (!response.ok) {
          throw new Error(
            `Unable to fetch ${name} list from linuxthemes/base (${response.status})`,
          );
        }
        const text = await response.text();
        return text
          .split(/\r?\n/)
          .map((line) => line.trim())
          .filter((line) => line && !line.startsWith("#"));
      })(),
    );
  }
  return listCache.get(name);
}

function selectById(ids, entries, label) {
  const byId = new Map(entries.map((entry) => [entry.id, entry]));
  const missing = ids.filter((id) => !byId.has(id));
  if (missing.length) {
    throw new Error(`Missing ${label} metadata for: ${missing.join(", ")}`);
  }
  return ids.map((id) => byId.get(id));
}

export async function getSupportedPrograms() {
  const ids =
    (await fetchList("programs")) ?? programData.map((entry) => entry.id);
  return selectById(ids, programData, "program");
}

export async function getSupportedThemes() {
  const ids = (await fetchList("themes")) ?? themesData.map((entry) => entry.id);
  return selectById(ids, themesData, "theme");
}
