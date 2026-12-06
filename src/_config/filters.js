
export default function(eleventyConfig) {

    eleventyConfig.addFilter('computeYears', function (items) {
	    return items.map(item => Object.assign({ year: new Date(item.date).getFullYear() }, item));
	});

	eleventyConfig.addFilter('niceDateShort', niceDateShort);
	
	function niceDateShort(input) {
		if (input.length == 4) {
			return `${new Date(input+"T15:14:14.578Z").toLocaleString("en-US", {
				year: "numeric"
			})}`;
		} else if (input.length == 5) {
			return `${new Date(input).toLocaleString("en-US", {
				month: "short",
				day: "numeric",
			})}`;
		} else if (input.length == 7) {
			return `${new Date(input+"T15:14:14.578Z").toLocaleString("en-US", {
				year: "numeric",
				month: "short",
			})}`;
		} else {
			return `${new Date(input+"T15:14:14.578Z").toLocaleString("en-US", {
				year: "numeric",
				month: "short",
				day: "numeric",
			})}`;
		}
	};

	eleventyConfig.addFilter('niceDateShort2D', niceDateShort2D);

	function niceDateShort2D(input) {
		if (input.length == 4) {
			return `${new Date(input+"T15:14:14.578Z").toLocaleString("en-US", {
				year: "numeric"
			})}`;
		} else if (input.length == 5) {
			return `${new Date(input).toLocaleString("en-US", {
				month: "short",
				day: "2-digit",
			})}`;
		} else if (input.length == 7) {
			return `${new Date(input+"T15:14:14.578Z").toLocaleString("en-US", {
				year: "numeric",
				month: "short",
			})}`;
		} else {
			return `${new Date(input+"T15:14:14.578Z").toLocaleString("en-US", {
				year: "numeric",
				month: "short",
				day: "2-digit",
			})}`;
		}
	};



	eleventyConfig.addFilter('is_string', function(obj) {
		return typeof obj == 'string';
	});

	eleventyConfig.addFilter('is_array', function(obj) {
		return typeof obj == 'array';
	});
		

	eleventyConfig.addFilter("excerpt", (post) => {
		const content = post.replace(/(<([^>]+)>)/gi, "");
		return content.substr(0, content.lastIndexOf(" ", 250)) + "..."; // originally 200
	});


  eleventyConfig.addCollection("tagList", function(collection) {
    let tagSet = new Set();
    collection.getFilteredByGlob("src/blog/posts/**/*.md").forEach(item => {
      (item.data.categories || []).forEach(tag => {
        const normalizedTag = tag //.toLowerCase().replace(/\s+/g, "-");
        tagSet.add(normalizedTag);
      });
    });
    return Array.from(tagSet).filter(tag =>
      ["all", "nav", "post", "posts"].indexOf(tag) === -1
    ).sort();
  });

  // --- Tag filters ---
  eleventyConfig.addFilter("filterTagList", function filterTagList(tags) {
    return (tags || []).filter(tag => ["all", "nav", "post", "posts"].indexOf(tag) === -1);
  });

  eleventyConfig.addFilter("groupTagsByLetter", function(tags) {
    	const grouped = {};
		tags.forEach(tag => {
			const firstLetter = tag.charAt(0).toUpperCase();
			if (!grouped[firstLetter]) {
				grouped[firstLetter] = [];
			};
			grouped[firstLetter].push(tag);
			});
			const result = [];
			for (const [letter, tagList] of Object.entries(grouped)) {
			result.push({ letter: letter, tags: tagList.sort() });
			};
			return result.sort((a, b) => a.letter.localeCompare(b.letter));
		});

  eleventyConfig.addFilter("filterByTag", function(collection, tag) {
    if (!tag) return collection;
    const normalizedSearchTag = tag.toLowerCase().replace(/-/g, " ");
    return collection.filter(item => {
      return (item.data.categories || []).some(t => {
        const normalizedTag = t.toLowerCase().replace(/^"|"$/g, "");
        return normalizedTag === normalizedSearchTag;
      });
    });
  });
  
};