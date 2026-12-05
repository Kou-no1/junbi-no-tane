window.JUNBI_GUIDE = [
  {
    "chapter": "01 はじめに",
    "caption": "家庭のテレビや教室の大型モニターで使う、準備の見通しを助けるアプリです。",
    "voice": "じゅんびのたねは、家庭のテレビや教室の大型モニターで、子どもが自分で準備を進めるためのアプリです。まずはホーム画面を見てみましょう。",
    "action": "",
    "focus": ".cards"
  },
  {
    "chapter": "02 リストを選ぶ・順番を決める",
    "caption": "リストを選び、左の番号をドラッグして順番を決めます。",
    "voice": "使いたい準備リストを選びます。番号付きの一覧が表示されます。左の番号を上下にドラッグするか、矢印ボタンを使って順番を変更できます。この時点ではタイマーは動きません。",
    "action": "click|[data-act=start]",
    "focus": ".setup-list"
  },
  {
    "chapter": "03 今やること・残り時間",
    "caption": "「この順番でスタート」で開始。項目ごとのタップ開始も選べます。",
    "voice": "順番を決めたら、この順番でスタートを押します。項目ごとにタップする設定では、順番を確定してから、各項目のスタートボタンを押すと計時します。時間が過ぎても勝手に次の活動には進みません。",
    "action": "click|[data-act=setup-start]",
    "focus": ".activity.current"
  },
  {
    "chapter": "04 できた・戻す",
    "caption": "「できた」で次へ。間違えたときは「もどす」。",
    "voice": "一つ終わったら、できたボタンを押します。チェックが付き、次の活動に移ります。間違えたときは、もどすボタンで戻れます。",
    "action": "click|[data-act=done]",
    "focus": ".activity.current"
  },
  {
    "chapter": "05 表示設定",
    "caption": "右上の歯車から、すべての選択肢をボタンで選べます。",
    "voice": "画面右上の歯車を押すと、表示設定が開きます。ひらがな、漢字、ふりがな付きなど、すべての選択肢をボタンで選べます。",
    "action": "click|.run .gear",
    "focus": "button[data-view=text][value=ruby]"
  },
  {
    "chapter": "06 白黒・文字の大きさ",
    "caption": "白黒、高コントラスト、文字サイズ、表示方法を選択。",
    "voice": "白黒モードや黒背景、低刺激の配色を選べます。文字の大きさや表示方法も、子どもに合わせて変更できます。",
    "action": "click|button[data-view=text][value=ruby];click|button[data-view=theme][value=mono];click|button[data-view=mode][value=next]",
    "focus": "button[data-view=theme][value=mono]"
  },
  {
    "chapter": "07 いま・つぎモード",
    "caption": "設定を保存しても、進行状況やタイマーはそのまま。",
    "voice": "設定を保存します。今と次だけを表示するモードなら、目の前の活動に集中しやすくなります。設定を変更しても、完了済みの項目はそのままです。",
    "action": "click|[data-dialog=apply]",
    "focus": ".sequence"
  },
  {
    "chapter": "08 大人の確認",
    "caption": "全部完了すると紙吹雪。大人の確認で支援の状況を記録できます。",
    "voice": "最後の項目の、できたボタンを押すと、短い紙吹雪で達成をお祝いします。演出は設定でオフにもできます。大人の確認を開くと、ひとりでできた、声かけでできた、手伝ってできたなどを記録できます。",
    "action": "repeat|[data-act=done]|5;click|[data-act=review];check|[data-verified='0'];click|button[data-support='0'][value='independent'];click|button[data-support='1'][value='prompt'];click|button[data-support='2'][value='independent']",
    "focus": "button[data-support='0'][value='independent']"
  },
  {
    "chapter": "09 記録・グラフ",
    "caption": "大人用の記録から、7日・30日・90日間の変化を確認。",
    "voice": "記録して終了を押し、ホームから大人用の記録を開きます。自立の記録グラフでは、支援の状況を期間別に振り返れます。子ども同士を比べるためのものではありません。",
    "action": "click|[data-act=finish];click|[data-act=history];click|[data-act=stats]",
    "focus": ".stats-grid"
  },
  {
    "chapter": "10 リストを編集",
    "caption": "ホームの「編集」から、やること・目安時間を変更。",
    "voice": "ホームに戻り、準備リストの編集を押します。やることの名前、読み方、目安時間を変更でき、上下の矢印で順番も変えられます。",
    "action": "click|[data-act=history];click|[data-act=home];click|[data-act=edit]",
    "focus": ".taskedit"
  },
  {
    "chapter": "11 実物写真カード",
    "caption": "絵カードは「選ぶ」でイラストを選択。写真も登録できます。",
    "voice": "絵カードの選ぶボタンを開くと、イラスト付きの選択ボタンが表示されます。普段使っている物の写真も登録できます。顔や名前が写らないようにしましょう。",
    "action": "click|.icon-picker summary",
    "focus": ".icon-picker"
  },
  {
    "chapter": "12 新しい準備リスト",
    "caption": "「準備リストを作る」で場面ごとのリストを保存。",
    "voice": "新しい場面のリストを作りたいときは、ホームの準備リストを作るボタンを押します。名前とやることを入力し、保存します。",
    "action": "click|[data-act=save-list];click|[data-act=new];fill|[data-list=name]|お出かけの準備;fill|[data-list=reading]|おでかけの じゅんび;fill|[data-prop=name]|水筒を入れる;fill|[data-prop=reading]|すいとうを いれる",
    "focus": "[data-list=name]"
  },
  {
    "chapter": "13 曜日・時間帯の予定",
    "caption": "曜日と時刻を設定して、おすすめ表示や自動開始。",
    "voice": "保存したら、予定を開き、曜日と開始、終了時刻を登録します。自動開始はアプリを開いていて、ほかの準備をしていないときだけ動作します。",
    "action": "click|[data-act=save-list];click|[data-act=schedule];click|[data-act=rule-new]",
    "focus": ".weekday"
  },
  {
    "chapter": "14 スマホ遠隔操作",
    "caption": "同じWi-Fiで接続コードを交換。接続できないネットワークもあります。",
    "voice": "テレビの遠隔操作ボタンから、スマホ操作画面のリンクと接続コードを共有します。スマホで返信コードを作ってテレビ側へ貼り付け、接続します。同じワイファイでも、学校などのネットワークでは接続できないことがあります。",
    "action": "click|[data-act=rule-save];click|[data-act=home];click|[data-act=remote]",
    "focus": "[data-remote=create]"
  },
  {
    "chapter": "15 印刷・PDF保存",
    "caption": "チェックリストや切り取り式絵カードをA4で印刷。",
    "voice": "遠隔操作の画面を閉じ、リストの印刷ボタンを押します。チェックリストや切り取りカードを選び、白黒やカラー、文字の種類を設定できます。印刷画面で、ピーディーエフとして保存することもできます。",
    "action": "click|[data-remote=close];click|[data-act=print-list];click|button[data-print=kind][value=card]",
    "focus": ".paper-preview"
  },
  {
    "chapter": "16 まとめ",
    "caption": "子どもに合う表示を選び、必要なときだけ大人が支援しましょう。",
    "voice": "じゅんびのたねは、端末内にリストと記録を保存します。必要に応じてバックアップを取ってください。子どもに合う表示を選び、自分でできることを少しずつ増やしていきましょう。",
    "action": "click|[data-act=home]",
    "focus": ".cards"
  }
];
