export default function(eleventyConfig) {
    eleventyConfig.addPassthroughCopy("./src/assets");
	eleventyConfig.addPassthroughCopy("./src/code/snippets/graphics")
	eleventyConfig.addPassthroughCopy("./src/.htaccess");
	eleventyConfig.addPassthroughCopy("./src/feed.xml");
	eleventyConfig.addPassthroughCopy("./src/rss.xml");
	eleventyConfig.addWatchTarget("src/blog/posts/**/*.{svg,webp,png,jpg,jpeg,gif}");
	eleventyConfig.addPassthroughCopy("src/code/snippets/graphics/");
	eleventyConfig.setServerPassthroughCopyBehavior("copy");
}

