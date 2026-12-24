/* ============================================================
   全国実績マップ 用データ（index.html / works.html 共通）
   - 公共工事の落札額は公開情報。民間案件の金額は掲載しない。
   - 発注者担当者名・利益等の非公開情報は含めない。
   - areas: 地域SEOページ（area/<slug>.html）の slug。該当ページの「施工実績」に自動掲載される。
   ============================================================ */
window.ALLLIGHT_MAP_DATA = [
  // ▼ 兵庫県（本社エリア）
  { pref:"兵庫県", areas:["kobe","kobe-nadaku"], name:"神戸大学 自然科学総合研究棟 火災報知設備改修工事", client:"国立大学法人 神戸大学", type:"工事", status:"施工実績", amount:"約600万円", score:"81点", photo:"/assets/photos/kobe-univ-fire-after-blur.jpg", desc:"国立大学の防災（自動火災報知）設備。地元・神戸での確かな実績。" },
  { pref:"兵庫県", areas:["kobe"], name:"市街地各所 直流無停電電源設備更新工事", client:"神戸市", type:"工事", status:"施工実績", amount:"約7,370万円", photo:"/assets/photos/work-shigaichi-museiden-blur.jpg", desc:"浄水統括事務所ほかの直流無停電電源装置（バッテリー）を更新。停電時も監視・制御を止めない重要設備。" },
  { pref:"兵庫県", areas:["ashiya"], name:"市立岩園小学校 受変電設備更新工事", client:"芦屋市", type:"工事", status:"施工実績", amount:"約970万円", score:"86点", photo:"/assets/photos/work-iwazono-cubicle-blur.jpg", desc:"小学校の受変電設備（キュービクル）を更新。屋上での試験調整まで自社で実施。工事成績評定点86点（ベスト1）。" },
  { pref:"兵庫県", areas:["ashiya"], name:"本庁舎北館・南館 自動火災報知設備更新工事", client:"芦屋市", type:"工事", status:"受注・施工中", photo:"/assets/photos/noimage-junbi.svg" },
  { pref:"兵庫県", areas:["kobe","kobe-chuoku"], name:"ポートアイランド地区他 ヤード照明LED化工事", client:"神戸市", type:"工事", status:"受注・施工中", photo:"/assets/photos/port-island-tower-after-blur.jpg" },
  { pref:"兵庫県", areas:["amagasaki"], name:"法務省関係施設 庁舎棟 照明設備LED化改修工事", client:"法務省関係施設", type:"工事", status:"受注・施工中", photo:"/assets/photos/led-materials-blur.jpg" },
  { pref:"兵庫県", areas:["kobe","kobe-chuoku"], name:"神戸駅南駐車場 泡消火設備整備業務", client:"神戸市", type:"役務", status:"受注・施工中", shot:"撮影：2026年11月（兵庫県神戸市中央区）", photo:"/assets/photos/kobe-station-south-awa-valve.jpg" },
  { pref:"兵庫県", areas:["kobe","kobe-higashinadaku"], name:"東クリーンセンター 煙突（高さ100m）航空障害灯 更新工事", client:"神戸市", type:"工事", status:"施工実績", photo:"/assets/photos/work-koushougai.jpg", desc:"高さ100mの煙突頂部で航空障害灯を更新。高所・特殊環境での電気工事にも対応します。" },
  { pref:"兵庫県", areas:["hyogo"], name:"非常用発電設備 更新工事", client:"兵庫県住宅供給公社", type:"工事", status:"施工実績", score:"78点", shot:"撮影：2026年5月（兵庫県芦屋市）", photo:"/assets/photos/housing-generator-privacy.jpg", desc:"停電時に人命と設備を守る非常用発電設備の更新。防災設備にも強み。" },
  { pref:"兵庫県", areas:["kobe","kobe-chuoku"], name:"神戸市立青少年科学館 非常用発電機更新工事", client:"神戸市", type:"工事", status:"施工実績", photo:"/assets/photos/work-seishonen-generator-blur.jpg", desc:"公共施設の非常用発電機（発電設備）をクレーンで搬入・更新。停電・災害時に施設機能を守る防災の要となる設備工事。" },
  { pref:"兵庫県", areas:["kobe","kobe-higashinadaku"], name:"東灘処理場 管理本館 照明設備更新工事", client:"神戸市", type:"工事", status:"施工実績", photo:"/assets/photos/work-higashinada-shomei.jpg", desc:"下水処理場・管理本館（事務室・中央監視室ほか）の照明設備をLED化更新。省エネと維持管理コスト削減に貢献。" },
  { pref:"兵庫県", areas:["kobe","kobe-tarumiku"], name:"垂水駅前立体駐輪場 消防設備工事", client:"神戸市", type:"工事", status:"施工実績", photo:"/assets/photos/work-tarumi-shobo-blur.jpg", desc:"公共駐輪場の消防設備（消火栓・自動火災報知設備ほか）を施工。消防検査にも立会い、防災設備の安全を確保。" },
  { pref:"兵庫県", areas:["kobe"], name:"鵯（ひよどり）トンネルほか 電源設備維持工事", client:"神戸市", type:"工事", status:"施工実績", photo:"/assets/photos/work-hiyodori-tunnel-blur.jpg", desc:"道路トンネル（鵯トンネル・鉄拐山）の電源設備を維持・更新。夜間・高所のインフラ工事にも対応し、地域の安全を支えます。" },
  { pref:"兵庫県", areas:["kobe","kobe-higashinadaku"], name:"東灘処理場 汚泥ポンプ棟 制御盤設置工事", client:"神戸市", type:"工事", status:"施工実績", photo:"/assets/photos/work-higashinada-seigyoban-blur.jpg", desc:"下水処理場の制御盤・UV計配線ほか電気設備を施工。プラント設備の電気・制御工事にも対応します。" },
  { pref:"兵庫県", areas:["hyogo"], name:"青野原駐屯地 電気設備工事", client:"陸上自衛隊（防衛省）", type:"工事", status:"施工実績", photo:"/assets/photos/work-aonogahara.jpg", desc:"陸上自衛隊 青野原駐屯地の電気設備を施工。地元・兵庫の防衛省施設にも対応。" },
  { pref:"兵庫県", areas:["kobe"], name:"中央車庫 泡消火設備工事", client:"神戸市交通局", type:"工事", status:"施工実績", photo:"/assets/photos/work-chuoshako-awa-blur.jpg", desc:"市バス車庫の泡消火設備（一斉開放弁・配管）を施工。大空間の防災設備に対応。" },
  { pref:"兵庫県", areas:["kobe","kobe-nishiku"], name:"神戸視力障害センター 照明設備工事", client:"国（厚生労働省）", type:"工事", status:"施工実績", photo:"/assets/photos/work-shiryoku-center.jpg", desc:"国の福祉施設の照明設備をLED化。国の機関の施設工事にも対応します。" },
  { pref:"兵庫県", areas:["kobe"], name:"北学校給食共同調理場 受変電設備更新工事", client:"神戸市", type:"工事", status:"施工実績", photo:"/assets/photos/work-kita-kyushoku-blur.jpg", desc:"学校給食センターの受変電設備（高圧機器）を更新。公共施設の心臓部を止めずに施工。" },
  { pref:"兵庫県", areas:["kobe","kobe-hyogoku"], name:"湊川駐車場 泡消火設備工事", client:"神戸市", type:"工事", status:"施工実績", photo:"/assets/photos/work-minatogawa-awa-blur.jpg", desc:"地下駐車場の泡消火設備（一斉開放弁・配管取替）を施工。防災設備の更新に強み。" },
  { pref:"兵庫県", areas:["kobe","kobe-nagataku"], name:"長田駅 電気室 蓄電池更新工事", client:"神戸市交通局", type:"工事", status:"施工実績", photo:"/assets/photos/nagata-battery-blur.jpg", desc:"地下鉄・長田駅 電気室の蓄電池設備を更新。公共交通インフラの電気設備にも対応。" },
  { pref:"兵庫県", areas:["kobe"], name:"西部高齢者介護支援センター 電気設備工事", client:"神戸市", type:"工事", status:"施工実績", photo:"/assets/photos/seibu-kaigo-panel.jpg", desc:"福祉施設の受変電・電気設備を施工。送電を止めずに更新。公共福祉施設にも対応します。" },
  { pref:"兵庫県", areas:["ashiya"], name:"廃棄物用パイプライン施設 ブロワ起動盤更新工事", client:"芦屋市", type:"工事", status:"施工実績", photo:"/assets/photos/pipeline-panel-blur.jpg", desc:"ごみ収集パイプライン施設のブロワ起動盤（大型動力盤）を更新。プラント動力設備の実績。" },
  { pref:"兵庫県", areas:["kobe","kobe-tarumiku"], name:"舞子駅前 分電盤改修工事", client:"神戸市建設局", type:"工事", status:"施工実績", photo:"/assets/photos/maiko-bunden-blur.jpg", desc:"駅前の分電盤を改修。道路・公共インフラの電気設備を安全に更新。" },
  { pref:"兵庫県", areas:["kobe","kobe-chuoku"], name:"中央幹線 ライトアップ工事", client:"神戸市", type:"工事", status:"施工実績", photo:"/assets/photos/work-chuokansen-lightup-blur.jpg", desc:"三宮・中央幹線の街路樹ライトアップ照明を施工。まちを彩る景観照明も手がけます。" },
  { pref:"兵庫県", areas:["kobe"], name:"大池アンダーパス 遮断器補修工事", client:"神戸市建設局", type:"工事", status:"施工実績", press:"神戸新聞の記事「冠水対策に『エアー遮断機』」で紹介されました", photo:"/assets/photos/work-oike-underpass-blur.jpg", desc:"アンダーパス（道路）の冠水対策・遮断器を補修し動作試験まで実施。道路防災の電気設備。" },

  // ▼ 石川県（防衛省・航空自衛隊）
  { pref:"石川県", name:"小松基地 高圧ケーブル等更新工事（CET38 約3km）", client:"航空自衛隊（防衛省）", type:"工事", status:"施工実績", amount:"約3,670万円", photo:"/assets/photos/work-cable-komatsu.jpg", desc:"防衛省・航空自衛隊小松基地。高圧ケーブル(CET38)を約3km更新。高圧工事を得意としています。" },

  // ▼ 東京都
  { pref:"東京都", name:"高圧受変電設備更新工事（八王子年金事務所）", client:"日本年金機構", type:"工事", status:"受注・施工中", amount:"約3,100万円", photo:"/assets/photos/work-hachioji-nenkin.jpg", desc:"屋上へキュービクル（受変電設備）をクレーンで吊り込み設置。都市部・稼働施設での確実な施工。" },
  { pref:"東京都", name:"東京国際空港 消防東庁舎 受配電設備改良作業", client:"国土交通省 東京航空局", type:"役務", status:"施工実績", amount:"約240万円", photo:"/assets/photos/work-tokyo-airport-blur.jpg", desc:"羽田空港（東京国際空港）の受配電設備をトルク確認まで丁寧に施工。国交省案件。" },

  // ▼ 長野県（陸上自衛隊）
  { pref:"長野県", name:"松本駐屯地 電源改修工事", client:"陸上自衛隊（防衛省）", type:"工事", status:"施工実績", amount:"約86万円", photo:"/assets/photos/work-matsumoto-nigo-blur.jpg", desc:"信州・松本の陸上自衛隊松本駐屯地。分電盤の材料検査から施工まで。全国の防衛省案件に対応。" },

  // ▼ 埼玉県（新規受注）
  { pref:"埼玉県", name:"川口 公共職業訓練所 照明器具改修工事", client:"官公庁（公共職業訓練施設）", type:"工事", status:"受注（新規）", photo:"/assets/photos/noimage-junbi.svg", desc:"埼玉県の公共職業訓練施設（川口）の照明器具をLED改修。" },
  { pref:"埼玉県", name:"大宮 公共職業訓練所 照明器具改修工事", client:"官公庁（公共職業訓練施設）", type:"工事", status:"受注（新規）", photo:"/assets/photos/noimage-junbi.svg", desc:"埼玉県の公共職業訓練施設（大宮）の照明器具をLED改修。" },

  // ▼ 千葉県（防衛省）
  { pref:"千葉県", name:"木更津駐屯地 吾妻宿舎 階段照明LED化工事", client:"陸上自衛隊（防衛省）", type:"工事", status:"施工実績", photo:"/assets/photos/noimage-junbi.svg", desc:"陸上自衛隊 木更津駐屯地（千葉県）の宿舎・階段照明をLED化。関東の防衛省施設でも施工。全国の防衛省案件に対応します。" },

  // ▼ 神奈川県
  { pref:"神奈川県", name:"木月住宅ほか 共用部照明器具改修工事", client:"関東財務局", type:"工事", status:"受注・施工中", photo:"/assets/photos/noimage-junbi.svg" },
  { pref:"神奈川県", name:"武山駐屯地 倉庫撤去役務", client:"陸上自衛隊（防衛省）", type:"役務", status:"受注・施工中", photo:"/assets/photos/noimage-junbi.svg", desc:"陸上自衛隊 武山駐屯地（神奈川県）の倉庫撤去役務。防衛省施設にも対応しています。" },

  // ▼ 大阪府
  { pref:"大阪府", name:"大阪港安治川突堤南岸壁 電気設備工事", client:"第五管区海上保安本部", type:"工事", status:"受注・施工中", photo:"/assets/photos/noimage-junbi.svg" },

  // ▼ 三重県
  { pref:"三重県", name:"上野税務署 照明改修工事", client:"名古屋国税局", type:"工事", status:"受注・施工中", shot:"撮影：2026年9月（三重県伊賀市）", photo:"/assets/photos/ueno-tax-office-light.jpg" },

  // ▼ 愛知県（防衛省）
  { pref:"愛知県", name:"春日井駐屯地 駐屯地内 電源改修工事", client:"陸上自衛隊（防衛省）", type:"工事", status:"施工実績", photo:"/assets/photos/work-kasugai-genden-blur.jpg", desc:"愛知県・陸上自衛隊 春日井駐屯地の駐屯地内 電源改修工事。外壁のレントゲン探査から丁寧に施工。中部エリアの防衛省施設にも対応します。" },

  // ▼ 徳島県（新規受注）
  { pref:"徳島県", name:"国立大学 電気設備工事（徳島大学）", client:"国立大学法人 徳島大学", type:"工事", status:"受注（新規）", photo:"/assets/photos/noimage-junbi.svg", desc:"落札・受注。四国エリアの国立大学案件。全国の国立大学・省庁案件に対応します。" },

  // ▼ 山口県（中国地方）
  { pref:"山口県", name:"移動式泡消火設備 保守点検業務", client:"防衛省（自衛隊）", type:"役務", status:"施工実績", photo:"/assets/photos/work-yamaguchi-shobo-blur.jpg", desc:"中国地方・山口県の自衛隊施設で移動式泡消火設備を保守点検。防災設備の維持管理まで全国対応。" },

  // ▼ 長崎県（九州・新規受注）
  { pref:"長崎県", name:"防衛省施設 電気設備工事", client:"防衛省（九州防衛局）", type:"工事", status:"受注（新規）", photo:"/assets/photos/noimage-junbi.svg", desc:"九州・長崎県の防衛省（九州防衛局）案件を新規受注。北海道から九州まで、全国の防衛省施設に対応します。" },
  { pref:"兵庫県", name:"からと住宅 工事", client:"", type:"工事", status:"受注・施工中", photo:"/assets/photos/noimage-junbi.svg" },
  { pref:"兵庫県", areas:["kobe"], name:"理化学研究所 工事（神戸）", client:"国立研究開発法人 理化学研究所", type:"工事", status:"施工実績", photo:"/assets/photos/rikaken-panel.jpg" },
  { pref:"京都府", name:"福知山駐屯地 光ケーブル配線工事", client:"陸上自衛隊（防衛省）", type:"役務", status:"施工実績", photo:"/assets/photos/noimage-junbi.svg" },
  { pref:"東京都", name:"大久保駐屯地 踏切の工事", client:"陸上自衛隊（防衛省）", type:"役務", status:"施工実績", photo:"/assets/photos/okubo-crossing-blur.jpg" },
  { pref:"兵庫県", areas:["itami"], name:"伊丹駐屯地 照明器具一式（物品）", client:"陸上自衛隊（防衛省）", type:"物品", status:"施工実績", photo:"/assets/photos/noimage-junbi.svg" },
  { pref:"滋賀県", name:"大津駐屯地 電気工事", client:"陸上自衛隊（防衛省）", type:"工事", status:"施工実績", photo:"/assets/photos/noimage-junbi.svg" },
  // ▼ 追加分（2026-12 写真・一覧の追加）
  { pref:"石川県", name:"小松（7）照明改修等 電気工事", client:"航空自衛隊（防衛省）", type:"工事", status:"受注・施工中", photo:"/assets/photos/noimage-junbi.svg" },
  { pref:"東京都", name:"照明設備LED化工事（八王子年金事務所）", client:"日本年金機構", type:"工事", status:"受注・施工中", photo:"/assets/photos/noimage-junbi.svg" },
  { pref:"東京都", name:"朝霞駐屯地 電気設備工事", client:"陸上自衛隊（防衛省）", type:"工事", status:"施工実績", photo:"/assets/photos/asaka-equipment.jpg" },
  { pref:"宮崎県", name:"宮崎県の駐屯地 非常用発電機工事", client:"陸上自衛隊（防衛省）", type:"工事", status:"受注・施工中", photo:"/assets/photos/noimage-junbi.svg" },
  { pref:"大阪府", name:"八戸ノ里マンション（電気設備）", client:"株式会社松本組", type:"工事", status:"受注・施工中", photo:"/assets/photos/noimage-junbi.svg", desc:"民間マンション（ファミリー向け100件）の電気設備を施工。" },
  { pref:"大阪府", name:"門真市三ツ島計画（電気設備）", client:"株式会社松本組", type:"工事", status:"受注・施工中", photo:"/assets/photos/noimage-junbi.svg", desc:"民間マンション（ファミリー向け156件）の電気設備を施工。" },
  { pref:"兵庫県", areas:["ashiya"], name:"ルナ・ホールホワイエ等 照明設備改修工事", client:"芦屋市", type:"工事", status:"受注・施工中", photo:"/assets/photos/noimage-junbi.svg" },
  { pref:"兵庫県", areas:["kobe","kobe-chuoku"], name:"三宮中央通り駐車場 一斉開放弁取替業務", client:"神戸市道路公社", type:"役務", status:"施工実績", photo:"/assets/photos/sanjin-foam-blur.jpg", desc:"三宮中央通り駐車場の泡消火設備（一斉開放弁）の取替業務を完了。" },
];

/* 全国実績サマリー（2025年 年間実績・経審など） */
window.ALLLIGHT_STATS = {
  keishin: 854,          // 経営事項審査 総合評定値（P点）
  bids: 332,             // 年間入札本数（2025年）
  wins: 26,              // 年間落札件数（2025年）
  prefectures: new Set(window.ALLLIGHT_MAP_DATA.map(function (d) { return d.pref; })).size  // 施工実績エリア（都道府県数・データから自動集計）
};
