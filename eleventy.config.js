// Eleventy の設定。src/ の中身から _site/ にサイトを組み立てる。
export default function (eleventyConfig) {
  // そのままコピーするもの(加工しない)
  eleventyConfig.addPassthroughCopy("src/style.css");
  eleventyConfig.addPassthroughCopy("src/CNAME");
  // 作品ページは、文章が src/works/pages/*.md、図とプログラムが src/_includes/works/*.njk。
  // ウォンバットの線のデータだけは、2つの作品(フーリエ・ウォンバットとウォンバット時計)が読みこむのでそのままコピー
  eleventyConfig.addPassthroughCopy("src/works/fourier-wombat/wombat.js");

  // 日付を 2026.12.05 の形にする
  eleventyConfig.addFilter("ymd", (d) => {
    const date = new Date(d);
    const p = (n) => String(n).padStart(2, "0");
    return `${date.getUTCFullYear()}.${p(date.getUTCMonth() + 1)}.${p(date.getUTCDate())}`;
  });

  return {
    dir: { input: "src", output: "_site" },
    templateFormats: ["md", "njk"],
    // ブログ本文に {{ }} が出てきても壊れないよう、Markdown はテンプレート処理しない
    markdownTemplateEngine: false,
  };
}
