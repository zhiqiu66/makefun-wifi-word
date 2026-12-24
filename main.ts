// One word for the Wi-Fi speed, plus a short note, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "fs";
const line = "Geological. Packets drift like continents: technically moving.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
