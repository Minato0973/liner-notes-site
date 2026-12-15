export type MovementId = 'all' | 'emo-dark' | 'rage-raw' | 'chill-psyche';

export interface EssentialTrack {
  number: string;
  title: string;
  album: string;
  year: number;
  note: string;
  lyricMeaning: string;
  lyricQuote: {
    en: string;
    ja: string;
  };
}

export interface LifeSection {
  stage: string;
  title: string;
  paragraphs: string[];
}

export interface ArtistDossier {
  id: string;
  name: string;
  birthName: string;
  origin: string;
  activeYears: string;
  debutYear: number;
  movement: Exclude<MovementId, 'all'>;
  styleLabel: string;
  crew: string;
  relatedArtistIds: string[];
  imageUrl: string;
  tagline: string;
  cardSummary: string;
  quote: string;
  essentialAlbum: {
    title: string;
    year: number;
    note: string;
  };
  lifeSections: LifeSection[];
  musicParagraphs: string[];
  musicPoints: string[];
  essentialTracks: EssentialTrack[];
}

export interface CrewNetwork {
  id: string;
  name: string;
  origin: string;
  era: string;
  summary: string;
  flowSteps: string;
  memberIds: string[];
}

export interface TimelineMilestone {
  year: number;
  artistId: string;
  artistName: string;
  work: string;
  summary: string;
}

