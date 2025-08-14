export default function Home() {
  return (
    <main>
      <div className="container">
        {/* Header */}
        <header className="header">
          <img
            src="/profile.jpg"
            alt="Foto Profil"
            className="profile-img"
          />
          <h1 className="name">Nabil Syafiq Hidayat</h1>
          <p className="job-title">Web Developer | UI/UX Designer</p>
        </header>

        {/* Tentang Saya */}
        <section>
          <h2 className="section-title">Tentang Saya</h2>
          <p>
            Saya adalah seorang developer yang bersemangat dalam membangun aplikasi web modern
            dan desain antarmuka yang menarik.
          </p>
        </section>

        {/* Pengalaman Kerja */}
        <section>
          <h2 className="section-title">Pengalaman Kerja</h2>
          <ul>
            <li>Membuat desain di Figma</li>
            <li>Membuat web Sarpras</li>
          </ul>
        </section>

        {/* Skill */}
        <section>
          <h2 className="section-title">Skill</h2>
          <ul>
            <li>UI/UX Design</li>
            <li>Figma</li>
          </ul>
        </section>

        {/* Asal Sekolah */}
        <section>
          <h2 className="section-title">Asal Sekolah</h2>
          <p>SMK Taruna Bhakti</p>
        </section>

        {/* Bahasa */}
        <section>
          <h2 className="section-title">Bahasa</h2>
          <ul>
            <li>Indonesia </li>
          </ul>
        </section>

        {/* Kontak */}
        <section>
          <h2 className="section-title">Kontak</h2>
          <p>Gmail: Syafiqn@gmail.com</p>
          <p></p>
        </section>
      </div>
    </main>
  );
}
