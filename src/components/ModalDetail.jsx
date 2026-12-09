export default function ModalDetail({ barang, onTutup, onBooking }) {
  if (!barang) return null;

  const sudahDibooking = barang.status === "Dibooking";

  return (
    <div className="latar-modal" role="dialog" aria-modal="true" aria-labelledby="judul-modal">
      <div className="kotak-modal">
        <button type="button" className="tombol-tutup" onClick={onTutup}>
          ← Kembali ke Katalog
        </button>

        <div className="baris-lencana">
          <span className="lencana">{barang.penawaran}</span>
          <span className="lencana">Status: {barang.status}</span>
        </div>

        <h2 id="judul-modal">{barang.nama}</h2>
        <p className="meta-modal">
          <strong>Pemilik:</strong> {barang.pemilik} · <strong>Titik temu:</strong> {barang.lokasi}
        </p>
        <p className="deskripsi-modal">{barang.deskripsi}</p>

        <div className="aksi-modal">
          <button
            type="button"
            className="tombol-gelap"
            disabled={sudahDibooking}
            onClick={() => onBooking(barang.id)}
          >
            {sudahDibooking ? "Sudah Dibooking" : "Booking & Hubungi Pemilik"}
          </button>
        </div>
      </div>
    </div>
  );
}