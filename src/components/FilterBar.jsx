const KATEGORI = [
  "Semua",
  "Perangkat Keras & IoT",
  "Perangkat Keras & Jaringan",
  "Modul & Catatan",
  "Perlengkapan Kos",
];

export default function FilterBar({
  kataKunci,
  onUbahKataKunci,
  kategoriAktif,
  onPilihKategori,
}) {
  return (
    <section aria-label="Pencarian dan filter kategori">
      <form
        className="bar-cari"
        role="search"
        onSubmit={(e) => e.preventDefault()}
      >
        <label htmlFor="input-cari" className="sr-only">
          Cari perlengkapan kuliah
        </label>
        <input
          id="input-cari"
          type="search"
          value={kataKunci}
          onChange={(e) => onUbahKataKunci(e.target.value)}
          placeholder="Cari ESP32, crimping tool, modul praktikum..."
        />
        <button type="submit" className="tombol-cari">
          Cari
        </button>
      </form>

      <div className="grup-kategori" role="group" aria-label="Filter kategori barang">
        {KATEGORI.map((kat) => (
          <button
            key={kat}
            type="button"
            className={kategoriAktif === kat ? "chip aktif" : "chip"}
            onClick={() => onPilihKategori(kat)}
          >
            {kat}
          </button>
        ))}
      </div>
    </section>
  );
}