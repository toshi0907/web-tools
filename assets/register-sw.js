// 各アプリ共通のService Worker登録処理（Chromeへのインストール要件を満たすため）。
// 'sw.js' は読み込み元HTML（各アプリの index.html）からの相対パスとして解決される。
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js'));
}
