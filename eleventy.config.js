// Eleventy の設定。src/ の中身から _site/ にサイトを組み立てる。
export default function (eleventyConfig) {
  // そのままコピーするもの(加工しない)
  eleventyConfig.addPassthroughCopy("src/style.css");
  eleventyConfig.addPassthroughCopy("src/CNAME");
  // 作品ページ本体(動く図)は手書きの HTML のまま置く
  eleventyConfig.addPassthroughCopy("src/works/cube-tetrahedra");
  eleventyConfig.addPassthroughCopy("src/works/fourier-wombat");
  eleventyConfig.addPassthroughCopy("src/works/wombat-clock");
  eleventyConfig.addPassthroughCopy("src/works/stacked-fourths");
  eleventyConfig.addPassthroughCopy("src/works/endless-fourths");
  eleventyConfig.addPassthroughCopy("src/works/negative-harmony");

  // 日付を 2026.12.05 の形にする
  eleventyConfig.addFilter("ymd", (d) => {
    const date = new Date(d);
    const p = (n) => String(n).padStart(2, "0");
    return `${date.getUTCFullYear()}.${p(date.getUTCMonth() + 1)}.${p(date.getUTCDate())}`;
  });

  return {
    dir: { input: "src", output: "_site" },
    // .html はテンプレートとして読まない(作品ページを書き換えないため)
    templateFormats: ["md", "njk"],
    // ブログ本文に {{ }} が出てきても壊れないよう、Markdown はテンプレート処理しない
    markdownTemplateEngine: false,
  };
}
