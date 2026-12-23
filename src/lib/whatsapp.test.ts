import assert from "node:assert/strict";
import test from "node:test";
import { buildOrderMessage, whatsappUrl } from "./whatsapp.ts";

test("pesan melewati kolom kosong dan mempertahankan isi yang diisi", () => {
  const empty = { packageLabel: "Paket Custom", name: " ", city: "", note: "" };
  assert.equal(
    buildOrderMessage("Aceh Creative", empty),
    "Halo Aceh Creative, saya mau order / konsultasi.\n\nPaket: Paket Custom",
  );
  assert.match(
    buildOrderMessage("Aceh Creative", {
      ...empty,
      name: "Kopi & Co",
      city: "Takengon",
      note: "menu",
    }),
    /Nama \/ usaha: Kopi & Co\nLokasi: Takengon\nCatatan: menu$/,
  );
});

test("URL hanya dibuat untuk nomor internasional, teks di-encode", () => {
  assert.equal(whatsappUrl("[NOMOR_WA_KAMU]", "x"), null);
  assert.equal(whatsappUrl("081234567890", "x"), null);
  assert.equal(
    whatsappUrl("6281234567890", "a & b\nc"),
    "https://wa.me/6281234567890?text=a%20%26%20b%0Ac",
  );
});