export const ARTISTS: ArtistDossier[] = [
  {
    id: 'xxxtentacion',
    name: 'XXXTENTACION',
    birthName: 'Jahseh Dwayne Ricardo Onfroy',
    origin: 'アメリカ・フロリダ州',
    activeYears: '2014 – 2018（享年20歳）',
    debutYear: 2014,
    movement: 'rage-raw',
    styleLabel: '音割れラップ / エモ・ラップ',
    crew: 'Members Only',
    relatedArtistIds: ['ski-mask', 'trippie-redd', 'juice-wrld'],
    imageUrl: '/src/assets/images/artist_xxxtentacion_world_1797305266381.jpg',
    tagline: '怒りの絶叫と、消えそうなほど静かな悲しみ。その両方を飾らず鳴らした異端児。',
    cardSummary: '複雑な家庭環境と深い鬱を抱えながら、激しい音割れラップと切ない弾き語りで世界中の若者を揺さぶった。',
    quote: '自分が抱えている痛みは、隠すものじゃない。音楽にして外に出すしかないんだ。',
    essentialAlbum: {
      title: '17',
      year: 2017,
      note: 'たった22分しかないが、自身の鬱やトラウマ、友人を亡くした悲しみがそのまま詰まった名盤。',
    },
    lifeSections: [
      {
        stage: '01 / 幼少期',
        title: '不安定な家庭と、愛情に飢えた少年時代',
        paragraphs: [
          '1998年1月、フロリダ州プランテーションでジャマイカ系の両親のもとに生まれる。しかし父親は早くに刑務所へ入ることが多く、十代の母親も経済的・精神的に余裕がなかったため、幼少期のほとんどを祖母のもとで暮らしたり、親戚の家を転々としたりして過ごした。',
          '「母親に自分を見てほしい」という強い渇望と、それが叶わない寂しさから、小学生の頃にはすでに感情のコントロールが効かず、ケンカや問題行動を繰り返すようになる。6歳の頃には母親を守ろうとして見知らぬ男に殴りかかったエピソードも残っているほど、愛と怒りが極端な形で結びついていた。',
        ],
      },
      {
        stage: '02 / 転機',
        title: '少年院での出会い――Ski Maskとの運命的な再会とSoundCloud',
        paragraphs: [
          '中学を中退後、銃器所持などのトラブルにより少年院へ送られる。しかしこの場所が彼の人生を大きく変えた。同じ房で出会ったのが、後に一生の相棒となるSki Mask the Slump Godだった。二人は退屈な施設の中で即興ラップを競い合い、「出所したら絶対に音楽で成功しよう」と誓い合う。',
          '出所後、彼はSki Maskの家に転がり込み、アルバイト代で買った安物のUSBマイク（Blue Snowball）をパソコンに繋いで録音を始める。2014年にクルー「Members Only」を結成し、SoundCloudへ次々と荒削りな曲を投稿。2015年末に発表した『Look at Me!』が、最初は無名だったにも関わらず1年かけて地下シーンから爆発的に広がっていった。',
        ],
      },
      {
        stage: '03 / 心の闇と葛藤',
        title: '友人の自死と『17』――成功の裏で深まった鬱',
        paragraphs: [
          'スターへの階段を駆け上がる一方で、彼はずっと重い鬱症状と激しい気分の波に苦しんでいた。さらに元恋人とのトラブルや裁判問題が重なり、社会からの激しいバッシングと拘留を経験する。拘置所に入っている間に『Look at Me!』が全米チャートを駆け上がり、出所した時にはすでに時代を動かすスターになっていた。',
          'しかし2017年5月、マイアミで出会い親しくしていた友人ジョセリン・フローレスが、旅先のホテルで自ら命を絶つという悲劇が起きる。深いショックと自責の念に打ちひしがれた彼は、それまでの過激なラップを封印し、傷ついた心そのものを音にしたアルバム『17』を完成させた。「このアルバムは、鬱に苦しむ人たちの逃げ場所になるために作った」と語っている。',
        ],
      },
      {
        stage: '04 / 最期',
        title: '再生への歩みと、あまりにも早すぎた幕切れ',
        paragraphs: [
          '2018年に入り、アルバム『?』が全米初登場1位を獲得。彼は「過去の暴力的な自分を卒業し、若い世代に良い影響を与えたい」と語り、地元フロリダの孤児院や学校へ楽器やゲーム機を寄付するチャリティ企画「Helping Hand Challenge」を始めるなど、少しずつ前向きな変化を見せていた。',
          'しかしその矢先の2018年6月18日、チャリティイベントの準備を進めていた直後、フロリダ州ディアフィールドビーチのバイクショップを出たところで強盗に襲われ銃撃を受ける。20歳というあまりにも短い生涯だった。亡くなった後も世界中のファンが追悼集会を開き、彼の曲は今なお数多くの人々の支えになり続けている。',
        ],
      },
    ],
    musicParagraphs: [
      'XXXTENTACIONの最大の武器は「両極端なギャップ」にある。初期の『Look at Me!』では、わざとスピーカーが割れるほど重低音を歪ませ、パンクやメタルのように喉を潰して叫びまくった。当時のキレイに整音されたラップに対する真っ向からの反抗だった。',
      'しかし『17』では一転し、暗い部屋で一人ギターを弾くような音や、インターネットで見つけた謎の女性シンガーShiloh Dynastyの短い歌声をループさせ、ささやくような歌声だけで鬱や孤独を表現した。1曲の長さも1分半〜2分ほどと極めて短く、「言いたい感情だけを数分で出し切って終わる」スタイルを定着させた。',
      'さらに2018年の『?』では、ボサノヴァ、インディー・ロック、90年代風のヒップホップ、ラテン音楽までを1枚に詰め込み、「ヒップホップはこうあるべき」というルールを完全に壊した。',
    ],
    musicPoints: [
      'わざと音割れさせた808（重低音ベース）の激しいトラック',
      'アコースティックギター1本で歌う、暗い部屋のような静かな曲',
      '「消えたい」「孤独だ」という本音を隠さない生々しい歌詞',
      '1〜2分で終わる短くて余白の多い曲構成',
    ],
    essentialTracks: [
      {
        number: '01',
        title: 'Look at Me!',
        album: 'Revenge',
        year: 2015,
        note: '音割れした重低音と攻撃的なラップで、無名だった彼を一気にスターへ押し上げた代表曲。',
        lyricMeaning: '「俺を見ろ」というタイトル通り、世間の無関心やルールを挑発し、アンダーグラウンドの怒りを叩きつけている。',
        lyricQuote: {
          en: 'Look at me, fuck on me, look at me, ayy.',
          ja: 'こっちを見ろ、俺を無視するな。俺の存在から目を背けるな。',
        },
      },
      {
        number: '02',
        title: 'Jocelyn Flores',
        album: '17',
        year: 2017,
        note: '静かなLo-Fiビートに乗せて、亡くなった友人への想いと自分の心の痛みを淡々と歌う。',
        lyricMeaning: '自殺で友人を失ったショックと「自分もまた痛みを抱えて生きている」という重苦しい告白が込められている。',
        lyricQuote: {
          en: 'I know you so well, so well. I mean, I can do anything that he can.',
          ja: '君のことは誰よりもよく知ってる。なのに、あの日なぜ救えなかったんだろう。',
        },
      },
      {
        number: '03',
        title: 'SAD!',
        album: '?',
        year: 2018,
        note: 'キャッチーなシンセの裏で暗い感情を歌い、死後に全米1位を記録した最大のヒット曲。',
        lyricMeaning: '恋人への執着と「もし自分が死んだらどう思う？」という自己破壊的な本音を歌っている。',
        lyricQuote: {
          en: 'Who am I? Someone that’s afraid to let go, uh.',
          ja: '俺は誰なんだ？ 手放すことを恐れてしがみつくだけの臆病者だ。',
        },
      },
      {
        number: '04',
        title: 'Moonlight',
        album: '?',
        year: 2018,
        note: '鉄琴のような透明感ある音色と、力を抜いた歌声が深夜の静けさを感じさせる1曲。',
        lyricMeaning: '有名になったことで逆に人間不信になり、誰も信じられない夜の孤独感を描いている。',
        lyricQuote: {
          en: 'Spotlight, uh, moonlight, uh, why you trippin’? Get your mood right.',
          ja: 'スポットライトの下でも、月明かりの下でも、心はずっと落ち着かないままだ。',
        },
      },
      {
        number: '05',
        title: 'Revenge',
        album: '17',
        year: 2017,
        note: 'ラップを一切せず、アコースティックギターだけで悲しみを歌い上げた隠れた名曲。',
        lyricMeaning: '傷つけられた心と「自分で墓を掘るようだ」という深い絶望を静かに綴っている。',
        lyricQuote: {
          en: 'I’ve dug two graves for us, my dear. Can’t pretend that I was perfect.',
          ja: '俺たちのために2つの墓を掘ったよ。自分が完璧だったなんて嘘はつけない。',
        },
      },
    ],
  },
  {
    id: 'lil-peep',
    name: 'Lil Peep',
    birthName: 'Gustav Elijah Åhr',
    origin: 'アメリカ・ニューヨーク / ロサンゼルス',
    activeYears: '2014 – 2017（享年21歳）',
    debutYear: 2014,
    movement: 'emo-dark',
    styleLabel: 'エモ・ラップ / ロック融合',
    crew: 'GothBoiClique',
    relatedArtistIds: ['lil-tracy', 'bones', 'juice-wrld'],
    imageUrl: '/src/assets/images/artist_lil_peep_world_1797305267429.jpg',
    tagline: '切ないロックのギターとラップを結びつけ、「泣けるヒップホップ」を作ったパイオニア。',
    cardSummary: '孤独感と強い不安をギターの響きに重ね、ファッションやサブカルチャーごと新しい時代を作った。',
    quote: 'みんな俺の曲で泣いたり救われたりしてくれる。それが俺が生きている意味なんだ。',
    essentialAlbum: {
      title: 'Come Over When You’re Sober, Pt. 1',
      year: 2017,
      note: '暗い部屋での手探り録音から抜け出し、バンドのような迫力と切なさを両立させた生前唯一のスタジオアルバム。',
    },
    lifeSections: [
      {
        stage: '01 / 幼少期',
        title: '両親の離婚と、心に空いた埋まらない穴',
        paragraphs: [
          '1996年11月、ペンシルベニア州で生まれ、ニューヨークのロングビーチで育つ。父親は大学教授、母親は小学校教師という知的な家庭だったが、父が家を空けることが多く、14歳の時に両親が正式に離婚する。この出来事が彼の心に消えない疎外感と強い不安を残した。',
          '思春期を迎えると、学校の決まりきった空気や人間関係に全く馴染めなくなり、登校拒否に近い状態になる。部屋に引きこもって2000年代のエモ・ロックやパソコンでの音楽制作にのめり込み、高校はオンライン学習でなんとか卒業を果たした。',
        ],
      },
      {
        stage: '02 / 転機',
        title: '顔へのタトゥーとLA移住――極貧からのスタート',
        paragraphs: [
          '17歳になる頃、「普通に生きていたら目立たないまま終わる。音楽で食っていくしかないと自分を追い込むため」に顔にタトゥーを入れ（最初のひとつは母親のイニシャルや壊れたハートのマーク）、単身ロサンゼルスへ移り住む。',
          'しかし最初は仕事もお金もなく、ロサンゼルスの治安の悪いエリア（スキッド・ロウ周辺）でホームレス同然の暮らしをしたり、仲間のアパートの床で寝泊まりしたりする極貧生活を送った。ノートパソコンのGarageBandと安いマイクだけで夜通し曲を作り、SoundCloudへ上げ続けた日々が『Lil Peep; Part One』や『Star Shopping』を生み出した。',
        ],
      },
      {
        stage: '03 / 仲間と苦悩',
        title: 'GothBoiCliqueの結成と、スターダムの裏の孤独',
        paragraphs: [
          'やがてオンラインで知り合ったLil Tracyらと音楽集団「GothBoiClique」に合流し、共同生活を送りながら『Crybaby』『Hellboy』といった名作ミックステープを連発。ピンクの髪にダメージジーンズ、ハイブランドを混ぜたファッションで、ミラノやパリのファッションショーにモデルとして呼ばれるほど時代のアイコンになった。',
          'しかし急激な名声とは裏腹に、幼い頃から抱えていた強いパニック障害や鬱、そしてSNSでの心ない中傷に心はすり減っていた。ツアーの移動や対人関係のプレッシャーから逃れるため、抗不安薬や鎮痛剤を手放せない状態が続いていた。',
        ],
      },
      {
        stage: '04 / 最期',
        title: '21歳のツアーバスで――遺された優しさの伝説',
        paragraphs: [
          '2017年8月、初のスタジオアルバム『Come Over When You’re Sober, Pt. 1』を発表し、全米ツアーを敢行する。しかし精神的にも肉体的にも限界が近づいていた同年11月15日、アリゾナ州ツーソンでのライブ直前、ツアーバスの中で偽造された鎮痛剤を服用したことで過剰摂取（オーバードーズ）を起こし、21歳の若さで亡くなった。',
          '死の直前、彼はSNSに「君が助けを必要としているなら、俺が助けるから」とファンを励ます言葉を残していた。自分の苦しみを隠さず、傷ついた誰かに寄り添い続けたその姿勢は、世界中のファンの中で生き続けている。',
        ],
      },
    ],
    musicParagraphs: [
      'Lil Peepの最大の功績は、「2000年代のエモ・ロック」と「トラップのビート」を初めて完全に混ぜ合わせたことだ。彼はBlink-182やBrand New、My Chemical Romanceといったロックバンドを愛しており、その切ないエレキギターのフレーズをそのままヒップホップのビートに乗せた。',
      '早口で韻を踏むのではなく、自分の歌声を何本も重ねて録音し、深いリバーブ（残響）をかけることで、まるで霧の中で響くような分厚いコーラスを作っている。音程が少し揺れたりかすれたりする箇所もあえて直さず残すことで、聴く人のすぐ隣で打ち明け話をしているような生々しさを生み出した。',
    ],
    musicPoints: [
      'エモ・ロックやインディーバンドの切ないギターを大胆にサンプリング',
      '同じメロディを何重にも重ねて作る、厚くて幻想的な歌声',
      '失恋、孤独、死への意識をそのまま綴った日記のような歌詞',
      'タトゥー、ピンクの髪、グランジ古着を合わせた独自の見た目と世界観',
    ],
    essentialTracks: [
      {
        number: '01',
        title: 'Star Shopping',
        album: 'Single (SoundCloud)',
        year: 2015,
        note: 'ドラムすらほとんどないギターのループだけで歌われる初期の名曲。不器用な愛が胸を打つ。',
        lyricMeaning: '貧しかった頃に「今すぐ完璧にはなれないけど、いつか必ず輝くから見ていてほしい」と願う純粋なラブソング。',
        lyricQuote: {
          en: 'Wait right here. I’ll be back in the mornin’. I know that I’m not that important to you.',
          ja: 'ここで待っていて、朝には戻るから。俺が君にとって大した存在じゃないのはわかってるけど。',
        },
      },
      {
        number: '02',
        title: 'Save That Shit',
        album: 'Come Over When You’re Sober, Pt. 1',
        year: 2017,
        note: 'アコースティックな響きと中毒性のあるサビが光る、エモ・ラップの完成形のひとつ。',
        lyricMeaning: 'すれ違い続ける恋人に「嘘の慰めはいらない」と突き放しつつも、まだ相手を想ってしまう葛藤を描いている。',
        lyricQuote: {
          en: 'Nothing else matters, I don’t care what you say.',
          ja: 'ほかに大切なものなんて何もない。君が何を言おうと関係ないんだ。',
        },
      },
      {
        number: '03',
        title: 'Awful Things (feat. Lil Tracy)',
        album: 'Come Over When You’re Sober, Pt. 1',
        year: 2017,
        note: '激しいロックギターとラップのビートがぶつかり合う、ロック愛が全開になったアンセム。',
        lyricMeaning: '「君は俺を傷つけるひどいことばかりするけど、それでも離れられない」という歪んだ恋愛感情を叫んでいる。',
        lyricQuote: {
          en: 'Bother me, tell me awful things. You know I love it when you do that.',
          ja: 'もっと俺を困らせて、ひどい言葉をぶつけてくれよ。本当はそれが好きなのを知ってるだろ。',
        },
      },
      {
        number: '04',
        title: 'Witchblades (with Lil Tracy)',
        album: 'Castles II',
        year: 2017,
        note: '盟友Lil Tracyとの掛け合いが最高に盛り上がる、GothBoiCliqueを代表する人気曲。',
        lyricMeaning: 'お金や名声が手に入っても消えない「死への感覚」や夜の孤独を、ロックのギターに乗せて歌い飛ばしている。',
        lyricQuote: {
          en: 'When I die, bury me with all my ice on.',
          ja: '俺が死んだら、この輝きをすべて身につけたまま土に埋めてくれ。',
        },
      },
      {
        number: '05',
        title: 'The Way I See Things',
        album: 'LiL PEEP; PART ONE',
        year: 2015,
        note: '初期の代表作。深夜に一人で聴きたくなる、最も暗く静かな楽曲のひとつ。',
        lyricMeaning: '抑うつ状態の中での「世界が暗く見える感覚」をそのまま言葉にしている。',
        lyricQuote: {
          en: 'I got a feeling that I’m not gonna be here for next year.',
          ja: 'なんだか、来年の今頃はもうここにいないような気がするんだ。',
        },
      },
    ],
  },
  {
    id: 'juice-wrld',
    name: 'Juice WRLD',
    birthName: 'Jarad Anthony Higgins',
    origin: 'アメリカ・イリノイ州シカゴ',
    activeYears: '2015 – 2019（享年21歳）',
    debutYear: 2015,
    movement: 'emo-dark',
    styleLabel: 'メロディック・エモ・ラップ',
    crew: 'Grade A / Internet Money',
    relatedArtistIds: ['xxxtentacion', 'lil-peep', 'lil-uzi-vert', 'trippie-redd'],
    imageUrl: '/src/assets/images/artist_juice_wrld_world_1797305266961.jpg',
    tagline: '台本なしの即興（フリースタイル）で、失恋の苦しみを世界中で歌われる名曲に変えた天才。',
    cardSummary: '心の闇や不安を、驚くほど耳に残る美しいメロディに乗せて歌い続けた早熟のメロディメーカー。',
    quote: '自分が抱えている悪魔と戦うために、俺は頭の中の感情をそのままビートに乗せて吐き出してる。',
    essentialAlbum: {
      title: 'Goodbye & Good Riddance',
      year: 2018,
      note: '『Lucid Dreams』を含むデビュー作。10代の失恋の痛みを、誰もが口ずさめるポップスへと変えた名盤。',
    },
    lifeSections: [
      {
        stage: '01 / 幼少期',
        title: 'ラップを禁止された家庭と、ギターやピアノに救われた日々',
        paragraphs: [
          '1998年12月、シカゴ郊外のカルメット・パークで生まれる。3歳の時に両親が離婚し、非常に厳格で信仰心の篤い母親のもとで育てられた。母親は暴力的な表現を嫌ってラップ音楽を聴くことを禁止していたため、幼いジャラッド少年は兄の影響でロックやポップ・パンク、ゲームのサウンドトラックばかりを聴いて育った。',
          'その代わり、母親の勧めで4歳からピアノを始め、続いてギター、ドラム、トランペットまで独学で弾きこなすようになる。この頃に培われた楽器の感覚とロックの切ないメロディセンスが、後の彼の音楽の土台になっている。',
        ],
      },
      {
        stage: '02 / 転機',
        title: '高校の失恋とスマホ録音――人生を変えた『Lucid Dreams』',
        paragraphs: [
          '高校時代、好きだった恋人ベラとの辛い別れを経験したことが、彼の人生の大きな転機になる。胸が張り裂けそうな失恋の痛みと、もともと10代前半から抱えていた強い不安発作を吐き出すために、スマートフォンやパソコンを使って「JuiceTheKidd」名義でSoundCloudへ曲を投稿し始めた。',
          'やがて2017年、インターネット上のビートメイカー集団Internet Moneyに所属する若きプロデューサーNick Miraから送られてきたビートに出会い、15分ほどの即興で『Lucid Dreams』と『All Girls Are the Same』を録音。2018年春にこれらが一気に火を吹き、全米チャート2位という歴史的ヒットを記録。無名の高校生から、わずか数ヶ月で300万ドル規模の契約を結ぶトップスターとなった。',
        ],
      },
      {
        stage: '03 / 心の闇と葛藤',
        title: '「成功しても消えない不安」と仲間たちの死',
        paragraphs: [
          '巨万の富を手に入れてからも、彼の心は決して晴れなかった。インタビューでは「お金があっても、子供の頃からの不安や抑うつが消えるわけじゃない」と率直に語り、自分の弱さを紛らわせるための薬物依存から抜け出せずにいた。',
          'さらに2018年6月、敬愛していたXXXTENTACIONが亡くなり、その前年にはLil Peepも亡くなっていたことから、彼は追悼曲『Legends』で「自分たち若いラッパーは21歳を超えられないのか」という深い恐怖と喪失感を歌った。プレッシャーから逃れるようにスタジオに籠もり、毎日何曲もフリースタイルで録音し続ける日々を送っていた。',
        ],
      },
      {
        stage: '04 / 最期',
        title: '21歳の誕生日の6日後――遺された数千曲の遺産',
        paragraphs: [
          '2019年12月2日に21歳の誕生日を迎えた直後の12月8日、ロサンゼルスから故郷シカゴのミッドウェー空港へプライベートジェットで到着した際、機内で突然の発作を起こして倒れ、病院へ搬送されたが帰らぬ人となった。',
          '生前、彼は「自分の曲で誰かが一人の夜を乗り越えられるなら、俺の痛みにも意味がある」と語っていた。パソコンには約2,000〜3,000曲とも言われる未発表音源が遺されており、死後に発表された『Legends Never Die』も全米1位を記録し、今も世界中のリスナーの心を支え続けている。',
        ],
      },
    ],
    musicParagraphs: [
      'Juice WRLDを他のラッパーと決定的に分けるのは、人間離れした「即興（フリースタイル）の才能」だ。普通の歌手が何日もかけて歌詞を書くところ、彼はスタジオでビートが流れた瞬間にブースに入り、何も見ずに頭の中からメロディと切ない歌詞を同時に生み出して1発で録音していた。',
      'サウンド面では、Nick Miraらが作る美しいピアノやギターのループを好んで使った。スティングの名曲ギターを借りた『Lucid Dreams』に代表されるように、ロックやポップスの覚えやすいメロディ感覚とラップが完璧に噛み合っているため、普段ヒップホップを聴かない人にも広く愛されている。',
    ],
    musicPoints: [
      '紙に歌詞を書かず、その場の即興でメロディと歌を一気に録音する天才的な制作法',
      'ピアノやアコースティックギターを使った、綺麗で物悲しいビート',
      '失恋の痛みや「薬物に頼ってしまう弱さ」を隠さずポップに歌い上げる表現',
      'ラジオ番組で1時間以上途切れずラップし続けるほどの圧倒的リズム感',
    ],
    essentialTracks: [
      {
        number: '01',
        title: 'Lucid Dreams',
        album: 'Goodbye & Good Riddance',
        year: 2018,
        note: 'スティングの名曲『Shape of My Heart』のギターを借りて作られた最大のヒット曲。',
        lyricMeaning: '別れた恋人の夢ばかり見てしまい、「もう忘れたいのに忘れられない」という悪夢のような苦しみを歌っている。',
        lyricQuote: {
          en: 'I still see your shadows in my room, can’t take back the love that I gave you.',
          ja: '今でもこの部屋に君の影が見える。君にあげた愛はもう取り戻せないんだ。',
        },
      },
      {
        number: '02',
        title: 'All Girls Are the Same',
        album: 'Goodbye & Good Riddance',
        year: 2018,
        note: '彼の名を世界に知らしめた初期の代表曲。浮遊感のあるシンセと力強いビートが印象的。',
        lyricMeaning: '失恋のショックで「もう誰も信じられない、心が壊れそうだ」と叫ぶ若者の本音がテーマ。',
        lyricQuote: {
          en: 'They’re rotting my brain, love, these hoes are the same.',
          ja: '愛なんて俺の頭を腐らせるだけだ。誰と出会っても、結局みんな同じように傷つけてくる。',
        },
      },
      {
        number: '03',
        title: 'Robbery',
        album: 'Death Race for Love',
        year: 2019,
        note: 'ドラマチックなピアノの伴奏に乗せて、感情が崩れ落ちる瞬間を録音した名バラード。',
        lyricMeaning: '「君に心を全部盗まれた」と、愛と執着に振り回される辛さを絞り出すように歌っている。',
        lyricQuote: {
          en: 'She told me put my heart in the bag, and nobody gets hurt.',
          ja: '「心をバッグに詰めな、そうすれば誰も傷つかないから」って君は俺の心だけを奪っていった。',
        },
      },
      {
        number: '04',
        title: 'Legends',
        album: 'Too Soon..',
        year: 2018,
        note: 'Lil PeepとXXXTENTACIONが相次いで亡くなった直後に、二人への追悼として作られた曲。',
        lyricMeaning: '「21歳を超えられないのか？」という不吉な予感と、早すぎる死への恐怖を歌っている。',
        lyricQuote: {
          en: 'What’s the 27 Club? We ain’t making it past 21.',
          ja: '27歳クラブ（27歳で早逝した伝説たち）だって？ 俺たちは21歳すら越えられそうにないのに。',
        },
      },
      {
        number: '05',
        title: 'Wishing Well',
        album: 'Legends Never Die',
        year: 2020,
        note: '明るいギターの音色とは裏腹に、最も深い苦悩が綴られた死後アルバムの代表曲。',
        lyricMeaning: '「助けてほしいと叫んでも、誰も本気にしてくれない」という孤独と依存の苦しみを歌っている。',
        lyricQuote: {
          en: 'I cry out for help, do they listen? I’mma be alone until it’s finished.',
          ja: '助けを求めて叫んでいるのに、誰か聞いてる？ 終わるその時まで、俺はずっと一人なんだろうな。',
        },
      },
    ],
  },
  {
    id: 'playboi-carti',
    name: 'Playboi Carti',
    birthName: 'Jordan Terrell Carter',
    origin: 'アメリカ・ジョージア州アトランタ',
    activeYears: '2015 – 現在',
    debutYear: 2015,
    movement: 'rage-raw',
    styleLabel: 'ミニマル・トラップ / Rage',
    crew: 'Opium / AWGE',
    relatedArtistIds: ['lil-uzi-vert', 'travis-scott', 'xxxtentacion'],
    imageUrl: '/src/assets/images/artist_playboi_carti_world_1797305267276.jpg',
    tagline: '難しい歌詞はいらない。声をひとつの楽器に変え、ライブ会場を熱狂させるカリスマ。',
    cardSummary: '言葉の意味よりも「音の気持ちよさと狂気」を追求し、現代の最新ヒップホップを牽引する存在。',
    quote: '言葉の意味を全部理解させようとするより、音のノリだけで身体を動かしたいんだ。',
    essentialAlbum: {
      title: 'Whole Lotta Red',
      year: 2020,
      note: '発売直後は「変すぎる」と賛否両論だったが、その後世界中の若手ラッパーが真似することになった革命作。',
    },
    lifeSections: [
      {
        stage: '01 / 幼少期',
        title: 'バスケ少年から古着屋の店員、そしてアトランタの地下へ',
        paragraphs: [
          '1996年9月、ジョージア州アトランタ生まれ。学生時代はバスケットボールの選手として期待されていたが、同時にファッションと音楽への興味が強くなり、部活をサボって古着屋やアトランタのローカルスタジオへ通うようになる。',
          '高校卒業間際にはH&Mでアルバイトをしながら曲作りを続け、「Sir Cartier」名義で最初の音源を公開。やがて学校を中退し、自分の部屋を出てアトランタやニューヨークの仲間の家を泊まり歩きながら、音楽だけで生きていく覚悟を決めた。',
        ],
      },
      {
        stage: '02 / 転機',
        title: 'A$AP Mobとの出会い、そして『Magnolia』での大爆発',
        paragraphs: [
          'ニューヨークへ拠点を移した際、偶然出会ったファッション・ヒップホップ集団「A$AP Mob」のリーダーA$AP Rockyらにセンスを見出されたことが運命の転機となる。2017年、プロデューサーPi’erre Bourneと作った『Magnolia』が世界中で大ヒットし、「かっこいいパーティー・ラッパー」として一躍注目の的になった。',
          '続く2018年のアルバム『Die Lit』は、ミニマルな中毒性で高い評価を受け、Lil Uzi Vertとの『Shoota』などを通じてZ世代の絶対的なスターへと駆け上がった。',
        ],
      },
      {
        stage: '03 / 変貌と孤独',
        title: '「何もしない」ことで高めたカリスマ性と『Whole Lotta Red』',
        paragraphs: [
          'しかし彼は、普通のスターのようにテレビに出たりSNSで毎日投稿したりする道を完全に拒否した。ほとんどメディアに姿を見せず、ファンを2年半以上待たせた末に、2020年12月25日、突如『Whole Lotta Red』をリリースする。',
          'それは前の作品とは全く別人のような、バンパイアやパンクに傾倒した真っ黒で攻撃的なアルバムだった。発売当日は「期待と違う」とSNSで炎上すら起きたが、半年後には「時代が追いついた」と再評価され、世界中のライブ会場で熱狂的なモッシュを生む金字塔となった。',
        ],
      },
      {
        stage: '04 / 現在',
        title: 'レーベル「Opium」と、時代を支配する存在感',
        paragraphs: [
          '現在は自身のレーベル「Opium」を率い、Ken CarsonやDestroy Lonelyら次世代のスターを育てながら、Kanye WestやTravis Scottの重要曲にも参加。表舞台にほとんど現れないにも関わらず、新曲を1曲出すだけで世界のトレンドを独占する稀有な存在として君臨している。',
        ],
      },
    ],
    musicParagraphs: [
      'Playboi Cartiの曲は「歌詞を読んでストーリーを理解する音楽」ではなく、「体で感じて気持ちよくなる音楽」だ。2018年の『Die Lit』では、シンプルなゲーム音楽のようなループに乗せて、短いフレーズや「Yah!」「What?」という合いの手（アドリブ）をリズム楽器のように繰り返した。',
      'そして2020年の『Whole Lotta Red』では、電気ノコギリのように激しく歪んだシンセサイザーの上で、喉を潰すようなパンク風の叫び声を響かせた。このスタイルは「Rage（レイジ＝怒り・狂騒）」と呼ばれ、2020年代の海外ラップで最大のトレンドになった。さらに近年は、悪魔のように低い「ディープボイス」も使いこなしている。',
    ],
    musicPoints: [
      '意味のある長い歌詞より、同じ言葉と合いの手を繰り返す中毒性',
      '子どもっぽい高い声（ベビーボイス）から低い声（ディープボイス）まで自在に変化',
      '激しく歪んだシンセが鳴り響く「Rage」サウンドの生みの親',
      'ライブ会場全体がモッシュで揺れる圧倒的なエネルギー',
    ],
    essentialTracks: [
      {
        number: '01',
        title: 'Magnolia',
        album: 'Playboi Carti',
        year: 2017,
        note: 'フルート風のシンプルな音と軽やかなフロウで、一躍シーンの主役に躍り出た出世作。',
        lyricMeaning: 'ニューヨークの街角で仲間と過ごす日常や、成功への自信を軽快なリズムに乗せてラップしている。',
        lyricQuote: {
          en: 'In New York I Milly Rock, hide it in my sock.',
          ja: 'ニューヨークの街で踊り明かす。大事なものは全部靴下の中に隠してるんだ。',
        },
      },
      {
        number: '02',
        title: 'Shoota (feat. Lil Uzi Vert)',
        album: 'Die Lit',
        year: 2018,
        note: '親友Lil Uzi Vertとの掛け合いが最高に盛り上がる、聴くだけで気分が上がる名曲。',
        lyricMeaning: '下積み時代を乗り越えてスターになった二人の絆と「昔とは景色が違う」という高揚感が詰まっている。',
        lyricQuote: {
          en: 'Woke up with my toolie, what it do? Meet me in the alley with the troops.',
          ja: '目を覚ましたら仲間たちと動き出す。路地裏で合流しようぜ。',
        },
      },
      {
        number: '03',
        title: 'Stop Breathing',
        album: 'Whole Lotta Red',
        year: 2020,
        note: '地鳴りのような重低音と叫び声が炸裂する「Rage」サウンドの代表格。',
        lyricMeaning: '亡くなった友人への想いから「シャツを脱いで暴れ回る」ようなライブの狂気と怒りをそのまま音にしている。',
        lyricQuote: {
          en: 'I take my shirt off and all the hoes stop breathing.',
          ja: '俺がステージでシャツを脱ぎ捨てた瞬間、会場の全員が息をするのも忘れるほど熱狂する。',
        },
      },
      {
        number: '04',
        title: 'Sky',
        album: 'Whole Lotta Red',
        year: 2020,
        note: '激しいアルバムの中でひときわキャッチーで聴きやすく、TikTok等でも大流行した1曲。',
        lyricMeaning: '「月初めの1日に起きる気分、もう何も気にしない」という現実逃避と浮遊感が歌われている。',
        lyricQuote: {
          en: 'Wake up, it’s the first of the month. I brush my teeth and count up.',
          ja: '起きろ、今日から新しい月の始まりだ。歯を磨いて、また一から数え直すんだ。',
        },
      },
    ],
  },
  {
    id: 'mac-miller',
    name: 'Mac Miller',
    birthName: 'Malcolm James McCormick',
    origin: 'アメリカ・ペンシルベニア州ピッツバーグ',
    activeYears: '2007 – 2018（享年26歳）',
    debutYear: 2010,
    movement: 'chill-psyche',
    styleLabel: 'ジャズ・ラップ / チル・ソウル',
    crew: 'Most Dope / REMember Music',
    relatedArtistIds: ['travis-scott', 'lil-peep', 'juice-wrld'],
    imageUrl: '/src/assets/images/artist_mac_miller_world_1797305267550.jpg',
    tagline: '孤独や弱さを隠さず、ジャズと生楽器の温かい音色で人生を泳ぎ切ろうとした音楽家。',
    cardSummary: '明るいパーティー・ラッパーから出発し、苦悩の末に最も誠実で美しい音世界へ辿り着いた名匠。',
    quote: '完璧な人間になろうとするんじゃなくて、溺れそうな毎日をなんとか泳ぎ切る方法を探してたんだ。',
    essentialAlbum: {
      title: 'Swimming',
      year: 2018,
      note: '苦しい心の内を、まるで深夜のジャズバーのように穏やかで美しいグルーヴで包み込んだ傑作。',
    },
    lifeSections: [
      {
        stage: '01 / 幼少期',
        title: '楽器に囲まれたピッツバーグの少年',
        paragraphs: [
          '1992年1月、ペンシルベニア州ピッツバーグ生まれ。建築家の父と写真家の母のもとに育ち、幼い頃からピアノ、ギター、ベース、ドラムをすべて独学で弾きこなすほどの音楽オタクだった。最初は「ただ楽しいから」という理由で15歳から自宅のパソコンでラップとトラック制作を始める。',
          '18歳だった2010年に発表した無料のミックステープ『K.I.D.S.』がネット上で爆発的に広がり、翌2011年のデビューアルバム『Blue Slide Park』は、メジャー会社に頼らない完全インディー作品として約16年ぶりとなる全米チャート1位という歴史的快挙を達成した。',
        ],
      },
      {
        stage: '02 / 転機と苦悩',
        title: '酷評の嵐と引きこもり――「パーティー少年」からの脱皮',
        paragraphs: [
          'しかし若すぎる成功には厳しい反動があった。音楽メディアからは「中身が空っぽの白人パーティー・ラッパー」とこき下ろされ、本人もその評価に深く傷つく。「俺はただお祭り騒ぎをしたいわけじゃない。本当の音楽家になりたいんだ」という焦りと孤独から、彼はロサンゼルスの豪邸に引きこもり、深刻な鬱と薬物依存に陥っていく。',
          '「The Sanctuary（聖域）」と呼んだ自宅スタジオにEarl SweatshirtやThundercatらを呼び、寝ずにビートを作り続けた2013〜2014年頃の作品（『Watching Movies with the Sound Off』や『Faces』）は、死への恐怖や自己嫌悪が色濃く出た暗く実験的なものだった。',
        ],
      },
      {
        stage: '03 / 愛と再生',
        title: '世界的な注目と破局、そして『Swimming』への到達',
        paragraphs: [
          '2016年からは人気歌手アリアナ・グランデとの交際が始まり、穏やかな時期もあったが、2018年に破局。直後に飲酒運転による事故を起こし、世界中のゴシップメディアから連日のように叩かれた。それでも彼は逃げずに自分自身の弱さと向き合い、「苦しくても泳ぎ続ける」という意味を込めた名盤『Swimming』を2018年8月に完成させた。',
        ],
      },
      {
        stage: '04 / 最期',
        title: '26歳の早すぎる別れと『Circles』',
        paragraphs: [
          'ツアーの開始を目前に控えた2018年9月7日、ロサンゼルスの自宅スタジオで偶発的な薬物の過剰摂取により26歳で急逝。あまりにも誠実で誰からも愛された人柄だったため、ヒップホップ界だけでなく音楽界全体が深い悲しみに包まれた。',
          '2020年、生前に彼と作業を進めていた名プロデューサーのジョン・ブライオンが、対となる遺作アルバム『Circles』を完成させた。『Swimming（泳ぐ）』から『Circles（循環）』へ――彼の音は今も傷ついた人たちの心を静かに癒やし続けている。',
        ],
      },
    ],
    musicParagraphs: [
      'Mac Millerの凄さは、年齢とともに音楽性が劇的に深まったことにある。最初は10代らしい陽気なラップだったが、20代に入ってからは「Larry Fisherman」という別名義で自らトラックを作るプロデューサーとしても腕を磨き、ジャズやネオソウル、サイケデリック・ロックを融合させるようになった。',
      '代表作『Swimming』や『Circles』では、激しい打ち込みのトラップをほとんど使わず、温かいエレキピアノや生ベースの心地よい揺れを大切にしている。「人生は辛いことも多いけれど、それでも泳ぎ続けるしかない」と語りかけてくるような優しさが、世界中のファンを支え続けている。',
    ],
    musicPoints: [
      'コンピュータ打ち込みだけでなく、生演奏のベースやピアノを活かした温かい音作り',
      'ジャズやソウルを取り入れた、夜にゆっくり聴けるチルな雰囲気',
      'カッコつけすぎず、自分の弱さや後悔を正直に打ち明ける人間らしい歌詞',
      'ラップだけでなく、楽器演奏や歌もこなす純粋なミュージシャン気質',
    ],
    essentialTracks: [
      {
        number: '01',
        title: 'Self Care',
        album: 'Swimming',
        year: 2018,
        note: '「今は自分を大切にする時間だ」と歌う。前半の重いビートから後半の美しいシンセへの変化が圧巻。',
        lyricMeaning: '暗い過去や依存から抜け出して、自分自身を立て直そうとする決意を歌っている。',
        lyricQuote: {
          en: 'Self care, I’m treatin’ me right. Hell yeah, we gonna be alright.',
          ja: '自分をいたわろう、今は自分の心を大切にする時だ。大丈夫、俺たちはきっとうまくいく。',
        },
      },
      {
        number: '02',
        title: '2009',
        album: 'Swimming',
        year: 2018,
        note: '美しいピアノとストリングスから始まり、無名だった2009年の自分と対話する名曲。',
        lyricMeaning: '「昔はこんな悩みも知らなかった。でも今こうして生きているだけで十分だ」と傷ついた自分を受け入れる歌詞。',
        lyricQuote: {
          en: 'I don’t need to lie no more, nowadays all I do is shine.',
          ja: 'もう嘘をつく必要はないんだ。今はただ、自分らしく前を向いていられる。',
        },
      },
      {
        number: '03',
        title: 'Good News',
        album: 'Circles',
        year: 2020,
        note: '素朴なギターとチェロが心に染みる、死後に公開されたリード曲。',
        lyricMeaning: '「みんな良いニュースしか聞きたがらないから、本当は辛いのに大丈夫なフリをするしかない」という静かな本音。',
        lyricQuote: {
          en: 'Good news, good news, good news, that’s all they wanna hear.',
          ja: '良いニュースだけ、みんなそれしか聞きたがらないんだ。',
        },
      },
      {
        number: '04',
        title: 'Nikes on My Feet',
        album: 'K.I.D.S.',
        year: 2010,
        note: '18歳の頃の瑞々しさが詰まった初期の人気曲。お気に入りのスニーカーを履く喜びを歌う。',
        lyricMeaning: 'まだ有名になる前の、ただ音楽と友達が好きだった純粋な青春の日々がそのまま切り取られている。',
        lyricQuote: {
          en: 'And the Nike’s on my feet keep my cypher complete.',
          ja: '足元のナイキさえあれば、俺たちの輪（仲間との時間）はそれで完璧だった。',
        },
      },
    ],
  },
  {
    id: 'travis-scott',
    name: 'Travis Scott',
    birthName: 'Jacques Bermon Webster II',
    origin: 'アメリカ・テキサス州ヒューストン',
    activeYears: '2012 – 現在',
    debutYear: 2012,
    movement: 'chill-psyche',
    styleLabel: 'サイケデリック・トラップ',
    crew: 'Cactus Jack',
    relatedArtistIds: ['playboi-carti', 'lil-uzi-vert', 'mac-miller'],
    imageUrl: '/src/assets/images/artist_travis_scott_world_1797305268186.jpg',
    tagline: '重厚なシンセと劇的な曲展開で、1曲の中に「遊園地や映画のような世界」を作る音の建築家。',
    cardSummary: 'ダークで幻想的なサウンドと巨大なライブの熱狂を掛け合わせ、現代ラップのスケールを押し広げた。',
    quote: '俺が作りたいのはただのヒット曲じゃない。聴いた人を別の世界へ連れていく体験そのものだ。',
    essentialAlbum: {
      title: 'ASTROWORLD',
      year: 2018,
      note: '地元の閉園した遊園地をテーマに、ダークな実験性と誰もが熱狂するポップさを完璧に融合させた傑作。',
    },
    lifeSections: [
      {
        stage: '01 / 幼少期',
        title: 'ジャズとヒューストンの低音に囲まれた子供時代',
        paragraphs: [
          '1991年4月、テキサス州ヒューストン生まれ。父親はドラム・ソウル奏者、祖父はジャズの作曲家という音楽の血筋に生まれ、幼い頃から楽器に触れて育った。地元ヒューストン特有の「チョップド＆スクリュード（曲を極端に遅く、重く加工する文化）」と、Kanye WestやKid Cudiの宇宙的なサウンドに強く惹かれていた。',
        ],
      },
      {
        stage: '02 / 転機',
        title: '仕送りを断たれた極貧の下積みとKanye Westとの出会い',
        paragraphs: [
          'テキサス大学サンアントニオ校に通っていたが、「音楽をやる」と決めて2年生で勝手に退学。親からの仕送りを完全に止められ、ニューヨークやロサンゼルスで友人の家のソファを転々としながら、毎日スタジオの前で待ち伏せをして自分のビートを聴いてもらい続けた。',
          'その執念が実り、2012年にT.I.とKanye Westの目に留まる。Kanyeのアルバム『Yeezus』の制作チームに裏方のプロデューサーとして参加したことで、音の重ね方や空間の作り方を徹底的に吸収した。',
        ],
      },
      {
        stage: '03 / 到達点',
        title: '『Rodeo』から『ASTROWORLD』、そして現在へ',
        paragraphs: [
          '2015年のデビューアルバム『Rodeo』で独自のダークな世界観を確立し、2018年には地元にあった閉園済みの遊園地を名前にした『ASTROWORLD』で全米1位・歴史的ヒットを記録。さらに近年では『UTOPIA』をリリースし、ナイキとのコラボスニーカーや自身のレーベル「Cactus Jack」を含め、現代のユースカルチャーで最も影響力のあるアイコンのひとりとなっている。',
        ],
      },
    ],
    musicParagraphs: [
      'Travis Scottの曲は、イヤホンで聴いているのに巨大な映画館や宇宙にいるような迫力がある。最大の特徴は、1曲の途中でビートの雰囲気がガラッと変わる「ビート・スイッチ」と、深くエコーをかけた幻想的なオートチューンの歌声だ。',
      'ベテラン音響エンジニアのマイク・ディーンと共に作り上げるヴィンテージ・シンセサイザーの重厚な音壁は、デジタルで軽い音が増えた現代の音楽の中で、圧倒的な奥行きとダークな色気を放っている。',
    ],
    musicPoints: [
      '1曲の中でガラッと曲調が変わる、映画のようにドラマチックな展開',
      'アナログ・シンセサイザーを使った重厚でダーク、宇宙的な音作り',
      '「It’s lit!」など、空間を揺らすようなエフェクト付きのかけ声',
      'アルバム全体でひとつの遊園地や映画を作るトータル・プロデュース力',
    ],
    essentialTracks: [
      {
        number: '01',
        title: '90210 (feat. Kacy Hill)',
        album: 'Rodeo',
        year: 2015,
        note: '冷たく暗い前半から、後半で一気に温かいソウル風ビートへ切り替わるファンの間で不動の最高傑作。',
        lyricMeaning: 'ハリウッドの誘惑に溺れそうになりながらも、母への想いと「自分の音楽を信じ切る」決意を語る半自伝的な曲。',
        lyricQuote: {
          en: 'Mama worked too hard to give him everything, she told him, "Keep on going."',
          ja: '母さんは全部を俺に与えるために必死に働いて、「そのまま突き進め」って言ってくれたんだ。',
        },
      },
      {
        number: '02',
        title: 'SICKO MODE',
        album: 'ASTROWORLD',
        year: 2018,
        note: '1曲の中で3回もビートが入れ替わるのに全米1位になった、現代ヒップホップの歴史を変えた1曲。',
        lyricMeaning: '寝る間も惜しんで制作し、巨大なステージを支配するロックスターとしての狂気と成功を描いている。',
        lyricQuote: {
          en: 'Sun is down, freezing cold, that’s how we already know winter’s here.',
          ja: '日が落ちて凍えるような寒さが来る。そうやって俺たちは新しい季節の始まりを知るんだ。',
        },
      },
      {
        number: '03',
        title: 'goosebumps (feat. Kendrick Lamar)',
        album: 'Birds in the Trap Sing McKnight',
        year: 2016,
        note: '頭から離れないギターのループと重低音がクセになる、ダークで中毒性の高いライブ定番曲。',
        lyricMeaning: '不安や孤独を忘れさせてくれる存在への強い依存心を「鳥肌」に例えて歌っている。',
        lyricQuote: {
          en: 'I get those goosebumps every time, yeah, you come around, yeah.',
          ja: '君がそばに来るたび、毎回全身に鳥肌が立つんだ。',
        },
      },
      {
        number: '04',
        title: 'FE!N (feat. Playboi Carti)',
        album: 'UTOPIA',
        year: 2023,
        note: 'Playboi Cartiを迎えてシンプルなシンセの反復だけでアリーナを揺らす、近年の最新鋭アンセム。',
        lyricMeaning: '理性を捨てて音楽と熱狂に飢える「中毒者（Fein）」のようなライブ空間を表現している。',
        lyricQuote: {
          en: 'The career’s more at stake when you in your prime.',
          ja: '全盛期にいる時ほど、すべてを賭けてさらに先へ挑み続けなきゃいけない。',
        },
      },
    ],
  },
  {
    id: 'lil-uzi-vert',
    name: 'Lil Uzi Vert',
    birthName: 'Symere Bysil Woods',
    origin: 'アメリカ・ペンシルベニア州フィラデルフィア',
    activeYears: '2014 – 現在',
    debutYear: 2014,
    movement: 'emo-dark',
    styleLabel: 'エモ・トラップ / 未来派ポップ',
    crew: 'Generation Now',
    relatedArtistIds: ['playboi-carti', 'juice-wrld', 'travis-scott'],
    imageUrl: '/src/assets/images/artist_lil_uzi_vert_world_1797306711658.jpg',
    tagline: 'パンク・ロックの狂気と切ない失恋を、カラフルで未来的なラップへ変えたロックスター。',
    cardSummary: '「友達はみんな死んだ」という衝撃的なフレーズで世界を席巻した、エモとトラップを繋ぐ重要人物。',
    quote: '普通の人間になりたくなかった。自分の頭の中にある変な宇宙を、そのまま音にして見せたかったんだ。',
    essentialAlbum: {
      title: 'Luv Is Rage 2',
      year: 2017,
      note: '失恋の絶望を明るくキャッチーなメロディで包み込み、2010年代後半の空気を決定づけた名盤。',
    },
    lifeSections: [
      {
        stage: '01 / 幼少期',
        title: 'ロックと日本のアニメに没頭したフィラデルフィアの少年',
        paragraphs: [
          '1995年7月、フィラデルフィア生まれ。貧しい家庭環境の中で育つが、幼い頃からマイク・ジョーンズやWiz Khalifaといったヒップホップだけでなく、マリリン・マンソンやParamoreといったパンク／ロック、さらには日本のアニメやファッションに強い影響を受けていた。',
          '「同級生が普通のラップを真似している中、自分だけはパンク・ロッカーのように生きたい」と思い、高校を卒業後はスーパーマーケットの店員として働き始める。しかし音楽への情熱が抑えられず、たった4日間で仕事を辞めた結果、激怒した母親から家を追い出されてしまう。',
        ],
      },
      {
        stage: '02 / 転機',
        title: 'SoundCloudでのブレイクと『Money Longer』',
        paragraphs: [
          '行くあてを失った彼は、スタジオに泊まり込んだり友人の家に居候したりしながら本格的に録音を始め、「マシンガンのように速いラップ」という意味を込めて「Lil Uzi Vert」と名乗り始める。2015年にDJ Dramaに見出されて契約を結び、2016年の『Money Longer』とXXL誌の注目新人選出によって一躍全国区の人気者となった。',
        ],
      },
      {
        stage: '03 / 失恋と絶望',
        title: '『XO TOUR Llif3』――失恋の痛みが生んだ時代の叫び',
        paragraphs: [
          '派手な宝石や笑顔の裏で、長年付き合っていた恋人ブリタニー・バードとの破局が彼の心を深く傷つけた。激しい孤独感と精神的な限界を抱えていた2017年春、気まぐれにSoundCloudへひっそり公開した曲が『XO TOUR Llif3』だった。',
          '「友達はみんな死んだ（精神的に空っぽだ）、俺を崖の縁に追い詰めろ」と明るくキャッチーに歌うこの曲は、世界中の若者が「自分の心の叫びだ」と共感し、70億回以上再生される歴史的な大ヒットとなった。',
        ],
      },
      {
        stage: '04 / 現在',
        title: '絶えない実験精神とロックへの愛',
        paragraphs: [
          '2020年の『Eternal Atake』で全米1位を獲得した後も、2023年にはSystem of a DownやBabymetalをゲストに迎えたロック色全開のアルバム『Pink Tape』を発表するなど、ヒップホップの常識を破る挑戦を今も続けている。',
        ],
      },
    ],
    musicParagraphs: [
      'Lil Uzi Vertの音楽は「明るいメロディなのに、歌詞はめちゃくちゃ暗い」という対比が魅力だ。キラキラしたゲーム音楽のようなシンセや未来的なトラップ・ビートに乗せて、失恋の苦しみや「このまま崖の縁に追いやられる」といった絶望を歌う。',
      'ロックシンガーのようなシャウト気味の歌い方と、耳に残るキャッチーなサビを作るセンスは同世代でも群を抜いており、Playboi CartiやJuice WRLDらとも深く影響を与え合った。',
    ],
    musicPoints: [
      'キラキラした未来的なシンセ音と、暗い歌詞のギャップ',
      'Paramoreなどのエモ・ロックから受け継いだ、切なくてキャッチーな歌メロ',
      'アニメやパンク文化をミックスした唯一無二のキャラクター',
      '聴いた瞬間にジャンプしたくなる軽快で跳ねるようなフロウ',
    ],
    essentialTracks: [
      {
        number: '01',
        title: 'XO TOUR Llif3',
        album: 'Luv Is Rage 2',
        year: 2017,
        note: 'SoundCloudに気まぐれで上げた曲が爆発的に広がり、エモ・ラップの時代を決定づけた大ヒット曲。',
        lyricMeaning: '失恋のショックと薬物への逃避、精神的な空虚さをポップなメロディに乗せて歌っている。',
        lyricQuote: {
          en: 'Push me to the edge, all my friends are dead.',
          ja: '俺を崖の縁まで追い詰めろよ。どうせ友達はみんな死んだ（心なんて空っぽだ）。',
        },
      },
      {
        number: '02',
        title: 'The Way Life Goes (feat. Oh Wonder)',
        album: 'Luv Is Rage 2',
        year: 2017,
        note: 'インディーポップ・デュオOh Wonderの美しい歌声をそのまま借りた、涙を誘う失恋ソング。',
        lyricMeaning: '「今は辛いかもしれないけど、時間が経てば乗り越えられる」と自分に言い聞かせる優しい曲。',
        lyricQuote: {
          en: 'I know it hurts sometimes but you’ll get over it.',
          ja: '今は胸が張り裂けそうに痛むけど、いつかは必ず乗り越えられるから。',
        },
      },
      {
        number: '03',
        title: 'Money Longer',
        album: 'Lil Uzi Vert vs. The World',
        year: 2016,
        note: '彼を一躍スターにした初期のアンセム。跳ねるようなリズムが心地よい。',
        lyricMeaning: '貧しかった過去を抜け出し、自分のやり方で成功を掴み取った喜びをストレートに歌っている。',
        lyricQuote: {
          en: 'Do not care what they say, I’m just gonna keep on going my way.',
          ja: '周りが何と言おうと関係ない。俺はただ自分の道を突き進むだけだ。',
        },
      },
      {
        number: '04',
        title: 'Just Wanna Rock',
        album: 'Pink Tape',
        year: 2022,
        note: '地元のダンスビート（ジャージークラブ）を取り入れ、2分足らずで世界中を踊らせたヒット曲。',
        lyricMeaning: '難しいことは考えず、ただ腰を揺らしてロックし続けたいという純粋な初期衝動の塊。',
        lyricQuote: {
          en: 'I just wanna rock, body-ody, yeah.',
          ja: '理屈なんていらない、今はただ体ごと音楽で揺れ続けたいんだ。',
        },
      },
    ],
  },
  {
    id: 'suicideboys',
    name: '$uicideboy$',
    birthName: 'Ruby da Cherry & $crim',
    origin: 'アメリカ・ルイジアナ州ニューオーリンズ',
    activeYears: '2014 – 現在',
    debutYear: 2014,
    movement: 'rage-raw',
    styleLabel: 'ダーク・トラップ / アンダーグラウンド',
    crew: 'G*59 Records',
    relatedArtistIds: ['bones', 'xxxtentacion', 'lil-peep'],
    imageUrl: '/src/assets/images/artist_suicideboys_world_1797306711305.jpg',
    tagline: '鬱と依存症のどん底から這い上がり、メジャー会社に頼らずアリーナを満員にしたインディーの怪物。',
    cardSummary: 'いとこ同士の2人が「もし売れなかったら自殺する」という覚悟で始めた、最もダークでリアルなデュオ。',
    quote: '俺たちの曲が暗すぎるって言う人もいる。でも、暗い気持ちを抱えてる人にとっては光になるんだ。',
    essentialAlbum: {
      title: 'I Want to Die in New Orleans',
      year: 2018,
      note: '重度の依存症と鬱の真っ只中に作られ、名声を得ても消えない絶望を叩きつけたデビューアルバム。',
    },
    lifeSections: [
      {
        stage: '01 / どん底の始まり',
        title: 'いとこ同士の2人が交わした「30歳の約束」',
        paragraphs: [
          'ニューオーリンズ出身のいとこ同士、アリストス（Ruby da Cherry）とスコット（$crim）による2人組。Rubyはパンクバンドでドラムとベースを叩いており、$crimはクラブDJや家具屋の配達員をしながら独学でビートを作っていた。',
          '2014年、2人とも仕事や将来に完全に絶望し、深刻な鬱と薬物依存に陥っていた時期に「これが最後の賭けだ。30歳までに音楽で食えなかったら、本当にこの世から消えよう」という悲壮な覚悟で$uicideboy$を結成する。',
        ],
      },
      {
        stage: '02 / 地下からの躍進',
        title: '大手レーベルを拒否し、無料配信だけで築いた帝国',
        paragraphs: [
          '二人は自分たちのレーベル「G*59 Records」を立ち上げ、わずか3年の間に40作品以上という凄まじいペースでEPをネット上に無料公開し続けた。テレビにもラジオにも一切出ず、大手の宣伝力も借りなかったが、同じように生きづらさを抱える若者たちの口コミだけで爆発的にファンが増えた。',
          '2018年に出した初の公式アルバム『I Want to Die in New Orleans』は、薬物と鬱が最も深刻だった時期の記録そのものであり、全米チャート9位というインディーとしては異例の快挙を成し遂げた。',
        ],
      },
      {
        stage: '03 / 再生と現在',
        title: '依存症の克服――生き残った2人が鳴らす希望',
        paragraphs: [
          '2019年頃から、二人は命の危険を感じて本気でリハビリに取り組み、長年の薬物依存を断ち切る（ソバーになる）ことに成功する。かつて死を歌っていた二人が「生き延びたからこそ見える景色」を歌うようになり、今ではアメリカの巨大なアリーナ会場をソールドアウトさせる、世界で最も成功したインディー・ヒップホップ・デュオとなっている。',
        ],
      },
    ],
    musicParagraphs: [
      'サウンドの土台にあるのは、90年代のメンフィス・ラップ（Three 6 Mafiaなど）の不気味な空気感と、パンク・ロックの攻撃性だ。カウベルの音や、お経のように低く加工した昔のラップの声をサンプリングし、そこに地鳴りのような重低音808をぶつけている。',
      'ルビーの超高速でメロディックなフロウと、スクリムの低くしゃがれた不気味な声のコントラストが絶妙で、鬱や希死念慮、社会への疎外感をホラー映画のようなダークな表現で包み込んでいる。',
    ],
    musicPoints: [
      '90年代メンフィス・ラップに影響を受けた、暗くて不気味なトラック',
      '高い声で早口なRubyと、低く重苦しい声の$crimの完璧なコンビネーション',
      '「死にたい」「居場所がない」という暗い感情を否定せず受け止める世界観',
      '大手レーベルに頼らず完全インディーでトップに上り詰めたDIY精神',
    ],
    essentialTracks: [
      {
        number: '01',
        title: 'Paris',
        album: 'Now the Moon’s Rising',
        year: 2015,
        note: '不気味なピアノと激しい808ベースが炸裂する、ライブで必ず大合唱になる初期の代表曲。',
        lyricMeaning: 'ダークな言葉を使いながらも「誰に何と言われようと自分たちのやり方を貫く」という反骨心が込められている。',
        lyricQuote: {
          en: 'Ruby leveled up, Ruby gon’ global, epidemic proportion.',
          ja: 'ルビーはもう次の段階へ上がった。地下の病のように、俺たちの音は世界へ広がっていく。',
        },
      },
      {
        number: '02',
        title: 'Kill Yourself (Part III)',
        album: 'My Liver Will Handle What My Heart Can’t',
        year: 2015,
        note: '静かなピアノのループに乗せて、最も深い絶望を歌うファンの間で伝説的な1曲。',
        lyricMeaning: '「もう何も感じない、生きる意味が見つからない」という鬱の極限状態をありのままに吐き出している。',
        lyricQuote: {
          en: 'It’s not fair, I found love, it made me say that get back.',
          ja: '不公平だよな。せっかく愛を見つけたのに、結局また元の暗い場所へ引き戻されるんだ。',
        },
      },
      {
        number: '03',
        title: 'And to Those I Love, Thanks for Sticking Around',
        album: 'Stop Staring at the Shadows',
        year: 2020,
        note: '切ないメロディと温かいビートが印象的で、世界中で数億回再生された代表曲。',
        lyricMeaning: '「今までそばにいてくれてありがとう。でももう疲れ果てた」という別れと感謝が混ざった切ないメッセージ。',
        lyricQuote: {
          en: 'Take me home, it’s the one place I can rest in peace.',
          ja: '家に連れて帰ってくれ。そこだけが、俺が安らかに眠れる唯一の場所なんだ。',
        },
      },
      {
        number: '04',
        title: 'Antarctica',
        album: 'Dark Side of the Clouds',
        year: 2016,
        note: 'deadmau5の美しいエレクトロ曲を大胆にサンプリングした、氷のように冷たく美しい名曲。',
        lyricMeaning: '「南極のように凍りついた孤独な場所へ閉じこもりたい」という社会からの逃避願望を描いている。',
        lyricQuote: {
          en: 'I am the lord of loneliness, I’ll hold my breath just spoke with death.',
          ja: '俺は孤独の王だ。息を止めて、すぐそばにいる死と静かに語り合う。',
        },
      },
    ],
  },
  {
    id: 'trippie-redd',
    name: 'Trippie Redd',
    birthName: 'Michael Lamar White IV',
    origin: 'アメリカ・オハイオ州カントン',
    activeYears: '2014 – 現在',
    debutYear: 2014,
    movement: 'emo-dark',
    styleLabel: 'エモ・ラップ / ラヴ・トラップ',
    crew: '1400 / 800',
    relatedArtistIds: ['xxxtentacion', 'juice-wrld', 'playboi-carti'],
    imageUrl: '/src/assets/images/artist_trippie_redd_world_1797306712277.jpg',
    tagline: '魂を絞り出すようなハスキーな歌声で、愛の痛みと青春の叫びを鳴らす1400の旗手。',
    cardSummary: 'XXXTENTACIONやJuice WRLDの盟友として、エモ・ラップからRage、ロックまで自在に乗りこなす。',
    quote: '愛は美しくて、同時に一番人を傷つけるもの。俺はその両方を歌い続けるだけ。',
    essentialAlbum: {
      title: 'A Love Letter to You 3',
      year: 2018,
      note: '美しいギターと圧倒的な歌唱力で「エモ・ラップの王道」を示した人気シリーズの代表作。',
    },
    lifeSections: [
      {
        stage: '01 / 幼少期',
        title: '母の音楽愛と、兄の死が変えた運命',
        paragraphs: [
          '1999年6月、オハイオ州の工業都市カントンに生まれる。彼が生まれる前に父親が投獄されてしまい、母親の手ひとつで育てられた。治安の悪い街だったが、母親が家で流していたKiss、Nirvana、Lil Wayne、Tupacなど幅広いジャンルの音楽が彼の世界を広げた。',
          'もともと本気でラップをしていたのは、Dirty Reddという名で活動していた兄だった。しかし2014年、その兄が交通事故で突然亡くなってしまう。兄の死に深いショックを受けた彼は、「兄の夢を俺が継ぐしかない」と決意し、高校卒業後すぐに音楽の聖地アトランタへと旅立った。',
        ],
      },
      {
        stage: '02 / 転機',
        title: 'XXXTENTACIONとの出会いと『Fuck Love』',
        paragraphs: [
          '2017年に発表したミックステープ『A Love Letter to You』の『Love Scars』がネットで火がつくと、同じ10代で似た痛みを抱えていたXXXTENTACIONとすぐに意気投合する。Xのアルバム『17』に収録された『Fuck Love』での切ない掛け合いは、エモ・ラップ史に残る名演となった。',
        ],
      },
      {
        stage: '03 / 喪失と現在',
        title: '二人の友を亡くし、想いを背負って歌い続ける',
        paragraphs: [
          'しかしブレイクの直後、盟友だったXXXTENTACIONが2018年に亡くなり、さらにプライベートでも制作でも一番の親友だったJuice WRLDを2019年に失ってしまう。愛する兄と二人の親友を立て続けに亡くした孤独を抱えながらも、Trippieはライブで必ず二人の曲を流し続け、エモ・ラップと最新Rageサウンドの橋渡し役として精力的に作品を出し続けている。',
        ],
      },
    ],
    musicParagraphs: [
      'Trippie Reddの最大の魅力は、聴いた瞬間に彼だとわかる「喉の奥から絞り出すようなエモーショナルな歌声」だ。オートチューンに頼り切るのではなく、生声でビブラートを効かせながら叫ぶように歌うスタイルは、ロックやソウルのシンガーに近い迫力がある。',
      '音楽の幅も非常に広く、『A Love Letter to You』シリーズのような切ないギター主体のエモ・ラップだけでなく、Playboi Cartiの影響を受けた激しいRageサウンド（『Miss The Rage』）や、生バンドを従えたロックアルバムまで自由自在に制作している。',
    ],
    musicPoints: [
      '感情が爆発するような、ハスキーで伸びのある力強い歌唱力',
      '「ラブレター」と題されたシリーズが象徴する、一途で不器用な愛の歌',
      'アコースティックギターの弾き語りから激しいRage系までこなす器用さ',
      'XやJuice WRLDと時代を共に駆け抜けた数少ない生き証人のひとり',
    ],
    essentialTracks: [
      {
        number: '01',
        title: 'Love Scars',
        album: 'A Love Letter to You',
        year: 2017,
        note: '17歳の時に発表し、彼を一気にSoundCloudスターへ押し上げた伝説の初期曲。',
        lyricMeaning: '「愛なんて傷（Scars）を残すだけだ、もう騙されない」と、裏切られた恋への怒りと悲しみを叫んでいる。',
        lyricQuote: {
          en: 'You used to say you in love, I used to say that shit back.',
          ja: '昔は「愛してる」って言ってくれたのに。俺も本気でそう返していたのに。',
        },
      },
      {
        number: '02',
        title: 'Topanga',
        album: 'A Love Letter to You 3',
        year: 2018,
        note: 'ゴスペル風の温かいコーラスとギターに乗せて、圧巻の歌唱力を披露した名曲。',
        lyricMeaning: '大切な相手への想いと、周囲の裏切りに負けずに前へ進む決意が力強く歌われている。',
        lyricQuote: {
          en: 'Don’t talk to strangers, ’cause you’re my angel.',
          ja: '見知らぬ誰かに心を許すなよ、君は俺だけの天使なんだから。',
        },
      },
      {
        number: '03',
        title: 'Dark Knight Dummo (feat. Travis Scott)',
        album: 'LIFE’S A TRIP',
        year: 2018,
        note: '不気味なホラー風のシンセと重低音が鳴り響く、Travis Scottとの迫力満点のコラボ曲。',
        lyricMeaning: '夜の街で孤独と戦いながらのし上がる姿を描いている。',
        lyricQuote: {
          en: 'Hold up, take a moment, count my guap, count my guap.',
          ja: 'ちょっと待て、一息ついてから、ここまで積み上げたものを確かめよう。',
        },
      },
      {
        number: '04',
        title: 'Miss The Rage (feat. Playboi Carti)',
        album: 'Trip at Knight',
        year: 2021,
        note: '逆再生されたような壮大なシンセが世界中で話題になり、2020年代のRageブームを加速させた1曲。',
        lyricMeaning: 'コロナ禍でライブができない時期に「あの狂ったライブの熱狂が恋しい」と叫ぶエネルギーの塊。',
        lyricQuote: {
          en: 'I miss the rage, I miss the rage.',
          ja: 'あのすべてを忘れるようなライブの狂騒が恋しくてたまらないんだ。',
        },
      },
    ],
  },
  {
    id: 'ski-mask',
    name: 'Ski Mask the Slump God',
    birthName: 'Stokeley Clevon Goulbourne',
    origin: 'アメリカ・フロリダ州フォートローダーデール',
    activeYears: '2014 – 現在',
    debutYear: 2014,
    movement: 'rage-raw',
    styleLabel: '高速フロウ / SoundCloudラップ',
    crew: 'Members Only',
    relatedArtistIds: ['xxxtentacion', 'juice-wrld', 'trippie-redd'],
    imageUrl: '/src/assets/images/artist_ski_mask_world_1797306712244.jpg',
    tagline: 'アニメや漫画を引用したマシンガン・フロウの裏に、二人の親友を失った深い悲しみを抱える男。',
    cardSummary: 'XXXTENTACIONの最高の相棒として知られ、圧倒的なラップ技術とユーモア、そして喪失感を背負う。',
    quote: '笑ってふざけているように見えても、頭の中ではずっと失った仲間たちのことを考えている。',
    essentialAlbum: {
      title: 'Stokeley',
      year: 2018,
      note: '親友Xを亡くした悲しみを受け止めながら、自身の高速ラップと多様な音楽性を証明した大ヒットアルバム。',
    },
    lifeSections: [
      {
        stage: '01 / 幼少期と出会い',
        title: '少年院で出会った「一生の兄弟」XXXTENTACION',
        paragraphs: [
          '1996年4月、フロリダ州フォートローダーデール生まれ。父親もラッパーだった影響で、小さい頃からBusta RhymesやMissy Elliottといった技巧派のヒップホップを聴いて育つ。少年時代、軽犯罪で送られた少年院の中でXXXTENTACIONと出会ったことが、すべての始まりだった。',
          '施設の中で二人は互いにラップを書き合い、「出所したら絶対に俺たちのクルーで世界を取ろう」と約束。出所後に「Members Only」を結成し、フロリダの自宅から過激でエネルギーに満ちた曲を次々とインターネットへ解き放った。',
        ],
      },
      {
        stage: '02 / 転機',
        title: '『Take a Step Back』の熱狂とソロでのブレイク',
        paragraphs: [
          '2016年のタッグ曲『Take a Step Back』がアメリカの若者の間でライブ定番曲となり、さらに2017年のソロ曲『Catch Me Outside』で見せた超高速でコミカルなラップが話題を呼ぶ。「暗い曲が多いSoundCloud界隈の中で、唯一スキルとユーモアで圧倒できる男」として注目された。',
        ],
      },
      {
        stage: '03 / 悲劇と沈黙',
        title: '2年連続で失った二人の親友――長い沈黙と鬱',
        paragraphs: [
          'しかし2018年6月、一番の兄弟だったXXXTENTACIONが銃撃で亡くなる。さらに翌2019年12月、Xを失った後に心の支えとして親交を深めていたもう一人の大親友Juice WRLDまでもが急逝してしまう。',
          '「なぜ俺の大切な人ばかりが死んで、自分だけが残されたのか」という深い罪悪感と鬱、パニック障害に苦しみ、彼はその後約6年もの間、まともにアルバムを出せないほど沈黙の時期を過ごした。それでも2024年、亡き二人の想いと共にアルバム『11th Dimension』を発表し、静かに、しかし力強く音楽シーンへ帰還を果たした。',
        ],
      },
    ],
    musicParagraphs: [
      'エモ・ラップ勢がメロディで聴かせる中、Ski Maskは純粋な「ラップのうまさ（技術）」で勝負するタイプだ。舌がもつれそうなほどの超高速フロウを涼しい顔でこなしつつ、日本のアニメ（NARUTOやポケモン、遊戯王）やアメリカのカートゥーンのネタを歌詞に混ぜるユーモアが武器だ。',
      '一方で、2018年以降はアコースティックな曲や静かなビートの上で「なぜ俺だけが残されたのか」と心の傷を歌うこともあり、明るいキャラクターの裏にある繊細さがファンの共感を呼んでいる。',
    ],
    musicPoints: [
      'Busta Rhymes直系の、変幻自在で超高速なマシンガン・フロウ',
      'アニメ・ゲーム・カートゥーンのネタを散りばめた遊び心あふれる歌詞',
      'お決まりの掛け声「Water!」「Aye!」などの耳に残るアドリブ',
      '陽気なラップの裏にある、親友たちを失った深い喪失感と繊細さ',
    ],
    essentialTracks: [
      {
        number: '01',
        title: 'Take a Step Back (with XXXTENTACION)',
        album: 'Drown in Designer',
        year: 2016,
        note: 'XXXTENTACIONとの伝説のタッグ曲。SoundCloud時代のライブを象徴する最強の暴れ曲。',
        lyricMeaning: '「邪魔するなら一歩下がれ」と、常識やアンチを吹き飛ばす二人の無敵の勢いが詰まっている。',
        lyricQuote: {
          en: 'Fucked up, fucked up, fucked up, take a step back!',
          ja: '限界なんてぶっ壊せ、邪魔する奴は全員一歩後ろへ下がれ！',
        },
      },
      {
        number: '02',
        title: 'Catch Me Outside',
        album: 'YouWillRegret',
        year: 2017,
        note: 'Missy Elliottのクラシック名曲ビートを使い、高速ラップの実力を世界に見せつけた代表曲。',
        lyricMeaning: 'アニメや映画のキャラクターを次々と例えに使いながら、誰にも真似できない言葉遊びを畳み掛けている。',
        lyricQuote: {
          en: 'Like a Pokémon, gotta catch ’em all, yeah, water!',
          ja: 'まるでポケモンのように全部掴み取るんだ。誰にも止められない勢いでな。',
        },
      },
      {
        number: '03',
        title: 'Faucet Failure',
        album: 'Stokeley',
        year: 2018,
        note: '「蛇口が壊れて水が溢れる」ような音と、跳ねるような軽快なラップがクセになる1曲。',
        lyricMeaning: '「悲しい過去はあるけど、俺は立ち止まらずに前に進む」という前向きなエネルギーが込められている。',
        lyricQuote: {
          en: 'Look at my wrist, look at my bitch, faucet failure, drip!',
          ja: '蛇口が壊れたみたいに、俺のセンスも感情も止まらず溢れ出し続けてるんだ。',
        },
      },
      {
        number: '04',
        title: 'Nuketown (feat. Juice WRLD)',
        album: 'Stokeley',
        year: 2018,
        note: '親友Juice WRLDが普段の切ない路線とは真逆の「激しい叫び」を見せた貴重なコラボ曲。',
        lyricMeaning: 'ゲームの激戦区「Nuketown」に例えて、二人で暴れ回る無敵の友情を叫び合っている。',
        lyricQuote: {
          en: 'Cutthroat, cutthroat, cutthroat, they be on my nuts though.',
          ja: '容赦なし、手加減なしだ。周りがどう思おうと、俺たちは突き進むだけだ。',
        },
      },
    ],
  },
  {
    id: 'bones',
    name: 'Bones',
    birthName: 'Elmo Kennedy O’Connor',
    origin: 'アメリカ・ミシガン州ハウエル / LA',
    activeYears: '2010 – 現在',
    debutYear: 2010,
    movement: 'emo-dark',
    styleLabel: 'クラウド・ラップ / 地下DIYの始祖',
    crew: 'TeamSESH',
    relatedArtistIds: ['lil-peep', 'suicideboys', 'xxxtentacion'],
    imageUrl: '/src/assets/images/artist_bones_world_1797306711635.jpg',
    tagline: 'XXXTENTACIONやLil Peepが登場する前から、モノクロの闇と自宅録音スタイルを作った「影の原点」。',
    cardSummary: '大手と一切契約せず、自分の部屋から何十枚もの無料アルバムを出し続けるアンダーグラウンドの帝王。',
    quote: 'テレビやラジオに魂を売る必要はない。自分のやり方で、わかる人にだけ届けばそれでいい。',
    essentialAlbum: {
      title: 'Garbage',
      year: 2014,
      note: 'ザラついたVHS風の映像と暗く美しいクラウド・サウンドで、後のSoundCloud世代に決定的な影響を与えた名作。',
    },
    lifeSections: [
      {
        stage: '01 / 幼少期',
        title: 'ミシガンの田舎町と、ネットで見つけた表現の自由',
        paragraphs: [
          '1994年1月、カリフォルニアで生まれ、7歳の頃にミシガン州の静かな田舎町ハウエルへ移り住む。父親がウェブデザイナーだったこともあり、子供の頃からパソコンやビデオカメラ、古いVHSテープの編集に夢中になっていた。',
          '田舎町の閉鎖的な空気に息苦しさを感じていた彼は、16歳で高校を中退。音楽を作るためだけに、わずかな荷物を持って単身ロサンゼルスへ移住する。',
        ],
      },
      {
        stage: '02 / 原点の構築',
        title: 'TeamSESHの誕生――後輩たちが全員真似た「影の教科書」',
        paragraphs: [
          '最初は「Th@ Kid」という名前で活動していたが、2012年にBonesへ改名し、兄のエリオットや世界中の無名ビートメイカーたちと集団「TeamSESH」を結成。暗い自宅の地下室や狭い部屋で、古いビデオテープのようなザラついたMVを自ら撮影し、アルバムを次々とネットで無料公開した。',
          'まだ無名だった頃のLil Peep、$uicideboy$、XXXTENTACIONはみな彼の音楽と映像を夢中で追いかけており、「地下の部屋から暗いギターと重低音を無料で届ける」というSoundCloud時代のルールは、ほぼすべてBonesが最初に作ったと言われている。',
        ],
      },
      {
        stage: '03 / 現在',
        title: '何億円のオファーを断り続ける孤高の生き方',
        paragraphs: [
          'ブレイク後、大手レコード会社から何億円もの契約オファーが次々と届いたが、「自分の曲の権利や出し方を他人に決められたくない」とすべて断った。現在も家族と静かに暮らしながら、商業主義から完全に離れた場所で何十枚ものアルバムを出し続け、地下シーンの絶対的な王として尊敬を集めている。',
        ],
      },
    ],
    musicParagraphs: [
      'Bonesの曲には、まるで古いビデオテープ（VHS）を深夜に再生しているようなザラついた冷たさがある。ギターのアルペジオや雨音のような暗いシンセの上で、淡々とした低い声でラップするスタイルと、突然喉が張り裂けそうなスクリーム（叫び）を入れるスタイルを使い分ける。',
      '「死」や「孤独」「古い建物」「森林」といったゴシックなイメージと、自宅の狭い部屋で録ったようなローファイ（Lo-Fi）な音質を組み合わせた美学は、間違いなくその後のエモ・ラップやダーク・トラップの直接のルーツだ。',
    ],
    musicPoints: [
      'Lil Peepや$uicideboy$より先に「暗いギター＋トラップ＋Lo-Fi」を完成させた原点',
      '低いささやき声と、急に叩きつけるようなパンク風の叫びの切り替え',
      '古いVHSテープのようなモノクロの映像美学とDIY精神',
      'すでに40枚以上の無料ミックステープを出し続ける驚異的な制作ペース',
    ],
    essentialTracks: [
      {
        number: '01',
        title: 'HDMI',
        album: 'Rotten',
        year: 2014,
        note: '冷たく重いビートと低い淡々としたフロウが中毒になる、TeamSESHの代名詞的トラック。',
        lyricMeaning: '偽物だらけのメインストリームを冷めた目で見つめ、「俺たちは誰とも群れない」という孤高の姿勢を示している。',
        lyricQuote: {
          en: 'What you got? You ain’t got shit. TeamSESH till I rest in peace.',
          ja: 'お前らに何がある？ 何もないだろ。俺は死ぬまでこのTeamSESHの仲間だけでやり抜く。',
        },
      },
      {
        number: '02',
        title: 'Sodium',
        album: 'Skinny',
        year: 2014,
        note: 'わずか1分半の中に、美しいピアノと不穏な重低音が同居する初期の名曲。',
        lyricMeaning: '誰にも邪魔されない暗い部屋での創作空間を描いている。',
        lyricQuote: {
          en: 'All black, sitting in the back, rolling up a wood in the dark.',
          ja: '真っ黒な服で後ろの席に座り、暗闇の中で静かに自分の世界に沈んでいく。',
        },
      },
      {
        number: '03',
        title: 'ReturnOfThePimp',
        album: 'Garbage',
        year: 2014,
        note: 'オールドスクールなヒップホップのサンプリングを不気味に料理した初期の代表曲。',
        lyricMeaning: '地下シーンから決して媚びずに這い上がっていく、静かだが圧倒的な自信を歌っている。',
        lyricQuote: {
          en: 'Young white pimp, never needed your help.',
          ja: '俺はずっと一人の力だけでここまで来た。誰の助けも借りる必要なんてなかったんだ。',
        },
      },
      {
        number: '04',
        title: 'CtrlAltDelete',
        album: 'Unrendered',
        year: 2017,
        note: 'パソコンの再起動コマンドをタイトルにした、夜のドライブに合うクールでメランコリックな1曲。',
        lyricMeaning: '「嫌な記憶も過去も全部リセットして消去したい」という現代的な虚無感を歌っている。',
        lyricQuote: {
          en: 'Hit Control, Alt, Delete on my life, I’m done.',
          ja: 'この人生ごとコントロール・オルト・デリートで強制終了したいよ。もう十分だ。',
        },
      },
    ],
  },
  {
    id: 'lil-tracy',
    name: 'Lil Tracy',
    birthName: 'Jazz Ishmael Butler',
    origin: 'アメリカ・バージニア州 / ロサンゼルス',
    activeYears: '2012 – 現在',
    debutYear: 2012,
    movement: 'emo-dark',
    styleLabel: 'エモ・ラップ / カントリー・トラップ',
    crew: 'GothBoiClique',
    relatedArtistIds: ['lil-peep', 'bones', 'trippie-redd'],
    imageUrl: '/src/assets/images/artist_lil_tracy_world_1797306713463.jpg',
    tagline: 'Lil Peepの最大の相棒として時代を創り、親友を失った後も痛みを歌い続ける表現者。',
    cardSummary: 'エモ・ラップの立役者のひとりであり、カントリーとトラップを混ぜるなど常に先を行く感性を持つ。',
    quote: 'Peepが隣にいなくなって世界は変わった。でも彼の分まで俺が音を鳴らし続けるしかない。',
    essentialAlbum: {
      title: 'Anarchy',
      year: 2019,
      note: 'Lil Peepへの想いと、一人残された孤独や怒りをギターに乗せて叩きつけた最高傑作。',
    },
    lifeSections: [
      {
        stage: '01 / 幼少期',
        title: '音楽一家の血筋と、家出から始まった放浪生活',
        paragraphs: [
          '1995年10月、バージニア州で生まれる。父親はグラミー賞も受賞した伝説的ヒップホップグループ「Digable Planets」のメンバー、母親は人気R&Bグループ「SWV」のメンバーという超サラブレッドの音楽一家に育った。',
          'しかし両親は早くに離婚し、両親が多忙だったことや家庭内の厳しい衝突から、10代で「親の七光りには絶対頼らない」と家を飛び出す。シアトルやロサンゼルスの路上でホームレスのような生活を送りながら、「Yung Bruh」名義でネットに曲を上げ続けた。',
        ],
      },
      {
        stage: '02 / 黄金期',
        title: 'Lil Peepとの共同生活とGothBoiClique',
        paragraphs: [
          '2016年頃、ロサンゼルスで同じように貧しく孤独だったLil Peepと出会い、すぐに親友となって狭いアパートで共同生活を送る。「GothBoiClique」の中心コンビとして発表した『Castles』『Castles II』の『White Wine』や『Witchblades』は、エモ・ラップというジャンルを象徴するアンセムとなった。',
        ],
      },
      {
        stage: '03 / 喪失と再生',
        title: '親友を失った苦しみと、心臓発作を乗り越えて',
        paragraphs: [
          '2017年11月、些細なすれ違いから距離を置いていた矢先に親友Peepが急逝。「もっと話をしていればよかった」という激しい後悔と、「Peepのおかげで有名になっただけ」という周囲の心ない言葉に追い詰められ、2018年には過度のストレスと不摂生から心臓発作で倒れるほど心身を崩した。',
          'それでも病室から生還した彼は、再びギターの響きに立ち返り、2019年に親友への想いと一人の覚悟を込めたアルバム『Anarchy』を完成させ、現在もカルト的な支持を集め続けている。',
        ],
      },
    ],
    musicParagraphs: [
      'Lil Tracyの音楽は「ジャンルを混ぜるセンスの塊」だ。Peepと組んでいた頃は、切ないロックのギターの上で甘いメロディを歌うことで、ダークなPeepの声と最高のコントラストを作った。',
      'またLil Nas Xの『Old Town Road』が大流行する何年も前から、カウボーイの衣装を着てカントリー・ギターとトラップを融合させた曲（『Like a Farmer』）を作っていた先見の明でも知られている。甘さと毒気、そして抜けない哀愁が同居する歌声が最大の魅力だ。',
    ],
    musicPoints: [
      'Lil Peepとのコンビでエモ・ラップのクラシックを何曲も生み出した功労者',
      '甘くて少し鼻にかかった、耳に残りやすいエモーショナルな歌声',
      'カントリー音楽とトラップを誰よりも早く融合させた実験精神',
      '親友を亡くした後の孤独と怒りをストレートに歌うリアルな姿勢',
    ],
    essentialTracks: [
      {
        number: '01',
        title: 'White Wine (with Lil Peep)',
        album: 'Castles',
        year: 2016,
        note: 'Peepとの伝説のコラボシリーズ第1弾。切ないギターの上で二人の相性が完璧に噛み合った1曲。',
        lyricMeaning: '安いワインを飲みながら、夢だけを追いかけていたロサンゼルスの貧しくも輝いていた夜を歌っている。',
        lyricQuote: {
          en: 'Watch me whip it, watch me whip it, white wine.',
          ja: '安い白ワインを片手に、俺たちがどうやってこの夜を駆け抜けるか見ていてくれ。',
        },
      },
      {
        number: '02',
        title: 'Beautiful Nightmare',
        album: 'Anarchy',
        year: 2019,
        note: '力強いエレキギターと切ないサビが胸を締め付ける、ソロとしての最高傑作。',
        lyricMeaning: '「君は美しい悪夢だ」と、忘れられない愛と心の傷をエモ・ロックさながらの熱量で歌い上げている。',
        lyricQuote: {
          en: 'You’re a beautiful nightmare, I can’t wake up.',
          ja: '君は美しすぎる悪夢なんだ。苦しいのに、どうしても目が覚めないんだよ。',
        },
      },
      {
        number: '03',
        title: 'Pictures',
        album: 'Designer Talk',
        year: 2018,
        note: '浮遊感のあるシンセとキャッチーなメロディが心地よい人気曲。',
        lyricMeaning: 'SNSや写真の中の華やかな姿とは違う、現実の寂しさや恋愛の難しさを軽やかに歌っている。',
        lyricQuote: {
          en: 'Why you always taking pictures when I’m looking down?',
          ja: '俺が下を向いて落ち込んでいる時ばかり、どうして写真を撮ろうとするんだい？',
        },
      },
      {
        number: '04',
        title: 'Like a Farmer',
        album: 'Single',
        year: 2018,
        note: 'アコースティックギターとバンジョー風の音にトラップを乗せた、早すぎたカントリー・ラップの名曲。',
        lyricMeaning: 'ユーモアたっぷりに田舎のカウボーイを気取りながら、誰にも真似できない自由な発想を楽しんでいる。',
        lyricQuote: {
          en: 'Yeehaw, I got horses in my car like a farmer.',
          ja: 'カウボーイみたいに馬力全開で、誰にも真似できないやり方で走り抜けるぜ。',
        },
      },
    ],
  },
];

