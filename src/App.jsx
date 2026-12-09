import { useState } from "react";
import { BARANG_AWAL } from "./data/barangAwal";
import Navbar from "./components/Navbar";
import FilterBar from "./components/FilterBar";
import KartuBarang from "./components/KartuBarang";
import "./App.css";

export default function App() {
  const [daftarBarang, setDaftarBarang] = useState(BARANG_AWAL.slice(0, 3));
  const [halamanAktif, setHalamanAktif] = useState("katalog");
  const [kataKunci, setKataKunci] = useState("");
  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  const [barangDipilih, setBarangDipilih] = useState(null);
  const [tabAktivitas, setTabAktivitas] = useState("dibooking");

  // State formulir Oper Barang
  const [namaBaru, setNamaBaru] = useState("");
  const [kategoriBaru, setKategoriBaru] = useState("");
  const [penawaranBaru, setPenawaranBaru] = useState("HIBAH / GRATIS");
  const [kondisiBaru, setKondisiBaru] = useState("");
  const [lokasiBaru, setLokasiBaru] = useState("");

  const barangTersaring = daftarBarang.filter((item) => {
    const cocokKategori =
      kategoriAktif === "Semua" || item.kategori === kategoriAktif;
    const cocokCari = item.nama
      .toLowerCase()
      .includes(kataKunci.trim().toLowerCase());
    return cocokKategori && cocokCari;
  });

  const daftarDibooking = daftarBarang.filter(
    (item) => item.status === "Dibooking"
  );

  function bukaDetail(barang) {
    setBarangDipilih(barang);
    setHalamanAktif("detail");
  }

  function handleBooking(idBarang) {
    setDaftarBarang((prev) =>
      prev.map((item) =>
        item.id === idBarang ? { ...item, status: "Dibooking" } : item
      )
    );
    setBarangDipilih((prev) =>
      prev && prev.id === idBarang ? { ...prev, status: "Dibooking" } : prev
    );
  }

  function handleTerbitkan(e) {
    e.preventDefault();
    if (!namaBaru.trim() || !kategoriBaru || !kondisiBaru.trim() || !lokasiBaru.trim()) {
      return;
    }

    const itemBaru = {
      id: Date.now(),
      nama: namaBaru.trim(),
      kategori: kategoriBaru,
      penawaran: penawaranBaru,
      status: "Tersedia",
      pemilik: "Mahasiswa TI (Saya)",
      lokasi: lokasiBaru.trim(),
      deskripsi: kondisiBaru.trim(),
      dioperSaya: true,
    };

    setDaftarBarang((prev) => [itemBaru, ...prev]);
    setNamaBaru("");
    setKategoriBaru("");
    setKondisiBaru("");
    setLokasiBaru("");
    setHalamanAktif("katalog");
  }

  return (
    <>
      <Navbar
        halamanAktif={halamanAktif}
        onPindahHalaman={setHalamanAktif}
        totalBooking={daftarDibooking.length}
      />

      <main className="kontainer konten-utama">
        {halamanAktif === "katalog" && (
          <section aria-labelledby="judul-katalog">
            <div className="kepala-bagian">
              <h1 id="judul-katalog">
                Oper &amp; Cari Perlengkapan Kuliah Antar Mahasiswa
              </h1>
              <p className="subjudul">
                Solusi berbagi perangkat praktikum IoT, aksesoris jaringan, modul,
                dan perlengkapan kos di lingkungan kampus.
              </p>
            </div>

            <FilterBar
              kataKunci={kataKunci}
              onUbahKataKunci={setKataKunci}
              kategoriAktif={kategoriAktif}
              onPilihKategori={setKategoriAktif}
            />

            <div className="daftar">
              {barangTersaring.map((item) => (
                <KartuBarang
                  key={item.id}
                  barang={item}
                  onPilihBarang={bukaDetail}
                />
              ))}
            </div>
          </section>
        )}

        {halamanAktif === "detail" && barangDipilih && (
          <section aria-labelledby="detail-nama">
            <button
              type="button"
              className="tombol-kembali"
              onClick={() => setHalamanAktif("katalog")}
            >
              ← Kembali ke Katalog
            </button>

            <div className="tata-detail">
              <div className="kotak-foto-besar">
                [ Foto Besar: {barangDipilih.nama} ]
              </div>

              <div className="info-detail">
                <div className="baris-lencana">
                  <span className="lencana">{barangDipilih.penawaran}</span>
                  <span className="lencana">Status: {barangDipilih.status}</span>
                </div>

                <h1 id="detail-nama">{barangDipilih.nama}</h1>

                <div className="kotak-meta-pemilik">
                  <p>Pemilik: {barangDipilih.pemilik} · (Terverifikasi)</p>
                  <p>Titik Temu Disarankan: {barangDipilih.lokasi}</p>
                </div>

                <div className="deskripsi-detail">
                  <h2>Deskripsi &amp; Kelengkapan:</h2>
                  <p>{barangDipilih.deskripsi}</p>
                </div>

                <button
                  type="button"
                  className="tombol-gelap tombol-penuh"
                  disabled={barangDipilih.status === "Dibooking"}
                  onClick={() => handleBooking(barangDipilih.id)}
                >
                  {barangDipilih.status === "Dibooking"
                    ? "Barang Sudah Dibooking"
                    : "Booking & Hubungi Pemilik"}
                </button>
              </div>
            </div>
          </section>
        )}

        {halamanAktif === "unggah" && (
          <section aria-labelledby="judul-unggah">
            <div className="kepala-bagian">
              <h1 id="judul-unggah">Oper / Hibahkan Barang Kuliah</h1>
              <p className="subjudul">
                Isi detail perlengkapan yang sudah tidak terpakai agar bermanfaat
                bagi mahasiswa lain.
              </p>
            </div>

            <form className="panel-form" onSubmit={handleTerbitkan}>
              <div className="kolom">
                <label htmlFor="unggah-nama">Nama Barang</label>
                <input
                  id="unggah-nama"
                  type="text"
                  required
                  value={namaBaru}
                  onChange={(e) => setNamaBaru(e.target.value)}
                  placeholder="Contoh: Kabel LAN Cat6 5 Meter + RJ45"
                />
              </div>

              <div className="baris-dua-kolom">
                <div className="kolom">
                  <label htmlFor="unggah-kategori">Kategori Barang</label>
                  <select
                    id="unggah-kategori"
                    required
                    value={kategoriBaru}
                    onChange={(e) => setKategoriBaru(e.target.value)}
                  >
                    <option value="">
                      Pilih kategori (IoT / Jaringan / Modul / Kos)
                    </option>
                    <option value="Perangkat Keras & IoT">
                      Perangkat Keras &amp; IoT
                    </option>
                    <option value="Perangkat Keras & Jaringan">
                      Perangkat Keras &amp; Jaringan
                    </option>
                    <option value="Modul & Catatan">Modul &amp; Catatan</option>
                    <option value="Perlengkapan Kos">Perlengkapan Kos</option>
                  </select>
                </div>

                <div className="kolom">
                  <label htmlFor="unggah-penawaran">Jenis Penawaran</label>
                  <select
                    id="unggah-penawaran"
                    value={penawaranBaru}
                    onChange={(e) => setPenawaranBaru(e.target.value)}
                  >
                    <option value="HIBAH / GRATIS">
                      Hibah Gratis / Harga Mahasiswa
                    </option>
                    <option value="Rp. 25.000">Rp. 25.000</option>
                    <option value="Rp. 50.000">Rp. 50.000</option>
                  </select>
                </div>
              </div>

              <div className="kolom">
                <label htmlFor="unggah-kondisi">Kondisi &amp; Kelengkapan</label>
                <textarea
                  id="unggah-kondisi"
                  rows="4"
                  required
                  value={kondisiBaru}
                  onChange={(e) => setKondisiBaru(e.target.value)}
                  placeholder="Jelaskan kondisi fisik, kelengkapan komponen, dan semester pemakaian..."
                />
              </div>

              <div className="kolom">
                <label htmlFor="unggah-lokasi">
                  Rekomendasi Titik Temu di Kampus
                </label>
                <input
                  id="unggah-lokasi"
                  type="text"
                  required
                  value={lokasiBaru}
                  onChange={(e) => setLokasiBaru(e.target.value)}
                  placeholder="Contoh: Lobi Utama Kampus / Depan Perpustakaan"
                />
              </div>

              <button type="submit" className="tombol-gelap tombol-penuh">
                Terbitkan ke Katalog
              </button>
            </form>
          </section>
        )}

        {halamanAktif === "aktivitas" && (
          <section aria-labelledby="judul-aktivitas">
            <div className="kepala-bagian">
              <h1 id="judul-aktivitas">Aktivitas &amp; Transaksi Saya</h1>
              <p className="subjudul">
                Pantau barang yang sedang kamu booking dan kelola barang yang kamu
                oper ke mahasiswa lain.
              </p>
            </div>

            <div className="tab-aktivitas">
              <button
                type="button"
                className={
                  tabAktivitas === "dibooking" ? "tombol-tab aktif" : "tombol-tab"
                }
                onClick={() => setTabAktivitas("dibooking")}
              >
                Barang Dibooking ({daftarDibooking.length})
              </button>
              <button
                type="button"
                className={
                  tabAktivitas === "dioper" ? "tombol-tab aktif" : "tombol-tab"
                }
                onClick={() => setTabAktivitas("dioper")}
              >
                Barang Saya Oper (
                {daftarBarang.filter((x) => x.dioperSaya).length})
              </button>
            </div>

            <div className="daftar-transaksi">
              {(tabAktivitas === "dibooking"
                ? daftarDibooking
                : daftarBarang.filter((x) => x.dioperSaya)
              ).map((item) => (
                <article key={item.id} className="kartu-transaksi">
                  <div className="transaksi-kiri">
                    <div className="foto-mini">[ Foto ]</div>
                    <div className="transaksi-info">
                      <span className="badge-transaksi">
                        {item.status === "Dibooking"
                          ? "Menunggu Serah Terima"
                          : "Tersedia di Katalog"}
                      </span>
                      <h2>{item.nama}</h2>
                      <p>
                        Oleh: {item.pemilik} · Titik temu: {item.lokasi}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="footer-utama">
        <div className="kontainer">
          <p>
            © 2026 LABAKU — Lapak Barang Kuliah. Solusi berbagi perlengkapan
            kuliah antar mahasiswa.
          </p>
        </div>
      </footer>
    </>
  );
}