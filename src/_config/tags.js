export default function(eleventyConfig) {


	// Categories
	eleventyConfig.addCollection('categoryList', collection => {
		let catSet = {};
		collection.getAll().forEach(item => {
			if (!item.data.categories) return;
			item.data.categories.filter(
				cat => !['posts', 'all'].includes(cat)
			).forEach(
				cat => {
					if (!catSet[cat]) { catSet[cat] = []; }
					catSet[cat].push(item)
				}
			);
		});
		return catSet;
	});

	eleventyConfig.addCollection("tagNames", (collection) => {
    // Select all the posts you wan tthis to apply to.
    const posts = collection.getFilteredByGlob(["./src/blog/posts/*.md", "./src/blog/posts/**/*.md"]);
    //Get all the tag names
    const tags = posts.flatMap(post => post.data.categories);  
    // Get just the uniquie names
    const uniqueTags = [...new Set(tags)]; 

    // Array to hold the tag names and the number of posts for each
    let tagList = []

    // Loop through the unique tags and add the tag name and the number of posts to the array
    for (const uniqueTag of uniqueTags) {
      tagList.push({
        tagName: uniqueTag,
        // Count the number of posts for each tag
        tagCount: tags.filter( (tagName) => (tagName === uniqueTag) ).length,
         // could add url creation key here if you want
      })
    }

    // Sort the array by the number of posts 
    // swap a.tagCount - b.tagCount to b.tagCount - a.tagCount to sort descending.
    tagList.sort((a, b) => b.tagCount - a.tagCount);

    // Return the array
    return tagList

  })


}