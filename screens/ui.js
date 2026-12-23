'use strict';
/* 画面共通の小さな部品(このアプリ内だけ)。画面の状態は持たない(純粋な生成関数だけ)。
   ・window.JUNBI_UI = { uid, today, fmt, list, obj, field, input, textarea, select, btn, openOv, delBtn }
   ・操作は全部 api.Tap.bind(click禁止)。select と file input だけネイティブイベント */
(function(){
  function uid(){ return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function pad(n){ return (n < 10 ? '0' : '') + n; }
  function today(){ var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  /* {n} などの差し替え */
  function fmt(s, map){ var out = String(s); for(var k in map){ out = out.split('{' + k + '}').join(String(map[k])); } return out; }
  /* 保存した一覧を読む。配列でなければ [](形の違う控えを読んだときなど)・オブジェクトでない行は除く */
  function isObj(x){ return !!x && typeof x === 'object' && !Array.isArray(x); }
  function list(api, key){ var v = api.load(key, []); return Array.isArray(v) ? v.filter(isObj) : []; }
  /* 保存した1件(表紙の1行など)を読む。普通のオブジェクトでなければ def */
  function obj(api, key, def){ var v = api.load(key, null); return isObj(v) ? v : def; }

  function input(type, ph, value){
    var i = document.createElement('input');
    i.type = type || 'text';
    if(ph) i.placeholder = ph;
    if(value != null) i.value = value;
    return i;
  }
  function textarea(ph, value, rows){
    var t = document.createElement('textarea');
    if(ph) t.placeholder = ph;
    if(value != null) t.value = value;
    t.rows = rows || 2;
    return t;
  }
  function select(options, value){
    var s = document.createElement('select');
    for(var i = 0; i < options.length; i++){
      var o = document.createElement('option');
      o.value = options[i].value; o.textContent = options[i].label;
      s.appendChild(o);
    }
    if(value != null) s.value = value;
    return s;
  }
  /* ラベル付きの欄 */
  function field(api, label, ctrl){
    var f = api.el('div', 'field');
    if(label){ f.appendChild(api.el('label', null, label)); }
    f.appendChild(ctrl);
    return f;
  }
  function btn(api, cls, text, fn){
    var b = api.el('button', 'btn' + (cls ? ' ' + cls : ''), text);
    api.Tap.bind(b, fn);
    return b;
  }
  /* 2段階の「けす」: 1回目で文言が「ほんとうに けしますか?」に変わり、2回目で実行。
     DEL_WAIT ミリ秒 何もしなければ元の文言に戻る(構えたまま残ると、あとで触っただけで消える。今日の記録帳と同じ4秒) */
  var DEL_WAIT = 4000;
  function delBtn(api, fn){
    var armed = false, timer = 0, label = '';
    var b = api.el('button', 'btn danger', api.T('common.del'));
    function disarm(){ armed = false; clearTimeout(timer); b.textContent = label; }
    api.Tap.bind(b, function(){
      if(!armed){
        armed = true;
        label = b.textContent;   // 呼ぶ側が文言を変えている(「言えた ことの きろくを けす」)ので、押した時の字を覚える
        b.textContent = api.T('common.delConfirm');
        clearTimeout(timer);
        timer = setTimeout(disarm, DEL_WAIT);
        return;
      }
      disarm();
      fn();
    });
    return b;
  }
  /* 相手に見せる全画面(.ov)。build(box) で中身を作る。閉じるボタンは共通。戻り値=閉じる関数 */
  function openOv(api, build, onClose){
    var ov = api.el('div', 'ov show-white');
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', api.T('common.showClose'));
    /* 「もっと 大きく」(2026-11-11): この画面だけ字を大きくする(設定の文字の大きさとは別・保存しない)。
       0=ふつう → 1 → 2 のあと「ふつうの 大きさ」で 0 に戻る */
    var zoom = 0;
    var zb = api.el('button', 'btn small ov-zoom', api.T('common.showBigger'));
    zb.type = 'button';
    api.Tap.bind(zb, function(){
      zoom = zoom >= 2 ? 0 : zoom + 1;
      ov.classList.remove('zoom1', 'zoom2');
      if(zoom) ov.classList.add('zoom' + zoom);
      zb.textContent = api.T(zoom >= 2 ? 'common.showNormal' : 'common.showBigger');
    });
    ov.appendChild(zb);
    var box = api.el('div', 'ov-body');
    build(box);
    ov.appendChild(box);
    var close = api.el('button', 'ov-close', api.T('common.showClose'));
    function doClose(){ if(ov.parentNode) ov.parentNode.removeChild(ov); if(onClose) onClose(); }
    api.Tap.bind(close, doClose);
    ov.appendChild(close);
    document.body.appendChild(ov);
    try{ close.focus(); }catch(_){}
    return doClose;
  }
  window.JUNBI_UI = { uid: uid, today: today, fmt: fmt, list: list, obj: obj, input: input, textarea: textarea, select: select, field: field, btn: btn, delBtn: delBtn, openOv: openOv, DEL_WAIT: DEL_WAIT };
})();
