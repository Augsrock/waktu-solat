// Zon JAKIM [kod, nama, lat, lng] — koordinat anggaran, hanya untuk pemadanan terdekat
export const ZONES = [
  ["JHR01", "Pulau Aur dan Pulau Pemanggil", 2.45, 104.5], ["JHR02", "Johor Bahru, Kota Tinggi, Mersing", 1.65, 103.8],
  ["JHR03", "Kluang, Pontian", 2.0, 103.3], ["JHR04", "Batu Pahat, Muar, Segamat, Gemas", 2.2, 102.8],
  ["KDH01", "Kota Setar, Kubang Pasu, Pokok Sena", 6.12, 100.37], ["KDH02", "Kuala Muda, Yan, Pendang", 5.65, 100.5],
  ["KDH03", "Padang Terap, Sik", 6.2, 100.8], ["KDH04", "Baling", 5.67, 100.92], ["KDH05", "Bandar Baharu, Kulim", 5.37, 100.56],
  ["KDH06", "Langkawi", 6.35, 99.8], ["KDH07", "Gunung Jerai", 5.8, 100.43],
  ["KTN01", "Kota Bharu, Bachok, Machang, Pasir Mas, Pasir Puteh, Tanah Merah, Tumpat, Kuala Krai", 6.0, 102.2],
  ["KTN03", "Gua Musang, Jeli", 4.9, 101.96], ["MLK01", "Seluruh Negeri Melaka", 2.2, 102.25],
  ["NGS01", "Tampin, Jempol", 2.7, 102.4], ["NGS02", "Seremban, Jelebu, Kuala Pilah, Port Dickson, Rembau", 2.72, 101.94],
  ["PHG01", "Pulau Tioman", 2.8, 104.17], ["PHG02", "Kuantan, Pekan, Rompin, Muadzam Shah", 3.6, 103.4],
  ["PHG03", "Jerantut, Temerloh, Maran, Bera, Chenor, Jengka", 3.5, 102.4], ["PHG04", "Bentong, Lipis, Raub", 3.9, 101.9],
  ["PHG05", "Genting Sempah, Janda Baik, Bukit Tinggi", 3.37, 101.78], ["PHG06", "Cameron Highlands, Genting Highlands, Bukit Fraser", 4.47, 101.38],
  ["PLS01", "Kangar, Padang Besar, Arau", 6.45, 100.2], ["PNG01", "Seluruh Negeri Pulau Pinang", 5.4, 100.3],
  ["PRK01", "Tapah, Slim River, Tanjung Malim", 4.2, 101.3], ["PRK02", "Kuala Kangsar, Ipoh, Batu Gajah, Kampar", 4.6, 101.1],
  ["PRK03", "Lenggong, Pengkalan Hulu, Grik", 5.4, 101.1], ["PRK04", "Temengor, Belum", 5.5, 101.5],
  ["PRK05", "Teluk Intan, Bagan Datuk, Hutan Melintang, Manjung", 4.0, 100.9], ["PRK06", "Selama, Taiping, Bagan Serai, Parit Buntar", 5.0, 100.6],
  ["PRK07", "Bukit Larut", 4.85, 100.8],
  ["SBH01", "Sandakan, Bukit Garam, Semawang, Temanggong, Tambisan", 5.8, 118.1], ["SBH02", "Beluran, Telupid, Pinangah, Terusan, Kuamut", 5.6, 117.0],
  ["SBH03", "Lahad Datu, Kunak, Semporna, Silabukan", 4.9, 118.6], ["SBH04", "Tawau, Balong, Merotai, Kalabakan", 4.25, 117.9],
  ["SBH05", "Kudat, Kota Marudu, Pitas, Pulau Banggi", 6.7, 116.8], ["SBH06", "Gunung Kinabalu", 6.07, 116.55],
  ["SBH07", "Kota Kinabalu, Ranau, Kota Belud, Tuaran, Penampang, Papar", 5.98, 116.07],
  ["SBH08", "Pensiangan, Keningau, Tambunan, Nabawan", 5.34, 116.16], ["SBH09", "Beaufort, Kuala Penyu, Sipitang, Tenom, Membakut", 5.0, 115.7],
  ["SGR01", "Gombak, Petaling, Sepang, Hulu Langat, Hulu Selangor, Rawang, Shah Alam", 3.12, 101.62],
  ["SGR02", "Kuala Selangor, Sabak Bernam", 3.5, 101.2], ["SGR03", "Klang, Kuala Langat", 2.95, 101.4],
  ["SWK01", "Limbang, Lawas, Sundar, Trusan", 4.75, 115.0], ["SWK02", "Miri, Niah, Bekenu, Sibuti, Marudi", 4.4, 114.0],
  ["SWK03", "Pandan, Belaga, Suai, Tatau, Sebauh, Bintulu", 3.2, 113.0], ["SWK04", "Sibu, Mukah, Dalat, Song, Igan, Oya, Balingian, Kanowit, Kapit", 2.3, 112.0],
  ["SWK05", "Sarikei, Matu, Julau, Rajang, Daro, Bintangor, Belawai", 2.1, 111.5],
  ["SWK06", "Lubok Antu, Sri Aman, Roban, Debak, Kabong, Lingga, Engkelili, Betong, Spaoh, Pusa, Saratok", 1.5, 111.5],
  ["SWK07", "Serian, Simunjan, Samarahan, Sebuyau, Meludam", 1.4, 110.8], ["SWK08", "Kuching, Bau, Lundu, Sematan", 1.55, 110.3],
  ["SWK09", "Zon Khas (Sampadi)", 1.7, 109.8],
  ["TRG01", "Kuala Terengganu, Marang, Kuala Nerus", 5.3, 103.1], ["TRG02", "Besut, Setiu", 5.6, 102.7],
  ["TRG03", "Hulu Terengganu", 5.0, 102.9], ["TRG04", "Dungun, Kemaman", 4.5, 103.3],
  ["WLY01", "Kuala Lumpur, Putrajaya", 3.14, 101.69], ["WLY02", "Labuan", 5.28, 115.24],
];

