import { existsSync } from "node:fs";
import { join } from "node:path";

/** Dicek saat build: aset baru di public/images muncul setelah deploy ulang. */
export const hasImage = (file: string) =>
  existsSync(join(process.cwd(), "public", "images", file));
