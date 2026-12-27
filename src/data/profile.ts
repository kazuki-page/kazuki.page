/*
 * サイトに載せる内容はすべてこのファイルに集める。
 * 見た目を変えずに中身だけ直したいときは、ここだけ触れば済む。
 *
 * 直したら末尾の updatedAt も直すこと。
 */

/** ファーストビュー。X から来た人が最初の数秒で見るところ */
export const intro = {
  name: 'kazuki.page',
  reading: 'かずき ぺーじ',

  /*
   * 一行紹介。
   */
  tagline: 'まだ何者でもない、ような気がしつつもいろいろと。',
  taglineSub: 'ブログ、イラスト、動画など。',

  /*
   * アイコン画像。
   */
  /* 先頭のスラッシュは必須。相対パスだと下層ページを足したときに壊れる */
  avatar: '/icon.svg',
};

/*
 * いま取り組んでいること。
 */
export const now: { text: string; note?: string }[] = [
  { text: 'ブログを書き続けている', note: '4年目、約300記事' },
];

/*
 * ブログ。ビルド時に RSS から入る。
 *
 * limit を 2 から 3 に増やしてあるが、効いているのは maxRoutine のほう。
 * 素直に新しい順で取ると Weekly を 2 本書いた直後に一覧が週報で埋まり、
 * 「週報しか書いていない人」に見える。定期もの（RSS の diary カテゴリ、
 * Weekly と Monthly が該当）を 1 件までにすると、読書録や雑記が残って
 * 書いている幅がそのまま出る。
 */
export const blog = {
  url: 'https://blog.kazuki.page/',
  limit: 3,
  maxRoutine: 1,
};

/*
 * そのほかの活動。
 *
 * この 2 つは「やっている」ことが伝わればよく、中身は現地で見てもらう。
 */
export const otherLinks: { label: string; url: string; note: string }[] = [
  { label: 'YouTube', url: 'https://www.youtube.com/@kazuki-page', note: 'ゲーム実況など' },
  { label: 'pixiv', url: 'https://www.pixiv.net/users/92910523', note: 'イラスト' },
];

/*
 * これまで。
 */
export const history: { year: string; text: string }[] = [
  { year: '2022', text: 'ブログを書き始める' },
  { year: '2023', text: '基本情報技術者試験 合格' },
  { year: '2026', text: 'ブログを WordPress から Astro へ移行' },
];

/*
 * ファーストビューと末尾に置く、このサイトの本命の導線。
 *
 * かつては「リンク」セクションで媒体を一覧していたが、「つくっているもの」が
 * 媒体ごとの見出しを持つようになった時点で中身がそのまま重複したので畳んだ。
 * 各媒体へは「つくっているもの」の見出しから行ける。
 */
export const primaryLink = {
  label: 'X (@kazuki=page)',
  url: 'https://x.com/kazuki_page',
  description: '活動報告、つぶやきなど。だいたいはここで観測可能。',
};

export const contact = {
  text: 'ご連絡は X のダイレクトメッセージへ。',
  marshmallow: {
    text: '匿名のご意見、ご感想などございましたらマシュマロへ',
    label: 'マシュマロ',
    url: 'https://marshmallow-qa.com/j83s02kopqxc01d?t=9uoHCz&utm_medium=url_text&utm_source=promotion',
  },
};

/*
 * 最終更新日。
 * 「生きているサイト」であることを示す記号として置いている。
 * 内容を直したらここも直すこと。
 */
export const updatedAt = '2026-12-27';
