// このフォルダの記事(.md)すべてに共通する設定
export default {
  layout: "post.njk",
  tags: "post",
  section: "blog",
  eleventyComputed: {
    // URL はファイル名そのまま。例:2026-12-05-1530.md → /blog/2026-12-05-1530/
    // (日本語のタイトルを URL にすると読みにくくなるので、日付と時刻にしておく)
    // (Eleventy は名前の先頭の日付を勝手に削るので、元のファイル名 inputPath から作る)
    permalink: (data) => `/blog/${data.page.inputPath.split("/").pop().replace(/\.md$/, "")}/`,
  },
};
