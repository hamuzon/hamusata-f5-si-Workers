import { createHtmlResponse } from '../utils/htmlResponse.js';
export async function handleHome(request) {
  // 1. Define HTML Content
  const html = `<!DOCTYPE html>
<html lang="ja" class="no-js">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title data-lang="title">HAMUSATA – ホームページ</title>

  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="icon" type="image/png" href="/icon.png" sizes="32x32">
  <link rel="icon" type="image/webp" href="/icon_120.webp" sizes="32x32">
  <link rel="icon" href="/icon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/icon.png">
  
  <!-- Agent Discovery -->
  <link rel="api-catalog" href="/.well-known/api-catalog">
  <link rel="agent-skills" href="/.well-known/agent-skills/index.json">
  <link rel="mcp-server-card" href="/.well-known/mcp/server-card.json">
  <link rel="openid-configuration" href="/.well-known/openid-configuration">

  <link rel="manifest" href="/manifest.json">
  <meta name="theme-color" content="#2a9d8f">
  <link rel="preload" href="/lang/lang.json" as="fetch" crossorigin>
  <link rel="preload" as="image" href="/hamusata_399-120.avif" fetchpriority="high" type="image/avif">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Potta+One&display=swap" rel="stylesheet" media="print" onload="this.media='all'">

  <link rel="stylesheet" href="/css/style.css" />
  <link rel="stylesheet" href="/css/mobile-menu.css" />
  <link rel="stylesheet" href="/css/foldable.css" media="print" onload="this.media='all'">
  <noscript><link rel="stylesheet" href="/css/foldable.css"></noscript>

  <!-- Load only the active theme CSS to avoid unused CSS -->
  <script>
    (function() {
      var theme = (document.documentElement.className || '').split(' ')[0];
      if (theme !== 'dark' && theme !== 'light') theme = 'light';
      ['/css/' + theme + '.css', '/css/' + theme + '-hc.css', '/css/' + theme + '-mc.css'].forEach(function(href) {
        var l = document.createElement('link');
        l.rel = 'stylesheet';
        l.href = href;
        l.media = 'print';
        l.onload = function() { this.media = 'all'; };
        document.head.appendChild(l);
      });
    })();
  </script>
  <noscript>
    <link rel="stylesheet" href="/css/light.css">
    <link rel="stylesheet" href="/css/light-hc.css">
    <link rel="stylesheet" href="/css/light-mc.css">
  </noscript>

  <meta name="description" content="HAMUSATA.f5.si のホームページです / This is the homepage of HAMUSATA.f5.si" />
  <meta property="og:title" content="HAMUSATA – ホームページ" />
  <meta property="og:description" content="HAMUSATA.f5.si のホームページです / This is the homepage of HAMUSATA.f5.si" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://hamusata.f5.si" />
  <meta property="og:image" content="https://hamusata.f5.si/logo.webp" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="HAMUSATA – ホームページ" />
  <meta name="twitter:description" content="HAMUSATA.f5.si のホームページです / This is the homepage of HAMUSATA.f5.si" />
  <meta name="twitter:image" content="https://hamusata.f5.si/logo.webp" />

  <script>
    (function() {
      // 1. Get theme from URL or localStorage (PWA supports local storage better)
      const urlParams = new URLSearchParams(window.location.search);
      let theme = urlParams.get('theme');
      
      if (!theme) {
        theme = localStorage.getItem('site-theme');
      }
      
      if (!theme) {
        theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      }
      
      // 2. Set theme synchronously
      document.documentElement.className = theme + ' preloading';
      
      // 3. Persist theme if it came from URL
      if (urlParams.has('theme')) {
        localStorage.setItem('site-theme', urlParams.get('theme'));
      }
    })();
  </script>

  <style>
    * { box-sizing: border-box; overflow-wrap: break-word; }
    .preloading *, .preloading { transition: none !important; }
    #lang-switch {
      position: fixed;
      top: max(20px, calc(env(safe-area-inset-top, 0px) + 14px));
      left: max(20px, calc(env(safe-area-inset-left, 0px) + 16px));
      right: auto;
      padding: 0.55rem 1rem;
      min-height: 44px;
      font-size: 0.9rem;
      border-radius: 14px;
      border: 1px solid rgba(0, 0, 0, 0.2);
      background: rgba(255, 255, 255, 0.25);
      -webkit-backdrop-filter: blur(16px);
      backdrop-filter: blur(16px);
      cursor: pointer;
      z-index: 1002;
      transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease, transform 0.18s ease;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      line-height: 1;
    }
    html.dark #lang-switch, body.dark #lang-switch, .dark #lang-switch {
      background: rgba(0, 0, 0, 0.35);
      color: #fff;
      border: 1px solid rgba(255, 255, 255, 0.12);
      box-shadow: 0 4px 12px rgba(255, 255, 255, 0.06);
    }
    #lang-switch:hover {
      transform: scale(1.05);
      background: rgba(27, 151, 169, 0.18);
    }
    section { content-visibility: auto; contain-intrinsic-size: 1px 500px; }
  </style>
</head>

<body>

  <button id="lang-switch" aria-label="言語切替 / Language switch">🌐 English</button>

  <header>
    <a href="/" id="home" class="banner-link" aria-label="HAMUSATA ホームへ移動">
      <picture>
        <source srcset="/hamusata_399-120.avif" type="image/avif">
        <source srcset="/hamusata_399-120.webp" type="image/webp">
        <img src="/hamusata_399-120.webp" alt="hamusata home banner" width="399" height="120" fetchpriority="high" decoding="async">
      </picture>
    </a>

    <button id="menu-toggle" aria-label="メニューを開く">
      <div class="hamburger-lines">
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
      </div>
    </button>

    <nav id="mobile-menu" aria-label="Main navigation">
      <ul>
        <li><a href="#home" data-lang="nav_home" class="nav-home">ホーム</a></li>
        <li><a href="#profile" data-lang="nav_profile">自己紹介</a></li>
        <li><a href="#portfolio" data-lang="nav_portfolio">ポートフォリオ</a></li>
        <li><a href="#random" data-lang="nav_random">ランダム作品</a></li>
        <li><a href="#status" data-lang="nav_status">サービス稼働状況</a></li>
        <li><a href="#mutual-links" data-lang="nav_links">相互リンク</a></li>
        <li><a href="#sns" data-lang="nav_sns">SNSリンク</a></li>
        <li><a href="/terms-and-privacy" data-lang="nav_terms">利用規約・プライバシーポリシー</a></li>
        <li>
          <a href="https://github.com/hamuzon/hamusata-f5-si-Workers" target="_blank" rel="noopener noreferrer" style="display:flex; align-items:center; gap:6px;">
            <img src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png"
                 alt="GitHub" style="width:20px; height:20px; background-color:#222; border-radius:50%; padding:2px;">
            <span data-lang="nav_github">site-Code-GitHub</span>
          </a>
        </li>
      </ul>
    </nav>
    <div id="menu-overlay"></div>
  </header>

  <main id="page-main">
  <h1 data-lang="page_title">HAMUSATA ホームページ</h1>

  <section id="profile">
    <div class="profile">
      <h2 data-lang="profile_title">自己紹介</h2>
      <p data-lang="profile_p1">こんにちは、hamusataです。webサイトを作ったりネットをしてるネットの海の住民。</p>
      <!-- <p data-lang="profile_p2">ハムスターを飼っています。</p> -->
      <p data-lang="profile_p2_main_1">ハムスターが好きな人です</p>
      <p data-lang="profile_p3">ネットの海でプログラミングしたりネットしたりして過ごしてます。</p>
    </div>
  </section>

  <section id="portfolio">
    <h2 data-lang="portfolio_title">ポートフォリオリンク集</h2>
    <div class="works">

      <div class="work-card">
        <img src="/icon_120.webp" alt="icon" loading="lazy" decoding="async" width="80" height="80">
        <h3 data-lang="w_main_title">HAMUSATA – ホームページ</h3>
        <p data-lang="w_main_desc">メインのポータルリンク。色々なものをまとめています。</p>
        <a href="https://home.hamusata.f5.si" data-lang="link_view">見る</a>
      </div>

      <div class="work-card">
        <img src="/icon_120.webp" alt="icon" loading="lazy" decoding="async" width="80" height="80">
        <h3 data-lang="w_github_pages_title">GitHub版 – ホームページ</h3>
        <p data-lang="w_github_pages_desc">GitHub Pages 版ホームページ。</p>
        <a href="https://hamuzon.github.io" data-lang="link_view">見る</a>
      </div>

      <div class="work-card">
        <img src="/icon_120.webp" alt="icon" loading="lazy" decoding="async" width="80" height="80">
        <h3 data-lang="w_hamuzon_title">hamuzon – ホームページ</h3>
        <p data-lang="w_hamuzon_desc">hamuzon-jp.f5.si のホームページ・リンクポータル版 (fc2の一部コピーサイト)</p>
        <a href="https://hamuzon-jp.f5.si/" data-lang="link_view">見る</a>
      </div>

      <div class="work-card">
        <img src="/icon_120.webp" alt="icon" loading="lazy" decoding="async" width="80" height="80">
        <h3 data-lang="w_fc2_title">hamuzon (FC2)系 – ホームページ</h3>
        <p data-lang="w_fc2_desc">FC2版ホームページ。いろんなコードやコンテンツがあります。</p>
        <a href="https://hamuzon.web.fc2.com/" data-lang="link_view">見る</a>
      </div>

      <div class="work-card">
        <img src="/icon_120.webp" alt="icon" loading="lazy" decoding="async" width="80" height="80">
        <h3 data-lang="w_link_s_title">link-s.f5.si – ショートカットリンクサービス</h3>
        <p data-lang="w_link_s_desc">短縮URL・ショートカットリンクサービス。</p>
        <a href="https://link-s.f5.si" data-lang="link_view">見る</a>
      </div>

      <div class="work-card">
        <img src="/icon_120.webp" alt="icon" loading="lazy" decoding="async" width="80" height="80">
        <h3 data-lang="w_go_link_title">go.link-s.f5.si – カスタムパス対応版</h3>
        <p data-lang="w_go_link_desc">任意のパスで短縮リンクを作れるカスタムリンクサービス。</p>
        <a href="https://go.link-s.f5.si" data-lang="link_view">見る</a>
      </div>

      <div class="work-card">
        <img src="/icon_120.webp" alt="icon" loading="lazy" decoding="async" width="80" height="80">
        <h3 data-lang="w_pw_title">pw.link-s.f5.si – パスワード生成サービス</h3>
        <p data-lang="w_pw_desc">APIベースのパスワード生成サービス。ログ保存等は一切ありません。</p>
        <a href="https://pw.link-s.f5.si" data-lang="link_view">見る</a>
        <p class="note" data-lang="pw_note">※リダイレクトがうまくできない場合はこちらを利用してください。</p>
        <a href="https://password-create.link-s.f5.si/" data-lang="link_noapi">APIなし版</a>
      </div>

      <div class="work-card">
        <img src="/icon_120.webp" alt="icon" loading="lazy" decoding="async" width="80" height="80">
        <h3 data-lang="w_www_title">www.link-s.f5.si</h3>
        <p data-lang="w_www_desc">リンクのメイン機能はショートカットリンクサービスのlink-s.f5.si 系列作品集一覧。</p>
        <a href="https://www.link-s.f5.si/" data-lang="link_view">見る</a>
      </div>

      <div class="work-card">
        <img src="/icon_120.webp" alt="icon" loading="lazy" decoding="async" width="80" height="80">
        <h3 data-lang="w_terms_title">利用規約・プライバシーポリシー</h3>
        <p data-lang="w_terms_desc">サイト利用規約とプライバシーポリシーの確認はこちら。</p>
        <a href="/terms" data-lang="link_view">確認する</a>
      </div>

    </div>
  </section>

  <section id="random">
    <h2 data-lang="random_title">ランダム作品</h2>
    <div class="works">
      <div class="work-card">
        <img src="/icon_120.webp" alt="icon" loading="lazy" decoding="async" width="80" height="80">
        <h3 data-lang="random_card_title">ランダム作品</h3>
        <p data-lang="random_card_desc">作品をランダムに開くボタンです。</p>
        <a href="/random" data-lang="link_open">開く</a>
      </div>
    </div>
  </section>

  <section id="status">
    <h2 data-lang="status_title">サービス稼働状況 / Status Page</h2>
    <div class="works">
      <div class="work-card">
        <img src="/icon_120.webp" alt="icon" loading="lazy" decoding="async" width="80" height="80">
        <h3 data-lang="status_card_title">サービス稼働状況</h3>
        <p data-lang="status_note">セキュリティ設定変更などにより、監視ツールがサイトにアクセスできず落ちた判定となる場合があります。実際の状態と異なる可能性がありますので、参考としてご確認ください。</p>
        <a href="https://stats.uptimerobot.com/tT7bs2uEHa" data-lang="link_view">稼働状況を見る</a>
      </div>
    </div>
  </section>

  <section id="mutual-links">
    <h2 data-lang="mutual_title">相互リンク / Mutual Links</h2>
    <div class="works">
      <div class="work-card">
        <img src="/icon_120.webp" alt="icon" loading="lazy" decoding="async" width="80" height="80">
        <h3 data-lang="mutual_card_title">相互リンクページ</h3>
        <p data-lang="mutual_card_desc">こちらをクリックすると相互リンクページに移動します。</p>
        <a href="/links" data-lang="link_open">開く</a>
      </div>
    </div>
  </section>

  <section id="sns">
    <h2 data-lang="sns_title">SNSリンク</h2>
    <div class="works">

      <div class="work-card">
        <img src="/icon_120.webp" alt="Scratch icon" loading="lazy" decoding="async" width="158" height="105">
        <h3 data-lang="sns_scratch1_title">Scratch</h3>
        <p data-lang="sns_scratch1_desc">hamusataアカウント</p>
        <a href="/s" target="_blank" rel="noopener noreferrer" data-lang="link_view">見る</a>
      </div>

      <div class="work-card">
        <img src="/icon_120.webp" alt="Scratch icon" loading="lazy" decoding="async" width="158" height="105">
        <h3 data-lang="sns_scratch2_title">Scratch</h3>
        <p data-lang="sns_scratch2_desc">hamuzonアカウント</p>
        <a href="/s-2" target="_blank" rel="noopener noreferrer" data-lang="link_view">見る</a>
      </div>

      <div class="work-card">
        <img src="/Image/sns/GitHub_Invertocat_Black.png" alt="GitHub icon" loading="lazy" decoding="async" width="158" height="105">
        <h3 data-lang="sns_github_title">GitHub</h3>
        <p data-lang="sns_github_desc">GitHubアカウント</p>
        <a href="/github" target="_blank" rel="noopener noreferrer" data-lang="link_view">見る</a>
      </div>

      <div class="work-card">
        <img src="/Image/sns/bluesky_media_kit_logo_transparent_2.svg" alt="Bluesky icon" loading="lazy" decoding="async" width="158" height="105">
        <h3 data-lang="sns_bsky_title">Bluesky</h3>
        <p data-lang="sns_bsky_desc">Blueskyアカウント</p>
        <a href="/bluesky" target="_blank" rel="noopener noreferrer" data-lang="link_view">見る</a>
      </div>

      <div class="work-card">
          <img src="/Image/sns/x_logo.svg" alt="Twitter(X) icon" loading="lazy" decoding="async" width="158" height="105">
          <h3 data-lang="sns_x_title">Twitter (X)</h3>
          <p data-lang="sns_x_desc">@hamu_sata アカウント</p>
          <a href="/x" data-lang="link_view">見る</a>
        </div>

      <div class="work-card">
        <img src="/icon_120.webp" alt="Karotter icon" loading="lazy" decoding="async" width="158" height="105">
        <h3 data-lang="sns_karotter_title">Karotter</h3>
        <p data-lang="sns_karotter_desc">Karotterアカウント</p>
        <a href="/karotter" target="_blank" rel="noopener noreferrer" data-lang="link_view">見る</a>
      </div>
    </div>
  </section>
  </main>

  <footer>
    &copy; <span id="year"></span> <a href="https://github.com/hamuzon">@hamuzon / @hamusata</a> – <span data-lang="footer_reserved">All rights reserved.</span><br>
  </footer>

  <script src="/js/script.js" defer></script>
  <script src="/js/lang-switch.js" defer></script>
  <script src="/js/foldable.js" defer></script>

  <script>
    (function() {
      // Remove preloading class after scripts execute
      setTimeout(() => {
        document.documentElement.classList.remove('preloading');
      }, 50);

      if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
          navigator.serviceWorker.register('/service-worker.js')
            .then(reg => {
              if (reg.installing) {
                 // Force update if new worker is installing
                 reg.installing.addEventListener('statechange', (e) => {
                   if (e.target.state === 'installed' && navigator.serviceWorker.controller) {
                     window.location.reload();
                   }
                 });
              }
            });
        });
      }
    })();
  </script>

</body>
</html>`;

  return createHtmlResponse(request, html);
}
