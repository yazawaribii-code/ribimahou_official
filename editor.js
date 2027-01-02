// 魔法少女莉比醬官網：編輯工具（只有網址帶 ?edit 時，index.html 才會載入這個檔案）
// ⚠️ 要和 index.html 放在同一層，檔名不要改。這裡面沒有金鑰，可以放心公開。
window.RIBI_EDITOR = {
  // 編輯面板和按鈕，順序對應 index.html 裡 data-edit-only / data-edit-panel 的編號
  templates: [
    "<div id=\"edit-toolbar\" class=\"hidden sticky top-0 z-50 bg-gradient-to-r from-sakura-deep via-sakura-medium to-sakura-deep text-white shadow-lg border-b-2 border-white/40\">\n    <div class=\"et-bar\">\n      <span class=\"et-title\">✨ 編輯模式<\/span>\n      <div class=\"et-group\">\n        <button type=\"button\" class=\"et-btn\" data-et-menu=\"look\" aria-expanded=\"false\" aria-controls=\"et-look\"><span>🎨<\/span>外觀<\/button>\n        <div class=\"et-pop\" id=\"et-look\">\n          <label>\n          ⬜ 白底透明度\n          <input id=\"bg-opacity\" type=\"range\" min=\"0\" max=\"100\" step=\"5\" value=\"100\" class=\"w-24 sm:w-32\">\n          <span id=\"bg-opacity-val\" class=\"w-10 text-right\">100%<\/span>\n        <\/label>\n          <label>\n          🔲 邊框透明度\n          <input id=\"border-opacity\" type=\"range\" min=\"0\" max=\"100\" step=\"5\" value=\"100\" class=\"w-24 sm:w-32\">\n          <span id=\"border-opacity-val\" class=\"w-10 text-right\">100%<\/span>\n        <\/label>\n          <label>\n          🔍 LOGO 大小\n          <input id=\"logo-size\" type=\"range\" min=\"32\" max=\"240\" step=\"2\" value=\"72\" class=\"w-24 sm:w-32\">\n          <span id=\"logo-size-val\" class=\"w-10 text-right\">72px<\/span>\n        <\/label>\n          <label>\n          🧸 立繪大小\n          <input id=\"chibi-size\" type=\"range\" min=\"60\" max=\"260\" step=\"2\" value=\"120\" class=\"w-24 sm:w-32\">\n          <span id=\"chibi-size-val\" class=\"w-10 text-right\">120px<\/span>\n        <\/label>\n          <label>\n          💌 合作立繪大小\n          <input id=\"contact-chibi-size\" type=\"range\" min=\"60\" max=\"320\" step=\"2\" value=\"150\" class=\"w-24 sm:w-32\">\n          <span id=\"contact-chibi-size-val\" class=\"w-10 text-right\">150px<\/span>\n        <\/label>\n        <\/div>\n      <\/div>\n      <div class=\"et-group\">\n        <button type=\"button\" class=\"et-btn\" data-et-menu=\"bg\" aria-expanded=\"false\" aria-controls=\"et-bg\"><span>🌄<\/span>背景<\/button>\n        <div class=\"et-pop\" id=\"et-bg\">\n          <button id=\"btn-page-bg\" type=\"button\">\n          🌄 設定背景\n        <\/button>\n          <button id=\"btn-sch-banner\" type=\"button\">🎀 週表橫幅背景<\/button>\n          <button id=\"btn-circle-toggle\" type=\"button\" aria-pressed=\"false\">🔮 魔法陣：關閉<\/button>\n          <button id=\"btn-particles-toggle\" type=\"button\" aria-pressed=\"true\">🎈 漂浮物：開啟<\/button>\n          <button id=\"btn-particles\" type=\"button\">\n          🎈 設定漂浮物圖片\n        <\/button>\n        <\/div>\n      <\/div>\n      <div class=\"et-group\">\n        <button type=\"button\" class=\"et-btn\" data-et-menu=\"content\" aria-expanded=\"false\" aria-controls=\"et-content\"><span>📝<\/span>內容<\/button>\n        <div class=\"et-pop\" id=\"et-content\">\n          <button id=\"btn-announce\" type=\"button\">\n          💌 編輯公告\n        <\/button>\n          <button id=\"btn-yt\" type=\"button\">🔔 YT 更新通知<\/button>\n          <button id=\"btn-cw\" type=\"button\" data-cw-open=\"1\">\n          🎀 編輯合作實績\n        <\/button>\n        <\/div>\n      <\/div>\n      <div class=\"et-group\">\n        <button type=\"button\" class=\"et-btn\" data-et-menu=\"more\" aria-expanded=\"false\" aria-controls=\"et-more\"><span>⚙️<\/span>更多<\/button>\n        <div class=\"et-pop\" id=\"et-more\">\n          <button id=\"btn-restore-deleted\" type=\"button\">\n          ♻️ 還原已刪除小卡片\n        <\/button>\n          <button id=\"btn-reset-layout\" type=\"button\">\n          ↩️ 重設預設全部\n        <\/button>\n          <button id=\"btn-download-direct\" type=\"button\">⬇️ 下載完整 HTML<\/button>\n          <button id=\"btn-export-layout\" type=\"button\">📋 複製設定碼<\/button>\n        <\/div>\n      <\/div>\n      <span class=\"et-space\"><\/span>\n      <button id=\"btn-save-layout\" type=\"button\" class=\"et-btn et-save\">\n          <span>💾<\/span>儲存\n        <\/button>\n    <\/div>\n  <\/div>",
    "<div class=\"block-edit-controls absolute -top-4 right-4 z-30 bg-sakura-deep text-white px-3 py-1.5 rounded-full shadow-lg items-center gap-2 text-xs font-bold\">\n        <span class=\"bg-white/20 px-2 py-0.5 rounded-full\">積木：個人檔案<\/span>\n        <button type=\"button\" data-move-block=\"profile\" data-dir=\"-1\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">⬆️ 上移<\/button>\n        <button type=\"button\" data-move-block=\"profile\" data-dir=\"1\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">⬇️ 下移<\/button>\n        <button type=\"button\" data-toggle-block=\"profile\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">👁️ 顯示/隱藏<\/button>\n      <\/div>",
    "<div class=\"block-edit-controls absolute -top-4 right-4 z-30 bg-sakura-deep text-white px-3 py-1.5 rounded-full shadow-lg items-center gap-2 text-xs font-bold\">\n        <span class=\"bg-white/20 px-2 py-0.5 rounded-full\">積木：主要頻道<\/span>\n        <button type=\"button\" data-move-block=\"channels\" data-dir=\"-1\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">⬆️ 上移<\/button>\n        <button type=\"button\" data-move-block=\"channels\" data-dir=\"1\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">⬇️ 下移<\/button>\n        <button type=\"button\" data-toggle-block=\"channels\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">👁️ 顯示/隱藏<\/button>\n      <\/div>",
    "<div class=\"social-add-wrap\">\n          <button type=\"button\" data-social-add=\"1\" class=\"bg-white text-sakura-deep border border-sakura text-xs font-black px-4 py-2.5 rounded-full shadow-sm hover:opacity-90 transition cursor-pointer\">➕ 新增連結<\/button>\n        <\/div>",
    "<div class=\"sup-tools\">\n            <button type=\"button\" onclick=\"editSupportLink()\">🔗 應援連結<\/button>\n            <button type=\"button\" onclick=\"nextSupportColor()\">🎨 換顏色<\/button>\n            <button type=\"button\" id=\"sup-toggle\" onclick=\"toggleSupportBar()\">👁️ 隱藏橫幅<\/button>\n          <\/div>",
    "<div class=\"block-edit-controls absolute -top-4 right-4 z-30 bg-sakura-deep text-white px-3 py-1.5 rounded-full shadow-lg items-center gap-2 text-xs font-bold\">\n        <span class=\"bg-white/20 px-2 py-0.5 rounded-full\">積木：三視圖設定<\/span>\n        <button type=\"button\" data-move-block=\"sheet\" data-dir=\"-1\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">⬆️ 上移<\/button>\n        <button type=\"button\" data-move-block=\"sheet\" data-dir=\"1\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">⬇️ 下移<\/button>\n        <button type=\"button\" data-toggle-block=\"sheet\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">👁️ 顯示/隱藏<\/button>\n      <\/div>",
    "🖼️ Q版立繪<br>按「換圖」放入",
    "<div class=\"block-edit-controls absolute -top-4 right-4 z-30 bg-sakura-deep text-white px-3 py-1.5 rounded-full shadow-lg items-center gap-2 text-xs font-bold\">\n        <span class=\"bg-white/20 px-2 py-0.5 rounded-full\">積木：Hashtags<\/span>\n        <button type=\"button\" data-move-block=\"hashtags\" data-dir=\"-1\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">⬆️ 上移<\/button>\n        <button type=\"button\" data-move-block=\"hashtags\" data-dir=\"1\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">⬇️ 下移<\/button>\n        <button type=\"button\" data-toggle-block=\"hashtags\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">👁️ 顯示/隱藏<\/button>\n      <\/div>",
    "<div class=\"block-edit-controls absolute -top-4 right-4 z-30 bg-sakura-deep text-white px-3 py-1.5 rounded-full shadow-lg items-center gap-2 text-xs font-bold\">\n        <span class=\"bg-white/20 px-2 py-0.5 rounded-full\">積木：魔法週表<\/span>\n        <button type=\"button\" data-move-block=\"schedule\" data-dir=\"-1\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">⬆️ 上移<\/button>\n        <button type=\"button\" data-move-block=\"schedule\" data-dir=\"1\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">⬇️ 下移<\/button>\n        <button type=\"button\" data-toggle-block=\"schedule\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">👁️ 顯示/隱藏<\/button>\n      <\/div>",
    "<div class=\"block-edit-controls absolute -top-4 right-4 z-30 bg-sakura-deep text-white px-3 py-1.5 rounded-full shadow-lg items-center gap-2 text-xs font-bold\">\n        <span class=\"bg-white/20 px-2 py-0.5 rounded-full\">積木：YT主打影片<\/span>\n        <button type=\"button\" data-move-block=\"videos\" data-dir=\"-1\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">⬆️ 上移<\/button>\n        <button type=\"button\" data-move-block=\"videos\" data-dir=\"1\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">⬇️ 下移<\/button>\n        <button type=\"button\" data-toggle-block=\"videos\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">👁️ 顯示/隱藏<\/button>\n      <\/div>",
    "<div class=\"block-edit-controls absolute -top-4 right-4 z-30 bg-sakura-deep text-white px-3 py-1.5 rounded-full shadow-lg items-center gap-2 text-xs font-bold\">\n        <span class=\"bg-white/20 px-2 py-0.5 rounded-full\">積木：莉程碑＋合作實績<\/span>\n        <button type=\"button\" data-cw-open=\"1\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">🎀 編輯合作實績<\/button>\n        <button type=\"button\" data-move-block=\"collab\" data-dir=\"-1\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">⬆️ 上移<\/button>\n        <button type=\"button\" data-move-block=\"collab\" data-dir=\"1\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">⬇️ 下移<\/button>\n        <button type=\"button\" data-toggle-block=\"collab\" class=\"hover:bg-white/25 px-2 py-1 rounded-full transition cursor-pointer\">👁️ 顯示/隱藏<\/button>\n      <\/div>",
    "<button type=\"button\" data-cw-open=\"1\" class=\"cw-edit-btn\">🎀 編輯合作實績<\/button>",
    "🖼️ Q版角色<br>按「換圖」放入",
    "<button id=\"toggle-edit-btn\" type=\"button\" style=\"display:none\" class=\"fixed bottom-5 right-5 z-50 bg-gradient-to-r from-sakura-deep via-sakura-medium to-sakura-deep text-white font-black text-xs sm:text-sm px-5 py-3.5 rounded-full shadow-xl border-2 border-white hover:scale-105 active:scale-95 transition flex items-center gap-2 cursor-pointer\">\n    <span id=\"edit-btn-icon\">✨<\/span>\n    <span id=\"edit-btn-text\">排版與內容編輯模式<\/span>\n  <\/button>",
    "<div id=\"bg-panel\" role=\"dialog\" aria-labelledby=\"bg-panel-title\">\n    <h3><span id=\"bg-panel-title\">🌄 設定背景<\/span><button type=\"button\" class=\"bgp-x\" id=\"bgp-close\" aria-label=\"關閉背景設定\">✕<\/button><\/h3>\n    <div class=\"bgp-tabs\" role=\"group\" aria-label=\"選擇要調整的裝置\">\n      <button type=\"button\" data-bgp-dev=\"desktop\">💻 電腦<\/button><button type=\"button\" data-bgp-dev=\"tablet\">📔 iPad<\/button><button type=\"button\" data-bgp-dev=\"mobile\">📱 手機<\/button>\n    <\/div>\n    <div class=\"bgp-dev\">\n      <div id=\"bgp-preview-wrap\"><div id=\"bgp-preview\" role=\"img\" aria-label=\"背景預覽\"><i><\/i><\/div><\/div>\n      <div class=\"bgp-sec\"><label for=\"bgp-url\" id=\"bgp-url-label\">背景圖片<\/label>\n        <div class=\"bgp-row\"><input id=\"bgp-url\" type=\"text\" placeholder=\"貼上圖片網址\" autocomplete=\"off\" spellcheck=\"false\">\n          <button type=\"button\" class=\"bgp-btn\" id=\"bgp-upload\">上傳<\/button><\/div><\/div>\n      <div class=\"bgp-sec\"><label for=\"bgp-zoom\">🔍 背景大小<\/label>\n        <div class=\"bgp-row\"><input id=\"bgp-zoom\" type=\"range\" min=\"30\" max=\"250\" step=\"1\"><span id=\"bgp-zoom-val\" style=\"width:3rem;text-align:right\"><\/span><\/div><\/div>\n      <div class=\"bgp-sec\"><label for=\"bgp-x\">↔️ 左右位置<\/label>\n        <div class=\"bgp-row\"><input id=\"bgp-x\" type=\"range\" min=\"0\" max=\"100\" step=\"1\"><span id=\"bgp-x-val\" style=\"width:3rem;text-align:right\"><\/span><\/div><\/div>\n      <div class=\"bgp-sec\"><label for=\"bgp-y\">↕️ 上下位置<\/label>\n        <div class=\"bgp-row\"><input id=\"bgp-y\" type=\"range\" min=\"0\" max=\"100\" step=\"1\"><span id=\"bgp-y-val\" style=\"width:3rem;text-align:right\"><\/span><\/div><\/div>\n      <label class=\"bgp-check\" id=\"bgp-soft-row\"><input id=\"bgp-soft\" type=\"checkbox\"><span>✨ 柔邊<small>背景縮小到蓋不滿畫面時，邊緣柔柔地淡出<\/small><\/span><\/label>\n      <div class=\"bgp-sec\" id=\"bgp-softSize-row\"><label for=\"bgp-softSize\">柔邊程度（越大淡出越寬）<\/label>\n        <div class=\"bgp-row\"><input id=\"bgp-softSize\" type=\"range\" min=\"2\" max=\"50\" step=\"1\"><span id=\"bgp-softSize-val\" style=\"width:3rem;text-align:right\"><\/span><\/div><\/div>\n      <div class=\"bgp-row\" style=\"margin-top:.6rem\"><button type=\"button\" class=\"bgp-btn\" id=\"bgp-view-reset\">↺ 重設大小和位置<\/button><\/div>\n    <\/div>\n    <p class=\"bgp-all\">以下是所有裝置共用<\/p>\n    <div class=\"bgp-sec\"><label for=\"bgp-opacity\">背景圖透明度<\/label>\n      <div class=\"bgp-row\"><input id=\"bgp-opacity\" type=\"range\" min=\"0\" max=\"100\" step=\"5\"><span id=\"bgp-opacity-val\" style=\"width:3rem;text-align:right\"><\/span><\/div><\/div>\n    <div class=\"bgp-sec\"><label for=\"bgp-blur\">🌫️ 背景圖霧化（整張圖變朦朧）<\/label>\n      <div class=\"bgp-row\"><input id=\"bgp-blur\" type=\"range\" min=\"0\" max=\"30\" step=\"1\"><span id=\"bgp-blur-val\" style=\"width:3rem;text-align:right\"><\/span><\/div><\/div>\n    <div class=\"bgp-sec\"><label for=\"bgp-mobileText\">📱 手機版文字光暈（越大越清楚）<\/label>\n      <div class=\"bgp-row\"><input id=\"bgp-mobileText\" type=\"range\" min=\"0\" max=\"100\" step=\"5\"><span id=\"bgp-mobileText-val\" style=\"width:3rem;text-align:right\"><\/span><\/div><\/div>\n    <div class=\"bgp-sec bgp-row\">\n      <select id=\"bgp-fit\" aria-label=\"顯示方式\"><option value=\"cover\">填滿畫面<\/option><option value=\"tile\">小圖重複排列<\/option><\/select>\n    <\/div>\n    <div class=\"bgp-msg\" id=\"bgp-msg\" role=\"status\"><\/div>\n    <div class=\"bgp-row\" style=\"margin-top:.8rem\"><button type=\"button\" class=\"bgp-btn\" id=\"bgp-clear\">↺ 還原原本的粉色背景<\/button><\/div>\n    <p class=\"bgp-tip\">100% 最清楚，數字越小越淡、越看得到粉色底。調好後記得「🚀 發布到網站」或匯出，訪客才看得到喔！<\/p>\n    <input id=\"bgp-file\" type=\"file\" accept=\"image/*\" class=\"hidden\">\n  <\/div>",
    "<div id=\"sb-panel\" role=\"dialog\" aria-labelledby=\"sb-panel-title\">\n    <h3><span id=\"sb-panel-title\">🎀 週表橫幅背景<\/span><button type=\"button\" class=\"bgp-x\" id=\"sb-close\" aria-label=\"關閉週表橫幅設定\">✕<\/button><\/h3>\n    <label class=\"bgp-check\"><input id=\"sb-on\" type=\"checkbox\"><span>使用圖片背景<small>關掉就是原本的粉色漸層<\/small><\/span><\/label>\n    <div class=\"bgp-sec\"><label for=\"sb-image\">🖼️ 背景圖片（留空＝自動用週表吉祥物那張）<\/label>\n      <div class=\"bgp-row\"><input id=\"sb-image\" type=\"text\" placeholder=\"貼上圖片網址\" autocomplete=\"off\" spellcheck=\"false\"><button type=\"button\" class=\"bgp-btn\" data-sb-up=\"image\">上傳<\/button><\/div><\/div>\n    <div class=\"bgp-sec bgp-row\"><select id=\"sb-area\" aria-label=\"圖片範圍\"><option value=\"top\">只鋪上面的橫幅<\/option><option value=\"all\">鋪滿整張週表<\/option><\/select><\/div>\n    <div class=\"bgp-sec\"><label for=\"sb-blur\">🌫️ 模糊霧化<\/label><div class=\"bgp-row\"><input id=\"sb-blur\" data-sb=\"blur\" type=\"range\" min=\"0\" max=\"40\" step=\"1\"><span id=\"sb-blur-val\" style=\"width:3rem;text-align:right\"><\/span><\/div><\/div>\n    <div class=\"bgp-sec\"><label for=\"sb-opacity\">圖片透明度<\/label><div class=\"bgp-row\"><input id=\"sb-opacity\" data-sb=\"opacity\" type=\"range\" min=\"0\" max=\"100\" step=\"5\"><span id=\"sb-opacity-val\" style=\"width:3rem;text-align:right\"><\/span><\/div><\/div>\n    <div class=\"bgp-sec\"><label for=\"sb-veil\">🌸 粉色濾鏡（越高字越清楚）<\/label><div class=\"bgp-row\"><input id=\"sb-veil\" data-sb=\"veil\" type=\"range\" min=\"0\" max=\"90\" step=\"5\"><span id=\"sb-veil-val\" style=\"width:3rem;text-align:right\"><\/span><\/div><\/div>\n    <p class=\"bgp-all\">📐 圖片大小和位置（每種裝置分開調）<\/p>\n    <div class=\"bgp-tabs\" role=\"group\" aria-label=\"選擇要調整的裝置\"><button type=\"button\" data-sb-dev=\"desktop\">💻 電腦<\/button><button type=\"button\" data-sb-dev=\"tablet\">📔 iPad<\/button><button type=\"button\" data-sb-dev=\"mobile\">📱 手機<\/button><\/div>\n    <div id=\"sb-preview\" role=\"img\" aria-label=\"橫幅背景預覽\"><i class=\"sb-img\"><\/i><i class=\"sb-tint\"><\/i><\/div>\n    <div class=\"bgp-sec\"><label for=\"sb-zoom\">🔍 圖片大小<\/label><div class=\"bgp-row\"><input id=\"sb-zoom\" data-sb-view=\"zoom\" type=\"range\" min=\"100\" max=\"400\" step=\"5\"><span id=\"sb-zoom-val\" style=\"width:3rem;text-align:right\"><\/span><\/div><\/div>\n    <div class=\"bgp-sec\"><label for=\"sb-x\">↔️ 左右位置<\/label><div class=\"bgp-row\"><input id=\"sb-x\" data-sb-view=\"x\" type=\"range\" min=\"0\" max=\"100\" step=\"1\"><span id=\"sb-x-val\" style=\"width:3rem;text-align:right\"><\/span><\/div><\/div>\n    <div class=\"bgp-sec\"><label for=\"sb-y\">↕️ 上下位置<\/label><div class=\"bgp-row\"><input id=\"sb-y\" data-sb-view=\"y\" type=\"range\" min=\"0\" max=\"100\" step=\"1\"><span id=\"sb-y-val\" style=\"width:3rem;text-align:right\"><\/span><\/div><\/div>\n    <div class=\"bgp-row\" id=\"sb-same-row\" style=\"margin-top:.6rem\"><button type=\"button\" class=\"bgp-btn\" id=\"sb-same\">↺ 跟電腦版一樣<\/button><\/div>\n    <p class=\"bgp-all\">✨ 亮晶晶圖案（可以選很多個）<\/p>\n    <div id=\"sb-shapes\" class=\"sb-chips\" role=\"group\" aria-label=\"亮晶晶圖案\"><button type=\"button\" data-sb-shape=\"star\" aria-pressed=\"false\">✦ 星光<\/button><button type=\"button\" data-sb-shape=\"starline\" aria-pressed=\"false\">☆ 星星<\/button><button type=\"button\" data-sb-shape=\"heart\" aria-pressed=\"false\">♥ 愛心<\/button><button type=\"button\" data-sb-shape=\"heartline\" aria-pressed=\"false\">♡ 線條愛心<\/button><button type=\"button\" data-sb-shape=\"dot\" aria-pressed=\"false\">● 光點<\/button><button type=\"button\" data-sb-shape=\"petal\" aria-pressed=\"false\">❀ 花瓣<\/button><button type=\"button\" data-sb-shape=\"snow\" aria-pressed=\"false\">❄ 雪花<\/button><\/div>\n    <div class=\"bgp-sec\"><label for=\"sb-custom\">自己的圖案（去背圖片，最多 6 張）<\/label>\n      <div class=\"bgp-row\"><input id=\"sb-custom\" type=\"text\" placeholder=\"貼上圖案網址\" autocomplete=\"off\" spellcheck=\"false\"><button type=\"button\" class=\"bgp-btn\" id=\"sb-custom-add\">加入<\/button><button type=\"button\" class=\"bgp-btn\" data-sb-up=\"custom\">上傳<\/button><\/div>\n      <div id=\"sb-custom-list\" class=\"sb-chips\"><\/div><\/div>\n    <div class=\"bgp-sec\"><label for=\"sb-count\">數量（手機最多顯示 14 個）<\/label><div class=\"bgp-row\"><input id=\"sb-count\" data-sb=\"count\" type=\"range\" min=\"0\" max=\"50\" step=\"1\"><span id=\"sb-count-val\" style=\"width:3rem;text-align:right\"><\/span><\/div><\/div>\n    <div class=\"bgp-sec\"><label for=\"sb-size\">圖案大小<\/label><div class=\"bgp-row\"><input id=\"sb-size\" data-sb=\"size\" type=\"range\" min=\"40\" max=\"250\" step=\"5\"><span id=\"sb-size-val\" style=\"width:3rem;text-align:right\"><\/span><\/div><\/div>\n    <label class=\"bgp-check\"><input id=\"sb-twinkle\" type=\"checkbox\"><span>一閃一閃<small>關掉就是靜止的圖案<\/small><\/span><\/label>\n    <div class=\"bgp-row\" style=\"margin-top:.6rem\"><button type=\"button\" class=\"bgp-btn\" id=\"sb-shuffle\">🎲 換一組位置<\/button><\/div>\n    <p class=\"bgp-all\">📅 行事曆<\/p>\n    <div class=\"bgp-sec\"><label for=\"sb-hours\">沒寫結束時間時，預設開台幾小時<\/label><div class=\"bgp-row\"><input id=\"sb-hours\" data-sb=\"hours\" type=\"range\" min=\"1\" max=\"8\" step=\"0.5\"><span id=\"sb-hours-val\" style=\"width:3rem;text-align:right\"><\/span><\/div><\/div>\n    <div class=\"bgp-msg\" id=\"sb-msg\" role=\"status\"><\/div>\n    <div class=\"bgp-row\" style=\"margin-top:.8rem\"><button type=\"button\" class=\"bgp-btn\" id=\"sb-reset\">↺ 還原預設效果<\/button><\/div>\n    <p class=\"bgp-tip\">調好後記得「🚀 發布到網站」，訪客才看得到喔！<\/p>\n    <input id=\"sb-file\" type=\"file\" accept=\"image/*\" class=\"hidden\">\n  <\/div>",
    "<div id=\"yt-modal\" role=\"dialog\" aria-modal=\"true\" aria-label=\"YT 更新通知設定\" hidden>\n    <div class=\"yt-box\">\n      <h3>🔔 YT 更新通知 <button type=\"button\" data-yt=\"close\" aria-label=\"關閉\">✕<\/button><\/h3>\n      <h4>設定<\/h4>\n      <label><input type=\"checkbox\" data-yt-set=\"ytOn\">顯示鈴鐺<\/label>\n      <label><input type=\"checkbox\" data-yt-set=\"ytShorts\">也通知 Shorts<\/label>\n      <label><input type=\"checkbox\" data-yt-set=\"ytVod\">也通知直播存檔（副頻道）<\/label>\n      <label>幾天內算新影片 <input type=\"number\" min=\"1\" max=\"30\" data-yt-set=\"ytDays\"> 天<\/label>\n      <label>新影片 <input type=\"text\" data-yt-set=\"ytMsgVideo\"><\/label>\n      <label>新 Shorts <input type=\"text\" data-yt-set=\"ytMsgShort\"><\/label>\n      <label>直播存檔 <input type=\"text\" data-yt-set=\"ytMsgVod\"><\/label>\n      <h4>測試（只有你看得到，不會發布出去）<\/h4>\n      <div class=\"yt-row\">\n        <button type=\"button\" data-yt=\"video\">🧪 假裝有新影片<\/button>\n        <button type=\"button\" data-yt=\"short\">🧪 假裝有新 Shorts<\/button>\n        <button type=\"button\" data-yt=\"vod\">🧪 假裝有新存檔<\/button>\n        <button type=\"button\" data-yt=\"reset\">♻️ 清除測試＋重置已讀<\/button>\n        <button type=\"button\" data-yt=\"check\">🔄 立即檢查 YouTube<\/button>\n      <\/div>\n      <div id=\"yt-status\" aria-live=\"polite\">按「🔄 立即檢查 YouTube」看看現在抓到哪些影片<\/div>\n      <p class=\"yt-note\">💡 設定改完會自動記在這台裝置，記得按「🚀 發布」訪客才會看到。新影片可能會晚一陣子才出現。<\/p>\n    <\/div>\n  <\/div>",
    "<div id=\"announce-modal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"announce-modal-title\" class=\"hidden fixed inset-0 z-50 bg-cocoa/60 backdrop-blur-sm flex items-center justify-center p-4\">\n    <div id=\"announce-panel\" class=\"bg-cream border-2 border-sakura rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col p-5 sm:p-6 shadow-2xl gap-4\">\n      <div class=\"flex items-center justify-between\">\n        <h3 id=\"announce-modal-title\" class=\"text-lg font-black text-sakura-deep\">💌 編輯活動公告<\/h3>\n        <button id=\"btn-close-announce\" type=\"button\" aria-label=\"關閉\" class=\"w-8 h-8 rounded-full bg-sakura-light text-sakura-deep font-black cursor-pointer\">✕<\/button>\n      <\/div>\n      <p class=\"text-xs text-cocoa-light leading-relaxed\">\n        每則公告可以直接改文字，並選擇點擊後要跳到「網站內的區塊」或「外部網頁」。公告會依順序自動輪播。\n      <\/p>\n      <label class=\"ann-check\"><input id=\"announce-bar-on\" type=\"checkbox\"> 顯示上方的跑馬燈公告列（關掉後，只有置頂的公告會出現在鈴鐺裡）<\/label>\n      <div class=\"ann-badge-row\"><label for=\"announce-badge-input\">💌 左邊標籤文字<\/label><input id=\"announce-badge-input\" type=\"text\" maxlength=\"8\" placeholder=\"魔法來信\" autocomplete=\"off\"><small>最多 8 個字，留空＝魔法來信<\/small><\/div>\n      <div id=\"announce-list\" class=\"space-y-3 overflow-y-auto pr-1 min-h-[80px]\"><\/div>\n      <div class=\"flex flex-wrap items-center justify-between gap-2\">\n        <button id=\"btn-add-announce\" type=\"button\" class=\"bg-white text-sakura-deep border border-sakura text-xs font-black px-4 py-2.5 rounded-full shadow-sm hover:opacity-90 transition cursor-pointer\">➕ 新增一則公告<\/button>\n        <div class=\"flex gap-2\">\n          <button id=\"btn-cancel-announce\" type=\"button\" class=\"bg-white text-sakura-deep border border-sakura text-xs font-black px-4 py-2.5 rounded-full shadow-sm hover:opacity-90 transition cursor-pointer\">取消<\/button>\n          <button id=\"btn-save-announce\" type=\"button\" class=\"bg-sakura-deep text-white text-xs font-black px-4 py-2.5 rounded-full shadow-md hover:opacity-90 transition cursor-pointer\">✅ 套用公告<\/button>\n        <\/div>\n      <\/div>\n      <p class=\"text-[11px] text-cocoa-light leading-relaxed\">💡 套用後記得到「匯出完整設定碼」下載 HTML，所有訪客才會看到。全部刪除 ＝ 隱藏公告列。<\/p>\n    <\/div>\n  <\/div>",
    "<div id=\"export-modal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"export-modal-title\" class=\"hidden fixed inset-0 z-50 bg-cocoa/60 backdrop-blur-sm flex items-center justify-center p-4\">\n    <div id=\"export-panel\" class=\"bg-cream border-2 border-sakura rounded-3xl max-w-2xl w-full p-6 shadow-2xl space-y-4\">\n      <div class=\"flex items-center justify-between\">\n        <h3 id=\"export-modal-title\" class=\"text-lg font-black text-sakura-deep\">📋 匯出完整設定碼（含排版、刪除項目與修改文字）<\/h3>\n        <button id=\"btn-close-export\" type=\"button\" aria-label=\"關閉匯出視窗\" class=\"w-8 h-8 rounded-full bg-sakura-light text-sakura-deep font-black cursor-pointer\">✕<\/button>\n      <\/div>\n      <p class=\"text-xs text-cocoa-light leading-relaxed\">\n        複製下方設定碼並覆蓋程式碼中的 <code>CUSTOM_SITE_CONFIG<\/code>，即可讓所有訪客都看到你調整後的區塊順序、刪除項目與修改文字：\n      <\/p>\n      <textarea id=\"export-code-area\" rows=\"10\" readonly=\"\" class=\"w-full rounded-2xl bg-white border border-sakura p-3 font-mono text-xs text-cocoa focus:outline-none\"><\/textarea>\n      <div class=\"flex flex-wrap justify-end gap-2\">\n        <button id=\"btn-copy-export\" type=\"button\" class=\"bg-white text-sakura-deep border border-sakura text-xs font-black px-4 py-2.5 rounded-full shadow-sm hover:opacity-90 transition cursor-pointer\">\n          📋 只複製設定碼\n        <\/button>\n        <button id=\"btn-download-html\" type=\"button\" class=\"bg-sakura-deep text-white text-xs font-black px-4 py-2.5 rounded-full shadow-md hover:opacity-90 transition cursor-pointer\">\n          ⬇️ 下載完整 HTML（已套用設定）\n        <\/button>\n        <input id=\"html-file-picker\" type=\"file\" accept=\".html,.htm,text/html\" class=\"hidden\">\n      <\/div>\n      <p class=\"text-[11px] text-cocoa-light leading-relaxed\">\n        💡 建議直接按「下載完整 HTML」，下載的檔案已經把你的修改寫進去，直接覆蓋原本的 HTML 檔上傳即可，不用再找位置貼上。\n      <\/p>\n    <\/div>\n  <\/div>",
    "<div id=\"img-adjust-modal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"adj-title\" class=\"hidden fixed inset-0 z-50 bg-cocoa/60 backdrop-blur-sm flex items-center justify-center p-4\">\n    <div class=\"bg-cream border-2 border-sakura rounded-3xl max-w-2xl w-full p-6 shadow-2xl space-y-4\">\n      <div class=\"flex items-center justify-between\">\n        <h3 id=\"adj-title\" class=\"text-lg font-black text-sakura-deep\">✂️ 縮放與裁切<\/h3>\n        <button id=\"adj-close\" type=\"button\" aria-label=\"關閉\" class=\"w-8 h-8 rounded-full bg-sakura-light text-sakura-deep font-black cursor-pointer\">✕<\/button>\n      <\/div>\n      <p class=\"text-xs text-cocoa-light leading-relaxed\">\n        拖曳圖片可移動位置，滾輪或下方滑桿可縮放；超出框外的部分在網站上就會被裁掉。框的大小跟著網頁版面，這裡調整的是圖片在框裡的大小與位置。\n      <\/p>\n      <div class=\"flex justify-center\">\n        <div id=\"adj-frame\" class=\"relative overflow-hidden rounded-2xl border-2 border-sakura bg-white select-none\" style=\"touch-action:none;cursor:grab\">\n          <img id=\"adj-img\" alt=\"\" draggable=\"false\" class=\"w-full h-full\" style=\"pointer-events:none\">\n        <\/div>\n      <\/div>\n      <div class=\"flex flex-wrap items-center gap-3 text-xs text-cocoa font-bold\">\n        <label class=\"flex items-center gap-2 flex-1\" style=\"min-width:220px\">\n          🔍 縮放\n          <input id=\"adj-zoom\" type=\"range\" min=\"50\" max=\"400\" step=\"1\" value=\"100\" class=\"flex-1\">\n          <span id=\"adj-zoom-val\" class=\"text-right\" style=\"width:3rem\">100%<\/span>\n        <\/label>\n        <label class=\"flex items-center gap-2\">\n          顯示方式\n          <select id=\"adj-fit\" class=\"rounded-full border border-sakura bg-white px-3 py-1.5 text-xs\">\n            <option value=\"\">預設<\/option>\n            <option value=\"cover\">填滿（會裁切）<\/option>\n            <option value=\"contain\">完整顯示<\/option>\n          <\/select>\n        <\/label>\n        <label id=\"adj-aspect-wrap\" class=\"hidden flex items-center gap-2\">\n          框的比例\n          <select id=\"adj-aspect\" class=\"rounded-full border border-sakura bg-white px-3 py-1.5 text-xs\">\n            <option value=\"1/1\">正方形 1:1<\/option>\n            <option value=\"4/3\">橫式 4:3<\/option>\n            <option value=\"3/2\">橫式 3:2<\/option>\n            <option value=\"16/9\">橫式 16:9<\/option>\n            <option value=\"3/4\">直式 3:4<\/option>\n          <\/select>\n        <\/label>\n      <\/div>\n      <div class=\"flex flex-wrap justify-end gap-2\">\n        <button id=\"adj-reset\" type=\"button\" class=\"bg-white text-sakura-deep border border-sakura text-xs font-black px-4 py-2.5 rounded-full shadow-sm hover:opacity-90 transition cursor-pointer\">↺ 重設<\/button>\n        <button id=\"adj-cancel\" type=\"button\" class=\"bg-white text-sakura-deep border border-sakura text-xs font-black px-4 py-2.5 rounded-full shadow-sm hover:opacity-90 transition cursor-pointer\">取消<\/button>\n        <button id=\"adj-apply\" type=\"button\" class=\"bg-sakura-deep text-white text-xs font-black px-4 py-2.5 rounded-full shadow-md hover:opacity-90 transition cursor-pointer\">✅ 套用<\/button>\n      <\/div>\n    <\/div>\n  <\/div>",
    "<div id=\"cw-modal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"cw-modal-title\" class=\"hidden\" style=\"position:fixed;inset:0;z-index:2147483000\">\n    <div id=\"cw-modal-backdrop\" aria-hidden=\"true\" style=\"position:absolute;inset:0;background:rgba(90,62,70,.6)\"><\/div>\n    <div style=\"position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:1rem;pointer-events:none\">\n    <div id=\"cw-panel\" class=\"bg-cream border-2 border-sakura rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col p-5 sm:p-6 shadow-2xl gap-4\" style=\"position:relative;pointer-events:auto;background-color:#FFF9FB\">\n      <div class=\"flex items-center justify-between\">\n        <h3 id=\"cw-modal-title\" class=\"text-lg font-black text-sakura-deep\">🎀 編輯合作實績<\/h3>\n        <button id=\"btn-close-cw\" type=\"button\" aria-label=\"關閉\" class=\"w-8 h-8 rounded-full bg-sakura-light text-sakura-deep font-black cursor-pointer\">✕<\/button>\n      <\/div>\n      <p class=\"text-xs text-cocoa-light leading-relaxed\">\n        每則 = 一張圖片（品牌 logo 或活動橫幅）＋點擊後前往的網址，會像筆記本一樣一頁一頁翻（第一頁是封面）。\n        勾選「正在合作中」會在右上角加上 NOW ♡ 小標籤。小卡形狀照下方「圖片比例」（3:1 → 例如 1500×500）。\n      <\/p>\n      <div class=\"flex flex-wrap gap-2 text-xs font-bold text-cocoa\">\n        <label class=\"flex items-center gap-2 bg-white border border-sakura/70 rounded-full px-3 py-1.5\">📐 圖片比例\n          <select id=\"cw-aspect\" class=\"bg-transparent focus:outline-none\">\n            <option value=\"3/1\">3 : 1（標準橫幅）<\/option>\n            <option value=\"4/1\">4 : 1（細長橫條）<\/option>\n            <option value=\"5/1\">5 : 1（超細長）<\/option>\n            <option value=\"2/1\">2 : 1（比較高）<\/option>\n            <option value=\"16/9\">16 : 9（影片比例）<\/option>\n          <\/select>\n        <\/label>\n      <\/div>\n      <div class=\"flex flex-wrap gap-2 text-xs font-bold text-cocoa\">\n        <label class=\"flex items-center gap-2 bg-white border border-sakura/70 rounded-full px-3 py-1.5\">📖 封面大字\n          <input id=\"cw-cover-title\" type=\"text\" placeholder=\"合作實績\" class=\"bg-transparent focus:outline-none\" style=\"width:9rem\">\n        <\/label>\n        <label class=\"flex items-center gap-2 bg-white border border-sakura/70 rounded-full px-3 py-1.5\">✏️ 封面小字\n          <input id=\"cw-cover-hint\" type=\"text\" placeholder=\"翻開看看 →\" class=\"bg-transparent focus:outline-none\" style=\"width:8rem\">\n        <\/label>\n      <\/div>\n      <div id=\"cw-list\" class=\"space-y-3 overflow-y-auto pr-1 min-h-[80px]\"><\/div>\n      <div class=\"flex flex-wrap items-center justify-between gap-2\">\n        <button id=\"btn-add-cw\" type=\"button\" class=\"bg-white text-sakura-deep border border-sakura text-xs font-black px-4 py-2.5 rounded-full shadow-sm hover:opacity-90 transition cursor-pointer\">➕ 新增一則<\/button>\n        <div class=\"flex gap-2\">\n          <button id=\"btn-cancel-cw\" type=\"button\" class=\"bg-white text-sakura-deep border border-sakura text-xs font-black px-4 py-2.5 rounded-full shadow-sm hover:opacity-90 transition cursor-pointer\">取消<\/button>\n          <button id=\"btn-save-cw\" type=\"button\" class=\"bg-sakura-deep text-white text-xs font-black px-4 py-2.5 rounded-full shadow-md hover:opacity-90 transition cursor-pointer\">✅ 套用<\/button>\n        <\/div>\n      <\/div>\n      <p class=\"text-[11px] text-cocoa-light leading-relaxed\">💡 套用後記得到「匯出完整設定碼」下載 HTML，所有訪客才會看到。全部刪除 ＝ 一般訪客看不到這一區。<\/p>\n    <\/div>\n    <\/div>\n  <\/div>"
  ],
  // index.html 用 _w(編號) 取用的文字
  words: [
    "隱藏",
    "🔲 邊框 ",
    "跟隨全站設定",
    "透明",
    "⬜ 白底 ",
    "⚠️ 這張圖片讀不到，請確認是圖片直連網址",
    "⚠️ 圖片網址需以 https:// 開頭，或使用相對路徑",
    "上傳中，請等一下下…",
    "✅ 上傳好了！",
    "移除這個圖案",
    "移除第 ",
    "⚠️ 最多 6 張，先點圖案移除一張吧",
    "更換圖片網址",
    "🖼️ 換圖",
    "縮放與裁切",
    "✂️ 裁切",
    "拖到左下角休息時顯示的第二張圖",
    "調整手機版的位置與大小",
    "」的圖片網址\n（https://… 或相對路徑，例如 ./images/avatar.png）\n\n留空並按確定 ＝ 還原為預設插圖：",
    "🖼️ 已還原為原本的粉色圖示",
    "🖼️ 已還原為預設插圖",
    "🖼️ 已更新圖片（記得匯出才會讓所有訪客看到）",
    "⚠️ 這個網址載入失敗，目前先顯示預設插圖，請確認是圖片直連網址",
    "🖼️ 這個位置目前是預設插圖，請先用「換圖」設定圖片網址",
    "✂️ 縮放與裁切：",
    "✂️ 已還原為原始大小與位置",
    "✂️ 已套用縮放與裁切（記得匯出才會讓所有訪客看到）",
    "💾 已儲存目前的排版、刪除與文字修改！",
    "⚠️ 無法寫入瀏覽器儲存空間",
    "🔄 已還原為程式碼中的版本（尚未匯出的修改已捨棄）",
    "✨ 目前沒有已刪除的小卡片喔！",
    "♻️ 已還原所有已刪除的小卡片！",
    "👁️ 隱藏橫幅",
    "⚠️ 網址需以 https:// 開頭",
    "🔗 已更新應援連結",
    "完成並退出編輯",
    "✨ 編輯模式開啟！可移動卡片、🗑️ 刪除小區塊或直接修改文字",
    "排版與內容編輯模式",
    "🎀 已經在最頂端囉！",
    "🎀 已經在最底部囉！",
    "✨ 已調整主區塊順序",
    "👁️ 已顯示區塊",
    "🙈 已隱藏區塊",
    "🎀 這張小卡片已經在最前面囉！",
    "🎀 這張小卡片已經在最後面囉！",
    "✨ 已移動小卡片位置",
    "🗑️ 已刪除小卡片（可點上方「還原已刪除小卡片」救回）",
    "📄 已複製小卡片，直接修改內容就可以囉！",
    "😴 已設為全天休息",
    "☀️ 已恢復為一般行程",
    "請輸入連結網址（https://… 或 #區塊id）：",
    "⚠️ 網址需以 https:// 或 # 開頭",
    "🔗 已更新連結",
    "🎨 已更換圖示",
    "➕ 已新增連結，點文字就能改名字囉！",
    "上移",
    "下移",
    "刪除小卡片",
    "編輯連結",
    "更換圖示（Font Awesome iconClass）",
    "🖼️ 換圖示",
    "刪除這一場",
    "⬇️ 已下載完整 HTML，直接覆蓋原檔即可！",
    "📂 請選擇你原本的 HTML 檔，會自動幫你套用設定",
    "📋 已複製完整設定碼！",
    "🔮 魔法陣已開啟（記得發布才會讓所有訪客看到）",
    "🔮 魔法陣已關閉（記得發布才會讓所有訪客看到）",
    "🎈 漂浮物已開啟（記得發布才會讓所有訪客看到）",
    "🎈 漂浮物已關閉（圖片設定會保留，記得發布才會讓所有訪客看到）",
    "請輸入漂浮物圖片網址，可輸入多張，用逗號或空白隔開\n（https://… 或相對路徑，例如 ./images/star.png）\n建議：透明背景 PNG/WebP、128px 以內、單張 30KB 以下\n\n留空並按確定 ＝ 還原為預設 ✨⭐🩷💖：",
    "🎈 圖片已存好，不過漂浮物目前是關閉的，按「漂浮物：關閉」就能打開",
    "🎈 已設定 ",
    " 張漂浮物圖片（記得匯出才會讓所有訪客看到）",
    "🎈 已還原為預設漂浮物",
    "（尚無公告，點此新增）",
    "目前沒有公告，按下方「➕ 新增一則公告」開始吧！",
    "刪除",
    "宣傳圖網址，或按右邊上傳",
    "宣傳圖網址",
    "上傳宣傳圖",
    "建議 1280×720，會自動轉成小檔案",
    "內文說明（可以換行，網址會自動變連結）。留空＝不會打開視窗",
    "內文說明",
    "已到期",
    " 則公告：宣傳圖網址不正確",
    "💌 已更新 ",
    " 則公告（記得匯出才會讓所有訪客看到）",
    "💌 已清空公告，公告列會隱藏",
    "🎀 還沒有合作實績～點這裡新增",
    "（沒有內容時，一般訪客看不到這一區）",
    "目前沒有內容，按下方「➕ 新增一則」開始吧！",
    "🖼️ 圖片網址（品牌 logo 或活動橫幅）",
    "🔗 點擊後前往的網址（可留空）",
    "🏷️ 品牌／合作名稱（滑鼠移上去會顯示）",
    " 則：請填有效的圖片網址（https:// 開頭）",
    " 則：連結網址格式不對喔",
    "🎀 已更新 ",
    " 則合作實績（記得匯出才會讓所有訪客看到）",
    "🎀 已清空，一般訪客看不到這一區",
    "上傳中…",
    "✅ 宣傳圖上傳好了",
    "✨ 已設為特別日",
    "已取消特別日",
    "📅 已讀取「",
    "連結網址",
    "取消",
    "儲存 ✨",
    "⚠️ 請先填入連結網址",
    "🔗 點三視圖會前往連結囉（記得匯出才會讓所有訪客看到）",
    "🔍 點三視圖會打開燈箱囉（記得匯出才會讓所有訪客看到）",
    "在最後面新增一位角色",
    "➕ 新增角色",
    "刪除目前這位角色（莉比醬那頁不能刪）",
    "🗑️ 刪除這頁",
    "🖼️ 三視圖",
    "按「換圖」放入",
    "🖼️ Q版立繪",
    "➕ 已新增角色頁！直接點文字修改、按「換圖」放圖片",
    "🎀 莉比醬那頁不能刪除喔！",
    "確定要刪除這位角色的小檔案嗎？",
    "🗑️ 已刪除角色頁（記得匯出才會讓所有訪客看到）",
    "」的圖片網址\n（https://… 或相對路徑，例如 ./images/xxx.png）\n\n留空並按確定 ＝ 移除圖片：",
    "🖼️ 已移除圖片",
    "🔍 已更新燈箱：",
    "🖼️ 請先用「換圖」放入Q版立繪",
    "🏁 已讀取「",
    "♻️ 測試資料清掉了，已讀紀錄也重置了（"
  ],
  publishCss: "\n  #ghp-modal { position: fixed; inset: 0; z-index: 99990; display: none; align-items: center; justify-content: center; background: rgba(74, 59, 61, 0.45); padding: 1rem; }\n  #ghp-modal.open { display: flex; }\n  #ghp-box { width: min(460px, 100%); max-height: 90vh; overflow-y: auto; background: #fff9fb; border: 3px solid #fff; outline: 2px dashed #ffb3c8; outline-offset: -10px; border-radius: 24px; box-shadow: 7px 7px 0 #ffd3e0; padding: 1.4rem 1.4rem 1.2rem; font-family: inherit; color: #4a3b3d; }\n  #ghp-box h3 { margin: 0 0 0.8rem; font-size: 1.15rem; font-weight: 900; color: #ff6f98; display: flex; justify-content: space-between; align-items: center; }\n  #ghp-box h4 { margin: 1rem 0 0.4rem; font-size: 0.95rem; font-weight: 800; }\n  #ghp-close { background: none; border: none; font-size: 1.6rem; line-height: 1; color: #ff8fae; cursor: var(--cc-pointer); }\n  .ghp-tip { font-size: 0.8rem; color: #9c8689; line-height: 1.6; margin: 0.2rem 0 0.5rem; }\n  .ghp-input { width: 100%; border: 2px solid #ffe3ec; border-radius: 12px; padding: 0.5rem 0.7rem; font-size: 0.9rem; background: #fff; color: #4a3b3d; font-family: inherit; }\n  .ghp-input:focus { outline: none; border-color: #ff8fae; }\n  .ghp-row { display: flex; gap: 0.5rem; margin-top: 0.5rem; flex-wrap: wrap; }\n  .ghp-btn { border: none; border-radius: 30px; padding: 0.55rem 1.1rem; font-weight: 800; font-size: 0.88rem; cursor: var(--cc-pointer); background: #ff8fae; color: #fff; box-shadow: 3px 3px 0 #ffd3e0; font-family: inherit; }\n  .ghp-btn.ghost { background: #fff; color: #ff8fae; border: 2px solid #ff8fae; box-shadow: none; }\n  .ghp-btn.big { width: 100%; padding: 0.8rem; font-size: 1rem; margin-top: 0.6rem; }\n  .ghp-btn:disabled { opacity: 0.45; cursor: var(--cc-default); }\n  #ghp-status { display: none; margin: 0.6rem 0 0.2rem; padding: 0.6rem 0.8rem; border-radius: 12px; font-size: 0.85rem; background: #fff; border: 2px dashed #ffc6d6; line-height: 1.5; }\n  #ghp-status.show { display: block; }\n  #ghp-status.ok { border-color: #8fd6ae; background: #effaf3; }\n  #ghp-status.warn { border-color: #f4c56a; background: #fff8e6; }\n  #ghp-status.err { border-color: #ff8080; background: #fff0f0; }\n  #ghp-drop { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; padding: 1.2rem 1rem; border: 3px dashed #ffb3c8; border-radius: 18px; background: #fff; color: #ff8fae; cursor: var(--cc-pointer); text-align: center; font-weight: 800; }\n  #ghp-drop small { color: #9c8689; font-weight: 500; }\n  .ghp-size-row { display: flex; align-items: center; gap: 0.5rem; margin: 0.2rem 0 0.6rem; font-size: 0.85rem; color: #4a3b3d; font-weight: 600; }\n  .ghp-size-row select { width: auto; flex: 1; cursor: var(--cc-pointer); }\n  #ghp-drop.over { background: #ffe3ec; }\n  .ghp-recent { display: flex; align-items: center; gap: 0.6rem; background: #fff; border: 2px solid #ffe3ec; border-radius: 14px; padding: 0.4rem; margin-top: 0.45rem; }\n  .ghp-recent img { width: 46px; height: 46px; object-fit: cover; border-radius: 10px; flex-shrink: 0; }\n  .ghp-recent span { flex: 1; min-width: 0; font-size: 0.75rem; color: #9c8689; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n  .ghp-recent button { flex-shrink: 0; padding: 0.35rem 0.8rem; font-size: 0.78rem; }\n  .ghp-csv-row { display: flex; gap: 0.5rem; flex-wrap: wrap; }\n  #ghp-csv-confirm:empty { display: none; }\n  #ghp-csv-confirm { margin-top: 0.8rem; background: #fff; border: 2px dashed #ff8fae; border-radius: 16px; padding: 0.9rem 1rem; font-size: 0.85rem; }\n  #ghp-csv-confirm b.t { display: block; color: #ff6f98; font-size: 0.95rem; margin-bottom: 0.4rem; }\n  #ghp-csv-confirm .kv { margin: 0.15rem 0; }\n  #ghp-csv-confirm .warn { margin: 0.5rem 0 0; padding: 0.45rem 0.6rem; border-radius: 10px; background: #fff8e6; border: 1.5px solid #f4c56a; color: #8f6000; }\n  #ghp-csv-confirm pre { margin: 0.5rem 0 0; padding: 0.5rem 0.6rem; background: #fff6f9; border-radius: 10px; font-size: 0.75rem; line-height: 1.5; white-space: pre; overflow-x: auto; max-height: 7.5rem; }\n  #ghp-csv-confirm .ghp-row .ghp-btn { flex: 1; }\n  .ghp-csv-row .ghp-btn { flex: 1; min-width: 110px; }\n  #ghp-token-box { display: none; }\n  #ghp-token-box.open { display: block; }\n  #ghp-token-link { background: none; border: none; color: #ff8fae; font-size: 0.8rem; text-decoration: underline; cursor: var(--cc-pointer); padding: 0; font-family: inherit; }\n",
  // 雲端發布＋圖片上傳
  publish: function () {
    const style = document.createElement('style');
    style.id = 'gh-publish-css';
    style.textContent = this.publishCss;
    document.currentScript.before(style);
(function () {
  if (typeof CAN_EDIT === 'undefined' || !CAN_EDIT) return;

  // ★ 官網放在哪裡（如果之後搬家，改這裡就好）
  const SITE_REPO  = { owner: 'yazawaribii-code', repo: 'ribimahou_official', branch: 'main', path: 'index.html' };
  // ★ 上傳的圖片要存在哪裡
  const IMAGE_REPO = { owner: 'yazawaribii-code', repo: 'RibiPortfolio', branch: 'main', folder: 'official' };
  const TOKEN_KEY = 'ribiOfficialGhToken';

  // ---- 金鑰 ----
  const cleanToken = raw => (raw || '').replace(/[\s​-‍⁠﻿　]+/g, '');
  const tokenProblem = t => {
    if (!t) return '請先貼上金鑰';
    if (/[^\x21-\x7E]/.test(t)) return '金鑰裡混到中文或特殊符號了，請只複製 github_pat_ 開頭的那一串英數字';
    if (!/^(github_pat_|ghp_)[A-Za-z0-9_]+$/.test(t)) return '金鑰格式不太對，應該是 github_pat_ 開頭、只有英文數字和底線的一長串';
    return '';
  };
  let token = '';
  try { token = cleanToken(localStorage.getItem(TOKEN_KEY)); } catch (e) {}
  if (tokenProblem(token)) token = '';

  // ---- GitHub 小工具 ----
  const api = r => 'https://api.github.com/repos/' + r.owner + '/' + r.repo;
  const encPath = p => p.split('/').map(encodeURIComponent).join('/');
  const headers = () => ({ 'Authorization': 'Bearer ' + token, 'Accept': 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' });
  function bytesToBase64(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }
  function friendlyError(status, where) {
    if (status === 401) return '金鑰無效或已過期，請按下方「設定金鑰」重新貼上';
    if (status === 403 || status === 404) return '金鑰沒有 ' + where + ' 的寫入權限：請確認金鑰有勾選 ' + where + '，而且 Contents 是 Read and write';
    if (status === 409) return 'GitHub 上的檔案剛好被別的地方改過了，請再按一次';
    if (status === 422) return '檔案太大或格式不對，GitHub 不接受（' + status + '）';
    return 'GitHub 回應錯誤（' + status + '）';
  }
  async function putFile(repo, path, base64, message, sha) {
    const body = { message, content: base64, branch: repo.branch };
    if (sha) body.sha = sha;
    const r = await fetch(api(repo) + '/contents/' + encPath(path), { method: 'PUT', headers: headers(), body: JSON.stringify(body) });
    if (!r.ok) throw new Error(friendlyError(r.status, repo.repo));
    return r.json();
  }

  // ---- 介面 ----
  const modal = document.createElement('div');
  modal.id = 'ghp-modal';
  modal.innerHTML =
    '<div id="ghp-box" role="dialog" aria-label="雲端發布">' +
      '<h3><span>✦ 雲端發布</span><button id="ghp-close" aria-label="關閉">×</button></h3>' +
      '<div id="ghp-status"></div>' +
      '<h4>🚀 發布到網站</h4>' +
      '<p class="ghp-tip">把目前的排版、文字、公告、圖片等所有修改，直接存到 GitHub。大約 1～2 分鐘後，所有人都會看到新版官網。</p>' +
      '<button class="ghp-btn big" id="ghp-publish">發布到網站 ✦</button>' +
      '<h4>🖼️ 上傳圖片</h4>' +
      '<p class="ghp-tip">上傳後網址會自動複製；接著去點要換的圖的「換圖」，網址也會<b>自動帶入</b>，按確定就好。</p>' +
      '<div class="ghp-size-row"><label for="ghp-size">📏 最長邊縮到</label>' +
        '<select class="ghp-input" id="ghp-size">' +
          '<option value="2000">2000px（預設）</option>' +
          '<option value="1600">1600px</option>' +
          '<option value="1200">1200px</option>' +
          '<option value="1000">1000px</option>' +
          '<option value="800">800px</option>' +
          '<option value="600">600px</option>' +
          '<option value="0">不縮小（原尺寸）</option>' +
        '</select></div>' +
      '<label id="ghp-drop"><input type="file" accept="image/*" hidden id="ghp-file">把圖片拖進來<small>或點這裡選圖片・會自動轉 webp、縮到上面選的尺寸（小圖不會放大，GIF 保持原樣）</small></label>' +
      '<div id="ghp-recent-list"></div>' +
      '<h4>📅 更新 CSV</h4>' +
      '<p class="ghp-tip">選好 CSV 後會先在畫面上預覽，格式沒問題才會直接上傳到網站（取代 GitHub 上原本的檔案），大約 1～2 分鐘後大家就會看到。</p>' +
      '<div class="ghp-csv-row">' +
        '<button class="ghp-btn ghost" data-csv="schedule">📅 行程</button>' +
        '<button class="ghp-btn ghost" data-csv="milestones">🏁 莉程碑</button>' +
        '<button class="ghp-btn ghost" data-csv="mascot">💬 莉息台詞</button>' +
      '</div>' +
      '<input type="file" accept=".csv,text/csv" hidden id="ghp-csv-file">' +
      '<div id="ghp-csv-confirm"></div>' +
      '<div class="ghp-row" style="margin-top:1rem"><button id="ghp-token-link">🔑 設定金鑰</button></div>' +
      '<div id="ghp-token-box">' +
        '<p class="ghp-tip">貼上官網用的 GitHub 金鑰（github_pat_ 開頭，需要勾選 ' + SITE_REPO.repo + ' 和 ' + IMAGE_REPO.repo + '，Contents 設為 Read and write）。金鑰只會存在這台裝置的瀏覽器。</p>' +
        '<input type="password" class="ghp-input" id="ghp-token" placeholder="github_pat_xxxxxxxx">' +
        '<div class="ghp-row"><button class="ghp-btn" id="ghp-token-save">儲存並測試</button><button class="ghp-btn ghost" id="ghp-token-clear">清除金鑰</button></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);
  const $ = id => document.getElementById(id);
  const statusEl = $('ghp-status');
  function status(msg, type) { statusEl.innerHTML = msg || ''; statusEl.className = msg ? 'show ' + (type || '') : ''; }
  function openModal(showToken) {
    modal.classList.add('open');
    if (showToken || !token) {
      $('ghp-token-box').classList.add('open');
      if (!token) status('第一次使用，請先在下面貼上金鑰喔～', 'warn');
    }
  }
  $('ghp-close').onclick = () => modal.classList.remove('open');
  modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });
  $('ghp-token-link').onclick = () => $('ghp-token-box').classList.toggle('open');

  // 工具列：「上傳圖片」放進📝內容，「發布到網站」放在最右邊
  const exportBtn = document.getElementById('btn-export-layout');
  if (exportBtn) {
    const mk = (html, parent, before) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = html;
      b.addEventListener('click', () => openModal(false));
      parent.insertBefore(b, before);
      return b;
    };
    mk('🖼️ 上傳圖片', document.getElementById('et-content'), null);
    mk('<span>🚀</span>發布', document.querySelector('#edit-toolbar .et-bar'), null).className = 'et-btn et-pub';
  }

  // ---- 金鑰設定 ----
  $('ghp-token').value = token;
  $('ghp-token-save').onclick = async () => {
    const t = cleanToken($('ghp-token').value);
    $('ghp-token').value = t;
    const problem = tokenProblem(t);
    if (problem) { status(problem, 'err'); return; }
    token = t;
    try { localStorage.setItem(TOKEN_KEY, token); } catch (e) {}
    status('測試連線中…');
    try {
      for (const repo of [SITE_REPO, IMAGE_REPO]) {
        const r = await fetch(api(repo), { headers: headers() });
        if (r.status === 401) throw new Error('金鑰無效，請重新複製一次');
        if (!r.ok) throw new Error('金鑰沒有勾選 ' + repo.repo + '，請回 GitHub 把它加進金鑰的 Repository access');
        const j = await r.json();
        if (!j.permissions || !j.permissions.push) throw new Error(repo.repo + ' 只有讀取權限，請把 Contents 改成 Read and write');
      }
      status('連線成功！官網和圖片倉庫都可以寫入了 🎉', 'ok');
      $('ghp-token-box').classList.remove('open');
    } catch (e) { status(e.message, 'err'); }
  };
  $('ghp-token-clear').onclick = () => {
    token = ''; $('ghp-token').value = '';
    try { localStorage.removeItem(TOKEN_KEY); } catch (e) {}
    status('已清除這台裝置上的金鑰', 'ok');
  };
  const needToken = () => {
    if (token) return false;
    $('ghp-token-box').classList.add('open');
    status('請先設定金鑰', 'warn');
    return true;
  };

  // ---- 發布到網站 ----
  async function readSiteFile() {
    const r = await fetch(api(SITE_REPO) + '/contents/' + encPath(SITE_REPO.path) + '?ref=' + SITE_REPO.branch, { headers: headers(), cache: 'no-store' });
    if (r.status === 404) throw new Error('在 ' + SITE_REPO.repo + ' 裡找不到 ' + SITE_REPO.path + '，或金鑰沒有勾選這個倉庫');
    if (!r.ok) throw new Error(friendlyError(r.status, SITE_REPO.repo));
    const j = await r.json();
    let text;
    if (j.content) {
      const bytes = Uint8Array.from(atob(j.content.replace(/\n/g, '')), c => c.charCodeAt(0));
      text = new TextDecoder().decode(bytes);
    } else {
      // 檔案超過 1MB 時 GitHub 不會直接附內容，改用原始檔格式讀取
      const raw = await fetch(api(SITE_REPO) + '/contents/' + encPath(SITE_REPO.path) + '?ref=' + SITE_REPO.branch,
        { headers: Object.assign(headers(), { 'Accept': 'application/vnd.github.raw' }), cache: 'no-store' });
      if (!raw.ok) throw new Error(friendlyError(raw.status, SITE_REPO.repo));
      text = await raw.text();
    }
    return { sha: j.sha, text };
  }

  $('ghp-publish').onclick = async () => {
    if (needToken()) return;
    const btn = $('ghp-publish');
    btn.disabled = true;
    try {
      persistConfig(false);                  // 先把畫面上的修改存好
      status('讀取 GitHub 上最新的官網檔案…');
      const { sha, text } = await readSiteFile();
      let html;
      try { html = injectConfigIntoHtml(text); }
      catch (e) { throw new Error('GitHub 上的 ' + SITE_REPO.path + ' 裡找不到 CUSTOM_SITE_CONFIG，請確認檔案是官網的 index.html'); }
      // 📅 在網站上改過行程小卡片的話，順便更新 schedule.csv 和大家訂閱的行事曆
      let schNote = '';
      const csvNow = window.ribiSchedulesToCsv ? window.ribiSchedulesToCsv() : '';
      if (csvNow && window.ribiSchCsvSnap && csvNow !== window.ribiSchCsvSnap) {
        status('更新行程 CSV 和大家訂閱的行事曆…');
        const sha64 = async p => {
          const r = await fetch(api(SITE_REPO) + '/contents/' + p + '?ref=' + SITE_REPO.branch, { headers: headers(), cache: 'no-store' });
          if (r.status === 404) return { sha: null, text: '' };
          if (!r.ok) throw new Error(friendlyError(r.status, SITE_REPO.repo));
          const j = await r.json();
          return { sha: j.sha, text: new TextDecoder().decode(Uint8Array.from(atob((j.content || '').replace(/\n/g, '')), c => c.charCodeAt(0))) };
        };
        const c = await sha64('schedule.csv');
        if (c.text && window.ribiNormCsv(c.text) !== window.ribiSchCsvSnap && !confirm('GitHub 上的行程 CSV 在你打開網頁之後被改過了，要用畫面上的行程蓋掉它嗎？')) throw new Error('已取消，沒有發布任何東西 👌');
        await putFile(SITE_REPO, 'schedule.csv', bytesToBase64(new TextEncoder().encode(csvNow)), 'Update schedule.csv', c.sha);
        window.ribiSchCsvSnap = csvNow; window.ribiSchHadNext = window.ribiNormCsv(csvNow).includes('\r\n下週,');
        try { const ic = await sha64('schedule.ics'); await putFile(SITE_REPO, 'schedule.ics', bytesToBase64(new TextEncoder().encode(window.ribiScheduleIcs(ic.text))), 'Update schedule.ics', ic.sha); }
        catch (err) { schNote = '<br><small>⚠️ 但訂閱用的行事曆沒更新成功：' + err.message + '</small>'; }
        schNote = '<br>📅 行程 CSV 也一起更新了！' + schNote;
      } else if (csvNow && !window.ribiSchCsvSnap) schNote = '<br><small>⚠️ 這次打開時讀不到行程 CSV，為了安全沒有更新行程，請重新整理再試一次</small>';
      if (html === text) { status((schNote ? '網站內容不用改' + schNote : '目前的內容跟網站上一模一樣，不用發布喔 ✨'), schNote.includes('⚠️') ? 'warn' : 'ok'); return; }
      status('發布中…（檔案比較大，請稍等幾秒）');
      const stamp = new Date().toLocaleString('zh-TW', { hour12: false });
      await putFile(SITE_REPO, SITE_REPO.path, bytesToBase64(new TextEncoder().encode(html)), 'Update ' + SITE_REPO.path, sha);
      status('發布成功 🎉 大約 1～2 分鐘後，所有人都會看到新版官網！' + schNote + '<br><small>（看起來還是舊的話，重新整理一下就好）</small>', schNote.includes('⚠️') ? 'warn' : 'ok');
      if (typeof showToast === 'function') showToast('🚀 已發布到網站！');
    } catch (e) {
      status(e.message, 'err');
    } finally {
      btn.disabled = false;
    }
  };

  // ---- 上傳圖片 ----
  let lastUploadedUrl = '';
  // 縮圖尺寸選單（記在這台裝置的瀏覽器裡，下次打開會維持上次的選擇）
  const SIZE_KEY = 'ghp-image-max-size';
  const sizeSel = $('ghp-size');
  try { const saved = localStorage.getItem(SIZE_KEY); if (saved && sizeSel.querySelector('option[value="' + saved + '"]')) sizeSel.value = saved; } catch (e) {}
  sizeSel.addEventListener('change', () => { try { localStorage.setItem(SIZE_KEY, sizeSel.value); } catch (e) {} });
  const getMaxSize = () => { const n = parseInt(sizeSel.value, 10); return isNaN(n) ? 2000 : n; };
  async function prepareImage(file, forceMax) {
    const ext = (file.name.split('.').pop() || 'png').toLowerCase();
    if (file.type === 'image/gif' || file.type === 'image/svg+xml') return { blob: file, ext };
    try {
      const bmp = await createImageBitmap(file);
      const maxSide = forceMax || getMaxSize();
      const scale = maxSide > 0 ? Math.min(1, maxSide / Math.max(bmp.width, bmp.height)) : 1;
      const c = document.createElement('canvas');
      c.width = Math.round(bmp.width * scale);
      c.height = Math.round(bmp.height * scale);
      c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
      const blob = await new Promise(res => c.toBlob(res, 'image/webp', 0.88));
      if (!blob || blob.type !== 'image/webp') return { blob: file, ext };
      if (ext === 'webp' && blob.size >= file.size) return { blob: file, ext };
      return { blob, ext: 'webp' };
    } catch (e) { return { blob: file, ext }; }
  }
  function makeFileName(original, ext) {
    const base = original.replace(/\.[^.]+$/, '').replace(/[^A-Za-z0-9_-]+/g, '').slice(0, 30) || 'img';
    const t = new Date();
    const p2 = n => String(n).padStart(2, '0');
    return base + '-' + t.getFullYear() + p2(t.getMonth() + 1) + p2(t.getDate()) + '-' + p2(t.getHours()) + p2(t.getMinutes()) + p2(t.getSeconds()) + '.' + ext;
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { return false; }
  }
  function addRecent(url, previewUrl) {
    const row = document.createElement('div');
    row.className = 'ghp-recent';
    row.innerHTML = '<img alt=""><span></span><button class="ghp-btn">複製網址</button>';
    row.querySelector('img').src = previewUrl;
    row.querySelector('span').textContent = url.split('/').pop();
    row.querySelector('button').onclick = async () => {
      lastUploadedUrl = url;
      status((await copy(url)) ? '已複製網址 📋 現在去點「換圖」，網址會自動帶入' : '網址：' + url, 'ok');
    };
    $('ghp-recent-list').prepend(row);
  }
  async function uploadFile(file) {
    if (needToken()) return;
    if (!file || !file.type.startsWith('image/')) { status('請選擇圖片檔喔', 'warn'); return; }
    try {
      status('處理圖片中…');
      const { blob, ext } = await prepareImage(file);
      const name = makeFileName(file.name, ext);
      const path = IMAGE_REPO.folder + '/' + name;
      status('上傳中…（' + Math.round(blob.size / 1024) + 'KB' + (getMaxSize() ? '・最長邊 ' + getMaxSize() + 'px 以內' : '・原尺寸') + '）');
      await putFile(IMAGE_REPO, path, bytesToBase64(new Uint8Array(await blob.arrayBuffer())), 'Add files via upload');
      const url = 'https://raw.githubusercontent.com/' + IMAGE_REPO.owner + '/' + IMAGE_REPO.repo + '/' + IMAGE_REPO.branch + '/' + encPath(path);
      lastUploadedUrl = url;
      addRecent(url, URL.createObjectURL(blob));
      const copied = await copy(url);
      status('上傳成功 🎉 ' + (copied ? '網址已複製！' : '') + '<br>接著關掉這個視窗，點要換的圖的「換圖」，網址會自動帶入，按確定就好～<br><small>換好之後記得按「🚀 發布到網站」</small>', 'ok');
    } catch (e) { status(e.message, 'err'); }
  }
  // 給「🌄 設定背景」用：固定縮到最長邊 2000px 後上傳，回傳網址
  window.ribiUploadBg = async function (file, max = 2000, prefix = 'bg-') {
    if (!file.type.startsWith('image/')) throw new Error('請選擇圖片檔喔');
    const { blob, ext } = await prepareImage(file, max);
    const path = IMAGE_REPO.folder + '/' + makeFileName(prefix + file.name, ext);
    await putFile(IMAGE_REPO, path, bytesToBase64(new Uint8Array(await blob.arrayBuffer())), 'Add files via upload');
    return { url: 'https://raw.githubusercontent.com/' + IMAGE_REPO.owner + '/' + IMAGE_REPO.repo + '/' + IMAGE_REPO.branch + '/' + encPath(path), preview: URL.createObjectURL(blob) };
  };
  window.ribiUploadBg.ready = () => { if (token) return true; openModal(true); return false; };
  const drop = $('ghp-drop');
  $('ghp-file').onchange = e => { uploadFile(e.target.files[0]); e.target.value = ''; };
  ['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('over'); }));
  drop.addEventListener('drop', e => uploadFile(e.dataTransfer.files[0]));

  // ---- 更新 CSV：先預覽檢查，再上傳到官網倉庫 ----
  const CSV_FILES = {
    schedule:   { path: 'schedule.csv',     name: '行程',     preview: t => { applyScheduleCsvText(t); return null; } },
    milestones: { path: 'milestones.csv',   name: '莉程碑',   preview: t => window.ribiPreviewMilestonesCsv(t) },
    mascot:     { path: 'mascot-lines.csv', name: '莉息台詞', preview: t => { window.ribiPreviewMascotCsv(t); return null; } }
  };
  let csvKind = null;
  modal.querySelectorAll('[data-csv]').forEach(btn => btn.addEventListener('click', () => {
    if (needToken()) return;
    csvKind = btn.dataset.csv;
    $('ghp-csv-file').click();
  }));
  // 每種 CSV 應該要有的欄位（用來檢查有沒有選錯檔案）
  const CSV_HEADERS = { schedule: ['週別', '標題'], milestones: ['日期', '內容'], mascot: ['類型', '台詞'] };
  const countRows = t => t.replace(/^﻿/, '').split(/\r?\n/).filter(l => l.trim()).length - 1;
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const confirmBox = $('ghp-csv-confirm');

  $('ghp-csv-file').addEventListener('change', async e => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file || !csvKind) return;
    const kind = csvKind;
    const conf = CSV_FILES[kind];
    confirmBox.innerHTML = '';
    try {
      const buf = new Uint8Array(await file.arrayBuffer());
      const text = new TextDecoder('utf-8').decode(buf);

      // 1. 讀 GitHub 上目前的檔案（拿版本號，也用來比較筆數、取消時還原畫面）
      status('讀取網站上目前的' + conf.name + ' CSV…');
      const r = await fetch(api(SITE_REPO) + '/contents/' + encPath(conf.path) + '?ref=' + SITE_REPO.branch, { headers: headers(), cache: 'no-store' });
      let sha = null, oldText = null;
      if (r.ok) {
        const j = await r.json();
        sha = j.sha;
        if (j.content) {
          const ob = Uint8Array.from(atob(j.content.replace(/\n/g, '')), c => c.charCodeAt(0));
          oldText = new TextDecoder('utf-8').decode(ob);
        }
      } else if (r.status !== 404) throw new Error(friendlyError(r.status, SITE_REPO.repo));

      // 2. 先在畫面上預覽：格式有問題會在這裡出錯，就不會進到確認步驟
      try { conf.preview(text); }
      catch (err) { throw new Error(conf.name + ' CSV 格式有問題，沒有上傳：' + err.message); }

      // 3. 顯示確認內容
      const header = (text.replace(/^﻿/, '').split(/\r?\n/)[0] || '');
      const missing = CSV_HEADERS[kind].filter(h => !header.includes(h));
      const newN = countRows(text), oldN = oldText != null ? countRows(oldText) : null;
      const warns = [];
      if (missing.length) warns.push('這個檔案看起來不像' + conf.name + ' CSV（找不到「' + missing.join('、') + '」欄位），確定沒選錯檔案嗎？');
      if (oldN != null && oldN > 0 && newN < oldN * 0.5) warns.push('新檔案的筆數比網站上少了一半以上（' + oldN + ' → ' + newN + '），確定沒選錯檔案嗎？');
      if (oldText != null && oldText.replace(/^﻿/, '').trim() === text.replace(/^﻿/, '').trim()) warns.push('這個檔案跟網站上的內容一模一樣，上傳也不會有變化喔。');
      const lines = text.replace(/^﻿/, '').split(/\r?\n/).filter(l => l.trim()).slice(0, 5);
      confirmBox.innerHTML =
        '<b class="t">📋 確認要上傳嗎？</b>' +
        '<div class="kv">📄 檔案：<b>' + esc(file.name) + '</b></div>' +
        '<div class="kv">🔄 要更新：<b>' + conf.name + '</b>（' + conf.path + '）</div>' +
        '<div class="kv">📊 筆數：' + (oldN != null ? '網站目前 <b>' + oldN + '</b> 筆 → ' : '') + '新檔案 <b>' + newN + '</b> 筆</div>' +
        warns.map(w => '<div class="warn">⚠️ ' + esc(w) + '</div>').join('') +
        '<pre>' + esc(lines.join('\n')) + (newN > 4 ? '\n…' : '') + '</pre>' +
        '<p class="ghp-tip" style="margin:0.5rem 0 0">畫面上已經先換成新內容了，可以關掉這個視窗看看預覽效果，再回來按確認。</p>' +
        '<div class="ghp-row"><button class="ghp-btn" id="ghp-csv-ok">確認上傳 ✦</button><button class="ghp-btn ghost" id="ghp-csv-cancel">取消</button></div>';
      status(warns.length ? '請確認一下上傳內容 ⚠️' : '預覽好了，請確認上傳內容 👀', warns.length ? 'warn' : '');

      // 取消：畫面恢復成網站目前的內容，什麼都不上傳
      $('ghp-csv-cancel').onclick = () => {
        confirmBox.innerHTML = '';
        if (oldText != null) { try { conf.preview(oldText); } catch (err) { /* 還原失敗就算了，重新整理就會恢復 */ } }
        status('已取消，沒有上傳任何東西 👌（畫面也恢復成網站目前的內容了）', 'ok');
      };
      // 確認：才真正上傳
      $('ghp-csv-ok').onclick = async () => {
        const okBtn = $('ghp-csv-ok');
        okBtn.disabled = true; $('ghp-csv-cancel').disabled = true;
        try {
          status('上傳' + conf.name + ' CSV 中…');
          const stamp = new Date().toLocaleString('zh-TW', { hour12: false });
          await putFile(SITE_REPO, conf.path, bytesToBase64(buf), 'Update ' + conf.path, sha);
          let calNote = '';
          if (kind === 'schedule') {   // 📅 大家訂閱的行事曆也一起更新
            try {
              status('更新大家訂閱的行事曆…');
              const ir = await fetch(api(SITE_REPO) + '/contents/schedule.ics?ref=' + SITE_REPO.branch, { headers: headers(), cache: 'no-store' });
              let icsSha = null, oldIcs = '';
              if (ir.ok) { const ij = await ir.json(); icsSha = ij.sha; oldIcs = new TextDecoder().decode(Uint8Array.from(atob((ij.content || '').replace(/\n/g, '')), c => c.charCodeAt(0))); }
              else if (ir.status !== 404) throw new Error(friendlyError(ir.status, SITE_REPO.repo));
              await putFile(SITE_REPO, 'schedule.ics', bytesToBase64(new TextEncoder().encode(buildScheduleIcs(csvToSchedules(text), oldIcs))), 'Update schedule.ics', icsSha);
            } catch (err) { calNote = '<br><small>⚠️ 但訂閱用的行事曆沒更新成功：' + esc(err.message) + '</small>'; }
          }
          confirmBox.innerHTML = '';
          status('✅ ' + conf.name + ' CSV 已更新（共 ' + newN + ' 筆）！大約 1～2 分鐘後大家就會看到新內容 🎉' + calNote, calNote ? 'warn' : 'ok');
          if (typeof showToast === 'function') showToast('📅 ' + conf.name + ' CSV 已上傳！');
        } catch (err) {
          status(err.message, 'err');
          okBtn.disabled = false; $('ghp-csv-cancel').disabled = false;
        }
      };
    } catch (err) {
      status(err.message, 'err');
    }
  });

  // 「換圖」時，自動把剛上傳的圖片網址帶進輸入框
  const nativePrompt = window.prompt.bind(window);
  window.prompt = function (message, defaultValue) {
    if (lastUploadedUrl && /圖片網址/.test(String(message || ''))) {
      const url = lastUploadedUrl;
      lastUploadedUrl = '';      // 用一次就好，避免下一次換圖又帶入同一張
      return nativePrompt(message, url);
    }
    return nativePrompt(message, defaultValue);
  };
})();
  }
};
