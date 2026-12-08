<p align="center"><img src="assets/branding/app-icon-1024.png" alt="RiffPlayer" width="160"></p>

# RiffPlayer

[English](README.md) | **Türkçe**

Kendi sunucunuzda çalıştırabileceğiniz, web istemcisi ve Android uygulaması bulunan, Subsonic API ile uyumlu bir müzik sunucusu. Kendi müzik arşivinizi RiffPlayer'ın yerleşik web uygulaması, Flutter Android uygulaması veya Subsonic uyumlu istemciler (Amperfy, Symfonium, DSub, Feishin vb.) üzerinden dinleyin.

## Ekran görüntüleri

| | |
|---|---|
| ![Ana sayfa](screenshots/home.png) | ![Albümler](screenshots/albums.png) |
| ![Albüm ayrıntıları](screenshots/album-detail.png) | ![Çalma kuyruğu ve oynatıcı](screenshots/player.png) |

<details>
<summary>Oturum açma</summary>

![Oturum açma](screenshots/login.png)

</details>

## Özellikler

### Sunucu

- **Subsonic / OpenSubsonic API:** Navidrome ve Airsonic ile aynı API'yi kullanır; mevcut Subsonic istemcilerinin çalışması beklenir ([istemci kurulumu](#subsonic-client-setup)).
- **Arşiv indeksleme:** Müzik klasörünüzü tarar, `music-metadata` ile etiketleri okur, sanatçıları, albümleri ve parçaları SQLite veritabanına ekler veya günceller. Yeniden taramada değişmemiş dosyaları atlar.
- **Müzik akışı:** Özgün dosyaları sunar veya ffmpeg ile anlık dönüştürme yapar (MP3, AAC, Opus, OGG, FLAC). Parça içinde ileri geri gitmek için HTTP range isteklerini destekler.
- **Kullanıcıya özel dönüştürme:** Her kullanıcı tercih ettiği biçimi ve en yüksek bit hızını seçebilir (mobil veri kullanımı için faydalı).
- **ReplayGain:** İndeksleme sırasında RG etiketlerini okur; dönüştürmede ffmpeg üzerinden `-af volume=XdB` uygular.
- **Albüm kapakları:** Önce dosyaya gömülü görsel, sonra Cover Art Archive (MusicBrainz yayın MBID'si üzerinden), ardından elle yükleme. Görseller diskte önbelleğe alınır.
- **Eşzamanlı şarkı sözleri:** OpenSubsonic `getLyricsBySongId` önce yanındaki `.lrc` dosyalarını, sonra LRCLIB API'sini kontrol eder; sonuçları veritabanında saklar.
- **Dinleme geçmişi:** İlk günden itibaren çalmaları `play_history` tablosuna kaydeder; son ve sık çalınan parçaları, önerileri ve Wrapped istatistiklerini besler.
- **Scrobbling:** Last.fm (uygun `api_sig` imzalama ile) ve ListenBrainz; kullanıcı isteğine bağlı, doğrulanmış çalmalardan sonra çalışır.
- **JWT kimlik doğrulama:** `POST /api/v1/auth/login` 90 günlük token üretir; `/api/v1` yolları Bearer JWT kabul eder ve Subsonic token desteği de vardır.
- **Ses kalitesi profili:** Örnekleme hızı, bit derinliği, kanal sayısı, codec ve kayıplı/kayıpsız durumunu kaydeder (OpenSubsonic `samplingRate`, `bitDepth`, `channelCount` alanları). Güncellemeden sonraki ilk tarama, bu bilgileri tamamlamak için mevcut dosyaları bir kez yeniden okur.
- **Filtreleme ve sıralama:** `search3`, isteğe bağlı `genre`, `sort` (başlık / eklenme tarihi) ve `quality` (kayıpsız / Hi-Res) parametrelerini, `getAlbumList2` ise `quality` parametresini kabul eder. Standart Subsonic istemcileri bunları yok sayabilir.
- **Çalma listesi kapakları:** Kapak yüklenmemişse ilk dört albümün kapaklarından 2×2 kolaj oluşturur.
- **Parça künyesi:** Besteci, söz yazarı, yapımcı, plak şirketi, ISRC ve diğer bilgileri isteğe bağlı olarak dosya etiketlerinden okur (`GET /api/v1/tracks/:id/credits`).
- **RiffPlayer Connect:** Kullanıcının cihazları birbirini görür, oynatmayı devralabilir ve uzaktan yönetebilir ([ayrıntılar](#riffplayer-connect)). Sunucu tarafından gönderilen olaylar üzerinden bellekte çalışır; veritabanı tablosu kullanmaz, veri sunucunuzdan çıkmaz.

### Web istemcisi

- **React + TypeScript PWA:** Kurulabilir, farklı ekranlara uyumlu; açık, koyu ve sistem teması.
- **Arşivde gezinme:** Albüm ızgarası (en yeni, son çalınan, en çok çalınan, favoriler, A–Z, rastgele), sanatçı dizini, albüm ve sanatçı ayrıntıları.
- **Arama:** Sanatçı, albüm ve parçaları aynı anda bulur.
- **Kuyruk yönetimi:** Parça ekleme, sürükleyerek sıralama (@dnd-kit), silme ve temizleme; sayfa değiştirildiğinde korunur.
- **Oynatıcı:** HTML5 ses, oynat/duraklat, sonraki/önceki parça, ilerleme ve ses düzeyi.
- **Hi-Fi:** Kalite rozeti (Hi-Res / Lossless / biçim), sinyal yolu (kaynak → iletim → oynatma), ReplayGain (kapalı / parça / albüm) ve ön kazanç, boşluksuz oynatma, 0–12 saniye crossfade, 10 bant ekolayzer (sesin sayfayla aynı adresten gelmesi gerekir).
- **Arayüz stilleri:** Standart görünümün yanında iPod Classic (Cover Flow), Winamp ve Windows Vista / Media Player 11.
- **Filtreler:** Tüm parçaları türe, kaliteye (kayıpsız / Hi-Res) ve eklenme tarihine, albümleri kaliteye göre filtreleyin.
- **Parça bilgileri:** Biçim, künye ve sinyal yolu ayrıntıları.
- **Eşzamanlı şarkı sözleri:** Oynatıcı çubuğundan açılan, satır bazında eşzamanlı ve otomatik kayan panel.
- **Favoriler:** Parça, albüm ve sanatçıları favorilere ekleyip çıkarın; ayrı favoriler sayfası.
- **Çalma listeleri:** Oluşturma, yeniden adlandırma, silme, sürükleyerek sıralama ve özel kapak yükleme.
- **Son ve en çok çalınanlar:** `getAlbumList2?type=recent/frequent` üzerinden `play_history` verisine dayanır.
- **Yönetici paneli:** Kullanıcıları, parolaları ve rolleri, müzik arşivlerini ve sunucu ayarlarını yönetin.
- **Kullanıcı ayarları:** Dönüştürme tercihleri, ListenBrainz token'ı ve Last.fm oturum anahtarı.
- **Keşfet / öneriler:** İsteğe bağlı; Last.fm üzerinden benzer sanatçılar veya Ollama ile yerel yapay zekâ. Yalnızca arşivinizdeki parçalar önerilir.
- **Yıl sonu Wrapped:** En çok dinlenen parçalar, sanatçılar, albümler, toplam saat ve aylık dinleme grafiği; isteğe bağlı Ollama özeti.
- **Cihaz seçici:** Hoparlör düğmesiyle diğer cihazları görün, oynatmayı aktarın veya başka cihazı yönetin.
- **Media Session API:** Uyumlu tarayıcılarda kilit ekranı bilgileri ve medya kontrolleri.
- **Workbox service worker:** Çevrimdışı gezinme için kapakları önbelleğe alır.

### Mobil (Flutter, Android)

- **Arka planda oynatma:** Kilit ekranı kontrolleri ve parça atlama kısayolları (`audio_service` ve `just_audio`).
- **Çevrimdışı indirme:** Özgün dosyaları cihazda saklar (Dio + SQLite); mevcutsa yerel dosyadan çalar.
- **Web ile ortak özellikler:** Gezinme, arama, kuyruk, çalma listeleri ve favoriler.
- **Tam ekran oynatıcı:** İlerleme çubuğu, favori ve medya kontrolleri.
- **Sekme bazlı gezinme:** Tüm ekranlarda kalıcı mini oynatıcı.
- **Temalar ve stiller:** Açık, koyu ve sistem teması; iPod Classic (Cover Flow), Winamp ve Windows Vista.
- **Hareketler:** Tam ekran oynatıcıyı aşağı çekerek kapatma, mini oynatıcıyı yukarı kaydırarak açma, parçaları kaydırarak kuyruğa veya favorilere ekleme.
- **Hi-Fi:** Kalite rozeti, sinyal yolu, künye, kayıpsız / Hi-Res filtresi, ReplayGain (kapalı / parça / albüm) ve ön kazanç, boşluksuz oynatma, Android ekolayzeri (bant sayısı cihaza bağlıdır). Crossfade henüz mobilde yoktur.
- **Cihaz seçici:** Bilgisayardaki oynatmayı telefondan veya tersine kontrol edin ya da cihazlar arasında aktarın.

### Altyapı

- **Çok kullanıcılı:** Her kullanıcının dinleme geçmişi, favorileri, çalma listeleri ve scrobbling ayarları ayrıdır; yönetici hepsini yönetir.
- **Docker:** Üç aşamalı derleme (web → sunucu → çalışma ortamı). İlk başlatmadan önce `RIFFPLAYER_ADMIN_PASSWORD` ayarlanabilir. Web uygulaması aynı bağlantı noktasından statik olarak sunulur.
- **SQLite:** Tek dosyalı veritabanı, harici bağımlılık yok, WAL modu ve tüm geçişlerin geçmişi.

## Kurulum

RiffPlayer iki parçadan oluşur: kendi makinenizde çalıştırdığınız **sunucu** (müzik dosyalarınızı ve web uygulamasını sunar) ve ona bağlanan **istemciler**.

### 1. Sunucuyu çalıştırın (Docker)

Bir `docker-compose.yml` dosyası oluşturun:

```yaml
services:
  riffplayer:
    image: ghcr.io/atabayrak460/riffplayer:latest
    ports:
      - "4533:4533"
    # Optional: choose your own admin password. If you leave this out, a random
    # one is generated on first boot and printed once in the log.
    # environment:
    #   RIFFPLAYER_ADMIN_PASSWORD: change-me
    volumes:
      - riffplayer_data:/data          # database + cover-art cache
      - /path/to/your/music:/music:ro  # ← your music folder (read-only is fine)
    restart: unless-stopped

volumes:
  riffplayer_data:
```

Ardından:

```bash
# Pull the newest image first — Docker reuses a locally cached `latest` otherwise
docker compose pull
docker compose up -d

# Find the generated admin password (skip this if you set RIFFPLAYER_ADMIN_PASSWORD):
docker compose logs riffplayer | grep "generated password"
```

**http://localhost:4533** adresini açın ve `admin` kullanıcısıyla giriş yapın. **Admin → Users** bölümünden parolanızı değiştirin, ardından [arşivinizi indeksleyin](#index-your-library). İmaj `amd64` ve `arm64` için derlenmiştir ve dönüştürme için ffmpeg içerir.

> **İnternet üzerinden erişim mi sağlayacaksınız?** HTTPS kullanan bir ters vekil sunucu arkasında çalıştırın. 4533 numaralı bağlantı noktasını doğrudan internete açmayın.

> **Ters vekil sunucu kullanıyor musunuz?** [RiffPlayer Connect](#riffplayer-connect), her cihaz için uzun süre açık kalan bir HTTP yanıtı kullanır. Vekil sunucu akışlı yanıtları tamponlamamalı veya zaman aşımına uğratmamalıdır. [Ters vekil sunucu ayarlarına](#reverse-proxy-settings) bakın.

### 2. İstemciyi edinin

| Platform | Yöntem |
|---|---|
| **Android** | [En son sürümden](https://github.com/atabayrak460/riffplayer/releases/latest) APK dosyasını indirin. Yaklaşık 2017'den beri üretilen çoğu telefon için **`arm64-v8a`**, eski 32 bit cihazlar için `armeabi-v7a`, emülatör ve Chromebook için `x86_64` seçin. Android tarayıcı veya dosya yöneticisinden kurulum izni isteyecektir. Uygulamayı açıp sunucu adresinizi (ör. `http://192.168.1.10:4533`) girin ve oturum açın. |
| **Bilgisayar (Windows, macOS, Linux)** | Sunucu adresini tarayıcıda açın. Uygulama gibi kurmak için Chrome veya Edge adres çubuğundaki kurulum simgesini ya da Safari'de **Share → Add to Dock** seçeneğini kullanın. Henüz ayrı bir yerel masaüstü uygulaması yoktur. |
| **Diğer Subsonic istemcileri** | Sunucu adresinizi girin. [Subsonic istemci kurulumu](#subsonic-client-setup) bölümüne bakın. |

APK dosyaları projenin sürüm anahtarıyla imzalanır; güncellemeler mevcut kurulumun üzerine yüklenebilir. Henüz Play Store veya F-Droid'de bulunmazlar.

### Kaynak koddan derleme

```bash
git clone https://github.com/atabayrak460/riffplayer.git
cd riffplayer
# Edit docker-compose.yml so the /music volume points at your library, then:
docker compose up -d --build
```

Canlı yeniden yükleme ve testler için [Geliştirme](#development) bölümüne bakın.

<a id="index-your-library"></a>

### Arşivinizi indeksleyin

1. Yönetici olarak oturum açın.
2. **Admin → Libraries** bölümüne gidip müzik dizininizi ekleyin (ör. `/music`).
3. **⟳ Scan** düğmesine basın. RiffPlayer dizini tarar, etiketleri okur ve veritabanını doldurur.
4. Albümler sayfasını yenileyin.

Yeniden tarama güvenli ve hızlıdır: değiştirilme zamanı (mtime) aynı olan dosyalar atlanır.

## Yapılandırma

Çalışma zamanı yapılandırması ortam değişkenleriyle yapılır. Diğer ayarlar yönetici panelindedir.

| Değişken | Varsayılan | Açıklama |
|---|---|---|
| `PORT` | `4533` | HTTP bağlantı noktası |
| `HOST` | `0.0.0.0` | Dinleme adresi |
| `DB_PATH` | `./riffplayer.db` | SQLite veritabanı yolu |
| `COVERS_DIR` | `./covers` | Kapak önbelleği dizini |
| `RIFFPLAYER_ADMIN_USER` | `admin` | Otomatik oluşturulan yönetici hesabının kullanıcı adı |
| `RIFFPLAYER_ADMIN_PASSWORD` | _rastgele_ | Yönetici parolası. Belirtilmezse ilk çalıştırmada rastgele üretilir ve sunucu günlüğüne bir kez yazılır (`docker compose logs riffplayer`). |
| `NODE_ENV` | `development` | Docker'da `production` olarak ayarlanır |

<a id="development"></a>

## Geliştirme

### Gereksinimler

- Node.js 22+
- ffmpeg (dönüştürme için; temel gezinmede isteğe bağlı)
- Flutter SDK ≥ 3.22 (yalnızca mobil için)

```bash
# Install all workspace dependencies
npm install

# Start the API server (port 4533, hot-reload)
npm run server

# Start the web dev server (port 5173, proxies /rest and /api to 4533)
npm run web

# Run server tests
npm test --workspace=server

# Type-check server
npm run -w server build

# Type-check web
cd web && npx tsc --noEmit
```

### Proje yapısı

```
/server            Node.js + TypeScript API
  src/
    auth/          JWT, Subsonic token auth, credential crypto
    db/            SQLite init + migration runner
    indexer/       Library scanner (music-metadata)
    recommendations/  Last.fm + Ollama + Wrapped stats
    routes/
      subsonic/    Subsonic / OpenSubsonic endpoints
      api/         Custom REST API (/api/v1)
  migrations/      SQL migration files (run on startup)

/web               React + TypeScript PWA
  src/
    api/           Subsonic JSON client + types
    components/    Shared UI (CoverArt, PlayerBar, LyricsPanel, …)
    pages/         Route-level views
    store/         Zustand stores (auth, player)

/mobile            Flutter app (Android)
  lib/
    api/           Subsonic Dart client
    audio/         audio_service AudioHandler
    providers/     Riverpod state
    screens/       All screens
    services/      Auth storage, offline downloads (sqflite)
    widgets/       Shared widgets

/docs              Architecture + feature specs
Dockerfile         3-stage build: web → server → runtime image
docker-compose.yml Example deployment
```

<a id="subsonic-client-setup"></a>

## Subsonic istemci kurulumu

Herhangi bir Subsonic istemcisinde `http://your-server:4533` adresini girin ve RiffPlayer hesabınızla oturum açın. RiffPlayer OpenSubsonic eklentilerini destekler (`getLyricsBySongId` üzerinden `songLyrics`, parçalarda `replayGain` alanları).

**Uyumluluk:** Amperfy, Symfonium (Android), DSub (Android) ve Feishin (masaüstü) gibi istemcilerin çalışması beklenir. Geliştirici henüz her birini doğrulamamıştır; çalışıp çalışmadığına ilişkin bildirimler memnuniyetle karşılanır.

## Scrobbling (dinleme kayıtları)

### Last.fm

1. **Admin → Settings:** [last.fm/api](https://www.last.fm/api/account/create) üzerinden aldığınız **API anahtarını** ve **paylaşılan gizli anahtarı** girin, Last.fm'i etkinleştirin.
2. **Her kullanıcı → Settings → Last.fm:** Last.fm kimlik doğrulaması veya bir `lastfm-session-key` yardımcı aracıyla edindiğiniz **oturum anahtarını** girin.

### ListenBrainz

**Settings → ListenBrainz:** [listenbrainz.org/profile](https://listenbrainz.org/profile/) üzerinden edindiğiniz token'ı girin.

## Öneriler

Öneriler isteğe bağlıdır ve varsayılan olarak kapalıdır. **Admin → Settings → Recommendations** üzerinden etkinleştirin.

| Mod | Kurulum | Veri sunucudan çıkar mı? |
|---|---|---|
| **Last.fm** (varsayılan) | Admin → Settings bölümünde Last.fm API anahtarı | Sanatçı adları Last.fm'e gönderilir |
| **Ollama** (gelişmiş) | Admin → Settings bölümünde `ollama_url` ve `ollama_model` | Hayır, tamamen yerel |

Tüm öneriler mevcut arşivinizdeki parçalardan oluşur. RiffPlayer müzik edinmek için dış bağlantı veya kaynak göstermez.

### Ollama kurulumu

```bash
# Install Ollama — https://ollama.com
ollama pull llama3.2

# Default URL: http://localhost:11434
# Set in Admin → Settings → Ollama URL
```

## Yıl sonu Wrapped

Web uygulamasındaki **Wrapped** (`/wrapped`), en çok dinlediğiniz parçaları, sanatçıları, albümleri, toplam saat ve aylık dinleme grafiğini gösterir. Tüm istatistikler yerel `play_history` tablonuzdan hesaplanır. Ollama yapılandırılmışsa **Generate with Ollama** ile kişiselleştirilmiş bir metin özeti oluşturabilirsiniz.

## Mobil uygulama

Flutter Android uygulaması [`mobile/`](mobile/README.md) dizinindedir. Kilit ekranı kontrolleriyle arka planda oynatma, çevrimdışı indirme (tek parça ve tüm çalma listeleri) ve web uygulamasının özelliklerini destekler. Geliştirme için Flutter ≥ 3.22 kurup `cd mobile && flutter pub get && flutter run` komutunu çalıştırın.

<a id="riffplayer-connect"></a>

## RiffPlayer Connect

Cihazlarınız Spotify Connect benzeri şekilde birlikte çalışabilir: bilgisayarda bir parça başlatın, telefondan yönetmeye devam edin veya oynatmayı tek dokunuşla telefona aktarın. Aynı anda **yalnızca bir cihaz müzik çalar**; diğerleri çalan parçayı gösterir ve uzaktan kumanda görevi görür.

**Kullanım**

- Aynı kullanıcıyla iki cihazda RiffPlayer'ı açın (tarayıcı ve/veya Android).
- Oynatıcıdaki **hoparlör düğmesine** dokunun. Oynatmayı aktarmak istediğiniz cihazı seçin. **Play here** ile bu cihaza geri alın.
- Başka cihaz çalarken oynatıcı çubuğunda **Playing on &lt;device&gt;** görünür. Oynat/duraklat, sonraki/önceki ve ilerleme çubuğu o cihazı kontrol eder.
- Ses düzeyi kaydırıcısı o cihazın uygulama içi sesini ayarlar; telefonun fiziksel ses tuşlarından bağımsızdır. Telefonda kaydırıcı cihaz listesindedir.
- **Queue** sayfası çalan cihazın kuyruğunu gösterir ve düzenler. Parça seçin, silin veya sürükleyin; **Play next** / **Add to queue** seçilen parçayı o cihazın kuyruğuna ekler.
- Bir cihazda parça başlatmak mevcut oynatmayı devralır.
- Çalan cihaz erişilemez olduğunda (bilgisayar uykuya geçtiğinde, sekme kapandığında) **Continue here** seçeneğiyle kuyruk ve oynatma konumu elinizdeki cihaza aktarılır.
- **Settings → This device** üzerinden cihazı yeniden adlandırın (varsayılan ad örneğin Web · Firefox on Linux veya telefon modelidir).

**Bilinmesi gerekenler**

- Yalnızca RiffPlayer'ın kendi web ve Android istemcileri arasında çalışır; üçüncü taraf Subsonic uygulamaları katılamaz.
- Yalnızca **kendi cihazlarınızı** görebilir ve yönetebilirsiniz.
- Müzik çalan tarayıcı sekmesi açık kalmalıdır; telefonda uygulama açık veya müzik çalıyor olmalıdır. Duraklatılmış ve arka plandaki uygulamalar pil tasarrufu için yaklaşık üç dakika sonra bağlantıyı keser. Push bildirimi veya üçüncü taraf hizmeti yoktur.
- Çalan cihazın mevcut parçası başka bir cihazdaki kuyruk görünümünden silinemez (müziği durdururdu); diğer kuyruk öğeleri düzenlenebilir.
- Connect desteklemeyen eski sunucularda hoparlör düğmesi görünmez. Subsonic uyumluluğu etkilenmez (her şey `/api/v1/connect` altındadır).

**Gizlilik ve güvenlik**

Her şey kendi sunucunuzda gerçekleşir. Cihaz adları, çalan parça ve kuyruk sunucu belleğinde tutulur; kendi oturumunuz üzerinden cihazlarınıza aktarılır. Veritabanı tablosu veya harici hizmet kullanılmaz. Her akış oturum token'ınıza bağlıdır ve token iptal edildiğinde (ör. parola değişikliği) kapanır. Bir cihaz, başka kullanıcının cihazına komut gönderemez.

<a id="reverse-proxy-settings"></a>

### Ters vekil sunucu ayarları

Her cihaz bir server-sent events (SSE) yanıtını açık tutar; sunucu 20 saniyede bir kısa canlılık sinyali gönderir. Vekil sunucu yanıtları tamponlar veya keserse istemci bunu algılar (8 saniyede ilk mesaj gelmezse veya 45 saniye sessizlik olursa) ve **otomatik olarak long polling yöntemine geçer**. Connect çalışmaya devam eder, ancak biraz daha yavaş olur. Anlık davranış için akışlı yanıtların tamponlanmadığından emin olun.

**nginx**

```nginx
location / {
    proxy_pass http://127.0.0.1:4533;
    proxy_http_version 1.1;
    proxy_buffering off;          # let events through immediately
    proxy_read_timeout 1h;        # the stream is long-lived
}
```

RiffPlayer ayrıca nginx'in dikkate aldığı `X-Accel-Buffering: no` başlığını gönderir.

**Caddy:** Özel ayar gerekmez (`reverse_proxy 127.0.0.1:4533` varsayılan olarak akış desteğine sahiptir).

**Traefik:** RiffPlayer yönlendiricisinde yanıt sıkıştırma ara katmanından kaçının; akışları tamponlar.

**Cloudflare:** Turuncu bulut vekili veya adlandırılmış Tunnel, kaynak sunucu veri gönderdiği sürece SSE'yi iletir. 20 saniyelik canlılık sinyali Cloudflare'ın yaklaşık 100 saniyelik sınırının altındadır. *Quick Tunnels* (`trycloudflare.com`) SSE desteklemez; Connect long polling'e geçer.

## İlkeler

- **Yalnızca kendi dosyalarınız:** RiffPlayer sahip olduğunuz müziği sunar. Başka yerden ses indirmez veya temin etmez; öneriler yalnızca arşivinizdeki parçalardan oluşur.
- **Varsayılan olarak gizli:** Telemetri, analiz veya geliştiriciler nezdinde hesap yoktur. Ses dosyalarınız ve dinleme geçmişiniz kendi sunucunuzda kalır. Sunucunun dış istekleri şunlardır:
  - **LRCLIB:** Yalnızca parçanın yanında şarkı sözü dosyası yoksa parça adı, sanatçı, albüm ve süreyi gönderir.
  - **Cover Art Archive:** Yalnızca albüme gömülü kapak yoksa MusicBrainz albüm kimliğini gönderir.
  - Her ikisi varsayılan olarak açıktır ve **Admin → Settings → External metadata lookups** altında ayrı ayrı kapatılabilir.
  - **Last.fm / ListenBrainz scrobbling** ve **Last.fm önerileri** yapılandırılana kadar kapalıdır.
  - Yapay zekâ özellikleri Ollama ile yerel çalışır; dışarı veri göndermez.
- **Subsonic uyumlu:** Mevcut Subsonic ve OpenSubsonic istemcileriyle çalışacak şekilde geliştirilmiştir. RiffPlayer'a özgü özellikler ayrı API üzerinden sunulur.

## Lisans

[AGPL-3.0](LICENSE)

RiffPlayer özgür yazılımdır. Kendi kullanımınız için çalıştırabilir, ailenizle paylaşabilir, fork edip yeniden dağıtabilirsiniz. Türetilmiş sürümlerin kaynak kodu aynı lisans altında açık kalmalıdır.
