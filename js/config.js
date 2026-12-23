/**
 * Konfigurasi Linktree KOMSOS RPD
 * Edit file ini untuk mengubah profil, logo, atau daftar tautan tanpa menyentuh HTML/CSS.
 */
window.LINKTREE_CONFIG = {
  profile: {
    name: "KOMSOS RPD",
    verified: true,
    subtitle: "Paroki Ratu Pencinta Damai • Surabaya",
    bio: "Kanal resmi komunikasi sosial, warta paroki, dan publikasi digital umat Paroki RPD Surabaya.",
    // Opsional: isi dengan path gambar logo (contoh: "./assets/logo-komsos.png").
    // Jika kosong (""), otomatis menampilkan emblem SVG KOMSOS RPD.
    avatarUrl: "",
    avatarAlt: "Logo KOMSOS RPD Paroki Ratu Pencinta Damai Surabaya",
    shareTitle: "KOMSOS RPD — Tautan Resmi",
    shareText: "Akses seluruh kanal resmi Warta RPD & KOMSOS Paroki Ratu Pencinta Damai Surabaya."
  },
  links: [
    {
      id: "facebook",
      label: "WARTA RPD",
      platform: "Facebook",
      url: "https://www.facebook.com/warta.rpd",
      icon: "facebook",
      accent: "#1877F2"
    },
    {
      id: "instagram",
      label: "WARTARPD",
      platform: "Instagram",
      url: "https://www.instagram.com/wartarpd/",
      icon: "instagram",
      accent: "#E1306C"
    },
    {
      id: "website",
      label: "Parokirpd.com",
      platform: "Website Resmi",
      url: "https://parokirpd.com",
      icon: "website",
      accent: "#0EA5E9"
    },
    {
      id: "tiktok",
      label: "KOMSOS_RPD",
      platform: "TikTok",
      url: "https://www.tiktok.com/@komsos_rpd",
      icon: "tiktok",
      accent: "#25F4EE"
    },
    {
      id: "youtube",
      label: "KOMSOS_RPD",
      platform: "YouTube",
      url: "https://www.youtube.com/@KomsosRPD",
      icon: "youtube",
      accent: "#FF0000"
    }
  ],
  footer: {
    text: "KOMSOS RPD • Paroki Ratu Pencinta Damai Surabaya"
  }
};
