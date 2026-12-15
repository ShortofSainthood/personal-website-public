

/*


export default (function () {
  return new Date().getFullYear();
})();
*/

export default {
	/* Some cool stuff! */
	eleventyComputed: {
		newDate: function (data) {
			return new Date(data.dateCreated);
		},
		functionalDate: function (data) {
			return new Date(data.date);
		}
	}
}
/* "permalink": "/blog/posts/{{ date.toString().substring(0,10) }}-{{ page.fileSlug | slugify }}/index.html", */