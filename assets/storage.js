// 各アプリ共通の localStorage 保存処理。
// 使い方は CLAUDE.md の「ブラウザへのデータ保存とエクスポート・インポート」を参照。
(function (global) {
  'use strict';

  // data を JSON 化して localStorage[key] に保存する。成功時 true、失敗時はアラートを出して false を返す。
  // options.label: 保存対象の名前（例: 'セット'）。アラート文言「<label>の保存に失敗しました…」に使う。
  // options.hint:  アラート末尾に付け足す補足（例: 対処方法の案内）。
  function save(key, data, options) {
    const opts = options || {};
    try {
      global.localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (e) {
      const label = opts.label || 'データ';
      let message = label + 'の保存に失敗しました（ブラウザのストレージが利用できないか、容量が上限に達している可能性があります）。';
      if (opts.hint) message += opts.hint;
      global.alert(message);
      return false;
    }
  }

  global.StorageHelper = { save: save };
})(window);
