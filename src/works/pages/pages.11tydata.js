// 作品ページの文章(このフォルダの .md)の共通設定。
// 例:endless-fourths.md → shibno.com/works/endless-fourths/
// 図とプログラムは src/_includes/works/<同じ名前>.njk にあって、work.njk がそれを呼び出す
export default {
  layout: "work.njk",
  eleventyComputed: {
    permalink: (data) => `/works/${data.page.fileSlug}/`,
  },
};
