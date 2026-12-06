---
title: "Inline Lists and List Item Separators"
date: 2024-12-27
lastUpdated: 2026-11-30
eleventyNavigation:
    excerpt: "How to display a list horizontally using HTML and CSS"
---
{% css %}
    .box .inline-list-demo {
        display: flex;
        flex-wrap: wrap;
        list-style-type: none;
        padding-left: 0;
        justify-content: center;
    }
    .box .inline-list-demo li + li::before {content: "|"; margin: auto 0.5em;}
    .box .fake-breadcrumbs li:first-of-type::before {content: "📁"; margin-right: 0.5em;}
    .box .fake-breadcrumbs li:last-of-type:before {content: "\203A\00a0📂"; margin-right: 0.5em;}
    .box .fake-breadcrumbs li + li::before {content: "\203A\00a0📁"; margin-right: 0.5em;}
{% endcss %}

Inline/horizontal lists are especially useful for making simple, responsive navigation menus. Typically, list items in HTML are shown on their own separate line and preceded with a bullet, but using CSS, we can change it so that the list looks however we'd like!

## Basic Demo

<div class="box">
    <ul class="inline-list-demo">
        <li>list item 1</li>
        <li>list item 2</li>
        <li>list item 3</li>
        <li>list item 4</li>
        <li>list item 5</li>
    </ul>
</div>

### HTML</h3>

{% highlight "html" %}
<ul class="inline-list">
    <li>list item 1</li>
    <li>list item 2</li>
    <li>list item 3</li>
    <li>list item 4</li>
    <li>list item 5</li>
</ul>
{% endhighlight %}

### CSS

{% highlight "css" %}
ul.inline-list {
    display: flex;
    flex-wrap: wrap;
    list-style-type: none;
    padding-left: 0;
    justify-content: center;
}

ul.inline-list li + li::before {
    content: "|";
    margin: auto 0.5em;
}
{% endhighlight %}

For the list:

- `display: flex;` makes it so that all of the items in the list can "flex" to fill unused space.
- `flex-wrap: wrap;` makes it so that list items to go to the next line if the space provided isn't wide enough.
- `list-style-type: none;` removes the bullets before each item.
- `padding-left: 0;` removes the default list indentation styling.
- `justify-content: center;` is optional. It aligns our list to the center of the parent element.
- For the list items themselves we have `content: "|";`, 

For the list items:

- `li + li::before` selects all list items that come immediately after another list item.
- `content: "|";` is the decoration that goes in-between list items. This demo uses a pipe, but the decoration itself can be almost anything; a unicode character, an emoji, even an image! 
    - For images, just use `content: url("file/path/to/image.png");`, similarly to how you set up a background image.
- `margin: auto 0.5em;` is optional, extra spacing so it looks nicer.

## Combining It with Pseudo-Classes

If you know what you're doing, you can make a basic list look pretty advanced. Using [CSS pseudo-classes](https://www.w3schools.com/cssref/css_ref_pseudo_classes.php), we can select different list items and style them specifically.

Below is a breadcrumbs navigation menu that I styled to look like a computer file manager. If you look into the HTML, you'll see that it's the exact same structure as the other example. Everything is defined in the styling.

<div class="box">
    <ul class="inline-list-demo fake-breadcrumbs">
        <li>Home</li>
        <li>Blog</li>
        <li>Posts</li>
        <li>Post #1</li>
    </ul>
</div>

### HTML

{% highlight "html" %}
<ul class="breadcrumbs">
    <li>Home</li>
    <li>Blog</li>
    <li>Posts</li>
    <li>Post #1</li>
</ul>
{% endhighlight %}

### CSS

{% highlight "css" %}
ul.breadcrumbs {
    display: flex;
    flex-wrap: wrap;
    list-style-type: none;
    padding-left: 0;
    justify-content: center;
}

ul.breadcrumbs li + li::before {
    content: "\203A\00a0📁";
    margin: 0 0.5em;
}

ul.breadcrumbs li:first-of-type::before {
    content: "📁";
    margin-right: 0.5em;
}

ul.breadcrumbs li:last-of-type:before {
    content: "\203A\00a0📂";
}
{% endhighlight %}

- `ul.breadcrumbs` is our list. The styling is exactly the same as `ul.inline-list` from the previous section. It makes sure our list is displayed horizontally instead of vertically.
- `li + li::before` is one we've already used before. It selects all list items that come immediately after another list item. This is our "default" styling for most of our list items, since all but the first one come right after another.
- For the `content` I've used a mixed of [CSS entities](https://www.w3schools.com/cssref/css_entities.php) and regular emojis. `"\203A"` is the entity code for the separator we're using and `"\00a0"` is the code for a "no-break space". Sometimes, CSS struggles to render spaces from just typing with your space bar in `content` correctly, so I'd suggest using CSS entities in situations like these.
- `li:first-of-type` selects the first list item in the list. Since it's the first element, it doesn't follow another list item and isn't effected by the styling set at the beginning. We have to style it separately. I didn't want it to have the separator symbol, so I only gave it the closed file emoji.
- `li:last-of-type` selects the last list item in the list. Because it follows another list item, by default it'll inherit the styling we set at the beginning. We can still override that styling if we want to, though. To show that the current page is our "opened file", I put the opened file emoji before it.

There's a lot more you can do. I encourage you to just tinker around and see what comes out of it!