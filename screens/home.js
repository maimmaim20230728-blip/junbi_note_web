'use strict';
/* 画面: ホーム
   ・表紙の1行(だれのことを書くか) = api.load('note.v1').who
   ・最上段「いま つたえたい ことを 1つ たす」= items.v1 に追加(1行+任意の詳しい説明)
   ・大ボタン: 1枚 / はじめて行くときの1枚 / 年表 / 窓口 / 薬
   ・制度の説明は困りごと制度ガイド(外部リンク・別タブ)へ。免責(手帳ではない・医療的判断や診断はしない)を常時表示 */
(function(){
  var GUIDE_URL = 'https://maimmaim20230728-blip.github.io/seido_guide_web/';

  /* 'YYYY-MM-DD' を その言葉の短い日付に(年が今年と違うときは年も)。アラビア語も西暦で出す */
  var DATE_TAG = { ja:'ja-JP', en:'en-US', de:'de-DE', fr:'fr-FR', es:'es-ES', it:'it-IT', pt:'pt-PT', nl:'nl-NL', sv:'sv-SE', ko:'ko-KR', zh:'zh-CN', ar:'ar-u-ca-gregory' };
  function dayText(day, today, lang){
    var d = new Date(Number(day.slice(0, 4)), Number(day.slice(5, 7)) - 1, Number(day.slice(8, 10)));
    var opt = { month:'short', day:'numeric' };
    if(day.slice(0, 4) !== today.slice(0, 4)) opt.year = 'numeric';
    try{ return d.toLocaleDateString(DATE_TAG[lang] || 'ja-JP', opt); }catch(_){ return day; }
  }

  /* 開いたまま 日が変わっても「つぎの 予約: きょう」が残らないように、前面に戻ったときに その1行だけ描き直す(打ちかけの字はそのまま) */
  var redrawNext = null;
  function onShown(){ if(redrawNext && document.visibilityState !== 'hidden') redrawNext(); }
  try{
    document.addEventListener('visibilitychange', onShown);
    window.addEventListener('pageshow', onShown);
  }catch(_){}

  window.SCREENS.register('home', {
    render: function(c, api){
      var U = window.JUNBI_UI, T = api.T;
      var note = U.obj(api, 'note.v1', { who:'' });
      var items = U.list(api, 'items.v1');

      c.appendChild(api.el('h1', 'scr-title', T('screen.home.title')));
      c.appendChild(api.el('p', 'tagline', T('app.tagline')));

      /* --- いま つたえたい ことを 1つ たす(最上段) --- */
      /* 書きかけ = draft.homeAdd = { title, detail }(2026-10-30・場面の手引きと同じ形): 書くたびに残し、下ナビや名前で離れても消えない。「たす」で消す */
      var DRAFT = 'draft.homeAdd';
      var dr = api.load(DRAFT, null);
      if(!dr || typeof dr !== 'object' || Array.isArray(dr)) dr = {};
      var add = api.el('div', 'card add-card');
      add.appendChild(api.el('h2', 'sec-h first', T('screen.home.addTitle')));
      var title = U.input('text', T('screen.home.addPh'), typeof dr.title === 'string' ? dr.title : '');
      title.id = 'home-add-title';
      var detail = U.textarea(T('screen.home.detailPh'), typeof dr.detail === 'string' ? dr.detail : '', 2);
      detail.id = 'home-add-detail';
      function keepAdd(){
        if(!title.value && !detail.value) api.remove(DRAFT);
        else api.save(DRAFT, { title:title.value, detail:detail.value });
      }
      title.addEventListener('input', keepAdd);
      detail.addEventListener('input', keepAdd);
      add.appendChild(U.field(api, null, title));
      add.appendChild(U.field(api, null, detail));
      var addBtn = U.btn(api, 'primary wide', T('screen.home.addBtn'), function(){
        var t = String(title.value || '').trim();
        if(!t){ api.toast(T('screen.home.needTitle')); return; }
        var list = U.list(api, 'items.v1');
        list.push({ id: U.uid(), title: t, detail: String(detail.value || '').trim(), created: Date.now() });
        if(!api.save('items.v1', list)){ api.toast(T('common.storageFull')); return; }
        title.value = ''; detail.value = '';
        api.remove(DRAFT);
        api.markSaved();   // 戻るボタン(Play版)の書きかけの印を消す
        api.toast(T('screen.home.added'));
        countEl.textContent = U.fmt(T('screen.home.count'), { n: list.length });
      });
      addBtn.id = 'home-add-btn';
      add.appendChild(addBtn);
      var countEl = api.el('p', 'hint', U.fmt(T('screen.home.count'), { n: items.length }));
      countEl.id = 'home-count';
      add.appendChild(countEl);
      c.appendChild(add);

      /* --- つぎの 予約(窓口の「次の予約」で 今日以降の いちばん近い日)。
         ホームは人に見られることがあるので、窓口の名前は出さず日付だけ。無ければ出さない --- */
      var nextBox = api.el('div');
      c.appendChild(nextBox);
      var drawnDay = '';
      function drawNext(){
        var today = U.today();
        if(today === drawnDay) return;
        drawnDay = today;
        nextBox.textContent = '';
        var nextDay = '';
        U.list(api, 'places.v1').forEach(function(r){
          var d = String(r.next || '');
          if(/^\d{4}-\d{2}-\d{2}$/.test(d) && d >= today && (!nextDay || d < nextDay)) nextDay = d;
        });
        if(!nextDay) return;
        var parts = U.fmt(T('screen.home.nextAppt'), { d: '\n' }).split('\n');
        var nb = api.el('button', 'btn wide next-appt');
        nb.id = 'home-next';
        nb.type = 'button';
        nb.appendChild(api.el('span', null, parts[0]));
        var dv = api.el('span', 'next-date', nextDay === today ? T('common.today') : dayText(nextDay, today, api.lang));
        nb.appendChild(dv);
        if(parts[1]) nb.appendChild(api.el('span', null, parts[1]));
        api.Tap.bind(nb, function(){ api.go('madoguchi'); });
        nextBox.appendChild(nb);
      }
      drawNext();
      redrawNext = drawNext;

      /* --- 大ボタン --- */
      function big(id, ico, label, scr, primary){
        var b = api.el('button', 'big-btn' + (primary ? ' primary' : ''));
        b.id = id;
        b.appendChild(api.el('span', 'ico', ico));
        b.appendChild(api.el('span', 'lbl', label));
        api.Tap.bind(b, function(){ api.go(scr); });
        return b;
      }
      c.appendChild(big('home-go-ichimai', '📄', T('screen.home.goList'), 'ichimai', true));
      c.appendChild(big('home-go-shokai', '🆕', T('screen.home.firstBtn'), 'shokai'));
      var g = api.el('div', 'grid2');
      g.appendChild(big('home-go-nenpyo', '📅', T('screen.home.nenpyoBtn'), 'nenpyo'));
      g.appendChild(big('home-go-madoguchi', '🏥', T('screen.home.madoBtn'), 'madoguchi'));
      g.appendChild(big('home-go-kusuri', '💊', T('screen.home.kusuriBtn'), 'kusuri'));
      c.appendChild(g);

      /* --- 表紙の1行 --- */
      var cover = api.el('div', 'card');
      cover.appendChild(api.el('h2', 'sec-h first', T('screen.home.whoLabel')));
      var who = U.input('text', T('screen.home.whoPh'), note.who || '');
      who.id = 'home-who';
      var row = api.el('div', 'row');
      who.style.flex = '1';
      row.appendChild(who);
      var whoBtn = U.btn(api, '', T('screen.home.whoSave'), function(){
        var n = U.obj(api, 'note.v1', { who:'' });
        n.who = String(who.value || '').trim();
        if(!api.save('note.v1', n)){ api.toast(T('common.storageFull')); return; }
        if(!String(title.value || '') && !String(detail.value || '')) api.markSaved();   // 上の「たす」欄に書きかけが無いときだけ
        api.toast(T('screen.home.whoSaved'));
      });
      whoBtn.id = 'home-who-save';
      row.appendChild(whoBtn);
      cover.appendChild(row);
      c.appendChild(cover);

      /* --- 制度ガイドへの外部リンク(1つだけ) --- */
      var p = api.el('p', 'credit');
      var a = api.el('a', null, T('screen.home.guideLink'));
      a.id = 'home-guide-link';
      a.href = GUIDE_URL; a.target = '_blank'; a.rel = 'noopener';
      p.appendChild(a);
      c.appendChild(p);

      /* --- 免責 --- */
      var d = api.el('p', 'note', T('screen.home.disclaimer'));
      d.id = 'home-disclaimer';
      c.appendChild(d);
      c.appendChild(api.el('p', 'hint', T('screen.home.exitHint')));
    }
  });
})();
