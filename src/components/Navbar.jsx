export default function Navbar({ halamanAktif, onPindahHalaman, totalBooking }) {
  return (
    <header className="header-utama">
      <div className="kontainer header-isi">
        <a
          href="#katalog"
          className="merek"
          onClick={(e) => {
            e.preventDefault();
            onPindahHalaman("katalog");
          }}
        >
          <span className="merek-judul">LABAKU</span>
          <span className="merek-sub">Lapak Barang Kuliah</span>
        </a>

        <nav className="nav-utama" aria-label="Menu utama">
          <ul>
            <li>
              <a
                href="#katalog"
                className={halamanAktif === "katalog" ? "tautan-nav aktif" : "tautan-nav"}
                onClick={(e) => {
                  e.preventDefault();
                  onPindahHalaman("katalog");
                }}
              >
                Katalog
              </a>
            </li>
            <li>
              <a
                href="#aktivitas"
                className={halamanAktif === "aktivitas" ? "tautan-nav aktif" : "tautan-nav"}
                onClick={(e) => {
                  e.preventDefault();
                  onPindahHalaman("aktivitas");
                }}
              >
                Aktivitas Saya ({totalBooking})
              </a>
            </li>
            <li>
              <button
                type="button"
                className="tombol-gelap"
                onClick={() => onPindahHalaman("unggah")}
              >
                + Oper Barang
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}