import { mkdirSync, writeFileSync } from "node:fs";

const entry = "I don't lose socks in the spin. I promote one per load to management. The rest have to live with it.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
