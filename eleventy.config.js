// Plugins
import { rssPlugin } from "@11ty/eleventy-plugin-rss";
import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight"
import eleventyNavigationPlugin from "@11ty/eleventy-navigation"
import { InputPathToUrlTransformPlugin } from "@11ty/eleventy";
//import { HtmlBasePlugin } from "@11ty/eleventy"; // ?????
import pluginTOC from "eleventy-plugin-nesting-toc"
// import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import blogTools from "eleventy-plugin-blog-tools"
import embedEverything from "eleventy-plugin-embed-everything"
import eleventyLucideicons from "@grimlink/eleventy-plugin-lucide-icons"
import pluginDate from "eleventy-plugin-date"

// Custom Configurations
import markdownItConfig from "./src/_config/markdown-it.js";
import filesConfig from "./src/_config/files.js";
import filtersConfig from "./src/_config/filters.js";
import shortCodesConfig from "./src/_config/shortcodes.js";
import tagsConfig from "./src/_config/tags.js";

export default function(eleventyConfig) {
	// ----- Quiet Mode
	eleventyConfig.setQuietMode(true);
	// ----- Bundles
	eleventyConfig.addBundle("css");
	// ----- Custom Configurations
	eleventyConfig.addPlugin(markdownItConfig);
	eleventyConfig.addPlugin(filesConfig);
	eleventyConfig.addPlugin(filtersConfig);
	eleventyConfig.addPlugin(shortCodesConfig);
	eleventyConfig.addPlugin(tagsConfig);
	// ----- Plugins
	eleventyConfig.addPlugin(rssPlugin);
	eleventyConfig.addPlugin(syntaxHighlight);
	eleventyConfig.addPlugin(eleventyNavigationPlugin);
	eleventyConfig.addPlugin(InputPathToUrlTransformPlugin);
	// eleventyConfig.addPlugin(HtmlBasePlugin);
	eleventyConfig.addPlugin(pluginTOC, {
		tags: ['h2', 'h3', 'h4', 'h5', 'h6'], // Which heading tags are selected (headings must each have an ID attribute)
		ignoredElements: [],  // Elements to ignore when constructing the label for every header (useful for ignoring permalinks, must be selectors)
		wrapper: 'div',       // Element to put around the root `ol`
		wrapperClass: 'toc',  // Class for the element around the root `ol`
		headingText: '',      // Optional text to show in heading above the wrapper element
		headingTag: 'h2'      // Heading tag when showing heading above the wrapper element
	});
	/*eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
		// Output formats for each image.
		formats: ["avif", "webp", "auto"],
	 	widths: ["auto"],
		failOnError: false,
		htmlOptions: {
			imgAttributes: {
				// e.g. <img loading decoding> assigned on the HTML tag will override these values.
				loading: "lazy",
				decoding: "async",
			}
		},
		sharpOptions: {
			animated: true,
		},
	});*/
	eleventyConfig.addPlugin(blogTools);
	eleventyConfig.addPlugin(embedEverything, {
		add: ['bluesky', 'soundcloud']
	});
	eleventyConfig.addPlugin(eleventyLucideicons, {
		"class": "lucideicon",
		"alt": "",
		"aria-hidden": "true"
	});
	/*
	eleventyConfig.addPlugin(lucideIcons, {
		"class": "custom-class",
		"width": 24,
		"height": 24,
		"stroke": "currentColor",
		"stroke-width": 2
	});
	*/
	eleventyConfig.addPlugin(pluginDate, {
		// Specify custom date formats
		formats: {
		// Change the readableDate filter to use abbreviated months.
		readableDate: { year: 'numeric', month: 'short', day: '2-digit' },
		// Add a new filter to format a Date to just the month and year.
		readableMonth: { year: 'numeric', month: 'long' },
		// Add a new filter using formatting tokens.
		readableDateLong: { year: 'numeric', month: 'long', day: 'numeric' },
		timeZone: 'z',
		},
	});

	

	// Get blog posts that have been updated at some point
	eleventyConfig.addCollection("updatedPosts", function (collectionsApi) {
		return collectionsApi.getFilteredByTags("posts").filter(function (item) {
			// Side-step tags and do your own filtering
			return "lastUpdated" in item.data;
		});
	});
	
	

		





	// idk what this is called
    return {
	  dir: {
		input: "src",
		output: "_site",
		layouts: "_includes/layouts",
		data: "_data",
		includes: "_includes"
	  },
	  markdownTemplateEngine: "njk", 
	  htmlTemplateEngine: "njk"
	  };
}