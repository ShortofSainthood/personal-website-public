import slugify from "slugify";
import { markdownLibrary } from "./markdown-it.js";

export default function(eleventyConfig) {

    // Shortcode: custom callouts
    eleventyConfig.addPairedShortcode("callout", function(content, type, label, lang) {
        content = markdownLibrary.render(content);
        let typeStr = "";
        if(type) {
            typeStr = type.toLowerCase();
        } else {
            typeStr = "note";
        }
        let langStr = "";
        if(lang) {
            langStr = lang;
        } else {
            langStr = "en";
        }
        let labelStr = "";
        let labelSlug = "";
        if(label) {
            labelStr = label.toLowerCase();
            labelSlug = slugify(labelStr);
        } else {
            labelStr = "";
            labelSlug = "";
        }

        let input = labelStr
        function slugify(input) {
            if (!input)
                return '';
            // make lower case and trim
            var slug = input.toLowerCase().trim();
            // remove accents from charaters
            slug = slug.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            // replace invalid chars with spaces
            slug = slug.replace(/[^a-z0-9\s-]/g, ' ').trim();
            // replace multiple spaces or hyphens with a single hyphen
            slug = slug.replace(/[\s-]+/g, '-');
            return slug;
        }

        if(label) {
        return `<div role="note" aria-labelledby="${labelSlug}" class="callout-frame ${typeStr}">\n` +
            '<div class="callout-icon"></div>\n' +
            `<div class="callout-text"> <span id="${labelSlug}" class="callout-label">${label}</span>${content} </div>\n` +
        '</div>'
        } else {
        return `<div role="note" class="callout-frame ${typeStr}">\n` +
            '<div class="callout-icon"></div>\n' +
            `<div class="callout-text"> ${content} </div>\n` +
        '</div>'
        }

})





        /*
        return `<div role="note" aria-labelledby="${label}" class="callout-frame ${typeStr}" lang="${langStr}">\n` +
            '<hr class="hidden">\n' +
            '<div class="callout-icon"></div>\n' +
            `<div class="callout-text"> <span id="${label}" class="callout-label">${label}</span><br>${content} </div>\n` +
            '<hr class="hidden">\n' +
        '</div>'*/



        // Shortcode: authors note
    eleventyConfig.addPairedShortcode("authorsnote", function(content, label) {
        content = markdownLibrary.render(content);
        let labelStr = "";
        let labelSlug = "";
        if(label) {
            labelStr = label.toLowerCase();
            labelSlug = slugify(labelStr);
        } else {
            labelStr = "";
            labelSlug = "";
        }

        let input = labelStr

        function slugify(input) {
            if (!input)
                return '';

            // make lower case and trim
            var slug = input.toLowerCase().trim();

            // remove accents from charaters
            slug = slug.normalize('NFD').replace(/[\u0300-\u036f]/g, '')

            // replace invalid chars with spaces
            slug = slug.replace(/[^a-z0-9\s-]/g, ' ').trim();

            // replace multiple spaces or hyphens with a single hyphen
            slug = slug.replace(/[\s-]+/g, '-');

            return slug;
        }

        if(label) {
        return `<aside aria-labelledby="${labelSlug}" class="authorsNote">\n` +
            `<h2 id="${labelSlug}">${label}</h2>\n` +
            `<p>${content}</p>\n` +
        `</aside>`
        } else {
        return `<aside class="authorsNote">\n` +
            `<h2>Author's Note</h2>\n` +
            `<p>${content}</p>\n` +
        `</aside>`
        }        
    })

}