const STATE_ZONE = {
  melaka: "MLK01", malacca: "MLK01", "pulau pinang": "PNG01", penang: "PNG01", perlis: "PLS01",
  "kuala lumpur": "WLY01", putrajaya: "WLY01", labuan: "WLY02",
};

function dist(a, b, c, d) {
  const x = a - c, y = (b - d) * Math.cos((a * Math.PI) / 180);
  return Math.hypot(x, y);
}
function nearestZone(lat, lng, subset = ZONES) {
  return subset.map((z) => [z, dist(lat, lng, z[2], z[3])]).sort((a, b) => a[1] - b[1])[0][0];
}
function zoneFromAddress(addr, lat, lng) {
  const vals = Object.values(addr || {}).map((v) => String(v).toLowerCase());
  for (const v of vals) for (const k in STATE_ZONE) if (v.includes(k)) return ZONES.find((z) => z[0] === STATE_ZONE[k]);
  const hits = ZONES.filter((z) =>
    z[1].toLowerCase().split(/,| dan /).map((s) => s.trim()).filter((t) => t.length > 3)
      .some((t) => vals.some((v) => v === t || v.includes(t) || (v.length > 4 && t.includes(v))))
  );
  return hits.length ? nearestZone(lat, lng, hits) : nearestZone(lat, lng);
}

/** Kesan lokasi GPS -> zon JAKIM. Mengembalikan { zone, name, place } atau melempar Error. */
export function detectZone() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error("Pelayar tidak menyokong GPS"));
    navigator.geolocation.getCurrentPosition(
      async ({ coords: { latitude: lat, longitude: lng } }) => {
        let z, place = "";
        try {
          const r = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1&zoom=12&accept-language=ms&lat=${lat}&lon=${lng}`
          );
          const j = await r.json();
          place = j.display_name ? j.display_name.split(",").slice(0, 2).join(",") : "";
          z = zoneFromAddress(j.address, lat, lng);
        } catch {
          z = nearestZone(lat, lng);
        }
        resolve({ zone: z[0], name: z[1], place });
      },
      (err) => reject(new Error(err.message)),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 }
    );
  });
}
