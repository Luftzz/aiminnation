"use client";

import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Gamepad2,
  Heart,
  Menu,
  Moon,
  Sun,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { formatPrice, products, type Product } from "@/lib/catalog";

const SERVER_ADDRESS = "play.aiminnation.id";

type OrderResult = {
  orderId: string;
  status: string;
  message: string;
};

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [username, setUsername] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [order, setOrder] = useState<OrderResult | null>(null);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightMode, setLightMode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("reveal-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -35px 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("reveal-ready");
    };
  }, []);

  async function copyServerAddress() {
    try {
      await navigator.clipboard.writeText(SERVER_ADDRESS);
      setCopied(true);
      setCopyError("");
      window.setTimeout(() => setCopied(false), 1800);
    } catch (copyFailure) {
      console.error("Gagal menyalin alamat server:", copyFailure);
      setCopyError("Salin alamat gagal. Alamat: " + SERVER_ADDRESS);
    }
  }

  function openOrder(product: Product) {
    setSelectedProduct(product);
    setOrder(null);
    setError("");
    setUsername("");
  }

  async function submitOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedProduct || isSubmitting) return;

    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: selectedProduct.id,
          username: username.trim(),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error ?? "Pesanan gagal dibuat.");
      }

      setOrder(result as OrderResult);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Terjadi kesalahan. Coba lagi.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main id="top" className={`app-shell${lightMode ? " theme-light" : ""}`}>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#" aria-label="Aiminnation home">
            <span className="brand-mark"><Gamepad2 size={21} strokeWidth={2.5} /></span>
            <span>AIMINNATION<span className="brand-period">.</span></span>
          </a>
          <nav className="main-nav">
            <a href="#rank">Toko rank</a>
            <a href="#cara-kerja">Cara kerja</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="header-actions">
            <button
              className="theme-toggle"
              aria-label={lightMode ? "Gunakan mode gelap" : "Gunakan mode terang"}
              onClick={() => setLightMode(!lightMode)}
            >
              {lightMode ? <Moon size={19} /> : <Sun size={19} />}
            </button>
            <button
              className="server-copy-button"
              aria-label={copied ? "IP server tersalin" : `Salin IP server ${SERVER_ADDRESS}`}
              onClick={copyServerAddress}
            >
              <Copy size={15} />
              <span>{copied ? "IP tersalin" : SERVER_ADDRESS}</span>
              <span className="server-label"><i /> STORE</span>
            </button>
          <button
            className="mobile-menu-button"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          </div>
          {menuOpen && (
            <nav className="mobile-nav">
              <a href="#rank" onClick={() => setMenuOpen(false)}>Pilih rank</a>
              <a href="#cara-kerja" onClick={() => setMenuOpen(false)}>Cara kerja</a>
              <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
            </nav>
          )}
        </div>
      </header>

      <section className="hero">
        <video className="hero-video" autoPlay muted loop playsInline aria-hidden="true">
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-scene" aria-hidden="true" />
        <div className="hero-content">
          <div className="eyebrow"><span className="live-dot" /> MINECRAFT COMMUNITY STORE</div>
          <h1>AIMINNATION<br /><span>STORE</span></h1>
          <p className="hero-copy">
            Satu tempat untuk upgrade petualanganmu. Pilih rank favorit dan
            bersiap menjelajahi dunia baru.
          </p>
          <button className="hero-server-pill" onClick={copyServerAddress}>
            <span className="server-pill-icon"><Gamepad2 size={17} /></span>
            <span className="server-pill-name">{SERVER_ADDRESS}<small>CONTOH ALAMAT SERVER</small></span>
            <span className="server-pill-status">{copied ? "TERSALIN" : <><i /> SALIN IP</>}</span>
          </button>
          <div className="hero-actions">
            <a className="button button-primary" href="#rank">
              Pilih rank <ArrowRight size={17} />
            </a>
            <a className="text-link" href="#cara-kerja">
              Cara kerja <ArrowDown size={15} />
            </a>
          </div>
          <div className="hero-proof">
            <div className="proof-icon"><ShieldCheck size={17} /></div>
            <div><strong>Rank permanen</strong><small>untuk akun pilihanmu</small></div>
            <span className="proof-divider" />
            <div className="rating"><span>03 RANK</span><small>pilih sesuai playstyle</small></div>
          </div>
        </div>
      </section>
      {copyError && <p className="copy-error" role="status">{copyError}</p>}

      <section className="trust-strip" aria-label="Keunggulan Aiminnation" data-reveal>
        <div><ShieldCheck size={18} /><span>Username tervalidasi</span></div>
        <span className="trust-separator" />
        <div><Zap size={18} /><span>Harga dicek di server</span></div>
        <span className="trust-separator" />
        <div><Heart size={17} /><span>Dibuat untuk pemain</span></div>
      </section>

      <section className="ranks-section section-wrap" id="rank">
        <div className="section-heading" data-reveal>
          <div>
            <span className="section-kicker">TEMUKAN RANK-MU</span>
            <h2>Pilih cara mainmu.</h2>
          </div>
          <p>Harga dan benefit ini contoh yang bisa disesuaikan. Pilih rank untuk petualanganmu.</p>
        </div>
        <div className="rank-grid">
          {products.map((product, index) => (
            <article
              className={`rank-card ${product.color}`}
              data-reveal
              key={product.id}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className={`rank-visual rank-visual-${product.id}`}
                role="img"
                aria-label={`Ilustrasi dunia ${product.name}`}
              >
                <div className="rank-card-top">
                  <span className="rank-badge">{product.badge}</span>
                  <span className={`rank-number rank-number-${index + 1}`}>0{index + 1}</span>
                </div>
              </div>
              <div className={`rank-emblem emblem-${product.color}`}>
                <span className="emblem-cube"><i /><i /><i /></span>
                <span className="emblem-spark">✦</span>
              </div>
              <h3>{product.name}</h3>
              <p className="rank-subtitle">{product.subtitle}</p>
              <div className="price-line">
                <strong>{formatPrice(product.price)}</strong><span> / selamanya</span>
              </div>
              <div className="card-rule" />
              <ul className="feature-list">
                {product.features.map((feature) => (
                  <li key={feature}><span className="check-icon"><Check size={13} /></span>{feature}</li>
                ))}
              </ul>
              <button className="button rank-button" onClick={() => openOrder(product)}>
                Pilih {product.name} <ArrowRight size={16} />
              </button>
            </article>
          ))}
        </div>
        <p className="rank-note">Harga dan benefit adalah contoh. Aktivasi rank menunggu verifikasi pembayaran dan integrasi server.</p>
      </section>

      <section className="process-section" id="cara-kerja" data-reveal>
        <div className="section-wrap process-wrap">
          <div className="section-heading process-heading">
            <div>
              <span className="section-kicker">GAMPANG BANGET</span>
              <h2>Dari checkout ke<br />dunia game.</h2>
            </div>
            <p>Beberapa langkah sederhana, lalu kamu siap menikmati rank barumu.</p>
          </div>
          <div className="process-flow">
            <div className="flow-card">
              <span className="flow-index">01</span>
              <div className="flow-icon"><Gamepad2 size={22} /></div>
              <h3>Pilih rank</h3><p>Temukan rank yang paling cocok untuk gaya mainmu.</p>
            </div>
            <span className="flow-arrow"><ArrowRight size={18} /></span>
            <div className="flow-card">
              <span className="flow-index">02</span>
              <div className="flow-icon"><ShieldCheck size={22} /></div>
              <h3>Masukkan username</h3><p>Username dikaitkan ke pesanan agar rank diberikan ke akun yang benar.</p>
            </div>
            <span className="flow-arrow"><ArrowRight size={18} /></span>
            <div className="flow-card">
              <span className="flow-index">03</span>
              <div className="flow-icon"><Sparkles size={22} /></div>
              <h3>Rank aktif</h3><p>Setelah pembayaran terverifikasi, rank masuk ke server.</p>
            </div>
          </div>
          <div className="flow-footnote"><span /> Pembayaran dan aktivasi rank perlu dihubungkan ke layanan server.</div>
        </div>
      </section>

      <section className="faq-section section-wrap" id="faq">
        <div className="section-heading faq-heading" data-reveal>
          <div><span className="section-kicker">MASIH PUNYA PERTANYAAN?</span><h2>Kami bantu, kok.</h2></div>
          <p>Yang perlu kamu tahu sebelum pilih rank.</p>
        </div>
        <div className="faq-list" data-reveal>
          <details>
            <summary>Username apa yang harus saya masukkan?<ChevronDown size={18} /></summary>
            <p>Masukkan username Minecraft yang kamu gunakan untuk bermain. Pastikan ejaannya benar supaya rank bisa diberikan ke akun yang tepat.</p>
          </details>
          <details>
            <summary>Berapa lama rank saya aktif?<ChevronDown size={18} /></summary>
            <p>Rank dirancang berlaku selamanya. Aktivasi dilakukan setelah pembayaran berhasil diverifikasi oleh pengelola server.</p>
          </details>
          <details>
            <summary>Apakah saya bisa ganti username setelah checkout?<ChevronDown size={18} /></summary>
            <p>Pesanan terhubung ke username yang kamu masukkan saat checkout. Hubungi admin server sebelum pembayaran jika ada kesalahan.</p>
          </details>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main section-wrap">
          <a className="brand footer-brand" href="#"><span className="brand-mark"><Gamepad2 size={20} strokeWidth={2.5} /></span><span>AIMINNATION<span className="brand-period">.</span></span></a>
          <p>Dibuat untuk petualangan yang lebih seru.</p>
          <a className="footer-top" href="#">Kembali ke atas ↑</a>
        </div>
        <div className="footer-bottom section-wrap"><span>© 2026 Aiminnation Store</span><span>Play fair. Build anything.</span></div>
      </footer>

      <a className="back-to-top" href="#top" aria-label="Kembali ke atas" title="Kembali ke atas">
        ↑
      </a>

      {selectedProduct && (
        <div className="modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedProduct(null);
        }}>
          <section className="order-modal" role="dialog" aria-modal="true" aria-labelledby="order-title">
            <button className="modal-close" aria-label="Tutup" onClick={() => setSelectedProduct(null)}><X size={19} /></button>
            {order ? (
              <div className="order-success">
                <div className="success-icon"><Check size={26} /></div>
                <span className="section-kicker">PESANAN TERCATAT</span>
                <h2 id="order-title">Satu langkah lagi.</h2>
                <p>{order.message} Rank belum aktif sampai pembayaran dan integrasi server dikonfigurasi.</p>
                <div className="order-reference"><span>Nomor pesanan</span><strong>#{order.orderId}</strong></div>
                <button className="button button-primary modal-submit" onClick={() => setSelectedProduct(null)}>Mengerti <ArrowRight size={16} /></button>
              </div>
            ) : (
              <>
                <span className="section-kicker">CHECKOUT RANK</span>
                <h2 id="order-title">Hampir siap, pemain.</h2>
                <p className="modal-intro">Masukkan username Minecraft yang ingin menerima rank.</p>
                <div className="selected-rank"><div><span>RANK DIPILIH</span><strong>{selectedProduct.name}</strong></div><strong>{formatPrice(selectedProduct.price)}</strong></div>
                <form onSubmit={submitOrder}>
                  <label htmlFor="minecraft-username">Username Minecraft</label>
                  <input
                    id="minecraft-username"
                    autoFocus
                    autoComplete="off"
                    maxLength={16}
                    pattern="[A-Za-z0-9_]{3,16}"
                    placeholder="Contoh: SteveCraft"
                    required
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                  />
                  <small>3–16 karakter, huruf, angka, dan underscore.</small>
                  {error && <p className="form-error" role="alert">{error}</p>}
                  <button className="button button-primary modal-submit" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Menyimpan pesanan..." : "Buat pesanan"} <ArrowRight size={16} />
                  </button>
                </form>
                <p className="modal-disclaimer"><ShieldCheck size={15} /> Simpan pesanan perlu database. Pembayaran belum diaktifkan.</p>
              </>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
