/**
 * Material Symbols Icon Replacer (Optimized)
 * 軽量化・メモリ効率改善版
 */

(async () => {
  // マッピング定義（外部参照が不要ならここで閉じる）
  const ICON_MAP = {
    hashtag: 'tag', home: 'home', at: 'alternate_email',
    globe: 'public', bookmark: 'bookmark', star: 'star',
    'list-ul': 'list', cog: 'settings', search: 'search',
    bars: 'menu', bell: 'notifications' ,'times-circle': 'close',
  };

  // スタイル設定
  const STYLE = {
    family: "'Material Symbols Outlined'",
    varSettings: "'wght' 300, 'opsz' 24",
    size: '22px',
    vAlign: '-0.25em',
    opacity: '0.8',
  };

  try {
    // 1. フォント読み込み (読み込み完了を待つことでFOUTを防止)
    const fontUrl = chrome.runtime.getURL('material-symbols.woff2');
    const fontFace = new FontFace(STYLE.family.slice(1, -1), `url(${fontUrl})`);
    const loadedFont = await fontFace.load();
    document.fonts.add(loadedFont);

    // 2. CSS生成 (ループ処理を簡素化)
    const classes = Object.keys(ICON_MAP);
    const selectorHide = classes.map(c => `.fa-${c}::before`).join(',');
    
    // アイコンごとのルールを文字列で生成
    const iconRules = Object.entries(ICON_MAP)
      .map(([cls, icon]) => `.fa-${cls}::after{content:"${icon}"}`)
      .join('\n');

    // 3. スタイル適用
    const style = document.createElement('style');
    style.id = 'material-symbols-replacer';
    style.textContent = `
      ${selectorHide} { display: none !important; }
      
      ${classes.map(c => `.fa-${c}::after`).join(',')} {
        font-family: ${STYLE.family} !important;
        font-variation-settings: ${STYLE.varSettings} !important;
        font-size: ${STYLE.size} !important;
        vertical-align: ${STYLE.vAlign};
        opacity: ${STYLE.opacity};
        display: inline-block;
        line-height: 1;
      }
      
      ${iconRules}
      
      /* バッジ調整 */
      .icon-with-badge { display: inline-flex !important; align-items: center; }
    `;
    
    document.head.appendChild(style);
    console.log('[Icon Replacer] Initialized.');

  } catch (error) {
    console.error('[Icon Replacer] Failed:', error);
    // 必要最小限のフォールバック
  }
})();