import { FUEL_COLUMNS } from "../../lib/fuelBuses";

// The workbook places hybrids between the coaches and the 6700s.
const BASE_ORDER = FUEL_COLUMNS.flat().flatMap(bus => bus === "6701"
  ? [...Array.from({ length: 10 }, (_, i) => String(25538 + i)), bus]
  : [bus]);
const baseSet = new Set(BASE_ORDER);

export function buildFuelCopyColumns(busNumbers: string[]) {
  const laneSet = new Set(busNumbers);
  const list = [
    ...BASE_ORDER.filter((bus) => laneSet.has(bus)),
    ...busNumbers.filter((bus) => !baseSet.has(bus)),
  ];
  const rows = Math.max(35, Math.ceil((list.length + 1) / 4));
  const columns: (string | null)[][] = [[], [], [], []];
  list.forEach((bus, index) => { columns[Math.floor(index / rows)][index % rows] = bus; });
  for (const column of columns) while (column.length < rows) column.push(null);
  return { columns, rows, total: list.length };
}