export const CREW_NETWORKS: CrewNetwork[] = [
  {
    id: 'members-only',
    name: 'Members Only & Florida',
    origin: 'フロリダ州',
    era: '2014 – 2018',
    summary:
      '少年院で出会ったXXXTENTACIONとSki Maskが自宅録音から始めたクルー。オハイオから合流したTrippie Reddと共に、音割れラップと感情むき出しの表現を世界へ広げた。',
    flowSteps: '少年院での出会い → Members Only結成 → 親友との連携と喪失',
    memberIds: ['xxxtentacion', 'ski-mask', 'trippie-redd'],
  },
  {
    id: 'gbc-teamsesh',
    name: 'TeamSESH → GothBoiClique',
    origin: 'ミシガン / LA',
    era: '2012 – 2017',
    summary:
      'Bonesが作った「自宅録音・無料配信・モノクロ美学」を受け継ぎ、ロサンゼルスで共同生活を送ったLil PeepとLil Tracyがロックのギターを混ぜてエモ・ラップを完成させた。',
    flowSteps: 'Bones (DIYの原点) → Lil Peep ＆ Lil Tracy (エモ融合)',
    memberIds: ['bones', 'lil-peep', 'lil-tracy'],
  },
  {
    id: 'g59-underground',
    name: 'G*59 & Dark Underground',
    origin: 'ニューオーリンズ',
    era: '2014 – 現在',
    summary:
      '$uicideboy$はBonesと共鳴しながら、90年代メンフィスの不気味な音と鬱・依存症のリアルを武器に、大手レーベルへ一切頼らない完全インディーの巨大勢力を築いた。',
    flowSteps: 'メンフィスの暗い音像 ＋ パンク精神 → 完全独立での成功',
    memberIds: ['suicideboys', 'bones', 'xxxtentacion'],
  },
  {
    id: 'melodic-rage',
    name: 'Melodic Trap → Rage',
    origin: 'シカゴ / フィラデルフィア / アトランタ / ヒューストン',
    era: '2015 – 現在',
    summary:
      'Travis Scottの重厚な世界観とLil Uzi Vertの切ないエモ・トラップが、Juice WRLDの即興メロディやPlayboi Cartiの狂騒的なRageサウンドへと連鎖し、現在の主流を作った。',
    flowSteps: 'Travis Scott → Lil Uzi Vert ↔ Playboi Carti / Juice WRLD',
    memberIds: ['travis-scott', 'lil-uzi-vert', 'juice-wrld', 'playboi-carti'],
  },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: 2010,
    artistId: 'mac-miller',
    artistName: 'Mac Miller',
    work: 'K.I.D.S.',
    summary: 'インディーの立場からネット発で10代の共感を集め、新時代の幕が開く。',
  },
  {
    year: 2014,
    artistId: 'bones',
    artistName: 'Bones',
    work: 'Garbage',
    summary: '大手と契約せず自宅から無料配信を続け、後のLo-Fi・ダーク系ラップの原型を作る。',
  },
  {
    year: 2015,
    artistId: 'travis-scott',
    artistName: 'Travis Scott',
    work: 'Rodeo',
    summary: 'ダークで映画的なトラップ・サウンドを確立し、アルバムのスケールを広げる。',
  },
  {
    year: 2015,
    artistId: 'suicideboys',
    artistName: '$uicideboy$',
    work: 'Now the Moon’s Rising',
    summary: 'ニューオーリンズ発の暗く激しい地下サウンドが、口コミだけで世界へ広がり始める。',
  },
  {
    year: 2015,
    artistId: 'xxxtentacion',
    artistName: 'XXXTENTACION',
    work: 'Look at Me!',
    summary: '音割れした過激なSoundCloudラップがフロリダから爆発し、若者の熱狂を生む。',
  },
  {
    year: 2016,
    artistId: 'lil-peep',
    artistName: 'Lil Peep & Lil Tracy',
    work: 'Crybaby / Castles',
    summary: 'ロックのギターとラップが融合し、「エモ・ラップ」がひとつのジャンルとして定着。',
  },
  {
    year: 2017,
    artistId: 'lil-uzi-vert',
    artistName: 'Lil Uzi Vert',
    work: 'XO TOUR Llif3',
    summary: '「友達はみんな死んだ」と歌う失恋エモ・トラップが世界中で社会現象になる。',
  },
  {
    year: 2017,
    artistId: 'xxxtentacion',
    artistName: 'XXXTENTACION',
    work: '17 / Lil Peep急逝',
    summary: '鬱や悲しみを短く生々しく歌った『17』が大ヒット。同年11月にLil Peepが21歳で急逝。',
  },
  {
    year: 2018,
    artistId: 'juice-wrld',
    artistName: 'Juice WRLD / Mac Miller',
    work: 'Goodbye & Good Riddance / Swimming',
    summary: '『Lucid Dreams』の大ヒットと『Swimming』の到達。同年6月にX、9月にMacが急逝。',
  },
  {
    year: 2019,
    artistId: 'lil-tracy',
    artistName: 'Lil Tracy / Juice WRLD急逝',
    work: 'Anarchy',
    summary: '親友を失った痛みを描いた名盤が誕生。同年12月、Juice WRLDが21歳で急逝。',
  },
  {
    year: 2020,
    artistId: 'playboi-carti',
    artistName: 'Playboi Carti',
    work: 'Whole Lotta Red',
    summary: '激しく歪んだシンセとパンク的な叫びが「Rage」という巨大トレンドを生む。',
  },
  {
    year: 2023,
    artistId: 'travis-scott',
    artistName: 'Travis Scott & Playboi Carti',
    work: 'UTOPIA (FE!N)',
    summary: '重厚な音響建築とRage以降の狂騒が融合し、巨大なスタジアムを揺らす新時代へ。',
  },
];
