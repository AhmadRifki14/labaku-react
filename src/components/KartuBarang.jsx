export default function KartuBarang({ barang, onPilihBarang }) {
  const labelSingkat =
    barang.nama === "ESP32 DevKit V1 + Kabel Jumper"
      ? "[ Foto ESP32 DevKit ]"
      : barang.nama === "Crimping Tool & LAN Tester"
      ? "[ Foto Crimping Tool ]"
      : barang.nama === "Modul Praktikum Basis Data & Jaringan"
      ? "[ Foto Modul Praktikum ]"
      : `[ Foto ${barang.nama} ]`;

  return (
    <article
      className="kartu"
      tabIndex={0}
      role="button"
      aria-label={`Lihat detail ${barang.nama}`}
      onClick={() => onPilihBarang(barang)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onPilihBarang(barang);
        }
      }}
    >
      <div className="kartu-gambar">{labelSingkat}</div>

      <div className="baris-lencana">
        <span className="lencana">{barang.penawaran}</span>
        <span className="lencana">Status: {barang.status}</span>
      </div>

      <h2>{barang.nama}</h2>
      <p className="kartu-meta">Oleh: {barang.pemilik}</p>
      <p className="kartu-meta">Titik temu: {barang.lokasi}</p>
    </article>
  );
}