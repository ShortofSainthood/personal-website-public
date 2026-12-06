import markdownIt from "markdown-it";
import markdownItAbbr from "markdown-it-abbr";
import markdownItAnchor from "markdown-it-anchor";
import markdownItAttribution from "markdown-it-attribution";
import markdownItAttrs from "markdown-it-attrs";
import markdownItBracketedSpans from 'markdown-it-bracketed-spans';
import markdownItDefList from "markdown-it-deflist";
import markdownItFootnote from "markdown-it-footnote";
import markdownItMark from "markdown-it-mark";
import slugify from "slugify";

export let markdownLibrary;

export default function(eleventyConfig) {

	// https://leilukin.com/articles/accessible-footnotes/
	// Configure markdown-it-anchor plugins
	eleventyConfig.setLibrary('md', markdownIt().use(markdownItAnchor))
	const linkAfterHeader = markdownItAnchor.permalink.linkAfterHeader({
		class: "heading-anchor",
		assistiveText: title => `Permalink to section '${title}'`,
		visuallyHiddenClass: 'visually-hidden',
	});
	const markdownItAnchorOptions = {
		level: [2, 3, 4, 5],
		slugify: (str) =>
			slugify(str, {
				lower: true,
				strict: true,
				remove: /["]/g,
			}),
		tabIndex: false
	};

	/* Markdown Overrides */
	markdownLibrary = markdownIt({
		html: true,
		linkify: false,
		typographer: true,
		breaks: true,
	})
		.set({ fuzzyLink: false })
		.use(markdownItAbbr)
		.use(markdownItAnchor, markdownItAnchorOptions)
		.use(markdownItAttribution, {
			marker: '--',
			removeMarker: false,
		})
		.use(markdownItAttrs)
		.use(markdownItBracketedSpans)
		.use(markdownItDefList)
		.use(markdownItFootnote)
		.use(markdownItMark)

	// Configure markdown-it-footnote
	markdownLibrary.renderer.rules.footnote_block_open = () => (
		'<section class="footnotes" aria-labelledby="footnotes">\n' +
		`<h2 id="footnotes">Footnotes</h2>\n` +
		'<ol class="footnotes-list">\n'
	);

	markdownLibrary.renderer.rules.footnote_anchor = (tokens, idx, options, env, slf) => {
		let id = slf.rules.footnote_anchor_name(tokens, idx, options, env, slf);
		if (tokens[idx].meta.subId > 0) id += `:${tokens[idx].meta.subId}`;
		/* ↩ with escape code to prevent display as Apple Emoji on iOS */
		return `
			<p class="footnote-item__back">
				<a href="#fnref${id}" class="footnote-backref">
					<span aria-hidden="true">\u21a9\uFE0E</span>
					Back to reference ${id}
				</a>
			</p>
		`;
	};

	const renderRules = {
		footnote_caption: ['[', '[Note ']
	};
	Object.keys(renderRules).map(rule => {
		let defaultRender = markdownLibrary.renderer.rules[rule];
		markdownLibrary.renderer.rules[rule] = (tokens, idx, options, env, self) => {
			return defaultRender(tokens, idx, options, env, self).replace(...renderRules[rule]);
		}
	});

	/* This is the part that tells 11ty to swap to our custom config */
	eleventyConfig.setLibrary("md", markdownLibrary);

}
