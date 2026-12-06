export default {
	/* Some cool stuff! */
	eleventyComputed: {
		year: function (data) {
			return new Date(data.date || data.page.date).getFullYear();
		},
		/* More cool stuff! */
		month: function (data) {
			return ("0" + (new Date(data.date || data.page.date).getMonth() + 1)).slice(-2);
		},
		/* More cool stuff! */
		day: function (data) {
			return ("0" + (new Date(data.date || data.page.date).getDate())).slice(-2);
		},
		/* More cool stuff! */
		ISODate: function (data) {
			return (new Date(data.date || data.page.date).toISOString()).substring(0,10);
		},
		functionalDate: function (data) {
			return data.date;
		}
	}
}