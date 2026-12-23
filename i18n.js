/* 相談と受診の前に・そよぎ 多言語テーブル(そよぎアプリ・キット v1・12言語)
   ・window.JUNBI_I18N = { ja, en, de, fr, es, it, pt, nl, sv, ko, zh, ar }
   ・キー構造は全言語で完全一致(_check.js が ja を正として構造・配列要素数を機械照合)
   ・🔴 BUILDER: 文言は ja と en の両方に同じキーで足す。画面固有は screen.<画面id>.* に置く。
     de〜ar の10言語は、翻訳Workflowで差し替えるまで en を自動で流用する(末尾の仮置き)
   ・{n} などのプレースホルダは app.js/screens が実値に差し替える(訳文でも記号のまま残す)
   ・set.lang は言語切替ラベルなので全言語 'ことば / Language' 固定
   ・ar は RTL。app.js が document.dir='rtl' にする
   ・ひらがな: 本人が読む操作文言はひらがな主体。相手に見せる文(みせる画面等)は漢字で曖昧さを消す */
(function(){
'use strict';

/* ============ ja(正) ============ */
var ja = {
  app: { name:'相談と受診の前に・そよぎ', short:'相談と受診の前に', tagline:'伝えたいことを貯めて、大事な順の1枚に。', exit:'× とじる' },
  nav: { home:'ホーム', ichimai:'1枚', nenpyo:'年表', madoguchi:'窓口', kusuri:'くすり', set:'せってい' },
  common: {
    ok:'OK', cancel:'やめる', save:'ほぞんする', del:'けす', back:'もどる', close:'とじる',
    yes:'はい', no:'いいえ', add:'ついか', edit:'なおす', next:'つぎ', prev:'まえ', done:'できた',
    saved:'ほぞんしました ✓', saveFail:'ほぞんできませんでした', storageFull:'いっぱいで ほぞんできません',
    deleted:'けしました', delConfirm:'ほんとうに けしますか?', empty:'まだ なにも ありません',
    optional:'ぜんぶ 書かなくても だいじょうぶです。', today:'きょう',
    show:'相手に 見せる', showClose:'とじる(自分の 画面に もどる)',
    showBigger:'もっと 大きく', showNormal:'ふつうの 大きさ',
    backConfirm:'書いたことは まだ ほぞんしていません。すてて もどりますか?',
    discardOpen:'書いた ことは まだ ほぞんして いません。すてて べつの 欄を ひらきますか?',
    photo: {
      camera:'カメラで とる', roll:'しゃしんから えらぶ',
      cropTitle:'しゃしんを 切りとる', cropHint:'ゆびで うごかすか、やじるしで あわせて、スライダーで 大きさを かえます。',
      zoom:'大きさ', panUp:'うえへ', panDown:'したへ', panLeft:'ひだりへ', panRight:'みぎへ',
      make:'これで きめる', fail:'しゃしんを よみこめませんでした'
    }
  },
  set: {
    hNormal:'ふだんの せってい',
    hBackup:'きしゅへんこう(バックアップ)',
    fs:'もじの大きさ', fsSizes:['ふつう','大きい','とても大きい'],
    lang:'ことば / Language',
    theme:'いろ', themes:['みどり','みずいろ','しろ','くろ'],
    bgm:'BGM', bgms:['なし','みどりの音','あおの音'],
    sound:'タップ音', on:'ON', off:'OFF',
    bkHint:'あたらしい スマホに うつるときは、「かきだす」で ファイルを ほぞんして、あたらしい スマホで「よみこむ」を おしてください。',
    bkExport:'かきだす', bkImport:'よみこむ',
    exported:'かきだしました ✓', imported:'よみこみました ✓', importFail:'よみこめませんでした',
    importConfirm:'いまの ないようは、ファイルの ないように おきかわります。よみこみますか?',
    lastExport:'さいごに かきだした 日: {d}', lastExportNone:'まだ かきだして いません',
    note:'書いたことは すべて この端末の中だけに ほぞんされます。どこにも 送られません。',
    privacy:'プライバシーポリシー',
    credit:'アプリ開発：介護と支援の相談どころ そよぎ'
  },
  /* はじめての つかいかた(app.js openGuide・初回に必ず出す・2026-09-30)。heads と bodies は同じ数。
     ボタン名は画面の文字と同じにする(変えたら ここも)。隠れた入口は無い=GUIDE_AGAIN true(せっていから もう一度 見られる) */
  guide: {
    title:'つかいかた', step:'{n} / {m}', start:'はじめる', again:'もういちど 見る',
    heads:[
      '相談と受診の前に・そよぎ へ ようこそ',
      'まず ホームで 1つ たす',
      '「1枚」で 大事な 順に ならべる',
      '窓口の あとは「言えた」を つける',
      'はじめて 行くときの 1枚',
      '年表・窓口・くすり',
      '書いた ことは この 端末の 中だけ',
      '見やすく する'
    ],
    bodies:[
      'このアプリは、病院や 相談窓口に 行く 前に、伝えたい ことを ためておく ノートです。本人でも、家族でも 使えます。\n行った あとは、言えなかった ことを 次回に のこせます。\n医療的な 判断は しません。あぶない ときは 119 か 110、または 窓口へ。',
      'ホームの いちばん 上「いま つたえたい ことを 1つ たす」に ひとこと 書いて、「たす」を おします。たした ことは「1枚」に たまります。\nホームの 下の「だれの ことを 書く ノートですか(表紙の 1行)」に「わたし」や「母」などと 書いて「きめる」を おすと、相手に 見せる 画面の 上に 出ます。',
      '下の「1枚」を おすと、たまった ことが ならびます。「▲ うえへ」「▼ したへ」で 大事な 順に します。「なおす」で 書きなおしたり けしたり できます。\n「見せる 数」で 3〜5 を えらんで「相手に 見せる」を おすと、上から その 数だけ 大きな 字で 出ます。\nもどるときは「とじる(自分の 画面に もどる)」を おします。',
      '窓口から もどったら、「1枚」の「窓口の あとに つける(言えた / 言えなかった)」を おします。\n言えた ことは「言えた」を おすと、下の「言えた こと」に うつります。\n言えなかった ことは そのまま のこり、次回の 1枚に なります。おわったら「つけおわる」を おします。',
      'はじめて 行く ところには、ホームの「はじめて 行くときの 1枚」が 使えます。\n「こまっている 場面」「いつから」「体と 気持ちの 変化」「して ほしいこと」の 4つを 書きます。ぜんぶ 書かなくても だいじょうぶです。\n「ほぞんする」で のこし、「相手に 見せる」で そのまま 見せられます。',
      '「年表」は「できごとを たす」で、受診・言われた病名・薬・出来事を 書きます。日づけの 順に ならび、相手に 見せる しゅるいは 自分で えらべます。\n「窓口」は「窓口を たす」で、担当者・次の 予約・言われた こと・約束を 窓口ごとに 書きます。\n「くすり」は「薬を たす」で、いま 出ている 薬の 名前を ならべて おきます。\n相手に 見せる 期間は「ぜんぶ」か「直近1年だけ」を えらべます。「次の 予約」を 入れると、ホームに つぎの 日づけが 出ます。',
      '書いた ことは すべて この 端末の 中だけに ほぞんされ、どこにも 送られません。登録も いりません。\nスマホを かえるときは、「せってい」の「かきだす」で ファイルを のこし、あたらしい スマホで「よみこむ」を おします。\nだれかに 見られたく ない ときは、右上の「× とじる」を おすと、すぐに 別の ページに うつれます。',
      '「せってい」で「もじの大きさ」(ふつう・大きい・とても大きい)や「いろ」(みどり・みずいろ・しろ・くろ)を かえられます。\nことばは 右上の「Language」で えらべます。\nこの 案内は「せってい」の「つかいかた」の「もういちど 見る」で、いつでも もう一度 見られます。'
    ]
  },
  screen: {
    home: {
      title:'相談と受診の前に',
      whoLabel:'だれの ことを 書く ノートですか(表紙の 1行)',
      whoPh:'れい: わたし / 母 / 家族の名前',
      whoSave:'きめる',
      whoSaved:'表紙を ほぞんしました ✓',
      addTitle:'いま つたえたい ことを 1つ たす',
      addPh:'ひとこと で(れい: 夜 ねむれない)',
      detailPh:'くわしく(書かなくても いい)',
      addBtn:'たす',
      added:'たしました ✓ 「1枚」に たまります',
      needTitle:'ひとこと を 書いてください',
      count:'いま {n}こ たまっています',
      goList:'1枚を 見る・ならべる',
      firstBtn:'はじめて 行くときの 1枚',
      kusuriBtn:'薬の 一覧',
      nenpyoBtn:'年表',
      madoBtn:'窓口ごとの 記録',
      nextAppt:'つぎの 予約: {d}',
      guideLink:'制度の ことは「困りごと制度ガイド」へ(外部サイト)',
      disclaimer:'このノートは 手帳では ありません。医療的な 判断や 診断は しません。あぶない ときは 119 か 110、または 窓口へ。',
      exitHint:'右上の「× とじる」で すぐに 別の ページに うつれます。'
    },
    ichimai: {
      title:'つたえたい ことの 1枚',
      hint:'大事な 順に ならべます。上から {n}こ を 相手に 見せます。',
      nLabel:'見せる 数',
      empty:'まだ ありません。ホームの「いま つたえたい こと」から たしてください。',
      up:'▲ うえへ', down:'▼ したへ',
      editTitlePh:'ひとこと', editDetailPh:'くわしく(書かなくても いい)',
      afterBtn:'窓口の あとに つける(言えた / 言えなかった)',
      afterTitle:'窓口の あと: 言えましたか?',
      afterHint:'言えなかった ものは そのまま 次回に のこります。「言えた」は 下の「言えた こと」に うつります。',
      said:'言えた', unsaid:'言えなかった',
      afterDone:'つけおわる',
      saidList:'言えた こと',
      saidClear:'言えた ことの きろくを けす',
      ovHead:'受診で伝えたいこと',
      ovWho:'対象: {who}',
      ovNote:'上から順に大事なことです。',
      ovDetail:'くわしく',
      sheetEnd:'ここまで 相手に 見せる'
    },
    shokai: {
      title:'はじめて 行くときの 1枚',
      hint:'4つの 欄に 書きます。ぜんぶ 書かなくても だいじょうぶです。',
      scene:'こまっている 場面', scenePh:'れい: 朝 起きられず、学校や 仕事に 行けない 日が ある',
      since:'いつから', sincePh:'れい: 今年の 春ごろから',
      change:'体と 気持ちの 変化', changePh:'れい: 食欲が おちた。ちょっとした ことで なみだが 出る',
      wish:'して ほしいこと', wishPh:'れい: まず 話を 聞いてほしい。ねむりの ことを 相談したい',
      ovHead:'初めての相談で伝えたいこと',
      ovScene:'困っている場面', ovSince:'いつから', ovChange:'体と気持ちの変化', ovWish:'してほしいこと',
      ovEmpty:'(まだ書いていません)'
    },
    nenpyo: {
      title:'年表',
      hint:'受診・言われた病名・薬・出来事を 1本の 一覧に。日づけの 順に ならびます。',
      addBtn:'できごとを たす',
      needText:'ないよう を 書いてください',
      date:'日づけ', kind:'しゅるい', text:'ないよう', textPh:'れい: 内科を 受診。血液検査',
      feel:'実感(本人)', feelPh:'れい: 少し ねむくなる',
      look:'様子(家族)', lookPh:'れい: 夕方に 落ちついて 見えた',
      kinds:{ visit:'受診', diag:'言われた病名', medStart:'薬の開始', medChange:'薬の変更', medStop:'薬の中止', event:'出来事' },
      rangeTitle:'相手に 見せる 範囲(しゅるい)',
      rangeHint:'はじめは 最小限です。見せたい しゅるいだけ 選んでください。',
      rangeFeel:'薬の「実感・様子」も 見せる',
      spanLabel:'相手に 見せる 期間', spanAll:'ぜんぶ', spanYear:'直近1年だけ',
      ovYearNote:'直近1年（{d}以降）の経過です。これより前のことは含んでいません。',
      ovNoDate:'日付なし',
      empty:'まだ ありません。',
      medWarn:'薬の ことは 自分の 判断で やめたり 量を かえたり しないで ください。',
      ovHead:'これまでの経過',
      ovFeel:'実感(本人)', ovLook:'様子(家族)',
      ovEmpty:'(見せる範囲に入るものがありません)'
    },
    madoguchi: {
      title:'窓口ごとの 記録',
      hint:'病院・相談窓口・学校など、窓口ごとに 1枚。',
      addBtn:'窓口を たす',
      name:'窓口の 名前', namePh:'れい: ○○クリニック / 相談支援センター',
      person:'担当者', personPh:'れい: 医師の 山田さん / 相談員の 田中さん',
      next:'次の 予約',
      told:'言われた こと', toldPh:'れい: 2週間 ようすを 見ましょう',
      promise:'約束', promisePh:'れい: ねむれた 日を メモしてくる',
      check:'次に たしかめる 日',
      empty:'まだ ありません。',
      untitled:'(名前なし)',
      needName:'窓口の 名前を 書いてください',
      soon:'もうすぐ'
    },
    kusuri: {
      title:'薬の 一覧',
      warn:'自分の 判断で やめたり 量を かえたり しないで ください。',
      hint:'いま 出されている 薬の 名前を ならべておく 場所です。飲んだ 時刻や「次に 飲める 時刻」は 記録しません。',
      name:'薬の 名前', namePh:'れい: ○○錠',
      note:'メモ', notePh:'れい: 朝と 夕(くわしくは 薬の 説明書の とおり)',
      addBtn:'薬を たす',
      needName:'薬の 名前を 書いてください',
      empty:'まだ ありません。',
      importBtn:'もしもカードの ファイルから 読みこむ',
      importHint:'もしもカードの「かきだす」で 作った ファイル(JSON)を えらぶと、「のんでいる くすり」の 欄を この 一覧の 初期値に します。もしもカードへの 書きもどしは しません。',
      imported:'{n}こ 読みこみました ✓',
      importNone:'ファイルの 薬の 欄が 空でした',
      importDup:'すでに 同じ 名前が あるので 何も たしませんでした',
      importFail:'もしもカードの ファイルでは ないようです'
    }
  }
};

/* ============ en ============ */
var en = {
  app: { name:'Before the Visit - SOYOGI', short:'Before the Visit', tagline:'Collect what you want to say, then show it in order of importance.', exit:'× Close' },
  nav: { home:'Home', ichimai:'Sheet', nenpyo:'Timeline', madoguchi:'Offices', kusuri:'Medicines', set:'Settings' },
  common: {
    ok:'OK', cancel:'Cancel', save:'Save', del:'Delete', back:'Back', close:'Close',
    yes:'Yes', no:'No', add:'Add', edit:'Edit', next:'Next', prev:'Previous', done:'Done',
    saved:'Saved ✓', saveFail:'Could not save', storageFull:'Storage is full, could not save',
    deleted:'Deleted', delConfirm:'Really delete this?', empty:'Nothing here yet',
    optional:'You do not have to fill in everything.', today:'Today',
    show:'Show to the other person', showClose:'Close (back to my screen)',
    showBigger:'Larger text', showNormal:'Normal size',
    backConfirm:'What you wrote is not saved yet. Discard it and go back?',
    discardOpen:'What you wrote is not saved yet. Discard it and open another one?',
    photo: {
      camera:'Take a photo', roll:'Choose from photos',
      cropTitle:'Crop the photo', cropHint:'Drag with a finger or use the arrows, then change the size with the slider.',
      zoom:'Size', panUp:'Up', panDown:'Down', panLeft:'Left', panRight:'Right',
      make:'Use this', fail:'Could not load the photo'
    }
  },
  set: {
    hNormal:'Everyday settings',
    hBackup:'Changing phones (backup)',
    fs:'Text size', fsSizes:['Normal','Large','Very large'],
    lang:'ことば / Language',
    theme:'Color', themes:['Green','Light blue','White','Black'],
    bgm:'Music', bgms:['None','Green tone','Blue tone'],
    sound:'Tap sound', on:'ON', off:'OFF',
    bkHint:'When you move to a new phone, tap "Export" to save a file, then tap "Import" on the new phone.',
    bkExport:'Export', bkImport:'Import',
    exported:'Exported ✓', imported:'Imported ✓', importFail:'Could not import',
    importConfirm:"Your current entries will be replaced with the file's contents. Import it?",
    lastExport:'Last exported: {d}', lastExportNone:'Not exported yet',
    note:'Everything you write is stored only on this device. Nothing is sent anywhere.',
    privacy:'Privacy policy',
    credit:'Developed by SOYOGI, a care and support consultation service'
  },
  guide: {
    title:'How to use', step:'{n} / {m}', start:'Start', again:'Show again',
    heads:[
      'Welcome to Before the Visit - SOYOGI',
      'First, add one thing on Home',
      'Put the "Sheet" in order of importance',
      'After the visit, mark "Said"',
      'Sheet for a first visit',
      'Timeline, Offices and Medicines',
      'What you write stays on this device',
      'Make it easier to read'
    ],
    bodies:[
      'This app is a note for collecting what you want to say before you go to a hospital or a help desk. It can be used by the person themselves or by a family member.\nAfter the visit, you can keep what you could not say for next time.\nIt does not make medical judgments. In danger, call 119 or 110 (Japan), or contact a help desk.',
      'At the top of Home, write a few words under "Add one thing you want to say now" and tap "Add". What you add is kept on the "Sheet".\nFurther down on Home, write "me", "my mother" or similar under "Who is this note about? (one line on the cover)" and tap "Set". It appears at the top of the screens you show to the other person.',
      'Tap "Sheet" at the bottom to see what you collected. Use "▲ Up" and "▼ Down" to put it in order of importance. "Edit" lets you rewrite or delete an item.\nChoose 3 to 5 under "How many to show", then tap "Show to the other person" to show that many from the top in large letters.\nTo go back, tap "Close (back to my screen)".',
      'When you are back from the visit, tap "After the visit: mark said / not said" on the "Sheet".\nTap "Said" for things you said. They move to "Things I said" below.\nThings you could not say stay as they are, ready for next time. When you are done, tap "Finish marking".',
      'For a place you visit for the first time, use "Sheet for a first visit" on Home.\nFill in four fields: "Situations I struggle with", "Since when", "Changes in body and mood" and "What I would like". You do not have to fill in everything.\nTap "Save" to keep it, and "Show to the other person" to show it as it is.',
      '"Timeline": tap "Add an entry" to write visits, condition names you were told, medicines and events. They are sorted by date, and you choose which types to show the other person.\n"Offices": tap "Add an office" to write the contact person, next appointment, what they said and promises for each place.\n"Medicines": tap "Add a medicine" to list the medicines currently prescribed.\nYou can show "Everything" or "Last year only". If you enter a "Next appointment", its date appears on Home.',
      'Everything you write is stored only on this device. Nothing is sent anywhere, and no sign-up is needed.\nWhen you change phones, tap "Export" in "Settings" to save a file, then tap "Import" on the new phone.\nIf you do not want someone to see the screen, tap "× Close" at the top right to move to another page right away.',
      'In "Settings" you can change "Text size" (Normal, Large, Very large) and "Color" (Green, Light blue, White, Black).\nChoose the language with "Language" at the top right.\nYou can see this guide again at any time with "Show again" next to "How to use" in "Settings".'
    ]
  },
  screen: {
    home: {
      title:'Before the Visit',
      whoLabel:'Who is this note about? (one line on the cover)',
      whoPh:'e.g. me / my mother / a family member',
      whoSave:'Set',
      whoSaved:'Cover saved ✓',
      addTitle:'Add one thing you want to say now',
      addPh:'In a few words (e.g. I cannot sleep at night)',
      detailPh:'Details (optional)',
      addBtn:'Add',
      added:'Added ✓ It is kept on the "Sheet"',
      needTitle:'Please write a few words first',
      count:'{n} item(s) collected',
      goList:'See and order the sheet',
      firstBtn:'Sheet for a first visit',
      kusuriBtn:'Medicine list',
      nenpyoBtn:'Timeline',
      madoBtn:'Notes per office',
      nextAppt:'Next appointment: {d}',
      guideLink:'For public support systems, see the "Japan Support Guide" (external site, in Japanese and English)',
      disclaimer:'This note is not an official certificate. It does not make medical judgments or diagnoses. In danger, call 119 or 110 (Japan), or contact a help desk.',
      exitHint:'"× Close" at the top right moves to another page right away.'
    },
    ichimai: {
      title:'Sheet of things to say',
      hint:'Order by importance. The top {n} will be shown to the other person.',
      nLabel:'How many to show',
      empty:'Nothing yet. Add from "Add one thing you want to say now" on Home.',
      up:'▲ Up', down:'▼ Down',
      editTitlePh:'A few words', editDetailPh:'Details (optional)',
      afterBtn:'After the visit: mark said / not said',
      afterTitle:'After the visit: could you say it?',
      afterHint:'Items you could not say stay for next time. Items you said move to "Things I said" below.',
      said:'Said', unsaid:'Not said',
      afterDone:'Finish marking',
      saidList:'Things I said',
      saidClear:'Clear the record of things I said',
      ovHead:'What I want to say at this visit',
      ovWho:'About: {who}',
      ovNote:'Listed from the most important.',
      ovDetail:'Details',
      sheetEnd:'Everything above is shown to the other person'
    },
    shokai: {
      title:'Sheet for a first visit',
      hint:'Four fields. You do not have to fill in everything.',
      scene:'Situations I struggle with', scenePh:'e.g. Some days I cannot get up and miss school or work',
      since:'Since when', sincePh:'e.g. Since around this spring',
      change:'Changes in body and mood', changePh:'e.g. Less appetite. I cry over small things',
      wish:'What I would like', wishPh:'e.g. Please listen first. I want to talk about sleep',
      ovHead:'What I want to say at my first visit',
      ovScene:'Situations I struggle with', ovSince:'Since when', ovChange:'Changes in body and mood', ovWish:'What I would like',
      ovEmpty:'(not written yet)'
    },
    nenpyo: {
      title:'Timeline',
      hint:'Visits, condition names you were told, medicines and events in one list, sorted by date.',
      addBtn:'Add an entry',
      needText:'Please write the content first',
      date:'Date', kind:'Type', text:'Content', textPh:'e.g. Visited internal medicine. Blood test',
      feel:'How I felt (self)', feelPh:'e.g. A little sleepy',
      look:'How it looked (family)', lookPh:'e.g. Seemed calmer in the evening',
      kinds:{ visit:'Visit', diag:'Condition name given', medStart:'Medicine started', medChange:'Medicine changed', medStop:'Medicine stopped', event:'Event' },
      rangeTitle:'What to show the other person (types)',
      rangeHint:'Minimal by default. Choose only the types you want to show.',
      rangeFeel:'Also show "how I felt / how it looked" for medicines',
      spanLabel:'Period to show', spanAll:'Everything', spanYear:'Last year only',
      ovYearNote:'This covers only the past year (from {d}). Earlier history is not included.',
      ovNoDate:'No date',
      empty:'Nothing yet.',
      medWarn:'Do not stop or change the amount of a medicine on your own.',
      ovHead:'History so far',
      ovFeel:'How I felt (self)', ovLook:'How it looked (family)',
      ovEmpty:'(nothing in the selected range)'
    },
    madoguchi: {
      title:'Notes per office',
      hint:'One card per place: hospital, help desk, school and so on.',
      addBtn:'Add an office',
      name:'Office name', namePh:'e.g. ○○ Clinic / Support center',
      person:'Contact person', personPh:'e.g. Dr. Yamada / Ms. Tanaka (counselor)',
      next:'Next appointment',
      told:'What they said', toldPh:'e.g. Let us watch for two weeks',
      promise:'Promises', promisePh:'e.g. Note the days I slept well',
      check:'Date to check next',
      empty:'Nothing yet.',
      untitled:'(no name)',
      needName:'Please write the office name first',
      soon:'Soon'
    },
    kusuri: {
      title:'Medicine list',
      warn:'Do not stop or change the amount of a medicine on your own.',
      hint:'A place to keep the names of medicines currently prescribed. Times taken and "when the next dose is" are not recorded.',
      name:'Medicine name', namePh:'e.g. ○○ tablets',
      note:'Memo', notePh:'e.g. morning and evening (follow the leaflet)',
      addBtn:'Add a medicine',
      needName:'Please write the medicine name first',
      empty:'Nothing yet.',
      importBtn:'Import from a MOSHIMO Card file',
      importHint:'Choose a file (JSON) made by "Export" in MOSHIMO Card. Its "Medicines I take" field becomes the initial list here. Nothing is written back to MOSHIMO Card.',
      imported:'Imported {n} item(s) ✓',
      importNone:'The medicine field in the file was empty',
      importDup:'The same names already exist, nothing was added',
      importFail:'This does not look like a MOSHIMO Card file'
    }
  }
};

var TBL = { ja: ja, en: en };
/* 翻訳の差し込み用: en の複製に訳を重ねる(足りないキーは en のまま) */
function mergeDeep(t, s){ for(var k in s){ if(s[k] && typeof s[k] === 'object' && !Array.isArray(s[k])){ if(!t[k] || typeof t[k] !== 'object') t[k] = {}; mergeDeep(t[k], s[k]); } else t[k] = s[k]; } return t; }
/* ---- de: 翻訳 ---- */
TBL.de = mergeDeep(JSON.parse(JSON.stringify(en)), {
  "app": {
    "name": "Vor dem Termin - SOYOGI",
    "short": "Vor dem Termin",
    "tagline": "Sammeln Sie, was Sie sagen möchten, und ordnen Sie es auf einem Blatt nach Wichtigkeit.",
    "exit": "× Schließen"
  },
  "nav": {
    "home": "Start",
    "ichimai": "Blatt",
    "nenpyo": "Chronik",
    "madoguchi": "Stellen",
    "kusuri": "Arznei",
    "set": "Optionen"
  },
  "common": {
    "ok": "OK",
    "cancel": "Abbrechen",
    "save": "Speichern",
    "del": "Löschen",
    "back": "Zurück",
    "close": "Schließen",
    "yes": "Ja",
    "no": "Nein",
    "add": "Hinzufügen",
    "edit": "Bearbeiten",
    "next": "Weiter",
    "prev": "Vorherige",
    "done": "Fertig",
    "saved": "Gespeichert ✓",
    "saveFail": "Speichern war nicht möglich",
    "storageFull": "Der Speicher ist voll, Speichern nicht möglich",
    "deleted": "Gelöscht",
    "delConfirm": "Wirklich löschen?",
    "empty": "Noch nichts vorhanden",
    "optional": "Sie müssen nicht alles ausfüllen.",
    "today": "Heute",
    "show": "Dem Gegenüber zeigen",
    "showClose": "Schließen (zurück zu meiner Ansicht)",
    "showBigger": "Größer", "showNormal": "Normale Größe",
    "backConfirm": "Was Sie geschrieben haben, ist noch nicht gespeichert. Verwerfen und zurückgehen?",
    "photo": {
      "camera": "Foto aufnehmen",
      "roll": "Aus Fotos wählen",
      "cropTitle": "Foto zuschneiden",
      "cropHint": "Mit dem Finger verschieben oder die Pfeile nutzen, dann mit dem Schieberegler die Größe ändern.",
      "zoom": "Größe",
      "panUp": "Nach oben",
      "panDown": "Nach unten",
      "panLeft": "Nach links",
      "panRight": "Nach rechts",
      "make": "So übernehmen",
      "fail": "Das Foto konnte nicht geladen werden"
    }
  },
  "set": {
    "hNormal": "Allgemeine Einstellungen",
    "hBackup": "Gerätewechsel (Sicherung)",
    "fs": "Schriftgröße",
    "fsSizes": [
      "Normal",
      "Groß",
      "Sehr groß"
    ],
    "lang": "ことば / Language",
    "theme": "Farbe",
    "themes": [
      "Grün",
      "Hellblau",
      "Weiß",
      "Schwarz"
    ],
    "bgm": "Musik",
    "bgms": [
      "Keine",
      "Grüner Klang",
      "Blauer Klang"
    ],
    "sound": "Tippton",
    "on": "AN",
    "off": "AUS",
    "bkHint": "Wenn Sie auf ein neues Smartphone wechseln, tippen Sie auf „Exportieren“, um eine Datei zu speichern. Tippen Sie dann auf dem neuen Smartphone auf „Importieren“.",
    "bkExport": "Exportieren",
    "bkImport": "Importieren",
    "exported": "Exportiert ✓",
    "imported": "Importiert ✓",
    "importFail": "Import war nicht möglich",
    "importConfirm": "Ihre jetzigen Einträge werden durch den Inhalt der Datei ersetzt. Jetzt importieren?",
    "lastExport": "Zuletzt exportiert: {d}", "lastExportNone": "Noch nicht exportiert",
    "note": "Alles, was Sie schreiben, wird nur auf diesem Gerät gespeichert. Nichts wird irgendwohin gesendet.",
    "privacy": "Datenschutzerklärung",
    "credit": "App-Entwicklung: SOYOGI, Beratungsstelle für Pflege und Unterstützung"
  },
  "guide": {
    "title": "Anleitung",
    "step": "{n} / {m}",
    "start": "Loslegen",
    "again": "Noch einmal ansehen",
    "heads": [
      "Willkommen bei Vor dem Termin - SOYOGI",
      "Zuerst unter „Start“ eine Sache hinzufügen",
      "Das „Blatt“ nach Wichtigkeit ordnen",
      "Nach dem Termin „Gesagt“ eintragen",
      "Blatt für den ersten Besuch",
      "Chronik, Stellen und Arznei",
      "Was Sie schreiben, bleibt auf diesem Gerät",
      "Besser lesbar machen"
    ],
    "bodies": [
      "Diese App ist eine Notiz, in der Sie vor einem Arztbesuch oder einem Termin bei einer Anlaufstelle sammeln, was Sie sagen möchten. Die Person selbst oder die Familie kann sie nutzen.\nNach dem Termin heben Sie auf, was Sie nicht sagen konnten, für das nächste Mal.\nSie trifft keine medizinischen Einschätzungen. In Gefahr rufen Sie 119 oder 110 an (Notrufnummern in Japan) oder wenden Sie sich an eine Anlaufstelle.",
      "Schreiben Sie oben unter „Start“ bei „Jetzt eine Sache hinzufügen, die Sie sagen möchten“ ein paar Worte und tippen Sie auf „Hinzufügen“. Was Sie hinzufügen, sammelt sich im „Blatt“.\nWeiter unten schreiben Sie bei „Um wen geht es in dieser Notiz? (eine Zeile auf dem Deckblatt)“ zum Beispiel „ich“ oder „Mutter“ und tippen auf „Festlegen“. Das steht dann oben auf den Ansichten, die Sie dem Gegenüber zeigen.",
      "Tippen Sie unten auf „Blatt“, um das Gesammelte zu sehen. Mit „▲ Nach oben“ und „▼ Nach unten“ ordnen Sie es nach Wichtigkeit. Mit „Bearbeiten“ können Sie einen Eintrag ändern oder löschen.\nWählen Sie bei „Anzahl zum Zeigen“ 3 bis 5 und tippen Sie auf „Dem Gegenüber zeigen“. Dann erscheinen so viele Einträge von oben in großer Schrift.\nZurück geht es mit „Schließen (zurück zu meiner Ansicht)“.",
      "Wenn Sie vom Termin zurück sind, tippen Sie im „Blatt“ auf „Nach dem Termin eintragen (gesagt / nicht gesagt)“.\nTippen Sie bei allem, was Sie gesagt haben, auf „Gesagt“. Es wandert nach unten zu „Das habe ich gesagt“.\nWas Sie nicht sagen konnten, bleibt stehen und ist beim nächsten Mal wieder dabei. Zum Schluss tippen Sie auf „Eintragen beenden“.",
      "Für eine Stelle, zu der Sie zum ersten Mal gehen, gibt es unter „Start“ das „Blatt für den ersten Besuch“.\nSie füllen vier Felder aus: „Situationen, die mir schwerfallen“, „Seit wann“, „Veränderungen bei Körper und Gefühlen“ und „Was ich mir wünsche“. Sie müssen nicht alles ausfüllen.\nMit „Speichern“ heben Sie es auf, mit „Dem Gegenüber zeigen“ zeigen Sie es direkt.",
      "„Chronik“: Mit „Eintrag hinzufügen“ schreiben Sie Arztbesuche, genannte Krankheitsnamen, Medikamente und Ereignisse auf. Sie werden nach Datum geordnet, und Sie wählen selbst, welche Arten das Gegenüber sieht.\n„Stellen“: Mit „Anlaufstelle hinzufügen“ notieren Sie je Stelle Ansprechperson, nächsten Termin, was Ihnen gesagt wurde und Vereinbarungen.\n„Arznei“: Mit „Medikament hinzufügen“ führen Sie eine Liste der Medikamente, die Ihnen gerade verschrieben sind.\nSie können „Alles“ oder „Nur das letzte Jahr“ zeigen. Steht bei „Nächster Termin“ ein Datum, erscheint es auf der Startseite.",
      "Alles, was Sie schreiben, wird nur auf diesem Gerät gespeichert. Nichts wird irgendwohin gesendet, und Sie brauchen keine Anmeldung.\nWenn Sie das Telefon wechseln, tippen Sie unter „Optionen“ auf „Exportieren“, um eine Datei zu sichern, und auf dem neuen Telefon auf „Importieren“.\nWenn niemand mitlesen soll, wechseln Sie mit „× Schließen“ oben rechts sofort zu einer anderen Seite.",
      "Unter „Optionen“ ändern Sie die „Schriftgröße“ (Normal, Groß, Sehr groß) und die „Farbe“ (Grün, Hellblau, Weiß, Schwarz).\nDie Sprache wählen Sie oben rechts bei „Language“.\nDiese Anleitung sehen Sie jederzeit wieder: unter „Optionen“ bei „Anleitung“ mit „Noch einmal ansehen“."
    ]
  },
  "screen": {
    "home": {
      "title": "Vor dem Termin",
      "whoLabel": "Um wen geht es in dieser Notiz? (eine Zeile auf dem Deckblatt)",
      "whoPh": "z. B. ich / Mutter / Name eines Familienmitglieds",
      "whoSave": "Festlegen",
      "whoSaved": "Deckblatt gespeichert ✓",
      "addTitle": "Jetzt eine Sache hinzufügen, die Sie sagen möchten",
      "addPh": "In wenigen Worten (z. B. Ich kann nachts nicht schlafen)",
      "detailPh": "Genauer (freiwillig)",
      "addBtn": "Hinzufügen",
      "added": "Hinzugefügt ✓ Es wird auf dem „Blatt“ gesammelt",
      "needTitle": "Bitte schreiben Sie ein paar Worte",
      "count": "Zurzeit gesammelt: {n}",
      "goList": "Blatt ansehen und ordnen",
      "firstBtn": "Blatt für den ersten Besuch",
      "kusuriBtn": "Medikamentenliste",
      "nenpyoBtn": "Chronik",
      "madoBtn": "Notizen je Anlaufstelle",
      "guideLink": "Zu öffentlichen Hilfen siehe den „Japan Support Guide“ (externe Seite, auf Japanisch und Englisch)",
      "disclaimer": "Diese Notiz ist kein amtliches Dokument. Sie trifft keine medizinischen Einschätzungen und stellt keine Diagnosen. In Gefahr rufen Sie 119 oder 110 an (Notrufnummern in Japan) oder wenden Sie sich an eine Anlaufstelle.",
      "exitHint": "Mit „× Schließen“ oben rechts wechseln Sie sofort zu einer anderen Seite."
    },
    "ichimai": {
      "title": "Blatt: Was ich sagen möchte",
      "hint": "Nach Wichtigkeit ordnen. Die obersten {n} werden dem Gegenüber gezeigt.",
      "nLabel": "Anzahl zum Zeigen",
      "empty": "Noch nichts vorhanden. Fügen Sie auf der Startseite etwas hinzu, das Sie jetzt sagen möchten.",
      "up": "▲ Nach oben",
      "down": "▼ Nach unten",
      "editTitlePh": "In wenigen Worten",
      "editDetailPh": "Genauer (freiwillig)",
      "afterBtn": "Nach dem Termin eintragen (gesagt / nicht gesagt)",
      "afterTitle": "Nach dem Termin: Konnten Sie es sagen?",
      "afterHint": "Was Sie nicht sagen konnten, bleibt für das nächste Mal. „Gesagt“ wird unten zu „Das habe ich gesagt“ verschoben.",
      "said": "Gesagt",
      "unsaid": "Nicht gesagt",
      "afterDone": "Eintragen beenden",
      "saidList": "Das habe ich gesagt",
      "saidClear": "Einträge unter „Das habe ich gesagt“ löschen",
      "ovHead": "Was ich bei diesem Termin sagen möchte",
      "ovWho": "Betrifft: {who}",
      "ovNote": "Von oben nach unten nach Wichtigkeit geordnet.",
      "ovDetail": "Genauer",
      "sheetEnd": "Alles darüber wird dem Gegenüber gezeigt"
    },
    "shokai": {
      "title": "Blatt für den ersten Besuch",
      "hint": "Vier Felder zum Ausfüllen. Sie müssen nicht alles ausfüllen.",
      "scene": "Situationen, die mir schwerfallen",
      "scenePh": "z. B. An manchen Tagen komme ich morgens nicht hoch und kann nicht zur Schule oder zur Arbeit gehen",
      "since": "Seit wann",
      "sincePh": "z. B. Seit etwa diesem Frühjahr",
      "change": "Veränderungen bei Körper und Gefühlen",
      "changePh": "z. B. Weniger Appetit. Bei Kleinigkeiten kommen mir die Tränen",
      "wish": "Was ich mir wünsche",
      "wishPh": "z. B. Zuerst möchte ich einfach angehört werden. Ich möchte über meinen Schlaf sprechen",
      "ovHead": "Was ich beim ersten Gespräch sagen möchte",
      "ovScene": "Situationen, die mir schwerfallen",
      "ovSince": "Seit wann",
      "ovChange": "Veränderungen bei Körper und Gefühlen",
      "ovWish": "Was ich mir wünsche",
      "ovEmpty": "(noch nicht ausgefüllt)"
    },
    "nenpyo": {
      "title": "Chronik",
      "hint": "Arztbesuche, genannte Krankheitsnamen, Medikamente und Ereignisse in einer Liste, nach Datum geordnet.",
      "addBtn": "Eintrag hinzufügen",
      "needText": "Bitte schreiben Sie den Inhalt",
      "date": "Datum",
      "kind": "Art",
      "text": "Inhalt",
      "textPh": "z. B. Termin in der inneren Medizin. Blutuntersuchung",
      "feel": "Empfinden (Person selbst)",
      "feelPh": "z. B. Werde etwas schläfrig",
      "look": "Beobachtung (Familie)",
      "lookPh": "z. B. Wirkte gegen Abend ruhiger",
      "kinds": {
        "visit": "Arztbesuch",
        "diag": "Genannter Krankheitsname",
        "medStart": "Medikament begonnen",
        "medChange": "Medikament geändert",
        "medStop": "Medikament abgesetzt",
        "event": "Ereignis"
      },
      "rangeTitle": "Was dem Gegenüber gezeigt wird (Arten)",
      "rangeHint": "Anfangs nur das Nötigste. Wählen Sie nur die Arten, die Sie zeigen möchten.",
      "rangeFeel": "Bei Medikamenten auch „Empfinden / Beobachtung“ zeigen",
      "empty": "Noch nichts vorhanden.",
      "medWarn": "Bitte setzen Sie Medikamente nicht eigenmächtig ab und ändern Sie die Menge nicht selbst.",
      "ovHead": "Bisheriger Verlauf",
      "ovFeel": "Empfinden (Person selbst)",
      "ovLook": "Beobachtung (Familie)",
      "ovEmpty": "(nichts im gewählten Bereich)"
    },
    "madoguchi": {
      "title": "Notizen je Anlaufstelle",
      "hint": "Ein Blatt pro Anlaufstelle: Krankenhaus, Beratungsstelle, Schule usw.",
      "addBtn": "Anlaufstelle hinzufügen",
      "name": "Name der Anlaufstelle",
      "namePh": "z. B. Praxis ○○ / Beratungsstelle",
      "person": "Ansprechperson",
      "personPh": "z. B. Dr. Yamada / Frau Tanaka (Beratung)",
      "next": "Nächster Termin",
      "told": "Was mir gesagt wurde",
      "toldPh": "z. B. Wir beobachten es zwei Wochen lang",
      "promise": "Vereinbarungen",
      "promisePh": "z. B. Notieren, an welchen Tagen ich schlafen konnte",
      "check": "Wieder nachsehen am",
      "empty": "Noch nichts vorhanden.",
      "untitled": "(ohne Namen)",
      "needName": "Bitte schreiben Sie den Namen der Anlaufstelle",
      "soon": "Bald"
    },
    "kusuri": {
      "title": "Medikamentenliste",
      "warn": "Bitte setzen Sie Medikamente nicht eigenmächtig ab und ändern Sie die Menge nicht selbst.",
      "hint": "Hier können Sie die Namen der Medikamente festhalten, die Ihnen zurzeit verschrieben sind. Einnahmezeiten und „wann die nächste Einnahme möglich ist“ werden nicht erfasst.",
      "name": "Name des Medikaments",
      "namePh": "z. B. ○○ Tabletten",
      "note": "Notiz",
      "notePh": "z. B. morgens und abends (Einzelheiten laut Beipackzettel)",
      "addBtn": "Medikament hinzufügen",
      "needName": "Bitte schreiben Sie den Namen des Medikaments",
      "empty": "Noch nichts vorhanden.",
      "importBtn": "Aus einer MOSHIMO-Card-Datei laden",
      "importHint": "Wählen Sie eine Datei (JSON), die in der MOSHIMO Card mit „Exportieren“ erstellt wurde. Das Feld „Medikamente, die ich nehme“ wird dann als Anfangsinhalt dieser Liste übernommen. In die MOSHIMO Card wird nichts zurückgeschrieben.",
      "imported": "Geladen: {n} ✓",
      "importNone": "Das Medikamentenfeld in der Datei war leer",
      "importDup": "Gleiche Namen sind schon vorhanden, daher wurde nichts hinzugefügt",
      "importFail": "Das scheint keine Datei der MOSHIMO Card zu sein"
    }
  }
});
/* ---- /de ---- */
/* ---- fr: 翻訳 ---- */
TBL.fr = mergeDeep(JSON.parse(JSON.stringify(en)), {
  "app": {
    "name": "Avant le rendez-vous - SOYOGI",
    "short": "Avant le rendez-vous",
    "tagline": "Notez ce que vous voulez dire, puis gardez-le sur une fiche, par ordre d'importance.",
    "exit": "× Fermer"
  },
  "nav": {
    "home": "Accueil",
    "ichimai": "Fiche",
    "nenpyo": "Chronologie",
    "madoguchi": "Lieux",
    "kusuri": "Médicaments",
    "set": "Réglages"
  },
  "common": {
    "ok": "OK",
    "cancel": "Annuler",
    "save": "Enregistrer",
    "del": "Supprimer",
    "back": "Retour",
    "close": "Fermer",
    "yes": "Oui",
    "no": "Non",
    "add": "Ajouter",
    "edit": "Modifier",
    "next": "Suivant",
    "prev": "Précédent",
    "done": "Terminé",
    "saved": "Enregistré ✓",
    "saveFail": "Impossible d'enregistrer",
    "storageFull": "Mémoire pleine, impossible d'enregistrer",
    "deleted": "Supprimé",
    "delConfirm": "Voulez-vous vraiment supprimer ?",
    "empty": "Rien pour l'instant",
    "optional": "Il n'est pas nécessaire de tout remplir.",
    "today": "Aujourd'hui",
    "show": "Montrer à votre interlocuteur",
    "showClose": "Fermer (retour à mon écran)",
    "showBigger": "Agrandir", "showNormal": "Taille normale",
    "backConfirm": "Ce que vous avez écrit n'est pas encore enregistré. L'abandonner et revenir en arrière ?",
    "photo": {
      "camera": "Prendre une photo",
      "roll": "Choisir une photo",
      "cropTitle": "Recadrer la photo",
      "cropHint": "Déplacez l'image avec le doigt ou les flèches, puis changez la taille avec le curseur.",
      "zoom": "Taille",
      "panUp": "Vers le haut",
      "panDown": "Vers le bas",
      "panLeft": "Vers la gauche",
      "panRight": "Vers la droite",
      "make": "Valider",
      "fail": "Impossible de charger la photo"
    }
  },
  "set": {
    "hNormal": "Réglages habituels",
    "hBackup": "Changer de téléphone (sauvegarde)",
    "fs": "Taille du texte",
    "fsSizes": [
      "Normale",
      "Grande",
      "Très grande"
    ],
    "lang": "ことば / Language",
    "theme": "Couleur",
    "themes": [
      "Vert",
      "Bleu clair",
      "Blanc",
      "Noir"
    ],
    "bgm": "Musique",
    "bgms": [
      "Aucune",
      "Son vert",
      "Son bleu"
    ],
    "sound": "Son au toucher",
    "on": "ON",
    "off": "OFF",
    "bkHint": "Pour passer à un nouveau téléphone, appuyez sur \"Exporter\" pour enregistrer un fichier, puis sur \"Importer\" sur le nouveau téléphone.",
    "bkExport": "Exporter",
    "bkImport": "Importer",
    "exported": "Exporté ✓",
    "imported": "Importé ✓",
    "importFail": "Impossible d'importer",
    "importConfirm": "Vos données actuelles seront remplacées par le contenu du fichier. Importer ?",
    "lastExport": "Dernier export : {d}", "lastExportNone": "Pas encore exporté",
    "note": "Tout ce que vous écrivez reste uniquement sur cet appareil. Rien n'est envoyé ailleurs.",
    "privacy": "Politique de confidentialité",
    "credit": "Application développée par SOYOGI, lieu de conseil pour les soins et le soutien"
  },
  "guide": {
    "title": "Mode d'emploi",
    "step": "{n} / {m}",
    "start": "Commencer",
    "again": "Revoir",
    "heads": [
      "Bienvenue dans Avant le rendez-vous - SOYOGI",
      "D'abord, ajoutez une chose dans Accueil",
      "Classez la « Fiche » par importance",
      "Après le rendez-vous, marquez « Dit »",
      "Fiche pour un premier rendez-vous",
      "Chronologie, Lieux et Médicaments",
      "Ce que vous écrivez reste sur cet appareil",
      "Rendre la lecture plus facile"
    ],
    "bodies": [
      "Cette application est un carnet pour noter ce que vous voulez dire avant d'aller à l'hôpital ou dans un service d'aide. La personne concernée ou sa famille peut l'utiliser.\nAprès le rendez-vous, ce que vous n'avez pas pu dire reste pour la prochaine fois.\nElle ne donne pas d'avis médical. En cas de danger, appelez le 119 ou le 110 (au Japon), ou adressez-vous à un service d'aide.",
      "En haut d'Accueil, écrivez quelques mots sous « Ajouter une chose que vous voulez dire maintenant » et touchez « Ajouter ». Ce que vous ajoutez s'accumule dans la « Fiche ».\nPlus bas dans Accueil, écrivez « moi », « ma mère » ou autre sous « De qui parle ce carnet ? (une ligne sur la couverture) » et touchez « Valider ». Cela s'affiche en haut des écrans que vous montrez.",
      "Touchez « Fiche » en bas pour voir ce que vous avez noté. Classez par importance avec « ▲ Monter » et « ▼ Descendre ». « Modifier » permet de réécrire ou d'effacer une ligne.\nChoisissez 3 à 5 dans « Nombre à montrer », puis touchez « Montrer à votre interlocuteur » : ce nombre de lignes s'affiche à partir du haut, en grands caractères.\nPour revenir, touchez « Fermer (retour à mon écran) ».",
      "De retour du rendez-vous, touchez « Après le rendez-vous : marquer (dit / pas dit) » dans la « Fiche ».\nTouchez « Dit » pour ce que vous avez dit : la ligne passe dans « Ce que j'ai dit » plus bas.\nCe que vous n'avez pas pu dire reste en place pour la prochaine fois. À la fin, touchez « Terminer ».",
      "Pour un lieu où vous allez pour la première fois, utilisez « Fiche pour un premier rendez-vous » dans Accueil.\nRemplissez quatre champs : « Situations difficiles », « Depuis quand », « Changements dans le corps et le moral » et « Ce que je souhaite ». Pas besoin de tout remplir.\n« Enregistrer » la garde, « Montrer à votre interlocuteur » la montre telle quelle.",
      "« Chronologie » : avec « Ajouter une entrée », notez consultations, noms de maladie annoncés, médicaments et événements. Ils sont classés par date, et vous choisissez les types montrés.\n« Lieux » : avec « Ajouter un lieu », notez pour chaque lieu la personne référente, le prochain rendez-vous, ce qu'on vous a dit et ce qui a été convenu.\n« Médicaments » : avec « Ajouter un médicament », gardez la liste des médicaments prescrits en ce moment.\nVous pouvez montrer « Tout » ou « La dernière année seulement ». Si vous saisissez un « Prochain rendez-vous », sa date s'affiche à l'accueil.",
      "Tout ce que vous écrivez reste uniquement sur cet appareil. Rien n'est envoyé ailleurs et aucune inscription n'est nécessaire.\nPour changer de téléphone, touchez « Exporter » dans « Réglages » pour enregistrer un fichier, puis « Importer » sur le nouveau téléphone.\nSi vous ne voulez pas que quelqu'un voie l'écran, « × Fermer » en haut à droite passe tout de suite à une autre page.",
      "Dans « Réglages », vous pouvez changer la « Taille du texte » (Normale, Grande, Très grande) et la « Couleur » (Vert, Bleu clair, Blanc, Noir).\nChoisissez la langue avec « Language » en haut à droite.\nVous pouvez revoir ce guide à tout moment avec « Revoir », à la ligne « Mode d'emploi » des « Réglages »."
    ]
  },
  "screen": {
    "home": {
      "title": "Avant le rendez-vous",
      "whoLabel": "De qui parle ce carnet ? (une ligne sur la couverture)",
      "whoPh": "ex. : moi / ma mère / le nom d'un membre de la famille",
      "whoSave": "Valider",
      "whoSaved": "Couverture enregistrée ✓",
      "addTitle": "Ajouter une chose que vous voulez dire maintenant",
      "addPh": "En quelques mots (ex. : je n'arrive pas à dormir la nuit)",
      "detailPh": "Détails (facultatif)",
      "addBtn": "Ajouter",
      "added": "Ajouté ✓ Cela s'ajoute à la \"Fiche\"",
      "needTitle": "Veuillez écrire quelques mots",
      "count": "{n} élément(s) pour l'instant",
      "goList": "Voir et classer la fiche",
      "firstBtn": "Fiche pour un premier rendez-vous",
      "kusuriBtn": "Liste des médicaments",
      "nenpyoBtn": "Chronologie",
      "madoBtn": "Notes par lieu",
      "guideLink": "Pour les dispositifs d'aide, voir le guide \"Japan Support Guide\" (site externe, en japonais et en anglais)",
      "disclaimer": "Ce carnet n'est pas un document officiel. Il ne donne ni avis médical ni diagnostic. En cas de danger, appelez le 119 ou le 110 (au Japon), ou adressez-vous à un service d'aide.",
      "exitHint": "Avec \"× Fermer\" en haut à droite, vous passez tout de suite à une autre page."
    },
    "ichimai": {
      "title": "Fiche des choses à dire",
      "hint": "Classez par ordre d'importance. Les {n} premiers éléments seront montrés à votre interlocuteur.",
      "nLabel": "Nombre à montrer",
      "empty": "Rien pour l'instant. Ajoutez depuis \"Ajouter une chose que vous voulez dire maintenant\" sur l'Accueil.",
      "up": "▲ Monter",
      "down": "▼ Descendre",
      "editTitlePh": "Quelques mots",
      "editDetailPh": "Détails (facultatif)",
      "afterBtn": "Après le rendez-vous : marquer (dit / pas dit)",
      "afterTitle": "Après le rendez-vous : avez-vous pu le dire ?",
      "afterHint": "Ce que vous n'avez pas pu dire reste pour la prochaine fois. Ce que vous avez dit passe dans \"Ce que j'ai dit\" plus bas.",
      "said": "Dit",
      "unsaid": "Pas dit",
      "afterDone": "Terminer",
      "saidList": "Ce que j'ai dit",
      "saidClear": "Effacer la liste de ce que j'ai dit",
      "ovHead": "Ce que je souhaite dire lors de la consultation",
      "ovWho": "Concerne : {who}",
      "ovNote": "Du plus important au moins important.",
      "ovDetail": "Détails",
      "sheetEnd": "Au-dessus de cette ligne : montré à votre interlocuteur"
    },
    "shokai": {
      "title": "Fiche pour un premier rendez-vous",
      "hint": "Quatre rubriques. Il n'est pas nécessaire de tout remplir.",
      "scene": "Situations difficiles",
      "scenePh": "ex. : Certains jours, je n'arrive pas à me lever le matin et je ne peux pas aller à l'école ou au travail",
      "since": "Depuis quand",
      "sincePh": "ex. : Depuis ce printemps environ",
      "change": "Changements dans le corps et le moral",
      "changePh": "ex. : Moins d'appétit. Les larmes me viennent pour un rien",
      "wish": "Ce que je souhaite",
      "wishPh": "ex. : Qu'on m'écoute d'abord. Parler de mon sommeil",
      "ovHead": "Ce que je souhaite dire lors d'une première consultation",
      "ovScene": "Situations difficiles",
      "ovSince": "Depuis quand",
      "ovChange": "Changements dans le corps et le moral",
      "ovWish": "Ce que je souhaite",
      "ovEmpty": "(pas encore rempli)"
    },
    "nenpyo": {
      "title": "Chronologie",
      "hint": "Consultations, noms de maladie annoncés, médicaments et événements dans une seule liste, classée par date.",
      "addBtn": "Ajouter une entrée",
      "needText": "Veuillez écrire le contenu",
      "date": "Date",
      "kind": "Type",
      "text": "Contenu",
      "textPh": "ex. : Consultation en médecine interne. Prise de sang",
      "feel": "Ressenti (la personne concernée)",
      "feelPh": "ex. : Un peu de somnolence",
      "look": "Observations (famille)",
      "lookPh": "ex. : Avait l'air plus calme en fin de journée",
      "kinds": {
        "visit": "Consultation",
        "diag": "Nom de maladie annoncé",
        "medStart": "Début d'un médicament",
        "medChange": "Changement de médicament",
        "medStop": "Arrêt d'un médicament",
        "event": "Événement"
      },
      "rangeTitle": "Ce que vous montrez à votre interlocuteur (types)",
      "rangeHint": "Au départ, le minimum est sélectionné. Choisissez seulement les types que vous voulez montrer.",
      "rangeFeel": "Montrer aussi \"Ressenti\" et \"Observations\" pour les médicaments",
      "empty": "Rien pour l'instant.",
      "medWarn": "N'arrêtez pas un médicament et n'en changez pas la dose de vous-même.",
      "ovHead": "Évolution jusqu'à présent",
      "ovFeel": "Ressenti (la personne concernée)",
      "ovLook": "Observations (famille)",
      "ovEmpty": "(rien dans la sélection à montrer)"
    },
    "madoguchi": {
      "title": "Notes par lieu",
      "hint": "Une fiche par lieu : hôpital, service de conseil, école, etc.",
      "addBtn": "Ajouter un lieu",
      "name": "Nom du lieu",
      "namePh": "ex. : Clinique ○○ / Centre d'accompagnement",
      "person": "Personne référente",
      "personPh": "ex. : Dr Yamada (médecin) / Mme Tanaka (conseillère)",
      "next": "Prochain rendez-vous",
      "told": "Ce qu'on m'a dit",
      "toldPh": "ex. : Voyons comment cela évolue pendant 2 semaines",
      "promise": "Ce qui a été convenu",
      "promisePh": "ex. : Noter les jours où j'ai pu dormir",
      "check": "Date du prochain point",
      "empty": "Rien pour l'instant.",
      "untitled": "(sans nom)",
      "needName": "Veuillez écrire le nom du lieu",
      "soon": "Bientôt"
    },
    "kusuri": {
      "title": "Liste des médicaments",
      "warn": "N'arrêtez pas un médicament et n'en changez pas la dose de vous-même.",
      "hint": "Ici, vous gardez les noms des médicaments prescrits en ce moment. L'heure des prises et \"l'heure de la prochaine prise possible\" ne sont pas enregistrées.",
      "name": "Nom du médicament",
      "namePh": "ex. : Comprimé ○○",
      "note": "Note",
      "notePh": "ex. : matin et soir (voir la notice pour les détails)",
      "addBtn": "Ajouter un médicament",
      "needName": "Veuillez écrire le nom du médicament",
      "empty": "Rien pour l'instant.",
      "importBtn": "Importer depuis un fichier MOSHIMO Card",
      "importHint": "Choisissez un fichier (JSON) créé avec \"Exporter\" dans MOSHIMO Card. La rubrique \"Médicaments que je prends\" servira de liste de départ ici. Rien n'est réécrit dans MOSHIMO Card.",
      "imported": "{n} élément(s) importé(s) ✓",
      "importNone": "La rubrique des médicaments du fichier était vide",
      "importDup": "Ces noms existent déjà, rien n'a été ajouté",
      "importFail": "Ce fichier ne semble pas venir de MOSHIMO Card"
    }
  }
});
/* ---- /fr ---- */
/* ---- es: 翻訳 ---- */
TBL.es = mergeDeep(JSON.parse(JSON.stringify(en)), {
  "app": {
    "name": "Antes de la consulta - SOYOGI",
    "short": "Antes de la consulta",
    "tagline": "Reunir lo que se quiere decir en una hoja, por orden de importancia.",
    "exit": "× Cerrar"
  },
  "nav": {
    "home": "Inicio",
    "ichimai": "Hoja",
    "nenpyo": "Cronología",
    "madoguchi": "Centros",
    "kusuri": "Medicamentos",
    "set": "Ajustes"
  },
  "common": {
    "ok": "OK",
    "cancel": "Cancelar",
    "save": "Guardar",
    "del": "Borrar",
    "back": "Volver",
    "close": "Cerrar",
    "yes": "Sí",
    "no": "No",
    "add": "Añadir",
    "edit": "Editar",
    "next": "Siguiente",
    "prev": "Anterior",
    "done": "Listo",
    "saved": "Guardado ✓",
    "saveFail": "No se pudo guardar",
    "storageFull": "No hay espacio suficiente para guardar",
    "deleted": "Borrado",
    "delConfirm": "¿Borrar de verdad?",
    "empty": "Todavía no hay nada",
    "optional": "No hace falta rellenarlo todo.",
    "today": "Hoy",
    "show": "Mostrar a la otra persona",
    "showClose": "Cerrar (volver a mi pantalla)",
    "showBigger": "Agrandar", "showNormal": "Tamaño normal",
    "backConfirm": "Lo escrito aún no está guardado. ¿Descartarlo y volver?",
    "photo": {
      "camera": "Usar la cámara",
      "roll": "Elegir de las fotos",
      "cropTitle": "Recortar la foto",
      "cropHint": "Mover con el dedo o con las flechas, y cambiar el tamaño con el control deslizante.",
      "zoom": "Tamaño",
      "panUp": "Arriba",
      "panDown": "Abajo",
      "panLeft": "Izquierda",
      "panRight": "Derecha",
      "make": "Usar esta",
      "fail": "No se pudo cargar la foto"
    }
  },
  "set": {
    "hNormal": "Ajustes habituales",
    "hBackup": "Cambio de teléfono (copia de seguridad)",
    "fs": "Tamaño del texto",
    "fsSizes": [
      "Normal",
      "Grande",
      "Muy grande"
    ],
    "lang": "ことば / Language",
    "theme": "Color",
    "themes": [
      "Verde",
      "Azul claro",
      "Blanco",
      "Negro"
    ],
    "bgm": "Música",
    "bgms": [
      "Ninguna",
      "Sonido verde",
      "Sonido azul"
    ],
    "sound": "Sonido al tocar",
    "on": "ON",
    "off": "OFF",
    "bkHint": "Para pasar a un teléfono nuevo, guardar un archivo con «Exportar» y después tocar «Importar» en el teléfono nuevo.",
    "bkExport": "Exportar",
    "bkImport": "Importar",
    "exported": "Exportado ✓",
    "imported": "Importado ✓",
    "importFail": "No se pudo importar",
    "importConfirm": "Los datos actuales se reemplazarán por el contenido del archivo. ¿Importar?",
    "lastExport": "Última exportación: {d}", "lastExportNone": "Aún no se ha exportado",
    "note": "Todo lo que se escribe se guarda solo en este dispositivo. No se envía a ningún lugar.",
    "privacy": "Política de privacidad",
    "credit": "Desarrollo de la aplicación: SOYOGI, espacio de consulta sobre cuidados y apoyo"
  },
  "guide": {
    "title": "Cómo se usa",
    "step": "{n} / {m}",
    "start": "Empezar",
    "again": "Ver de nuevo",
    "heads": [
      "Esto es Antes de la consulta - SOYOGI",
      "Primero, añadir una cosa en Inicio",
      "Ordenar la «Hoja» por importancia",
      "Después de la consulta, marcar «Se dijo»",
      "Hoja para la primera consulta",
      "Cronología, Centros y Medicamentos",
      "Lo que se escribe queda en este dispositivo",
      "Más fácil de leer"
    ],
    "bodies": [
      "Esta aplicación es un cuaderno para reunir lo que se quiere decir antes de ir al hospital o a un centro de atención. La puede usar la propia persona o su familia.\nDespués de la consulta, lo que no se pudo decir queda guardado para la próxima vez.\nNo hace valoraciones médicas. En caso de peligro, llamar al 119 o al 110 (números de Japón), o acudir a un centro de atención.",
      "Arriba en Inicio, escribir unas palabras en «Añadir una cosa que decir ahora» y tocar «Añadir». Lo añadido se va reuniendo en la «Hoja».\nMás abajo en Inicio, escribir «yo», «mi madre» u otra persona en «¿Sobre quién es este cuaderno? (una línea en la portada)» y tocar «Confirmar». Aparece arriba en las pantallas que se muestran a la otra persona.",
      "Al tocar «Hoja» abajo, aparece lo reunido. Con «▲ Subir» y «▼ Bajar» se ordena por importancia. Con «Editar» se puede reescribir o borrar.\nElegir de 3 a 5 en «Cuántas mostrar» y tocar «Mostrar a la otra persona»: aparecen esas primeras en letra grande.\nPara volver, tocar «Cerrar (volver a mi pantalla)».",
      "Al volver de la consulta, tocar «Después de la consulta: marcar (se dijo / no se dijo)» en la «Hoja».\nTocar «Se dijo» en lo que se pudo decir: pasa abajo a «Lo que se dijo».\nLo que no se pudo decir se queda para la próxima vez. Al terminar, tocar «Terminar de marcar».",
      "Para un lugar al que se va por primera vez, está «Hoja para la primera consulta» en Inicio.\nSe rellenan cuatro campos: «Situaciones difíciles», «Desde cuándo», «Cambios en el cuerpo y en el ánimo» y «Lo que se desea pedir». No hace falta rellenarlo todo.\n«Guardar» la conserva y «Mostrar a la otra persona» la muestra tal cual.",
      "«Cronología»: con «Añadir una entrada» se anotan consultas, nombres de enfermedad comunicados, medicamentos y acontecimientos. Se ordenan por fecha y se elige qué tipos mostrar.\n«Centros»: con «Añadir un centro» se anotan, por cada centro, la persona que atiende, la próxima cita, lo que dijeron y los acuerdos.\n«Medicamentos»: con «Añadir un medicamento» se guarda la lista de los medicamentos recetados ahora.\nPuede mostrar «Todo» o «Solo el último año». Si escribe una «Próxima cita», su fecha aparece en Inicio.",
      "Todo lo que se escribe se guarda solo en este dispositivo. No se envía a ningún lugar y no hace falta registrarse.\nAl cambiar de teléfono, tocar «Exportar» en «Ajustes» para guardar un archivo y luego «Importar» en el teléfono nuevo.\nSi no se quiere que alguien vea la pantalla, «× Cerrar», arriba a la derecha, lleva enseguida a otra página.",
      "En «Ajustes» se puede cambiar el «Tamaño del texto» (Normal, Grande, Muy grande) y el «Color» (Verde, Azul claro, Blanco, Negro).\nEl idioma se elige en «Language», arriba a la derecha.\nEsta guía se puede ver de nuevo en cualquier momento con «Ver de nuevo», en la fila «Cómo se usa» de «Ajustes»."
    ]
  },
  "screen": {
    "home": {
      "title": "Antes de la consulta",
      "whoLabel": "¿Sobre quién es este cuaderno? (una línea en la portada)",
      "whoPh": "Ej.: yo / mi madre / el nombre de un familiar",
      "whoSave": "Confirmar",
      "whoSaved": "Portada guardada ✓",
      "addTitle": "Añadir una cosa que decir ahora",
      "addPh": "En pocas palabras (ej.: no poder dormir por la noche)",
      "detailPh": "Detalles (opcional)",
      "addBtn": "Añadir",
      "added": "Añadido ✓ Queda guardado en la «Hoja»",
      "needTitle": "Falta escribir unas palabras",
      "count": "Cosas guardadas: {n}",
      "goList": "Ver y ordenar la hoja",
      "firstBtn": "Hoja para la primera consulta",
      "kusuriBtn": "Lista de medicamentos",
      "nenpyoBtn": "Cronología",
      "madoBtn": "Registro por centro",
      "guideLink": "Sobre las ayudas públicas, ver la guía «Japan Support Guide» (sitio externo, en japonés e inglés)",
      "disclaimer": "Este cuaderno no es un documento oficial. No hace valoraciones médicas ni diagnósticos. En caso de peligro, llamar al 119 o al 110 (números de Japón), o acudir a un centro de atención.",
      "exitHint": "Con «× Cerrar», arriba a la derecha, se pasa enseguida a otra página."
    },
    "ichimai": {
      "title": "Hoja de cosas que decir",
      "hint": "Ordenar por importancia. Se muestran a la otra persona las {n} primeras.",
      "nLabel": "Cuántas mostrar",
      "empty": "Todavía no hay nada. Añadir desde «Añadir una cosa que decir ahora» en Inicio.",
      "up": "▲ Subir",
      "down": "▼ Bajar",
      "editTitlePh": "En pocas palabras",
      "editDetailPh": "Detalles (opcional)",
      "afterBtn": "Después de la consulta: marcar (se dijo / no se dijo)",
      "afterTitle": "Después de la consulta: ¿se pudo decir?",
      "afterHint": "Lo que no se dijo queda para la próxima vez. Lo marcado como «Se dijo» pasa a «Lo que se dijo», más abajo.",
      "said": "Se dijo",
      "unsaid": "No se dijo",
      "afterDone": "Terminar de marcar",
      "saidList": "Lo que se dijo",
      "saidClear": "Borrar el registro de lo que se dijo",
      "ovHead": "Puntos para comunicar en la consulta",
      "ovWho": "Persona: {who}",
      "ovNote": "En orden de importancia, de arriba abajo.",
      "ovDetail": "Detalles",
      "sheetEnd": "Hasta aquí se muestra a la otra persona"
    },
    "shokai": {
      "title": "Hoja para la primera consulta",
      "hint": "Cuatro apartados. No hace falta rellenarlos todos.",
      "scene": "Situaciones difíciles",
      "scenePh": "Ej.: días sin poder levantarse por la mañana ni ir a estudiar o a trabajar",
      "since": "Desde cuándo",
      "sincePh": "Ej.: desde esta primavera, más o menos",
      "change": "Cambios en el cuerpo y en el ánimo",
      "changePh": "Ej.: menos apetito. Lágrimas por cosas pequeñas",
      "wish": "Lo que se desea pedir",
      "wishPh": "Ej.: que primero se escuche lo que pasa. Consultar sobre el sueño",
      "ovHead": "Puntos para comunicar en la primera consulta",
      "ovScene": "Situaciones difíciles",
      "ovSince": "Desde cuándo",
      "ovChange": "Cambios en el cuerpo y en el ánimo",
      "ovWish": "Lo que se desea pedir",
      "ovEmpty": "(todavía sin escribir)"
    },
    "nenpyo": {
      "title": "Cronología",
      "hint": "Consultas médicas, nombres de enfermedad comunicados, medicamentos y acontecimientos en una sola lista, ordenada por fecha.",
      "addBtn": "Añadir una entrada",
      "needText": "Falta escribir el contenido",
      "date": "Fecha",
      "kind": "Tipo",
      "text": "Contenido",
      "textPh": "Ej.: consulta en medicina interna. Análisis de sangre",
      "feel": "Sensación (la propia persona)",
      "feelPh": "Ej.: un poco de sueño",
      "look": "Observación (la familia)",
      "lookPh": "Ej.: al atardecer parecía estar en calma",
      "kinds": {
        "visit": "Consulta médica",
        "diag": "Nombre de enfermedad comunicado",
        "medStart": "Inicio de medicamento",
        "medChange": "Cambio de medicamento",
        "medStop": "Suspensión de medicamento",
        "event": "Acontecimiento"
      },
      "rangeTitle": "Qué mostrar a la otra persona (tipos)",
      "rangeHint": "Al principio se muestra lo mínimo. Elegir solo los tipos que se quieran mostrar.",
      "rangeFeel": "Mostrar también la «sensación» y la «observación» sobre los medicamentos",
      "empty": "Todavía no hay nada.",
      "medWarn": "No dejar un medicamento ni cambiar la dosis por decisión propia.",
      "ovHead": "Evolución hasta ahora",
      "ovFeel": "Sensación (la propia persona)",
      "ovLook": "Observación (la familia)",
      "ovEmpty": "(no hay nada dentro de lo elegido para mostrar)"
    },
    "madoguchi": {
      "title": "Registro por centro",
      "hint": "Una ficha por cada lugar: hospital, centro de consulta, escuela, etc.",
      "addBtn": "Añadir un centro",
      "name": "Nombre del centro",
      "namePh": "Ej.: Clínica ○○ / Centro de apoyo y consulta",
      "person": "Persona que atiende",
      "personPh": "Ej.: Dr. Yamada / Sra. Tanaka (orientadora)",
      "next": "Próxima cita",
      "told": "Lo que dijeron",
      "toldPh": "Ej.: esperar y observar dos semanas",
      "promise": "Acuerdos",
      "promisePh": "Ej.: anotar los días en que se pudo dormir",
      "check": "Próxima fecha para comprobar",
      "empty": "Todavía no hay nada.",
      "untitled": "(sin nombre)",
      "needName": "Falta escribir el nombre del centro",
      "soon": "Pronto"
    },
    "kusuri": {
      "title": "Lista de medicamentos",
      "warn": "No dejar un medicamento ni cambiar la dosis por decisión propia.",
      "hint": "Un lugar para anotar los nombres de los medicamentos recetados ahora. No se registran las horas de las tomas ni «cuándo se puede tomar la siguiente».",
      "name": "Nombre del medicamento",
      "namePh": "Ej.: comprimidos ○○",
      "note": "Nota",
      "notePh": "Ej.: mañana y tarde (los detalles, según la hoja informativa del medicamento)",
      "addBtn": "Añadir un medicamento",
      "needName": "Falta escribir el nombre del medicamento",
      "empty": "Todavía no hay nada.",
      "importBtn": "Importar desde un archivo de MOSHIMO Card",
      "importHint": "Elegir un archivo (JSON) creado con «Exportar» en MOSHIMO Card. Su apartado «Medicamentos que tomo» pasa a ser la lista inicial aquí. No se escribe nada de vuelta en MOSHIMO Card.",
      "imported": "Importados: {n} ✓",
      "importNone": "El apartado de medicamentos del archivo estaba vacío",
      "importDup": "Ya existen los mismos nombres; no se añadió nada",
      "importFail": "No parece un archivo de MOSHIMO Card"
    }
  }
});
/* ---- /es ---- */
/* ---- it: 翻訳 ---- */
TBL.it = mergeDeep(JSON.parse(JSON.stringify(en)), {
  "app": {
    "name": "Prima della visita - SOYOGI",
    "short": "Prima della visita",
    "tagline": "Raccolga ciò che vuole dire in un solo foglio, in ordine di importanza.",
    "exit": "× Chiudi"
  },
  "nav": {
    "home": "Home",
    "ichimai": "Foglio",
    "nenpyo": "Cronologia",
    "madoguchi": "Sportelli",
    "kusuri": "Farmaci",
    "set": "Impostazioni"
  },
  "common": {
    "ok": "OK",
    "cancel": "Annulla",
    "save": "Salva",
    "del": "Elimina",
    "back": "Indietro",
    "close": "Chiudi",
    "yes": "Sì",
    "no": "No",
    "add": "Aggiungi",
    "edit": "Modifica",
    "next": "Avanti",
    "prev": "Prima",
    "done": "Fatto",
    "saved": "Salvato ✓",
    "saveFail": "Non è stato possibile salvare",
    "storageFull": "Memoria piena, non è stato possibile salvare",
    "deleted": "Eliminato",
    "delConfirm": "Eliminare davvero?",
    "empty": "Ancora niente qui",
    "optional": "Non è necessario compilare tutto.",
    "today": "Oggi",
    "show": "Mostra all'altra persona",
    "showClose": "Chiudi (torna alla mia schermata)",
    "showBigger": "Ingrandisci", "showNormal": "Dimensione normale",
    "backConfirm": "Quanto scritto non è ancora salvato. Scartarlo e tornare indietro?",
    "photo": {
      "camera": "Scatta una foto",
      "roll": "Scegli dalle foto",
      "cropTitle": "Ritaglia la foto",
      "cropHint": "Sposti l'immagine con un dito o con le frecce, poi cambi la dimensione con il cursore.",
      "zoom": "Dimensione",
      "panUp": "Su",
      "panDown": "Giù",
      "panLeft": "Sinistra",
      "panRight": "Destra",
      "make": "Usa questa",
      "fail": "Non è stato possibile caricare la foto"
    }
  },
  "set": {
    "hNormal": "Impostazioni abituali",
    "hBackup": "Cambio di telefono (backup)",
    "fs": "Dimensione del testo",
    "fsSizes": [
      "Normale",
      "Grande",
      "Molto grande"
    ],
    "lang": "ことば / Language",
    "theme": "Colore",
    "themes": [
      "Verde",
      "Azzurro",
      "Bianco",
      "Nero"
    ],
    "bgm": "Musica",
    "bgms": [
      "Nessuna",
      "Suono verde",
      "Suono blu"
    ],
    "sound": "Suono al tocco",
    "on": "ON",
    "off": "OFF",
    "bkHint": "Quando passa a un nuovo telefono, tocchi «Esporta» per salvare un file, poi tocchi «Importa» sul nuovo telefono.",
    "bkExport": "Esporta",
    "bkImport": "Importa",
    "exported": "Esportato ✓",
    "imported": "Importato ✓",
    "importFail": "Non è stato possibile importare",
    "importConfirm": "I dati attuali verranno sostituiti dal contenuto del file. Importare?",
    "lastExport": "Ultima esportazione: {d}", "lastExportNone": "Non ancora esportato",
    "note": "Tutto ciò che scrive resta solo su questo dispositivo. Non viene inviato da nessuna parte.",
    "privacy": "Informativa sulla privacy",
    "credit": "App sviluppata da SOYOGI, punto di ascolto per assistenza e sostegno"
  },
  "guide": {
    "title": "Come si usa",
    "step": "{n} / {m}",
    "start": "Inizia",
    "again": "Rivedi",
    "heads": [
      "Questo è Prima della visita - SOYOGI",
      "Per prima cosa, aggiunga una cosa in Home",
      "Ordini il «Foglio» per importanza",
      "Dopo l'incontro, segni «Detto»",
      "Foglio per il primo appuntamento",
      "Cronologia, Sportelli e Farmaci",
      "Ciò che scrive resta su questo dispositivo",
      "Più facile da leggere"
    ],
    "bodies": [
      "Questa app è un quaderno per raccogliere ciò che vuole dire prima di andare in ospedale o a uno sportello di aiuto. Può usarla la persona stessa o la famiglia.\nDopo l'incontro, ciò che non ha potuto dire resta per la volta successiva.\nNon dà giudizi medici. In caso di pericolo chiami il 119 o il 110 (Giappone), oppure si rivolga a uno sportello.",
      "In alto in Home, scriva poche parole in «Aggiunga una cosa che vuole dire adesso» e tocchi «Aggiungi». Ciò che aggiunge si raccoglie nel «Foglio».\nPiù in basso in Home, scriva «io», «mia madre» o simili in «Di chi parla questo quaderno? (una riga in copertina)» e tocchi «Conferma». Comparirà in alto nelle schermate che mostra all'altra persona.",
      "Tocchi «Foglio» in basso per vedere ciò che ha raccolto. Con «▲ Su» e «▼ Giù» lo ordina per importanza. Con «Modifica» può riscrivere o cancellare una voce.\nScelga da 3 a 5 in «Quante mostrarne» e tocchi «Mostra all'altra persona»: compaiono le prime voci, in caratteri grandi.\nPer tornare, tocchi «Chiudi (torna alla mia schermata)».",
      "Al ritorno dall'incontro, tocchi «Dopo l'incontro: segna detto / non detto» nel «Foglio».\nTocchi «Detto» per ciò che ha detto: passa sotto, in «Cose dette».\nCiò che non ha potuto dire resta dov'è, pronto per la volta successiva. Alla fine tocchi «Termina».",
      "Per un luogo dove va per la prima volta, in Home c'è «Foglio primo incontro».\nCompili quattro campi: «Situazioni di difficoltà», «Da quando», «Cambiamenti nel corpo e nell'umore» e «Cosa vorrei». Non serve compilare tutto.\nCon «Salva» lo conserva, con «Mostra all'altra persona» lo mostra così com'è.",
      "«Cronologia»: con «Aggiungi un evento» annota visite, nomi di malattia comunicati, farmaci ed eventi. Sono in ordine di data e sceglie Lei quali tipi mostrare.\n«Sportelli»: con «Aggiungi uno sportello» annota per ogni sportello il referente, il prossimo appuntamento, cosa le hanno detto e gli impegni presi.\n«Farmaci»: con «Aggiungi un farmaco» tiene l'elenco dei farmaci prescritti ora.\nPuò mostrare «Tutto» o «Solo l'ultimo anno». Se inserisce un «Prossimo appuntamento», la data compare nella Home.",
      "Tutto ciò che scrive resta solo su questo dispositivo. Non viene inviato da nessuna parte e non serve registrarsi.\nQuando cambia telefono, tocchi «Esporta» in «Impostazioni» per salvare un file, poi «Importa» sul nuovo telefono.\nSe non vuole che qualcuno veda lo schermo, «× Chiudi» in alto a destra porta subito a un'altra pagina.",
      "In «Impostazioni» può cambiare la «Dimensione del testo» (Normale, Grande, Molto grande) e il «Colore» (Verde, Azzurro, Bianco, Nero).\nLa lingua si sceglie con «Language» in alto a destra.\nPuò rivedere questa guida in qualsiasi momento con «Rivedi», nella riga «Come si usa» delle «Impostazioni»."
    ]
  },
  "screen": {
    "home": {
      "title": "Prima della visita",
      "whoLabel": "Di chi parla questo quaderno? (una riga in copertina)",
      "whoPh": "es. io / mia madre / il nome di un familiare",
      "whoSave": "Conferma",
      "whoSaved": "Copertina salvata ✓",
      "addTitle": "Aggiunga una cosa che vuole dire adesso",
      "addPh": "In poche parole (es. di notte non riesco a dormire)",
      "detailPh": "Dettagli (facoltativo)",
      "addBtn": "Aggiungi",
      "added": "Aggiunto ✓ Si raccoglie nel «Foglio»",
      "needTitle": "Scriva prima qualche parola",
      "count": "Elementi raccolti: {n}",
      "goList": "Vedi e ordina il foglio",
      "firstBtn": "Foglio primo incontro",
      "kusuriBtn": "Elenco farmaci",
      "nenpyoBtn": "Cronologia",
      "madoBtn": "Appunti per sportello",
      "guideLink": "Per i servizi pubblici di sostegno, veda la guida «Japan Support Guide» (sito esterno, in giapponese e in inglese)",
      "disclaimer": "Questo quaderno non è un documento ufficiale. Non dà giudizi medici né diagnosi. In caso di pericolo chiami il 119 o il 110 (Giappone), oppure si rivolga a uno sportello.",
      "exitHint": "Con «× Chiudi» in alto a destra si passa subito a un'altra pagina."
    },
    "ichimai": {
      "title": "Foglio delle cose da dire",
      "hint": "Metta le cose in ordine di importanza. Le prime {n} vengono mostrate all'altra persona.",
      "nLabel": "Quante mostrarne",
      "empty": "Ancora niente. Può aggiungere dalla Home, in «Aggiunga una cosa che vuole dire adesso».",
      "up": "▲ Su",
      "down": "▼ Giù",
      "editTitlePh": "Poche parole",
      "editDetailPh": "Dettagli (facoltativo)",
      "afterBtn": "Dopo l'incontro: segna detto / non detto",
      "afterTitle": "Dopo l'incontro: è stato possibile dirlo?",
      "afterHint": "Ciò che non è stato detto resta per la prossima volta. Ciò che è stato detto passa sotto, in «Cose dette».",
      "said": "Detto",
      "unsaid": "Non detto",
      "afterDone": "Termina",
      "saidList": "Cose dette",
      "saidClear": "Cancella l'elenco delle cose dette",
      "ovHead": "Cosa desidero comunicare alla visita",
      "ovWho": "Riguarda: {who}",
      "ovNote": "In ordine, dalla più importante.",
      "ovDetail": "Dettagli",
      "sheetEnd": "Fin qui viene mostrato all'altra persona"
    },
    "shokai": {
      "title": "Foglio per il primo appuntamento",
      "hint": "Quattro campi. Non è necessario compilare tutto.",
      "scene": "Situazioni di difficoltà",
      "scenePh": "es. Alcuni giorni non riesco ad alzarmi la mattina e non vado a scuola o al lavoro",
      "since": "Da quando",
      "sincePh": "es. Più o meno da questa primavera",
      "change": "Cambiamenti nel corpo e nell'umore",
      "changePh": "es. Ho meno appetito. Piango per piccole cose",
      "wish": "Cosa vorrei",
      "wishPh": "es. Vorrei che prima mi ascoltaste. Vorrei parlare del sonno",
      "ovHead": "Cosa desidero comunicare al primo incontro",
      "ovScene": "Situazioni di difficoltà",
      "ovSince": "Da quando",
      "ovChange": "Cambiamenti nel corpo e nell'umore",
      "ovWish": "Cosa vorrei",
      "ovEmpty": "(non ancora scritto)"
    },
    "nenpyo": {
      "title": "Cronologia",
      "hint": "Visite, nomi di malattia comunicati, farmaci ed eventi in un solo elenco, in ordine di data.",
      "addBtn": "Aggiungi un evento",
      "needText": "Scriva prima il contenuto",
      "date": "Data",
      "kind": "Tipo",
      "text": "Contenuto",
      "textPh": "es. Visita di medicina interna. Esame del sangue",
      "feel": "Sensazioni (in prima persona)",
      "feelPh": "es. Un po' di sonnolenza",
      "look": "Osservazioni (famiglia)",
      "lookPh": "es. Verso sera sembrava più tranquillo/a",
      "kinds": {
        "visit": "Visita",
        "diag": "Nome della malattia comunicato",
        "medStart": "Inizio farmaco",
        "medChange": "Cambio farmaco",
        "medStop": "Sospensione farmaco",
        "event": "Evento"
      },
      "rangeTitle": "Cosa mostrare all'altra persona (tipi)",
      "rangeHint": "All'inizio si mostra il minimo. Scelga solo i tipi che vuole mostrare.",
      "rangeFeel": "Mostra anche «Sensazioni / Osservazioni» sui farmaci",
      "empty": "Ancora niente.",
      "medWarn": "Non sospenda un farmaco e non ne cambi la dose di sua iniziativa.",
      "ovHead": "Andamento finora",
      "ovFeel": "Sensazioni (in prima persona)",
      "ovLook": "Osservazioni (famiglia)",
      "ovEmpty": "(niente tra i tipi scelti)"
    },
    "madoguchi": {
      "title": "Appunti per sportello",
      "hint": "Un foglio per ogni sportello: ospedale, servizio di consulenza, scuola e così via.",
      "addBtn": "Aggiungi uno sportello",
      "name": "Nome dello sportello",
      "namePh": "es. Clinica ○○ / Centro di supporto",
      "person": "Referente",
      "personPh": "es. dott. Yamada / Tanaka (consulente)",
      "next": "Prossimo appuntamento",
      "told": "Cosa mi hanno detto",
      "toldPh": "es. Vediamo come va per due settimane",
      "promise": "Impegni presi",
      "promisePh": "es. Annotare i giorni in cui ho dormito",
      "check": "Data della prossima verifica",
      "empty": "Ancora niente.",
      "untitled": "(senza nome)",
      "needName": "Scriva prima il nome dello sportello",
      "soon": "Presto"
    },
    "kusuri": {
      "title": "Elenco dei farmaci",
      "warn": "Non sospenda un farmaco e non ne cambi la dose di sua iniziativa.",
      "hint": "Qui si annotano i nomi dei farmaci prescritti ora. Non si registrano gli orari di assunzione né «quando si può prendere la prossima dose».",
      "name": "Nome del farmaco",
      "namePh": "es. compresse ○○",
      "note": "Note",
      "notePh": "es. mattina e sera (come indicato nel foglietto illustrativo)",
      "addBtn": "Aggiungi un farmaco",
      "needName": "Scriva prima il nome del farmaco",
      "empty": "Ancora niente.",
      "importBtn": "Importa da un file di MOSHIMO Card",
      "importHint": "Scelga il file (JSON) creato con «Esporta» in MOSHIMO Card. Il campo «Farmaci che assumo» diventa l'elenco iniziale qui. In MOSHIMO Card non viene scritto nulla.",
      "imported": "Importati: {n} ✓",
      "importNone": "Il campo dei farmaci nel file era vuoto",
      "importDup": "Ci sono già gli stessi nomi, non è stato aggiunto nulla",
      "importFail": "Non sembra un file di MOSHIMO Card"
    }
  }
});
/* ---- /it ---- */
/* ---- pt: 翻訳 ---- */
TBL.pt = mergeDeep(JSON.parse(JSON.stringify(en)), {
  "app": {
    "name": "Antes da consulta - SOYOGI",
    "short": "Antes da consulta",
    "tagline": "Reunir o que se quer dizer numa só folha, por ordem de importância.",
    "exit": "× Fechar"
  },
  "nav": {
    "home": "Início",
    "ichimai": "Folha",
    "nenpyo": "Cronologia",
    "madoguchi": "Locais",
    "kusuri": "Medicamentos",
    "set": "Configurações"
  },
  "common": {
    "ok": "OK",
    "cancel": "Cancelar",
    "save": "Guardar",
    "del": "Apagar",
    "back": "Voltar",
    "close": "Fechar",
    "yes": "Sim",
    "no": "Não",
    "add": "Adicionar",
    "edit": "Corrigir",
    "next": "Próximo",
    "prev": "Anterior",
    "done": "Concluído",
    "saved": "Guardado ✓",
    "saveFail": "Não foi possível guardar",
    "storageFull": "O espaço está cheio. Não foi possível guardar",
    "deleted": "Apagado",
    "delConfirm": "Apagar mesmo?",
    "empty": "Ainda não há nada",
    "optional": "Não é preciso preencher tudo.",
    "today": "Hoje",
    "show": "Mostrar à outra pessoa",
    "showClose": "Fechar (voltar à minha página)",
    "showBigger": "Aumentar", "showNormal": "Tamanho normal",
    "backConfirm": "O que escreveu ainda não foi guardado. Descartar e voltar?",
    "photo": {
      "camera": "Tirar uma foto",
      "roll": "Escolher das fotos",
      "cropTitle": "Recortar a foto",
      "cropHint": "Mover com o dedo ou com as setas e ajustar o tamanho com a barra deslizante.",
      "zoom": "Tamanho",
      "panUp": "Para cima",
      "panDown": "Para baixo",
      "panLeft": "Para a esquerda",
      "panRight": "Para a direita",
      "make": "Confirmar",
      "fail": "Não foi possível carregar a foto"
    }
  },
  "set": {
    "hNormal": "Configurações habituais",
    "hBackup": "Mudar de aparelho (cópia de segurança)",
    "fs": "Tamanho do texto",
    "fsSizes": [
      "Normal",
      "Grande",
      "Muito grande"
    ],
    "lang": "ことば / Language",
    "theme": "Cor",
    "themes": [
      "Verde",
      "Azul-claro",
      "Branco",
      "Preto"
    ],
    "bgm": "Música de fundo",
    "bgms": [
      "Nenhuma",
      "Som verde",
      "Som azul"
    ],
    "sound": "Som ao tocar",
    "on": "ON",
    "off": "OFF",
    "bkHint": "Ao mudar para um aparelho novo, tocar em \"Exportar\" para guardar uma cópia dos dados e, depois, tocar em \"Importar\" no aparelho novo.",
    "bkExport": "Exportar",
    "bkImport": "Importar",
    "exported": "Exportado ✓",
    "imported": "Importado ✓",
    "importFail": "Não foi possível importar",
    "importConfirm": "Os dados atuais serão substituídos pelo conteúdo do arquivo. Importar?",
    "lastExport": "Última exportação: {d}", "lastExportNone": "Ainda não exportado",
    "note": "Tudo o que se escreve fica guardado só neste aparelho. Nada é enviado para fora.",
    "privacy": "Política de privacidade",
    "credit": "Desenvolvido por: SOYOGI, espaço de consulta sobre cuidados e apoio"
  },
  "guide": {
    "title": "Como usar",
    "step": "{n} / {m}",
    "start": "Começar",
    "again": "Ver de novo",
    "heads": [
      "Isto é o Antes da consulta - SOYOGI",
      "Primeiro, adicionar uma coisa no Início",
      "Ordenar a «Folha» por importância",
      "Depois do atendimento, marcar «Dito»",
      "Folha para a primeira vez",
      "Cronologia, Locais e Medicamentos",
      "O que se escreve fica neste aparelho",
      "Mais fácil de ler"
    ],
    "bodies": [
      "Esta aplicação é um caderno para juntar o que se quer dizer antes de ir ao hospital ou a um serviço de apoio. Pode ser usada pela própria pessoa ou pela família.\nDepois do atendimento, o que não se conseguiu dizer fica guardado para a próxima vez.\nNão faz avaliações médicas. Em caso de perigo, ligar para o 119 ou o 110 (números do Japão), ou procurar um serviço de apoio.",
      "No alto do Início, escrever poucas palavras em «Adicionar uma coisa a dizer agora» e tocar em «Adicionar». O que se adiciona vai-se juntando na «Folha».\nMais abaixo no Início, escrever «eu», «mãe» ou outra pessoa em «Sobre quem é este caderno? (uma linha na capa)» e tocar em «Confirmar». Aparece no alto das páginas mostradas à outra pessoa.",
      "Ao tocar em «Folha», em baixo, aparece o que se juntou. Com «▲ Para cima» e «▼ Para baixo» ordena-se por importância. Com «Corrigir» pode-se reescrever ou apagar.\nEscolher de 3 a 5 em «Quantos mostrar» e tocar em «Mostrar à outra pessoa»: aparecem os primeiros, em letra grande.\nPara voltar, tocar em «Fechar (voltar à minha página)».",
      "Ao voltar do atendimento, tocar em «Depois do atendimento: marcar (dito / não dito)» na «Folha».\nTocar em «Dito» no que se conseguiu dizer: passa para «Coisas ditas», mais abaixo.\nO que não se disse fica onde está, para a próxima vez. No fim, tocar em «Terminar de marcar».",
      "Para um lugar aonde se vai pela primeira vez, há a «Folha para a primeira vez» no Início.\nPreenchem-se quatro campos: «Situações de dificuldade», «Desde quando», «Mudanças no corpo e no estado de ânimo» e «O que gostaria de pedir». Não é preciso preencher tudo.\n«Guardar» guarda-a e «Mostrar à outra pessoa» mostra-a tal como está.",
      "«Cronologia»: com «Adicionar um acontecimento» anotam-se consultas, nomes de doença comunicados, medicamentos e acontecimentos. Ficam por ordem de data e escolhe-se que tipos mostrar.\n«Locais»: com «Adicionar um local» anotam-se, para cada local, a pessoa responsável, a próxima data marcada, o que foi dito e o que ficou combinado.\n«Medicamentos»: com «Adicionar medicamento» guarda-se a lista dos medicamentos receitados agora.\nPode mostrar \"Tudo\" ou \"Só o último ano\". Se preencher a \"Próxima data marcada\", a data aparece no Início.",
      "Tudo o que se escreve fica guardado só neste aparelho. Nada é enviado para fora e não é preciso criar conta.\nAo mudar de aparelho, tocar em «Exportar» nas «Configurações» para guardar um arquivo e depois em «Importar» no aparelho novo.\nSe não quiser que outra pessoa veja o que escreveu, «× Fechar», no canto superior direito, leva logo a outra página.",
      "Nas «Configurações» pode-se mudar o «Tamanho do texto» (Normal, Grande, Muito grande) e a «Cor» (Verde, Azul-claro, Branco, Preto).\nO idioma escolhe-se em «Language», no canto superior direito.\nEste guia pode ser visto de novo a qualquer momento com «Ver de novo», na linha «Como usar» das «Configurações»."
    ]
  },
  "screen": {
    "home": {
      "title": "Antes da consulta",
      "whoLabel": "Sobre quem é este caderno? (uma linha na capa)",
      "whoPh": "ex.: eu / mãe / nome de um familiar",
      "whoSave": "Confirmar",
      "whoSaved": "Capa guardada ✓",
      "addTitle": "Adicionar uma coisa a dizer agora",
      "addPh": "Em poucas palavras (ex.: não consigo dormir à noite)",
      "detailPh": "Detalhes (opcional)",
      "addBtn": "Adicionar",
      "added": "Adicionado ✓ Fica guardado na \"Folha\"",
      "needTitle": "Falta escrever algumas palavras",
      "count": "Itens reunidos: {n}",
      "goList": "Ver e ordenar a folha",
      "firstBtn": "Folha para a primeira vez",
      "kusuriBtn": "Lista de medicamentos",
      "nenpyoBtn": "Cronologia",
      "madoBtn": "Notas por local",
      "guideLink": "Sobre os apoios públicos, ver o guia \"Japan Support Guide\" (site externo, em japonês e inglês)",
      "disclaimer": "Este caderno não é um documento oficial. Não faz avaliações médicas nem diagnósticos. Em caso de perigo, ligar para o 119 ou o 110 (números do Japão), ou procurar um serviço de apoio.",
      "exitHint": "Com \"× Fechar\", no canto superior direito, passa-se logo para outra página."
    },
    "ichimai": {
      "title": "Folha de coisas a dizer",
      "hint": "Ordenar por importância. Os {n} primeiros itens são mostrados à outra pessoa.",
      "nLabel": "Quantos mostrar",
      "empty": "Ainda não há nada. Adicionar a partir de \"Adicionar uma coisa a dizer agora\", no Início.",
      "up": "▲ Para cima",
      "down": "▼ Para baixo",
      "editTitlePh": "Em poucas palavras",
      "editDetailPh": "Detalhes (opcional)",
      "afterBtn": "Depois do atendimento: marcar (dito / não dito)",
      "afterTitle": "Depois do atendimento: foi possível dizer?",
      "afterHint": "O que não foi dito fica para a próxima vez. O que foi dito passa para \"Coisas ditas\", mais abaixo.",
      "said": "Dito",
      "unsaid": "Não dito",
      "afterDone": "Terminar de marcar",
      "saidList": "Coisas ditas",
      "saidClear": "Apagar a lista de coisas ditas",
      "ovHead": "O que quero dizer na consulta",
      "ovWho": "Sobre: {who}",
      "ovNote": "Por ordem de importância, de cima para baixo.",
      "ovDetail": "Detalhes",
      "sheetEnd": "Até aqui é mostrado à outra pessoa"
    },
    "shokai": {
      "title": "Folha para a primeira vez",
      "hint": "Quatro campos. Não é preciso preencher tudo.",
      "scene": "Situações de dificuldade",
      "scenePh": "ex.: Há dias em que não é possível sair da cama de manhã nem ir à escola ou ao trabalho",
      "since": "Desde quando",
      "sincePh": "ex.: Desde mais ou menos esta primavera",
      "change": "Mudanças no corpo e no estado de ânimo",
      "changePh": "ex.: Menos apetite. Choro por pequenas coisas",
      "wish": "O que gostaria de pedir",
      "wishPh": "ex.: Primeiro, que me ouçam. Queria falar sobre o sono",
      "ovHead": "O que quero dizer na primeira consulta",
      "ovScene": "Situações de dificuldade",
      "ovSince": "Desde quando",
      "ovChange": "Mudanças no corpo e no estado de ânimo",
      "ovWish": "O que gostaria de pedir",
      "ovEmpty": "(ainda não escrito)"
    },
    "nenpyo": {
      "title": "Cronologia",
      "hint": "Consultas, nomes de doença comunicados, medicamentos e acontecimentos numa só lista, por ordem de data.",
      "addBtn": "Adicionar um acontecimento",
      "needText": "Falta escrever o conteúdo",
      "date": "Data",
      "kind": "Tipo",
      "text": "Conteúdo",
      "textPh": "ex.: Consulta de medicina interna. Exame de sangue",
      "feel": "Sensação (a própria pessoa)",
      "feelPh": "ex.: Um pouco de sono",
      "look": "O que se observou (família)",
      "lookPh": "ex.: Pareceu ter mais calma ao fim da tarde",
      "kinds": {
        "visit": "Consulta",
        "diag": "Nome da doença comunicado",
        "medStart": "Início de medicamento",
        "medChange": "Mudança de medicamento",
        "medStop": "Suspensão de medicamento",
        "event": "Acontecimento"
      },
      "rangeTitle": "O que mostrar à outra pessoa (tipos)",
      "rangeHint": "No início, só o mínimo. Escolher apenas os tipos a mostrar.",
      "rangeFeel": "Mostrar também \"sensação / o que se observou\" nos medicamentos",
      "empty": "Ainda não há nada.",
      "medWarn": "Não parar nem mudar a dose de um medicamento por decisão própria.",
      "ovHead": "Evolução até agora",
      "ovFeel": "Sensação (a própria pessoa)",
      "ovLook": "O que se observou (família)",
      "ovEmpty": "(nada dentro do que foi escolhido para mostrar)"
    },
    "madoguchi": {
      "title": "Notas por local",
      "hint": "Uma folha por local: hospital, serviço de apoio, escola, etc.",
      "addBtn": "Adicionar um local",
      "name": "Nome do local",
      "namePh": "ex.: Clínica ○○ / Centro de apoio",
      "person": "Pessoa responsável",
      "personPh": "ex.: Dr. Yamada, médico / Tanaka, apoio social",
      "next": "Próxima data marcada",
      "told": "O que foi dito",
      "toldPh": "ex.: Vamos observar durante duas semanas",
      "promise": "O que ficou combinado",
      "promisePh": "ex.: Anotar os dias em que dormi bem",
      "check": "Próxima data para verificar",
      "empty": "Ainda não há nada.",
      "untitled": "(sem nome)",
      "needName": "Falta escrever o nome do local",
      "soon": "Em breve"
    },
    "kusuri": {
      "title": "Lista de medicamentos",
      "warn": "Não parar nem mudar a dose por decisão própria.",
      "hint": "Aqui ficam os nomes dos medicamentos receitados neste momento. As horas em que foram tomados e \"a hora da próxima dose\" não são guardadas.",
      "name": "Nome do medicamento",
      "namePh": "ex.: Comprimidos ○○",
      "note": "Nota",
      "notePh": "ex.: manhã e fim da tarde (detalhes no folheto informativo)",
      "addBtn": "Adicionar medicamento",
      "needName": "Falta escrever o nome do medicamento",
      "empty": "Ainda não há nada.",
      "importBtn": "Importar de um arquivo do MOSHIMO Card",
      "importHint": "Escolher o arquivo (JSON) criado com \"Exportar\" no MOSHIMO Card. O campo \"Medicamentos que tomo\" passa a ser a lista inicial aqui. Nada é escrito de volta no MOSHIMO Card.",
      "imported": "Importados: {n} ✓",
      "importNone": "O campo de medicamentos do arquivo estava vazio",
      "importDup": "Os mesmos nomes já existem. Nada foi adicionado.",
      "importFail": "Não parece ser um arquivo do MOSHIMO Card"
    }
  }
});
/* ---- /pt ---- */
/* ---- nl: 翻訳 ---- */
TBL.nl = mergeDeep(JSON.parse(JSON.stringify(en)), {
  "app": {
    "name": "Voor de afspraak - SOYOGI",
    "short": "Voor de afspraak",
    "tagline": "Verzamel wat u wilt zeggen, op één blad in volgorde van belang.",
    "exit": "× Sluiten"
  },
  "nav": {
    "home": "Home",
    "ichimai": "Blad",
    "nenpyo": "Tijdlijn",
    "madoguchi": "Loketten",
    "kusuri": "Medicijnen",
    "set": "Instellingen"
  },
  "common": {
    "ok": "OK",
    "cancel": "Annuleren",
    "save": "Opslaan",
    "del": "Wissen",
    "back": "Terug",
    "close": "Sluiten",
    "yes": "Ja",
    "no": "Nee",
    "add": "Toevoegen",
    "edit": "Bewerken",
    "next": "Volgende",
    "prev": "Vorige",
    "done": "Klaar",
    "saved": "Opgeslagen ✓",
    "saveFail": "Opslaan is niet gelukt",
    "storageFull": "Het geheugen is vol, opslaan is niet gelukt",
    "deleted": "Gewist",
    "delConfirm": "Weet u zeker dat u dit wilt wissen?",
    "empty": "Hier staat nog niets",
    "optional": "U hoeft niet alles in te vullen.",
    "today": "Vandaag",
    "show": "Aan de ander laten zien",
    "showClose": "Sluiten (terug naar mijn scherm)",
    "showBigger": "Groter", "showNormal": "Normale grootte",
    "backConfirm": "Wat u hebt geschreven, is nog niet opgeslagen. Weggooien en teruggaan?",
    "photo": {
      "camera": "Foto maken",
      "roll": "Kiezen uit foto's",
      "cropTitle": "Foto bijsnijden",
      "cropHint": "Verschuif met uw vinger of met de pijlen, en verander de grootte met de schuifbalk.",
      "zoom": "Grootte",
      "panUp": "Omhoog",
      "panDown": "Omlaag",
      "panLeft": "Naar links",
      "panRight": "Naar rechts",
      "make": "Dit gebruiken",
      "fail": "De foto kon niet worden geladen"
    }
  },
  "set": {
    "hNormal": "Gewone instellingen",
    "hBackup": "Andere telefoon (back-up)",
    "fs": "Tekstgrootte",
    "fsSizes": [
      "Normaal",
      "Groot",
      "Heel groot"
    ],
    "lang": "ことば / Language",
    "theme": "Kleur",
    "themes": [
      "Groen",
      "Lichtblauw",
      "Wit",
      "Zwart"
    ],
    "bgm": "Muziek",
    "bgms": [
      "Geen",
      "Groene klank",
      "Blauwe klank"
    ],
    "sound": "Tikgeluid",
    "on": "Aan",
    "off": "Uit",
    "bkHint": "Gaat u over op een nieuwe telefoon? Tik dan op \"Exporteren\" om een bestand op te slaan, en tik op de nieuwe telefoon op \"Importeren\".",
    "bkExport": "Exporteren",
    "bkImport": "Importeren",
    "exported": "Geëxporteerd ✓",
    "imported": "Geïmporteerd ✓",
    "importFail": "Importeren is niet gelukt",
    "importConfirm": "Uw huidige gegevens worden vervangen door de inhoud van het bestand. Importeren?",
    "lastExport": "Laatst geëxporteerd: {d}", "lastExportNone": "Nog niet geëxporteerd",
    "note": "Alles wat u schrijft, wordt alleen op dit apparaat bewaard. Er wordt niets verstuurd.",
    "privacy": "Privacybeleid",
    "credit": "App ontwikkeld door SOYOGI, een plek voor vragen over zorg en ondersteuning"
  },
  "guide": {
    "title": "Zo werkt het",
    "step": "{n} / {m}",
    "start": "Beginnen",
    "again": "Nog eens bekijken",
    "heads": [
      "Welkom bij Voor de afspraak - SOYOGI",
      "Eerst: voeg op Home één ding toe",
      "Zet het \"Blad\" op volgorde van belang",
      "Vink na afloop \"Gezegd\" aan",
      "Blad voor een eerste bezoek",
      "Tijdlijn, Loketten en Medicijnen",
      "Wat u schrijft, blijft op dit apparaat",
      "Makkelijker lezen"
    ],
    "bodies": [
      "Deze app is een boekje waarin u verzamelt wat u wilt zeggen voordat u naar het ziekenhuis of een hulploket gaat. De persoon zelf of de familie kan het gebruiken.\nNa afloop bewaart u wat u niet kon zeggen voor de volgende keer.\nDe app geeft geen medisch oordeel. Bij gevaar belt u 119 of 110 (Japan), of neemt u contact op met een loket.",
      "Schrijf bovenaan op Home een paar woorden bij \"Voeg één ding toe dat u nu wilt zeggen\" en tik op \"Toevoegen\". Wat u toevoegt, komt op het \"Blad\".\nSchrijf verderop op Home bij \"Over wie gaat dit boekje? (één regel op de voorkant)\" bijvoorbeeld \"ik\" of \"mijn moeder\" en tik op \"Vastleggen\". Dat staat dan bovenaan de schermen die u aan de ander laat zien.",
      "Tik onderaan op \"Blad\" om te zien wat u hebt verzameld. Met \"▲ Omhoog\" en \"▼ Omlaag\" zet u het op volgorde van belang. Met \"Bewerken\" kunt u iets herschrijven of wissen.\nKies 3 tot 5 bij \"Aantal om te tonen\" en tik op \"Aan de ander laten zien\": dan verschijnen de bovenste in grote letters.\nTerug gaat met \"Sluiten (terug naar mijn scherm)\".",
      "Terug van de afspraak tikt u op het \"Blad\" op \"Na afloop aanvinken (gezegd / niet gezegd)\".\nTik op \"Gezegd\" bij wat u hebt gezegd. Het gaat naar \"Wat ik heb gezegd\" hieronder.\nWat u niet kon zeggen, blijft staan voor de volgende keer. Tik tot slot op \"Klaar met aanvinken\".",
      "Voor een plek waar u voor het eerst heen gaat, is er op Home het \"Blad voor een eerste bezoek\".\nU vult vier vakken in: \"Situaties waar ik moeite mee heb\", \"Sinds wanneer\", \"Veranderingen in lichaam en gevoel\" en \"Wat ik graag zou willen\". U hoeft niet alles in te vullen.\nMet \"Opslaan\" bewaart u het, met \"Aan de ander laten zien\" laat u het meteen zien.",
      "\"Tijdlijn\": met \"Gebeurtenis toevoegen\" noteert u consulten, genoemde ziektenamen, medicijnen en gebeurtenissen. Ze staan op datum en u kiest zelf welke soorten de ander ziet.\n\"Loketten\": met \"Loket toevoegen\" noteert u per loket de contactpersoon, de volgende afspraak, wat er gezegd is en wat is afgesproken.\n\"Medicijnen\": met \"Medicijn toevoegen\" houdt u een lijst bij van de medicijnen die u nu voorgeschreven krijgt.\nU kunt \"Alles\" of \"Alleen het laatste jaar\" tonen. Vult u een \"Volgende afspraak\" in, dan staat de datum op de startpagina.",
      "Alles wat u schrijft, wordt alleen op dit apparaat bewaard. Er wordt niets verstuurd en u hoeft zich niet aan te melden.\nBij een andere telefoon tikt u in \"Instellingen\" op \"Exporteren\" om een bestand te bewaren, en op de nieuwe telefoon op \"Importeren\".\nWilt u niet dat iemand meekijkt, dan gaat u met \"× Sluiten\" rechtsboven meteen naar een andere pagina.",
      "In \"Instellingen\" kunt u de \"Tekstgrootte\" (Normaal, Groot, Heel groot) en de \"Kleur\" (Groen, Lichtblauw, Wit, Zwart) veranderen.\nDe taal kiest u rechtsboven bij \"Language\".\nDeze uitleg ziet u altijd opnieuw via \"Nog eens bekijken\" bij \"Zo werkt het\" in \"Instellingen\"."
    ]
  },
  "screen": {
    "home": {
      "title": "Voor de afspraak",
      "whoLabel": "Over wie gaat dit boekje? (één regel op de voorkant)",
      "whoPh": "bijv. ik / mijn moeder / naam van een familielid",
      "whoSave": "Vastleggen",
      "whoSaved": "Voorkant opgeslagen ✓",
      "addTitle": "Voeg één ding toe dat u nu wilt zeggen",
      "addPh": "In een paar woorden (bijv. ik kan 's nachts niet slapen)",
      "detailPh": "Meer uitleg (hoeft niet)",
      "addBtn": "Toevoegen",
      "added": "Toegevoegd ✓ Het komt op het \"Blad\"",
      "needTitle": "Schrijf eerst een paar woorden",
      "count": "Nu verzameld: {n}",
      "goList": "Blad bekijken en ordenen",
      "firstBtn": "Blad voor een eerste bezoek",
      "kusuriBtn": "Medicijnenlijst",
      "nenpyoBtn": "Tijdlijn",
      "madoBtn": "Notities per loket",
      "guideLink": "Voor regelingen en voorzieningen: zie de gids \"Japan Support Guide\" (externe site, in het Japans en het Engels)",
      "disclaimer": "Dit boekje is geen officieel document. Het geeft geen medisch oordeel en stelt geen diagnose. Bij gevaar belt u 119 of 110 (Japan), of neemt u contact op met een loket.",
      "exitHint": "Met \"× Sluiten\" rechtsboven gaat u meteen naar een andere pagina."
    },
    "ichimai": {
      "title": "Blad met wat u wilt zeggen",
      "hint": "Zet de punten in volgorde van belang. De bovenste {n} worden aan de ander getoond.",
      "nLabel": "Aantal om te tonen",
      "empty": "Nog niets. Voeg iets toe via \"Voeg één ding toe dat u nu wilt zeggen\" op Home.",
      "up": "▲ Omhoog",
      "down": "▼ Omlaag",
      "editTitlePh": "Een paar woorden",
      "editDetailPh": "Meer uitleg (hoeft niet)",
      "afterBtn": "Na afloop aanvinken (gezegd / niet gezegd)",
      "afterTitle": "Na afloop: heeft u het kunnen zeggen?",
      "afterHint": "Wat u niet kon zeggen, blijft staan voor de volgende keer. Wat u wel zei, gaat naar \"Wat ik heb gezegd\" hieronder.",
      "said": "Gezegd",
      "unsaid": "Niet gezegd",
      "afterDone": "Klaar met aanvinken",
      "saidList": "Wat ik heb gezegd",
      "saidClear": "Lijst van wat ik heb gezegd wissen",
      "ovHead": "Wat ik bij het consult wil zeggen",
      "ovWho": "Betreft: {who}",
      "ovNote": "Het belangrijkste staat bovenaan.",
      "ovDetail": "Meer uitleg",
      "sheetEnd": "Alles hierboven wordt aan de ander getoond"
    },
    "shokai": {
      "title": "Blad voor een eerste bezoek",
      "hint": "Er zijn 4 vakken. U hoeft niet alles in te vullen.",
      "scene": "Situaties waar ik moeite mee heb",
      "scenePh": "bijv. Sommige dagen kom ik 's ochtends niet uit bed en kan ik niet naar school of werk",
      "since": "Sinds wanneer",
      "sincePh": "bijv. Sinds ongeveer het voorjaar van dit jaar",
      "change": "Veranderingen in lichaam en gevoel",
      "changePh": "bijv. Minder zin in eten. Ik moet om kleine dingen huilen",
      "wish": "Wat ik graag zou willen",
      "wishPh": "bijv. Eerst naar mij luisteren. Ik wil over mijn slaap praten",
      "ovHead": "Wat ik bij het eerste gesprek wil zeggen",
      "ovScene": "Situaties waar ik moeite mee heb",
      "ovSince": "Sinds wanneer",
      "ovChange": "Veranderingen in lichaam en gevoel",
      "ovWish": "Wat ik graag zou willen",
      "ovEmpty": "(nog niet ingevuld)"
    },
    "nenpyo": {
      "title": "Tijdlijn",
      "hint": "Consulten, genoemde ziektenamen, medicijnen en gebeurtenissen in één lijst, op datum gesorteerd.",
      "addBtn": "Gebeurtenis toevoegen",
      "needText": "Vul eerst de inhoud in",
      "date": "Datum",
      "kind": "Soort",
      "text": "Inhoud",
      "textPh": "bijv. Bezoek aan de internist. Bloedonderzoek",
      "feel": "Ervaring (zelf)",
      "feelPh": "bijv. Een beetje slaperig",
      "look": "Indruk (familie)",
      "lookPh": "bijv. Leek tegen de avond rustiger",
      "kinds": {
        "visit": "Consult",
        "diag": "Genoemde ziektenaam",
        "medStart": "Medicijn gestart",
        "medChange": "Medicijn gewijzigd",
        "medStop": "Medicijn gestopt",
        "event": "Gebeurtenis"
      },
      "rangeTitle": "Wat de ander te zien krijgt (soorten)",
      "rangeHint": "In het begin zo weinig mogelijk. Kies alleen de soorten die u wilt laten zien.",
      "rangeFeel": "Bij medicijnen ook \"ervaring / indruk\" laten zien",
      "empty": "Nog niets.",
      "medWarn": "Stop niet op eigen initiatief met een medicijn en verander ook niet zelf de hoeveelheid.",
      "ovHead": "Verloop tot nu toe",
      "ovFeel": "Ervaring (zelf)",
      "ovLook": "Indruk (familie)",
      "ovEmpty": "(niets binnen de gekozen soorten)"
    },
    "madoguchi": {
      "title": "Notities per loket",
      "hint": "Eén blad per loket: ziekenhuis, hulploket, school enzovoort.",
      "addBtn": "Loket toevoegen",
      "name": "Naam van het loket",
      "namePh": "bijv. Kliniek ○○ / Steunpunt",
      "person": "Contactpersoon",
      "personPh": "bijv. arts Yamada / consulent Tanaka",
      "next": "Volgende afspraak",
      "told": "Wat er gezegd is",
      "toldPh": "bijv. We kijken het twee weken aan",
      "promise": "Wat is afgesproken",
      "promisePh": "bijv. Opschrijven op welke dagen ik kon slapen",
      "check": "Volgende datum om na te kijken",
      "empty": "Nog niets.",
      "untitled": "(zonder naam)",
      "needName": "Vul eerst de naam van het loket in",
      "soon": "Binnenkort"
    },
    "kusuri": {
      "title": "Medicijnenlijst",
      "warn": "Stop niet op eigen initiatief met een medicijn en verander ook niet zelf de hoeveelheid.",
      "hint": "Hier noteert u de namen van de medicijnen die nu zijn voorgeschreven. Het tijdstip van innemen en \"wanneer u weer mag innemen\" worden niet vastgelegd.",
      "name": "Naam van het medicijn",
      "namePh": "bijv. ○○ tabletten",
      "note": "Notitie",
      "notePh": "bijv. 's ochtends en 's avonds (verder zoals in de bijsluiter)",
      "addBtn": "Medicijn toevoegen",
      "needName": "Vul eerst de naam van het medicijn in",
      "empty": "Nog niets.",
      "importBtn": "Importeren uit een MOSHIMO Card-bestand",
      "importHint": "Kies het bestand (JSON) dat u met \"Exporteren\" in MOSHIMO Card hebt gemaakt. Het vak \"Medicijnen die ik gebruik\" wordt dan de beginlijst hier. Er wordt niets teruggeschreven naar MOSHIMO Card.",
      "imported": "Geïmporteerd: {n} ✓",
      "importNone": "Het medicijnvak in het bestand was leeg",
      "importDup": "Deze namen staan er al, er is niets toegevoegd",
      "importFail": "Dit lijkt geen bestand van MOSHIMO Card te zijn"
    }
  }
});
/* ---- /nl ---- */
/* ---- sv: 翻訳 ---- */
TBL.sv = mergeDeep(JSON.parse(JSON.stringify(en)), {
  "app": {
    "name": "Inför besöket - SOYOGI",
    "short": "Inför besöket",
    "tagline": "Samla det du vill säga och få det på ett blad, det viktigaste först.",
    "exit": "× Stäng"
  },
  "nav": {
    "home": "Hem",
    "ichimai": "Bladet",
    "nenpyo": "Tidslinje",
    "madoguchi": "Kontakter",
    "kusuri": "Mediciner",
    "set": "Inställningar"
  },
  "common": {
    "ok": "OK",
    "cancel": "Avbryt",
    "save": "Spara",
    "del": "Ta bort",
    "back": "Tillbaka",
    "close": "Stäng",
    "yes": "Ja",
    "no": "Nej",
    "add": "Lägg till",
    "edit": "Ändra",
    "next": "Nästa",
    "prev": "Föregående",
    "done": "Klart",
    "saved": "Sparat ✓",
    "saveFail": "Det gick inte att spara",
    "storageFull": "Minnet är fullt, det gick inte att spara",
    "deleted": "Borttaget",
    "delConfirm": "Vill du verkligen ta bort det här?",
    "empty": "Inget här ännu",
    "optional": "Du behöver inte fylla i allt.",
    "today": "I dag",
    "show": "Visa för den du träffar",
    "showClose": "Stäng (tillbaka till min skärm)",
    "showBigger": "Större", "showNormal": "Normal storlek",
    "backConfirm": "Det du har skrivit är inte sparat än. Vill du slänga det och gå tillbaka?",
    "photo": {
      "camera": "Ta ett foto",
      "roll": "Välj bland bilder",
      "cropTitle": "Beskär bilden",
      "cropHint": "Flytta med fingret eller med pilarna och ändra storleken med reglaget.",
      "zoom": "Storlek",
      "panUp": "Upp",
      "panDown": "Ner",
      "panLeft": "Vänster",
      "panRight": "Höger",
      "make": "Använd den här",
      "fail": "Det gick inte att läsa in bilden"
    }
  },
  "set": {
    "hNormal": "Vanliga inställningar",
    "hBackup": "Byta telefon (säkerhetskopia)",
    "fs": "Textstorlek",
    "fsSizes": [
      "Normal",
      "Stor",
      "Mycket stor"
    ],
    "lang": "ことば / Language",
    "theme": "Färg",
    "themes": [
      "Grön",
      "Ljusblå",
      "Vit",
      "Svart"
    ],
    "bgm": "Musik",
    "bgms": [
      "Ingen",
      "Grön ton",
      "Blå ton"
    ],
    "sound": "Tryckljud",
    "on": "PÅ",
    "off": "AV",
    "bkHint": "När du byter till en ny telefon: tryck på ”Exportera” för att spara en fil och tryck sedan på ”Importera” i den nya telefonen.",
    "bkExport": "Exportera",
    "bkImport": "Importera",
    "exported": "Exporterat ✓",
    "imported": "Importerat ✓",
    "importFail": "Det gick inte att importera",
    "importConfirm": "Det du har skrivit nu ersätts med innehållet i filen. Vill du importera?",
    "lastExport": "Senast exporterat: {d}", "lastExportNone": "Inte exporterat än",
    "note": "Allt du skriver sparas bara på den här enheten. Inget skickas någonstans.",
    "privacy": "Integritetspolicy",
    "credit": "Apputveckling: SOYOGI, rådgivning om omsorg och stöd"
  },
  "guide": {
    "title": "Så används appen",
    "step": "{n} / {m}",
    "start": "Börja",
    "again": "Visa igen",
    "heads": [
      "Välkommen till Inför besöket - SOYOGI",
      "Först: lägg till en sak på Hem",
      "Ordna ”Bladet” efter vad som är viktigast",
      "Efter besöket: markera ”Sagt”",
      "Blad för första besöket",
      "Tidslinje, Kontakter och Mediciner",
      "Det du skriver stannar på den här enheten",
      "Lättare att läsa"
    ],
    "bodies": [
      "Appen är en anteckningsbok där du samlar det du vill säga innan du går till sjukhuset eller ett kontaktställe. Den kan användas av personen själv eller av familjen.\nEfter besöket kan du spara det du inte kunde säga till nästa gång.\nDen gör inga medicinska bedömningar. Vid fara: ring 119 eller 110 (i Japan) eller kontakta ett kontaktställe.",
      "Högst upp på Hem skriver du några ord under ”Lägg till en sak du vill säga nu” och trycker på ”Lägg till”. Det du lägger till samlas på ”Bladet”.\nLängre ner på Hem skriver du till exempel ”jag” eller ”mamma” under ”Vem handlar anteckningarna om? (en rad på omslaget)” och trycker på ”Spara”. Det syns överst på skärmarna du visar för den du träffar.",
      "Tryck på ”Bladet” längst ner för att se det du samlat. Med ”▲ Upp” och ”▼ Ner” ordnar du efter vad som är viktigast. Med ”Ändra” kan du skriva om eller ta bort.\nVälj 3 till 5 under ”Antal att visa” och tryck på ”Visa för den du träffar”. Då visas så många uppifrån med stor text.\nTillbaka kommer du med ”Stäng (tillbaka till min skärm)”.",
      "När du är tillbaka från besöket trycker du på ”Efter besöket: markera sagt / inte sagt” på ”Bladet”.\nTryck på ”Sagt” för det du sa. Det flyttas ner till ”Det jag har sagt”.\nDet du inte kunde säga ligger kvar till nästa gång. Tryck sist på ”Klar med markering”.",
      "För ett ställe du besöker för första gången finns ”Blad för första besöket” på Hem.\nDu fyller i fyra fält: ”Situationer som är svåra”, ”Sedan när”, ”Förändringar i kropp och känslor” och ”Det jag önskar”. Du behöver inte fylla i allt.\nMed ”Spara” sparar du det och med ”Visa för den du träffar” visar du det direkt.",
      "”Tidslinje”: med ”Lägg till en händelse” skriver du besök, angivna sjukdomsnamn, mediciner och händelser. De ordnas efter datum och du väljer själv vilka typer som visas.\n”Kontakter”: med ”Lägg till ett ställe” skriver du för varje ställe kontaktperson, nästa besökstid, det de sa och överenskommelser.\n”Mediciner”: med ”Lägg till en medicin” har du en lista över de mediciner du har utskrivna nu.\nDu kan visa ”Allt” eller ”Bara senaste året”. Skriver du in ”Nästa besökstid” visas datumet på startsidan.",
      "Allt du skriver sparas bara på den här enheten. Inget skickas någonstans och du behöver inget konto.\nNär du byter telefon trycker du på ”Exportera” under ”Inställningar” för att spara en fil och sedan på ”Importera” i den nya telefonen.\nOm du inte vill att någon ska se skärmen går du med ”× Stäng” uppe till höger direkt till en annan sida.",
      "Under ”Inställningar” kan du ändra ”Textstorlek” (Normal, Stor, Mycket stor) och ”Färg” (Grön, Ljusblå, Vit, Svart).\nSpråket väljer du uppe till höger under ”Language”.\nDen här guiden kan du se igen när som helst med ”Visa igen” vid ”Så används appen” under ”Inställningar”."
    ]
  },
  "screen": {
    "home": {
      "title": "Inför besöket",
      "whoLabel": "Vem handlar anteckningarna om? (en rad på omslaget)",
      "whoPh": "t.ex. jag / mamma / namnet på någon i familjen",
      "whoSave": "Spara",
      "whoSaved": "Omslaget sparat ✓",
      "addTitle": "Lägg till en sak du vill säga nu",
      "addPh": "Med några ord (t.ex. kan inte sova på natten)",
      "detailPh": "Mer detaljer (frivilligt)",
      "addBtn": "Lägg till",
      "added": "Tillagt ✓ Det samlas på ”Bladet”",
      "needTitle": "Skriv några ord först",
      "count": "Just nu har du samlat {n} st.",
      "goList": "Se och ordna bladet",
      "firstBtn": "Blad för första besöket",
      "kusuriBtn": "Medicinlista",
      "nenpyoBtn": "Tidslinje",
      "madoBtn": "Anteckningar per kontaktställe",
      "guideLink": "Om offentligt stöd: se guiden ”Japan Support Guide” (extern webbplats, på japanska och engelska)",
      "disclaimer": "Den här anteckningsboken är inget officiellt intyg. Den gör inga medicinska bedömningar eller diagnoser. Vid fara: ring 119 eller 110 (i Japan) eller kontakta ett kontaktställe.",
      "exitHint": "Med ”× Stäng” uppe till höger kommer du direkt till en annan sida."
    },
    "ichimai": {
      "title": "Blad med det du vill säga",
      "hint": "Ordna efter vad som är viktigast. De {n} översta visas för den du träffar.",
      "nLabel": "Antal att visa",
      "empty": "Inget ännu. Lägg till från ”Lägg till en sak du vill säga nu” på Hem.",
      "up": "▲ Upp",
      "down": "▼ Ner",
      "editTitlePh": "Några ord",
      "editDetailPh": "Mer detaljer (frivilligt)",
      "afterBtn": "Efter besöket: markera sagt / inte sagt",
      "afterTitle": "Efter besöket: kunde du säga det?",
      "afterHint": "Det du inte kunde säga finns kvar till nästa gång. Det du sa flyttas till ”Det jag har sagt” nedan.",
      "said": "Sagt",
      "unsaid": "Inte sagt",
      "afterDone": "Klar med markering",
      "saidList": "Det jag har sagt",
      "saidClear": "Ta bort listan över det jag har sagt",
      "ovHead": "Det jag vill säga vid besöket",
      "ovWho": "Gäller: {who}",
      "ovNote": "Det viktigaste står först.",
      "ovDetail": "Detaljer",
      "sheetEnd": "Allt ovanför visas för den du träffar"
    },
    "shokai": {
      "title": "Blad för första besöket",
      "hint": "Fyra fält. Du behöver inte fylla i allt.",
      "scene": "Situationer som är svåra",
      "scenePh": "t.ex. Vissa dagar kommer jag inte upp på morgonen och kan inte gå till skolan eller jobbet",
      "since": "Sedan när",
      "sincePh": "t.ex. Ungefär sedan i våras",
      "change": "Förändringar i kropp och känslor",
      "changePh": "t.ex. Sämre aptit. Gråter för små saker",
      "wish": "Det jag önskar",
      "wishPh": "t.ex. Lyssna på mig först. Jag vill prata om sömnen",
      "ovHead": "Det jag vill säga vid första samtalet",
      "ovScene": "Situationer som är svåra",
      "ovSince": "Sedan när",
      "ovChange": "Förändringar i kropp och känslor",
      "ovWish": "Det jag önskar",
      "ovEmpty": "(inte ifyllt än)"
    },
    "nenpyo": {
      "title": "Tidslinje",
      "hint": "Besök, angivna sjukdomsnamn, mediciner och händelser i en lista, i datumordning.",
      "addBtn": "Lägg till en händelse",
      "needText": "Skriv innehållet först",
      "date": "Datum",
      "kind": "Typ",
      "text": "Innehåll",
      "textPh": "t.ex. Besök på medicinmottagning. Blodprov",
      "feel": "Hur det känns (personen själv)",
      "feelPh": "t.ex. Blir lite sömnig",
      "look": "Hur det verkar (familjen)",
      "lookPh": "t.ex. Verkade lugnare på kvällen",
      "kinds": {
        "visit": "Besök",
        "diag": "Angivet sjukdomsnamn",
        "medStart": "Medicin påbörjad",
        "medChange": "Medicin ändrad",
        "medStop": "Medicin avslutad",
        "event": "Händelse"
      },
      "rangeTitle": "Vad som visas för den du träffar (typer)",
      "rangeHint": "Från början visas så lite som möjligt. Välj bara de typer du vill visa.",
      "rangeFeel": "Visa också ”hur det känns / hur det verkar” för mediciner",
      "empty": "Inget ännu.",
      "medWarn": "Sluta inte ta en medicin och ändra inte dosen på egen hand.",
      "ovHead": "Förlopp hittills",
      "ovFeel": "Hur det känns (personen själv)",
      "ovLook": "Hur det verkar (familjen)",
      "ovEmpty": "(inget att visa bland de valda typerna)"
    },
    "madoguchi": {
      "title": "Anteckningar per kontaktställe",
      "hint": "Ett kort per ställe: sjukhus, rådgivning, skola och så vidare.",
      "addBtn": "Lägg till ett ställe",
      "name": "Namn på stället",
      "namePh": "t.ex. ○○-kliniken / Stödcentrum",
      "person": "Kontaktperson",
      "personPh": "t.ex. läkaren Yamada / rådgivaren Tanaka",
      "next": "Nästa besökstid",
      "told": "Det de sa",
      "toldPh": "t.ex. Vi avvaktar i två veckor",
      "promise": "Överenskommelser",
      "promisePh": "t.ex. Skriva upp de dagar jag sov bra",
      "check": "Nästa dag att följa upp",
      "empty": "Inget ännu.",
      "untitled": "(inget namn)",
      "needName": "Skriv namnet på stället först",
      "soon": "Snart"
    },
    "kusuri": {
      "title": "Medicinlista",
      "warn": "Sluta inte ta en medicin och ändra inte dosen på egen hand.",
      "hint": "Här kan du lista namnen på de mediciner du har fått utskrivna nu. Tider när du tog dem eller ”när du får ta nästa” sparas inte.",
      "name": "Medicinens namn",
      "namePh": "t.ex. ○○ tabletter",
      "note": "Anteckning",
      "notePh": "t.ex. morgon och kväll (mer i bipacksedeln)",
      "addBtn": "Lägg till en medicin",
      "needName": "Skriv medicinens namn först",
      "empty": "Inget ännu.",
      "importBtn": "Läs in från en MOSHIMO Card-fil",
      "importHint": "Välj en fil (JSON) som du har gjort med ”Exportera” i MOSHIMO Card. Fältet ”Läkemedel jag tar” blir startlistan här. Inget skrivs tillbaka till MOSHIMO Card.",
      "imported": "{n} st. inlästa ✓",
      "importNone": "Medicinfältet i filen var tomt",
      "importDup": "Samma namn finns redan, inget lades till",
      "importFail": "Det här verkar inte vara en fil från MOSHIMO Card"
    }
  }
});
/* ---- /sv ---- */
/* ---- ko: 翻訳 ---- */
TBL.ko = mergeDeep(JSON.parse(JSON.stringify(en)), {
  "app": {
    "name": "상담·병원 가기 전에 - SOYOGI",
    "short": "상담·병원 가기 전에",
    "tagline": "전하고 싶은 것을 모아서, 중요한 순서대로 한 장에.",
    "exit": "× 닫기"
  },
  "nav": {
    "home": "홈",
    "ichimai": "한 장",
    "nenpyo": "연표",
    "madoguchi": "창구",
    "kusuri": "약",
    "set": "설정"
  },
  "common": {
    "ok": "확인",
    "cancel": "취소",
    "save": "저장하기",
    "del": "지우기",
    "back": "돌아가기",
    "close": "닫기",
    "yes": "네",
    "no": "아니요",
    "add": "추가",
    "edit": "고치기",
    "next": "다음",
    "prev": "이전",
    "done": "완료",
    "saved": "저장했어요 ✓",
    "saveFail": "저장하지 못했어요",
    "storageFull": "저장 공간이 가득 차서 저장하지 못했어요",
    "deleted": "지웠어요",
    "delConfirm": "정말 지울까요?",
    "empty": "아직 아무것도 없어요",
    "optional": "모두 적지 않아도 괜찮아요.",
    "today": "오늘",
    "show": "상대에게 보여 주기",
    "showClose": "닫기 (내 화면으로 돌아가기)",
    "showBigger": "더 크게", "showNormal": "원래 크기",
    "backConfirm": "쓴 내용이 아직 저장되지 않았어요. 버리고 돌아갈까요?",
    "photo": {
      "camera": "카메라로 찍기",
      "roll": "사진에서 고르기",
      "cropTitle": "사진 자르기",
      "cropHint": "손가락으로 움직이거나 화살표로 맞추고, 슬라이더로 크기를 바꿔요.",
      "zoom": "크기",
      "panUp": "위로",
      "panDown": "아래로",
      "panLeft": "왼쪽으로",
      "panRight": "오른쪽으로",
      "make": "이걸로 정하기",
      "fail": "사진을 불러오지 못했어요"
    }
  },
  "set": {
    "hNormal": "평소 설정",
    "hBackup": "기기 변경 (백업)",
    "fs": "글자 크기",
    "fsSizes": [
      "보통",
      "크게",
      "아주 크게"
    ],
    "lang": "ことば / Language",
    "theme": "색",
    "themes": [
      "초록",
      "하늘색",
      "흰색",
      "검정"
    ],
    "bgm": "배경 음악",
    "bgms": [
      "없음",
      "초록 소리",
      "파랑 소리"
    ],
    "sound": "탭 소리",
    "on": "ON",
    "off": "OFF",
    "bkHint": "새 스마트폰으로 옮길 때는 \"내보내기\"로 파일을 저장하고, 새 스마트폰에서 \"불러오기\"를 눌러 주세요.",
    "bkExport": "내보내기",
    "bkImport": "불러오기",
    "exported": "내보냈어요 ✓",
    "imported": "불러왔어요 ✓",
    "importFail": "불러오지 못했어요",
    "importConfirm": "지금 내용은 파일의 내용으로 바뀌어요. 불러올까요?",
    "lastExport": "마지막 내보내기: {d}", "lastExportNone": "아직 내보내지 않았어요",
    "note": "적은 내용은 모두 이 기기 안에만 저장돼요. 어디에도 보내지 않아요.",
    "privacy": "개인정보 처리방침",
    "credit": "앱 개발: 돌봄과 지원 상담소 SOYOGI"
  },
  "guide": {
    "title": "사용 방법",
    "step": "{n} / {m}",
    "start": "시작하기",
    "again": "다시 보기",
    "heads": [
      "상담·병원 가기 전에 - SOYOGI에 오신 것을 환영해요",
      "먼저 홈에서 하나 추가하기",
      "\"한 장\"에서 중요한 순서로 놓기",
      "창구에 다녀와서 \"말했어요\" 표시하기",
      "처음 갈 때의 한 장",
      "연표 · 창구 · 약",
      "적은 내용은 이 기기 안에만",
      "보기 편하게 하기"
    ],
    "bodies": [
      "이 앱은 병원이나 상담 창구에 가기 전에 전하고 싶은 것을 모아 두는 노트예요. 본인도, 가족도 쓸 수 있어요.\n다녀온 뒤에는 말하지 못한 것을 다음번으로 남길 수 있어요.\n의료적인 판단은 하지 않아요. 위험할 때는 119나 110(일본), 또는 상담 창구로.",
      "홈 맨 위 \"지금 전하고 싶은 것 하나 추가하기\"에 짧게 적고 \"추가\"를 눌러요. 추가한 것은 \"한 장\"에 모여요.\n홈 아래쪽 \"누구에 관해 적는 노트인가요? (표지의 한 줄)\"에 \"나\"나 \"어머니\" 등을 적고 \"정하기\"를 누르면, 상대에게 보여 주는 화면 맨 위에 나와요.",
      "아래의 \"한 장\"을 누르면 모아 둔 것이 나와요. \"▲ 위로\" \"▼ 아래로\"로 중요한 순서로 놓아요. \"고치기\"로 다시 쓰거나 지울 수 있어요.\n\"보여 줄 개수\"에서 3~5를 고르고 \"상대에게 보여 주기\"를 누르면, 위에서부터 그 개수만큼 큰 글자로 나와요.\n돌아갈 때는 \"닫기 (내 화면으로 돌아가기)\"를 눌러요.",
      "창구에서 돌아오면 \"한 장\"의 \"창구에 다녀와서 표시하기 (말했어요 / 말하지 못했어요)\"를 눌러요.\n말한 것은 \"말했어요\"를 누르면 아래의 \"말한 것\"으로 옮겨져요.\n말하지 못한 것은 그대로 남아 다음번 한 장이 돼요. 다 하면 \"표시 마치기\"를 눌러요.",
      "처음 가는 곳에는 홈의 \"처음 갈 때의 한 장\"을 쓸 수 있어요.\n\"곤란한 장면\" \"언제부터\" \"몸과 마음의 변화\" \"해 주었으면 하는 것\" 네 가지를 적어요. 다 적지 않아도 괜찮아요.\n\"저장하기\"로 남기고, \"상대에게 보여 주기\"로 그대로 보여 줄 수 있어요.",
      "\"연표\"는 \"일어난 일 추가\"로 진료 · 들은 병명 · 약 · 일어난 일을 적어요. 날짜순으로 놓이고, 상대에게 보여 줄 종류는 직접 고를 수 있어요.\n\"창구\"는 \"창구 추가\"로 창구마다 담당자 · 다음 예약 · 들은 말 · 약속을 적어요.\n\"약\"은 \"약 추가\"로 지금 처방받은 약 이름을 모아 둬요.\n\"전체\" 또는 \"최근 1년만\"을 골라 보여 줄 수 있어요. \"다음 예약\"을 적으면 홈에 그 날짜가 나와요.",
      "적은 내용은 모두 이 기기 안에만 저장되고, 어디에도 보내지 않아요. 가입도 필요 없어요.\n휴대폰을 바꿀 때는 \"설정\"의 \"내보내기\"로 파일을 남기고, 새 휴대폰에서 \"불러오기\"를 눌러요.\n다른 사람이 보면 곤란할 때는 오른쪽 위의 \"× 닫기\"를 누르면 바로 다른 페이지로 넘어가요.",
      "\"설정\"에서 \"글자 크기\"(보통 · 크게 · 아주 크게)와 \"색\"(초록 · 하늘색 · 흰색 · 검정)을 바꿀 수 있어요.\n언어는 오른쪽 위의 \"Language\"에서 골라요.\n이 안내는 \"설정\"의 \"사용 방법\"에서 \"다시 보기\"를 누르면 언제든 다시 볼 수 있어요."
    ]
  },
  "screen": {
    "home": {
      "title": "상담·병원 가기 전에",
      "whoLabel": "누구에 관해 적는 노트인가요? (표지의 한 줄)",
      "whoPh": "예: 나 / 어머니 / 가족의 이름",
      "whoSave": "정하기",
      "whoSaved": "표지를 저장했어요 ✓",
      "addTitle": "지금 전하고 싶은 것 하나 추가하기",
      "addPh": "한마디로 (예: 밤에 잠을 못 자요)",
      "detailPh": "자세히 (적지 않아도 돼요)",
      "addBtn": "추가",
      "added": "추가했어요 ✓ \"한 장\"에 모여요",
      "needTitle": "한마디를 적어 주세요",
      "count": "지금 {n}개 모여 있어요",
      "goList": "한 장 보기 · 순서 바꾸기",
      "firstBtn": "처음 갈 때의 한 장",
      "kusuriBtn": "약 목록",
      "nenpyoBtn": "연표",
      "madoBtn": "창구별 기록",
      "guideLink": "제도에 관해서는 \"Japan Support Guide\"를 봐 주세요 (외부 사이트, 일본어·영어)",
      "disclaimer": "이 노트는 공적인 수첩이 아니에요. 의료적인 판단이나 진단은 하지 않아요. 위험할 때는 119나 110(일본), 또는 상담 창구로.",
      "exitHint": "오른쪽 위의 \"× 닫기\"를 누르면 바로 다른 페이지로 옮겨 가요."
    },
    "ichimai": {
      "title": "전하고 싶은 것 한 장",
      "hint": "중요한 순서대로 늘어놓아요. 위에서부터 {n}개를 상대에게 보여 줘요.",
      "nLabel": "보여 줄 개수",
      "empty": "아직 없어요. 홈의 \"지금 전하고 싶은 것\"에서 추가해 주세요.",
      "up": "▲ 위로",
      "down": "▼ 아래로",
      "editTitlePh": "한마디",
      "editDetailPh": "자세히 (적지 않아도 돼요)",
      "afterBtn": "창구에 다녀와서 표시하기 (말했어요 / 말하지 못했어요)",
      "afterTitle": "창구에 다녀와서: 말할 수 있었나요?",
      "afterHint": "말하지 못한 것은 그대로 다음 번에 남아요. \"말했어요\"는 아래 \"말한 것\"으로 옮겨져요.",
      "said": "말했어요",
      "unsaid": "말하지 못했어요",
      "afterDone": "표시 마치기",
      "saidList": "말한 것",
      "saidClear": "말한 것의 기록 지우기",
      "ovHead": "진료 때 전하고 싶은 것",
      "ovWho": "대상: {who}",
      "ovNote": "위에서부터 중요한 순서예요.",
      "ovDetail": "자세히",
      "sheetEnd": "여기까지 상대에게 보여 줘요"
    },
    "shokai": {
      "title": "처음 갈 때의 한 장",
      "hint": "4개의 칸에 적어요. 모두 적지 않아도 괜찮아요.",
      "scene": "곤란한 장면",
      "scenePh": "예: 아침에 일어나지 못해서 학교나 일에 가지 못하는 날이 있어요",
      "since": "언제부터",
      "sincePh": "예: 올해 봄쯤부터",
      "change": "몸과 마음의 변화",
      "changePh": "예: 식욕이 줄었어요. 작은 일에도 눈물이 나요",
      "wish": "해 주었으면 하는 것",
      "wishPh": "예: 먼저 이야기를 들어 주었으면 해요. 잠에 대해 상담하고 싶어요",
      "ovHead": "처음 상담에서 전하고 싶은 것",
      "ovScene": "곤란한 장면",
      "ovSince": "언제부터",
      "ovChange": "몸과 마음의 변화",
      "ovWish": "해 주었으면 하는 것",
      "ovEmpty": "(아직 적지 않았어요)"
    },
    "nenpyo": {
      "title": "연표",
      "hint": "진료·들은 병명·약·일어난 일을 하나의 목록으로. 날짜 순서대로 늘어서요.",
      "addBtn": "일어난 일 추가",
      "needText": "내용을 적어 주세요",
      "date": "날짜",
      "kind": "종류",
      "text": "내용",
      "textPh": "예: 내과 진료. 혈액 검사",
      "feel": "느낀 점 (본인)",
      "feelPh": "예: 조금 졸려요",
      "look": "모습 (가족)",
      "lookPh": "예: 저녁에 차분해 보였어요",
      "kinds": {
        "visit": "진료",
        "diag": "들은 병명",
        "medStart": "약 시작",
        "medChange": "약 변경",
        "medStop": "약 중지",
        "event": "일어난 일"
      },
      "rangeTitle": "상대에게 보여 줄 범위 (종류)",
      "rangeHint": "처음에는 최소한으로 되어 있어요. 보여 주고 싶은 종류만 골라 주세요.",
      "rangeFeel": "약의 \"느낀 점 · 모습\"도 보여 주기",
      "empty": "아직 없어요.",
      "medWarn": "약은 스스로 판단해서 끊거나 양을 바꾸지 마세요.",
      "ovHead": "지금까지의 경과",
      "ovFeel": "느낀 점 (본인)",
      "ovLook": "모습 (가족)",
      "ovEmpty": "(보여 줄 범위에 들어가는 것이 없어요)"
    },
    "madoguchi": {
      "title": "창구별 기록",
      "hint": "병원·상담 창구·학교 등, 창구마다 한 장씩.",
      "addBtn": "창구 추가",
      "name": "창구 이름",
      "namePh": "예: ○○클리닉 / 상담 지원 센터",
      "person": "담당자",
      "personPh": "예: 의사 야마다 님 / 상담원 다나카 님",
      "next": "다음 예약",
      "told": "들은 말",
      "toldPh": "예: 2주 동안 지켜봅시다",
      "promise": "약속",
      "promisePh": "예: 잠을 잘 잔 날을 메모해 오기",
      "check": "다음에 확인할 날",
      "empty": "아직 없어요.",
      "untitled": "(이름 없음)",
      "needName": "창구 이름을 적어 주세요",
      "soon": "곧"
    },
    "kusuri": {
      "title": "약 목록",
      "warn": "스스로 판단해서 끊거나 양을 바꾸지 마세요.",
      "hint": "지금 처방받은 약의 이름을 적어 두는 곳이에요. 먹은 시각이나 \"다음에 먹을 수 있는 시각\"은 기록하지 않아요.",
      "name": "약 이름",
      "namePh": "예: ○○정",
      "note": "메모",
      "notePh": "예: 아침과 저녁 (자세한 것은 약 설명서대로)",
      "addBtn": "약 추가",
      "needName": "약 이름을 적어 주세요",
      "empty": "아직 없어요.",
      "importBtn": "MOSHIMO Card 파일에서 불러오기",
      "importHint": "MOSHIMO Card의 \"내보내기\"로 만든 파일(JSON)을 고르면, \"복용 중인 약\" 칸을 이 목록의 처음 내용으로 써요. MOSHIMO Card에 다시 써 넣지는 않아요.",
      "imported": "{n}개 불러왔어요 ✓",
      "importNone": "파일의 약 칸이 비어 있었어요",
      "importDup": "같은 이름이 이미 있어서 아무것도 추가하지 않았어요",
      "importFail": "MOSHIMO Card 파일이 아닌 것 같아요"
    }
  }
});
/* ---- /ko ---- */
/* ---- zh: 翻訳 ---- */
TBL.zh = mergeDeep(JSON.parse(JSON.stringify(en)), {
  "app": {
    "name": "咨询与就诊前 - SOYOGI",
    "short": "咨询与就诊前",
    "tagline": "把想说的事攒起来，按重要顺序整理成一页。",
    "exit": "× 关闭"
  },
  "nav": {
    "home": "首页",
    "ichimai": "一页",
    "nenpyo": "年表",
    "madoguchi": "窗口",
    "kusuri": "药物",
    "set": "设置"
  },
  "common": {
    "ok": "确定",
    "cancel": "取消",
    "save": "保存",
    "del": "删除",
    "back": "返回",
    "close": "关闭",
    "yes": "是",
    "no": "否",
    "add": "添加",
    "edit": "修改",
    "next": "下一步",
    "prev": "上一步",
    "done": "完成",
    "saved": "已保存 ✓",
    "saveFail": "无法保存",
    "storageFull": "存储空间已满，无法保存",
    "deleted": "已删除",
    "delConfirm": "真的要删除吗？",
    "empty": "还什么都没有",
    "optional": "不必全部填写。",
    "today": "今天",
    "show": "给对方看",
    "showClose": "关闭（回到自己的画面）",
    "showBigger": "放大字号", "showNormal": "恢复大小",
    "backConfirm": "写的内容还没有保存。要放弃并返回吗？",
    "photo": {
      "camera": "用相机拍摄",
      "roll": "从照片中选择",
      "cropTitle": "裁剪照片",
      "cropHint": "用手指拖动，或用箭头对齐，再用滑块调整大小。",
      "zoom": "大小",
      "panUp": "向上",
      "panDown": "向下",
      "panLeft": "向左",
      "panRight": "向右",
      "make": "就用这个",
      "fail": "无法读取照片"
    }
  },
  "set": {
    "hNormal": "平时的设置",
    "hBackup": "更换手机（备份）",
    "fs": "文字大小",
    "fsSizes": [
      "普通",
      "大",
      "非常大"
    ],
    "lang": "ことば / Language",
    "theme": "颜色",
    "themes": [
      "绿色",
      "水蓝色",
      "白色",
      "黑色"
    ],
    "bgm": "背景音乐",
    "bgms": [
      "无",
      "绿之音",
      "蓝之音"
    ],
    "sound": "点按音",
    "on": "开",
    "off": "关",
    "bkHint": "换新手机时，请用“导出”保存文件，然后在新手机上按“导入”。",
    "bkExport": "导出",
    "bkImport": "导入",
    "exported": "已导出 ✓",
    "imported": "已导入 ✓",
    "importFail": "无法导入",
    "importConfirm": "现在的内容会被替换为文件中的内容。要导入吗？",
    "lastExport": "上次导出：{d}", "lastExportNone": "还没有导出过",
    "note": "写下的内容全部只保存在这台设备里，不会发送到任何地方。",
    "privacy": "隐私政策",
    "credit": "应用开发：护理与支援咨询处 SOYOGI"
  },
  "guide": {
    "title": "使用方法",
    "step": "{n} / {m}",
    "start": "开始",
    "again": "再看一次",
    "heads": [
      "欢迎使用 咨询与就诊前 - SOYOGI",
      "首先，在首页添加一件事",
      "在“一页”里按重要程度排列",
      "去过窗口后，标记“说出了”",
      "第一次去时用的一页",
      "年表、窗口、药物",
      "写下的内容只留在这台设备里",
      "让画面更容易看"
    ],
    "bodies": [
      "这个应用是一本笔记，用来在去医院或咨询窗口之前，把想说的事记下来。本人和家人都可以使用。\n去过之后，没能说出的事可以留到下一次。\n本应用不做医疗上的判断。遇到危险时，请拨打 119 或 110（日本），或联系窗口。",
      "在首页最上面的“添加一件现在想说的事”里写几个字，然后点“添加”。添加的内容会积累到“一页”里。\n在首页下方的“这本笔记是写谁的？（封面上的一行）”里写上“我”或“母亲”等，再点“确定”，就会显示在给对方看的画面最上方。",
      "点下方的“一页”，就能看到积累的内容。用“▲ 上移”“▼ 下移”按重要程度排列。点“修改”可以改写或删除。\n在“给对方看的条数”里选 3 到 5，再点“给对方看”，就会从上往下用大字显示这么多条。\n返回时点“关闭（回到自己的画面）”。",
      "从窗口回来后，在“一页”里点“去过窗口后做标记（说出了 / 没说出）”。\n说出的事点“说出了”，就会移到下方的“说出来的事”。\n没说出的事会原样保留，成为下一次的内容。结束后点“标记完毕”。",
      "第一次去的地方，可以用首页的“第一次去时用的一页”。\n填写“感到困扰的情况”“从什么时候开始”“身体和心情的变化”“希望对方做的事”这四项。不必全部填写。\n点“保存”留下来，点“给对方看”就能直接给对方看。",
      "“年表”：点“添加事件”，记下就诊、被告知的病名、药物和事件。按日期排列，给对方看哪些种类由自己选择。\n“窗口”：点“添加窗口”，按窗口记下负责人、下次预约、对方说的话和约定。\n“药物”：点“添加药物”，把现在开的药名列出来。\n可以选择“全部”或“只看最近1年”给对方看。填写“下次预约”后，首页会显示那个日期。",
      "写下的内容全部只保存在这台设备里，不会发送到任何地方，也不需要注册。\n换手机时，在“设置”里点“导出”保存文件，然后在新手机上点“导入”。\n不想被别人看到时，点右上角的“× 关闭”，可以马上切换到别的页面。",
      "在“设置”里可以更改“文字大小”（普通、大、非常大）和“颜色”（绿色、水蓝色、白色、黑色）。\n语言在右上角的“Language”中选择。\n在“设置”的“使用方法”里点“再看一次”，随时可以再看这份说明。"
    ]
  },
  "screen": {
    "home": {
      "title": "咨询与就诊前",
      "whoLabel": "这本笔记是写谁的？（封面上的一行）",
      "whoPh": "例：我 / 母亲 / 家人的名字",
      "whoSave": "确定",
      "whoSaved": "封面已保存 ✓",
      "addTitle": "添加一件现在想说的事",
      "addPh": "用一句话写（例：晚上睡不着）",
      "detailPh": "详细内容（可以不写）",
      "addBtn": "添加",
      "added": "已添加 ✓ 会攒到“一页”里",
      "needTitle": "请写一句话",
      "count": "现在攒了 {n} 条",
      "goList": "查看、排列这一页",
      "firstBtn": "第一次去时用的一页",
      "kusuriBtn": "药物一览",
      "nenpyoBtn": "年表",
      "madoBtn": "各窗口的记录",
      "guideLink": "制度方面的事，请看“Japan Support Guide”（外部网站，日语和英语）",
      "disclaimer": "这本笔记不是官方手册或证件。不做医疗上的判断或诊断。遇到危险时，请拨打 119 或 110（日本），或联系窗口。",
      "exitHint": "点右上角的“× 关闭”，可以马上转到别的页面。"
    },
    "ichimai": {
      "title": "想说的事：一页",
      "hint": "按重要程度排列。把最上面的 {n} 条给对方看。",
      "nLabel": "给对方看的条数",
      "empty": "还没有。请从首页的“添加一件现在想说的事”添加。",
      "up": "▲ 上移",
      "down": "▼ 下移",
      "editTitlePh": "一句话",
      "editDetailPh": "详细内容（可以不写）",
      "afterBtn": "去过窗口后做标记（说出了 / 没说出）",
      "afterTitle": "去过窗口后：说出来了吗？",
      "afterHint": "没说出来的会原样留到下一次。“说出了”的会移到下面的“说出来的事”。",
      "said": "说出了",
      "unsaid": "没说出",
      "afterDone": "标记完毕",
      "saidList": "说出来的事",
      "saidClear": "清除“说出来的事”的记录",
      "ovHead": "就诊时想说的事",
      "ovWho": "对象：{who}",
      "ovNote": "从上往下按重要程度排列。",
      "ovDetail": "详细内容",
      "sheetEnd": "到这里为止给对方看"
    },
    "shokai": {
      "title": "第一次去时用的一页",
      "hint": "填写4个栏目。不必全部填写。",
      "scene": "感到困扰的情况",
      "scenePh": "例：早上起不来，有时去不了学校或单位",
      "since": "从什么时候开始",
      "sincePh": "例：从今年春天前后开始",
      "change": "身体和心情的变化",
      "changePh": "例：食欲变差了。一点小事就会流泪",
      "wish": "希望对方做的事",
      "wishPh": "例：想先请对方听我说。想商量睡眠方面的事",
      "ovHead": "初次咨询时想说的事",
      "ovScene": "感到困扰的情况",
      "ovSince": "从什么时候开始",
      "ovChange": "身体和心情的变化",
      "ovWish": "希望对方做的事",
      "ovEmpty": "（还没有写）"
    },
    "nenpyo": {
      "title": "年表",
      "hint": "把就诊、被告知的病名、药物、事件整理成一个列表，按日期顺序排列。",
      "addBtn": "添加事件",
      "needText": "请写内容",
      "date": "日期",
      "kind": "种类",
      "text": "内容",
      "textPh": "例：去内科就诊。验血",
      "feel": "感受（本人）",
      "feelPh": "例：有点犯困",
      "look": "样子（家人）",
      "lookPh": "例：傍晚看起来比较平静",
      "kinds": {
        "visit": "就诊",
        "diag": "被告知的病名",
        "medStart": "开始用药",
        "medChange": "用药变更",
        "medStop": "停止用药",
        "event": "事件"
      },
      "rangeTitle": "给对方看的范围（种类）",
      "rangeHint": "一开始只选了最少的部分。请只选想给对方看的种类。",
      "rangeFeel": "药物的“感受、样子”也给对方看",
      "empty": "还没有。",
      "medWarn": "关于药物，请不要自己决定停药或改变用量。",
      "ovHead": "至今的经过",
      "ovFeel": "感受（本人）",
      "ovLook": "样子（家人）",
      "ovEmpty": "（给对方看的范围内没有内容）"
    },
    "madoguchi": {
      "title": "各窗口的记录",
      "hint": "医院、咨询窗口、学校等，每个窗口一页。",
      "addBtn": "添加窗口",
      "name": "窗口名称",
      "namePh": "例：○○诊所 / 咨询支援中心",
      "person": "负责人",
      "personPh": "例：山田医生 / 咨询员田中",
      "next": "下次预约",
      "told": "对方说的话",
      "toldPh": "例：先观察两周吧",
      "promise": "约定",
      "promisePh": "例：把睡得着的日子记下来带去",
      "check": "下次确认的日期",
      "empty": "还没有。",
      "untitled": "（无名称）",
      "needName": "请写窗口名称",
      "soon": "快到了"
    },
    "kusuri": {
      "title": "药物一览",
      "warn": "请不要自己决定停药或改变用量。",
      "hint": "这里用来列出现在开的药的名称。不记录服药时间，也不记录“下次可以服药的时间”。",
      "name": "药名",
      "namePh": "例：○○片",
      "note": "备注",
      "notePh": "例：早上和傍晚（详情以药品说明书为准）",
      "addBtn": "添加药物",
      "needName": "请写药名",
      "empty": "还没有。",
      "importBtn": "从 MOSHIMO Card 的文件读入",
      "importHint": "选择用 MOSHIMO Card 的“导出”做成的文件（JSON）后，会把其中“正在服用的药”一栏作为这个一览的初始内容。不会写回 MOSHIMO Card。",
      "imported": "已读入 {n} 条 ✓",
      "importNone": "文件里的药物栏是空的",
      "importDup": "已经有相同的名称，所以没有添加任何内容",
      "importFail": "这似乎不是 MOSHIMO Card 的文件"
    }
  }
});
/* ---- /zh ---- */
/* ---- ar: 翻訳 ---- */
TBL.ar = mergeDeep(JSON.parse(JSON.stringify(en)), {
  "app": {
    "name": "قبل الموعد - SOYOGI",
    "short": "قبل الموعد",
    "tagline": "اجمع ما تريد قوله، ثم رتّبه في ورقة واحدة حسب الأهمية.",
    "exit": "× إغلاق"
  },
  "nav": {
    "home": "الرئيسية",
    "ichimai": "الورقة",
    "nenpyo": "السجل الزمني",
    "madoguchi": "الجهات",
    "kusuri": "الأدوية",
    "set": "الإعدادات"
  },
  "common": {
    "ok": "موافق",
    "cancel": "إلغاء",
    "save": "حفظ",
    "del": "حذف",
    "back": "رجوع",
    "close": "إغلاق",
    "yes": "نعم",
    "no": "لا",
    "add": "إضافة",
    "edit": "تعديل",
    "next": "التالي",
    "prev": "السابق",
    "done": "تم",
    "saved": "تم الحفظ ✓",
    "saveFail": "تعذّر الحفظ",
    "storageFull": "المساحة ممتلئة، تعذّر الحفظ",
    "deleted": "تم الحذف",
    "delConfirm": "هل تريد الحذف حقًا؟",
    "empty": "لا يوجد شيء بعد",
    "optional": "لا داعي لملء كل شيء.",
    "today": "اليوم",
    "show": "العرض على الشخص الآخر",
    "showClose": "إغلاق (العودة إلى شاشتي)",
    "showBigger": "تكبير الخط", "showNormal": "الحجم العادي",
    "backConfirm": "ما كتبته لم يُحفظ بعد. هل تريد تجاهله والرجوع؟",
    "photo": {
      "camera": "التقاط صورة",
      "roll": "اختيار من الصور",
      "cropTitle": "قص الصورة",
      "cropHint": "يمكنك تحريك الصورة بالإصبع أو بالأسهم، وتغيير الحجم بشريط التمرير.",
      "zoom": "الحجم",
      "panUp": "إلى الأعلى",
      "panDown": "إلى الأسفل",
      "panLeft": "إلى اليسار",
      "panRight": "إلى اليمين",
      "make": "استخدام هذه",
      "fail": "تعذّر تحميل الصورة"
    }
  },
  "set": {
    "hNormal": "إعدادات الاستخدام اليومي",
    "hBackup": "تغيير الهاتف (نسخ احتياطي)",
    "fs": "حجم الخط",
    "fsSizes": [
      "عادي",
      "كبير",
      "كبير جدًا"
    ],
    "lang": "ことば / Language",
    "theme": "اللون",
    "themes": [
      "أخضر",
      "أزرق فاتح",
      "أبيض",
      "أسود"
    ],
    "bgm": "الموسيقى",
    "bgms": [
      "بدون",
      "نغمة خضراء",
      "نغمة زرقاء"
    ],
    "sound": "صوت اللمس",
    "on": "تشغيل",
    "off": "إيقاف",
    "bkHint": "عند الانتقال إلى هاتف جديد، يمكنك حفظ ملف بزر «تصدير»، ثم الضغط على «استيراد» في الهاتف الجديد.",
    "bkExport": "تصدير",
    "bkImport": "استيراد",
    "exported": "تم التصدير ✓",
    "imported": "تم الاستيراد ✓",
    "importFail": "تعذّر الاستيراد",
    "importConfirm": "سيُستبدل المحتوى الحالي بمحتوى الملف. هل تريد الاستيراد؟",
    "lastExport": "آخر تصدير: {d}", "lastExportNone": "لم يتم التصدير بعد",
    "note": "كل ما يُكتب هنا يُحفظ على هذا الجهاز فقط، ولا يُرسل إلى أي مكان.",
    "privacy": "سياسة الخصوصية",
    "credit": "تطوير التطبيق: SOYOGI، مكان للاستشارة في الرعاية والدعم"
  },
  "guide": {
    "title": "طريقة الاستخدام",
    "step": "{n} / {m}",
    "start": "ابدأ",
    "again": "عرض مرة أخرى",
    "heads": [
      "مرحبًا بك في قبل الموعد - SOYOGI",
      "أولًا: أضف شيئًا واحدًا في «الرئيسية»",
      "رتّب «الورقة» حسب الأهمية",
      "بعد الزيارة: ضع علامة «قلته»",
      "ورقة الزيارة الأولى",
      "السجل الزمني والجهات والأدوية",
      "ما تكتبه يبقى على هذا الجهاز",
      "قراءة أسهل"
    ],
    "bodies": [
      "هذا التطبيق دفتر تجمع فيه ما تريد قوله قبل الذهاب إلى المستشفى أو إلى جهة الاستشارة. يمكن أن يستخدمه الشخص نفسه أو أحد أفراد أسرته.\nبعد الزيارة، يبقى ما لم تستطع قوله للمرة القادمة.\nلا يقدّم التطبيق أحكامًا طبية. عند الخطر، يمكن الاتصال بالرقم 119 أو 110 (في اليابان)، أو التوجّه إلى جهة الاستشارة.",
      "في أعلى «الرئيسية»، اكتب كلمات قليلة في «إضافة شيء واحد أريد قوله الآن» ثم اضغط «إضافة». ما تضيفه يتجمّع في «الورقة».\nوفي أسفل «الرئيسية»، اكتب «أنا» أو «أمي» مثلًا في «عن مَن هذا الدفتر؟ (سطر واحد على الغلاف)» ثم اضغط «تحديد»، فيظهر في أعلى الشاشات التي تعرضها على الشخص الآخر.",
      "اضغط «الورقة» في الأسفل لترى ما جمعته. رتّبه حسب الأهمية بـ«▲ إلى الأعلى» و«▼ إلى الأسفل». ويمكنك بـ«تعديل» إعادة الكتابة أو الحذف.\nاختر من 3 إلى 5 في «عدد ما يُعرض» ثم اضغط «العرض على الشخص الآخر»، فيظهر هذا العدد من الأعلى بخط كبير.\nللرجوع، اضغط «إغلاق (العودة إلى شاشتي)».",
      "عند عودتك من الزيارة، اضغط في «الورقة» على «بعد الزيارة: وضع علامة (قلته / لم أقله)».\nاضغط «قلته» لما قلته، فينتقل إلى «ما قلته» في الأسفل.\nما لم تقله يبقى كما هو للمرة القادمة. وعند الانتهاء اضغط «إنهاء وضع العلامات».",
      "للمكان الذي تذهب إليه أول مرة، استخدم «ورقة الزيارة الأولى» في «الرئيسية».\nاكتب في أربع خانات: «المواقف التي أجد فيها صعوبة» و«منذ متى» و«تغيّرات في الجسم والمشاعر» و«ما أرغب فيه». لا يلزم ملء كل شيء.\nاضغط «حفظ» للاحتفاظ بها، و«العرض على الشخص الآخر» لعرضها كما هي.",
      "«السجل الزمني»: اضغط «إضافة حدث» لتكتب الزيارات الطبية وأسماء الأمراض المُبلَّغ بها والأدوية والأحداث. تُرتَّب حسب التاريخ، وتختار بنفسك الأنواع التي تُعرض.\n«الجهات»: اضغط «إضافة جهة» لتكتب لكل جهة الشخص المسؤول والموعد القادم وما قيل لك وما اتُّفق عليه.\n«الأدوية»: اضغط «إضافة دواء» لتجمع أسماء الأدوية الموصوفة لك الآن.\nيمكنك عرض «الكل» أو «آخر سنة فقط». إذا أدخلت «الموعد القادم»، يظهر تاريخه في الصفحة الرئيسية.",
      "كل ما تكتبه يُحفظ على هذا الجهاز فقط، ولا يُرسل إلى أي مكان، ولا حاجة إلى تسجيل.\nعند تغيير الهاتف، اضغط «تصدير» في «الإعدادات» لحفظ ملف، ثم اضغط «استيراد» على الهاتف الجديد.\nإذا لم ترغب في أن يرى أحد الشاشة، فزر «× إغلاق» في أعلى الشاشة ينقلك فورًا إلى صفحة أخرى.",
      "في «الإعدادات» يمكنك تغيير «حجم الخط» (عادي، كبير، كبير جدًا) و«اللون» (أخضر، أزرق فاتح، أبيض، أسود).\nاختر اللغة من «Language» في أعلى الشاشة.\nيمكنك رؤية هذا الدليل مرة أخرى في أي وقت بالضغط على «عرض مرة أخرى» في سطر «طريقة الاستخدام» داخل «الإعدادات»."
    ]
  },
  "screen": {
    "home": {
      "title": "قبل الموعد",
      "whoLabel": "عن مَن هذا الدفتر؟ (سطر واحد على الغلاف)",
      "whoPh": "مثال: أنا / أمي / اسم أحد أفراد الأسرة",
      "whoSave": "تحديد",
      "whoSaved": "تم حفظ الغلاف ✓",
      "addTitle": "إضافة شيء واحد أريد قوله الآن",
      "addPh": "بكلمات قليلة (مثال: لا أستطيع النوم ليلًا)",
      "detailPh": "التفاصيل (اختياري)",
      "addBtn": "إضافة",
      "added": "تمت الإضافة ✓ يُحفظ في «الورقة»",
      "needTitle": "يُرجى كتابة كلمات قليلة",
      "count": "العناصر المجمّعة الآن: {n}",
      "goList": "عرض الورقة وترتيبها",
      "firstBtn": "ورقة الزيارة الأولى",
      "kusuriBtn": "قائمة الأدوية",
      "nenpyoBtn": "السجل الزمني",
      "madoBtn": "سجل لكل جهة",
      "guideLink": "للاطلاع على الأنظمة والخدمات: دليل «Japan Support Guide» (موقع خارجي، باللغتين اليابانية والإنجليزية)",
      "disclaimer": "هذا الدفتر ليس وثيقة رسمية، ولا يقدّم أحكامًا طبية أو تشخيصًا. عند الخطر، يمكن الاتصال بالرقم 119 أو 110 (في اليابان)، أو التوجّه إلى جهة الاستشارة.",
      "exitHint": "بالضغط على «× إغلاق» في أعلى يسار الشاشة، يمكنك الانتقال فورًا إلى صفحة أخرى."
    },
    "ichimai": {
      "title": "ورقة ما أريد قوله",
      "hint": "الترتيب من الأهم إلى الأقل أهمية. ما يُعرض على الشخص الآخر: أول {n} من الأعلى.",
      "nLabel": "عدد ما يُعرض",
      "empty": "لا يوجد شيء بعد. يمكنك الإضافة من «إضافة شيء واحد أريد قوله الآن» في الرئيسية.",
      "up": "▲ إلى الأعلى",
      "down": "▼ إلى الأسفل",
      "editTitlePh": "بكلمات قليلة",
      "editDetailPh": "التفاصيل (اختياري)",
      "afterBtn": "بعد الزيارة: وضع علامة (قلته / لم أقله)",
      "afterTitle": "بعد الزيارة: هل استطعت قوله؟",
      "afterHint": "ما لم أستطع قوله يبقى كما هو للمرة القادمة. وما قلته ينتقل إلى «ما قلته» في الأسفل.",
      "said": "قلته",
      "unsaid": "لم أقله",
      "afterDone": "إنهاء وضع العلامات",
      "saidList": "ما قلته",
      "saidClear": "مسح سجل ما قلته",
      "ovHead": "ما أريد قوله في الزيارة الطبية",
      "ovWho": "الشخص المعني: {who}",
      "ovNote": "الأمور مرتّبة من الأعلى حسب الأهمية.",
      "ovDetail": "التفاصيل",
      "sheetEnd": "حتى هنا يُعرض على الشخص الآخر"
    },
    "shokai": {
      "title": "ورقة الزيارة الأولى",
      "hint": "أربع خانات للكتابة. لا داعي لملئها كلها.",
      "scene": "المواقف التي أجد فيها صعوبة",
      "scenePh": "مثال: في بعض الأيام لا أستطيع النهوض صباحًا، ولا أستطيع الذهاب إلى المدرسة أو العمل",
      "since": "منذ متى",
      "sincePh": "مثال: منذ نحو ربيع هذا العام",
      "change": "تغيّرات في الجسم والمشاعر",
      "changePh": "مثال: قلّت شهيتي. تنزل دموعي لأبسط الأشياء",
      "wish": "ما أرغب فيه",
      "wishPh": "مثال: أودّ أولًا أن يُستمع إليّ. أودّ الاستشارة بشأن النوم",
      "ovHead": "ما أريد قوله في الاستشارة الأولى",
      "ovScene": "المواقف التي أجد فيها صعوبة",
      "ovSince": "منذ متى",
      "ovChange": "تغيّرات في الجسم والمشاعر",
      "ovWish": "ما أرغب فيه",
      "ovEmpty": "(لم يُكتب بعد)"
    },
    "nenpyo": {
      "title": "السجل الزمني",
      "hint": "الزيارات الطبية وأسماء الأمراض المُبلَّغ بها والأدوية والأحداث في قائمة واحدة، مرتّبة حسب التاريخ.",
      "addBtn": "إضافة حدث",
      "needText": "يُرجى كتابة المحتوى",
      "date": "التاريخ",
      "kind": "النوع",
      "text": "المحتوى",
      "textPh": "مثال: زيارة عيادة الباطنية. تحليل دم",
      "feel": "الإحساس (الشخص نفسه)",
      "feelPh": "مثال: أشعر بقليل من النعاس",
      "look": "كيف بدا الحال (الأسرة)",
      "lookPh": "مثال: بدا أهدأ في المساء",
      "kinds": {
        "visit": "زيارة طبية",
        "diag": "اسم المرض المُبلَّغ به",
        "medStart": "بدء دواء",
        "medChange": "تغيير دواء",
        "medStop": "إيقاف دواء",
        "event": "حدث"
      },
      "rangeTitle": "ما يُعرض على الشخص الآخر (الأنواع)",
      "rangeHint": "في البداية يكون العرض في أضيق حدّ. يمكنك اختيار الأنواع المراد عرضها فقط.",
      "rangeFeel": "عرض «الإحساس / كيف بدا الحال» للأدوية أيضًا",
      "empty": "لا يوجد شيء بعد.",
      "medWarn": "يُرجى عدم إيقاف أي دواء أو تغيير كميته بقرار شخصي.",
      "ovHead": "ما جرى حتى الآن",
      "ovFeel": "الإحساس (الشخص نفسه)",
      "ovLook": "كيف بدا الحال (الأسرة)",
      "ovEmpty": "(لا يوجد ما يدخل ضمن نطاق العرض)"
    },
    "madoguchi": {
      "title": "سجل لكل جهة",
      "hint": "ورقة واحدة لكل جهة: مستشفى، مكتب استشارة، مدرسة، وغيرها.",
      "addBtn": "إضافة جهة",
      "name": "اسم الجهة",
      "namePh": "مثال: عيادة ○○ / مركز الاستشارة والدعم",
      "person": "الشخص المسؤول",
      "personPh": "مثال: الطبيب يامادا / المستشار تاناكا",
      "next": "الموعد القادم",
      "told": "ما قيل لي",
      "toldPh": "مثال: لنراقب الوضع لمدة أسبوعين",
      "promise": "ما اتُّفق عليه",
      "promisePh": "مثال: أن أدوّن الأيام التي استطعت فيها النوم",
      "check": "تاريخ المتابعة القادمة",
      "empty": "لا يوجد شيء بعد.",
      "untitled": "(بدون اسم)",
      "needName": "يُرجى كتابة اسم الجهة",
      "soon": "قريبًا"
    },
    "kusuri": {
      "title": "قائمة الأدوية",
      "warn": "يُرجى عدم إيقاف أي دواء أو تغيير كميته بقرار شخصي.",
      "hint": "هنا تُكتب أسماء الأدوية الموصوفة حاليًا. لا تُسجَّل أوقات تناولها، ولا «متى يمكن تناول الجرعة التالية».",
      "name": "اسم الدواء",
      "namePh": "مثال: أقراص ○○",
      "note": "ملاحظة",
      "notePh": "مثال: صباحًا ومساءً (التفاصيل كما في نشرة الدواء)",
      "addBtn": "إضافة دواء",
      "needName": "يُرجى كتابة اسم الدواء",
      "empty": "لا يوجد شيء بعد.",
      "importBtn": "استيراد من ملف MOSHIMO Card",
      "importHint": "عند اختيار ملف (JSON) أُنشئ بزر «تصدير» في MOSHIMO Card، تصبح خانة «الأدوية التي أتناولها» فيه القائمة الأولية هنا. لا يُكتب شيء في MOSHIMO Card.",
      "imported": "تم استيراد العناصر: {n} ✓",
      "importNone": "خانة الأدوية في الملف كانت فارغة",
      "importDup": "الأسماء نفسها موجودة بالفعل، لذلك لم يُضف شيء",
      "importFail": "يبدو أن هذا ليس ملفًا من MOSHIMO Card"
    }
  }
});
/* ---- /ar ---- */
/* 2026-12-23 追加の文言(別の欄を開く前の確かめ・つぎの予約・年表の見せる期間) */
mergeDeep(TBL.de, {
  "common": {
    "discardOpen": "Was Sie geschrieben haben, ist noch nicht gespeichert. Verwerfen und etwas anderes öffnen?"
  },
  "screen": {
    "home": {
      "nextAppt": "Nächster Termin: {d}"
    },
    "nenpyo": {
      "spanLabel": "Zeitraum zum Zeigen",
      "spanAll": "Alles",
      "spanYear": "Nur das letzte Jahr",
      "ovYearNote": "Nur der Verlauf des letzten Jahres (ab {d}). Früheres ist nicht enthalten.",
      "ovNoDate": "Ohne Datum"
    }
  }
});
mergeDeep(TBL.fr, {
  "common": {
    "discardOpen": "Ce que vous avez écrit n'est pas encore enregistré. L'abandonner et ouvrir autre chose\u00a0?"
  },
  "screen": {
    "home": {
      "nextAppt": "Prochain rendez-vous : {d}"
    },
    "nenpyo": {
      "spanLabel": "Période à montrer",
      "spanAll": "Tout",
      "spanYear": "La dernière année seulement",
      "ovYearNote": "Seulement la dernière année (depuis le {d}). Ce qui précède n'est pas inclus.",
      "ovNoDate": "Sans date"
    }
  }
});
mergeDeep(TBL.es, {
  "common": {
    "discardOpen": "Lo escrito aún no está guardado. ¿Descartarlo y abrir otro?"
  },
  "screen": {
    "home": {
      "nextAppt": "Próxima cita: {d}"
    },
    "nenpyo": {
      "spanLabel": "Periodo que se muestra",
      "spanAll": "Todo",
      "spanYear": "Solo el último año",
      "ovYearNote": "Solo el recorrido del último año (desde {d}). Lo anterior no está incluido.",
      "ovNoDate": "Sin fecha"
    }
  }
});
mergeDeep(TBL.it, {
  "common": {
    "discardOpen": "Quanto scritto non è ancora salvato. Scartarlo e aprire un altro campo?"
  },
  "screen": {
    "home": {
      "nextAppt": "Prossimo appuntamento: {d}"
    },
    "nenpyo": {
      "spanLabel": "Periodo da mostrare",
      "spanAll": "Tutto",
      "spanYear": "Solo l'ultimo anno",
      "ovYearNote": "Solo l'ultimo anno (dal {d}). Ciò che è precedente non è incluso.",
      "ovNoDate": "Senza data"
    }
  }
});
mergeDeep(TBL.pt, {
  "common": {
    "discardOpen": "O que escreveu ainda não foi guardado. Descartar e abrir outro?"
  },
  "screen": {
    "home": {
      "nextAppt": "Próxima data marcada: {d}"
    },
    "nenpyo": {
      "spanLabel": "Período a mostrar",
      "spanAll": "Tudo",
      "spanYear": "Só o último ano",
      "ovYearNote": "Apenas o percurso do último ano (desde {d}). O que é anterior não está incluído.",
      "ovNoDate": "Sem data"
    }
  }
});
mergeDeep(TBL.nl, {
  "common": {
    "discardOpen": "Wat u hebt geschreven, is nog niet opgeslagen. Weggooien en iets anders openen?"
  },
  "screen": {
    "home": {
      "nextAppt": "Volgende afspraak: {d}"
    },
    "nenpyo": {
      "spanLabel": "Periode om te tonen",
      "spanAll": "Alles",
      "spanYear": "Alleen het laatste jaar",
      "ovYearNote": "Alleen het verloop van het laatste jaar (vanaf {d}). Wat eerder was, staat er niet bij.",
      "ovNoDate": "Geen datum"
    }
  }
});
mergeDeep(TBL.sv, {
  "common": {
    "discardOpen": "Det du har skrivit är inte sparat än. Vill du slänga det och öppna något annat?"
  },
  "screen": {
    "home": {
      "nextAppt": "Nästa besökstid: {d}"
    },
    "nenpyo": {
      "spanLabel": "Period att visa",
      "spanAll": "Allt",
      "spanYear": "Bara senaste året",
      "ovYearNote": "Endast det senaste årets förlopp (från {d}). Det som hänt tidigare finns inte med.",
      "ovNoDate": "Inget datum"
    }
  }
});
mergeDeep(TBL.ko, {
  "common": {
    "discardOpen": "쓴 내용이 아직 저장되지 않았어요. 버리고 다른 칸을 열까요?"
  },
  "screen": {
    "home": {
      "nextAppt": "다음 예약: {d}"
    },
    "nenpyo": {
      "spanLabel": "보여 줄 기간",
      "spanAll": "전체",
      "spanYear": "최근 1년만",
      "ovYearNote": "최근 1년({d} 이후)의 경과입니다. 그 이전 내용은 들어 있지 않습니다.",
      "ovNoDate": "날짜 없음"
    }
  }
});
mergeDeep(TBL.zh, {
  "common": {
    "discardOpen": "写的内容还没有保存。要放弃并打开另一栏吗？"
  },
  "screen": {
    "home": {
      "nextAppt": "下次预约：{d}"
    },
    "nenpyo": {
      "spanLabel": "给对方看的时间范围",
      "spanAll": "全部",
      "spanYear": "只看最近1年",
      "ovYearNote": "这里只有最近1年（{d}起）的经过，不包含更早的内容。",
      "ovNoDate": "无日期"
    }
  }
});
mergeDeep(TBL.ar, {
  "common": {
    "discardOpen": "ما كتبته لم يُحفظ بعد. هل تريد تجاهله وفتح خانة أخرى؟"
  },
  "screen": {
    "home": {
      "nextAppt": "الموعد القادم: {d}"
    },
    "nenpyo": {
      "spanLabel": "الفترة المعروضة",
      "spanAll": "الكل",
      "spanYear": "آخر سنة فقط",
      "ovYearNote": "هذه أحداث آخر سنة فقط (منذ {d}). ولا تشمل ما قبل ذلك.",
      "ovNoDate": "بلا تاريخ"
    }
  }
});
/* 翻訳前の仮置き: de〜ar は en を流用する(翻訳Workflowで各言語を書いたらこの行より上に追加し、ここは残してよい) */
['de','fr','es','it','pt','nl','sv','ko','zh','ar'].forEach(function(l){
  if(!TBL[l]) TBL[l] = JSON.parse(JSON.stringify(en));
});
window.JUNBI_I18N = TBL;
})();
