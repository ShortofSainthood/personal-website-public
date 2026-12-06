---
title: "Focus Outlines on Image Links"
date: 2025-08-23
eleventyNavigation:
    excerpt: "How to make focus outlines work properly with image links."
---

[Focus indicators](https://webaim.org/techniques/keyboard/#focus) usually work fine when focusing on standard text links, but can sometimes look weird when focusing on links with images. By default, they select the area where the text would show up, not the area of the image. For smaller graphics, this can cause the outline to cover up important parts of the image. For larger ones, it might not be obvious what element is being focused on since the indicator is so small.


<figure class="center">
    <div class="flexcontainer">
        <img class="third" src="/code/snippets/graphics/outlinebad.png" alt="default focus outline improperly covering up an image">
        <img class="third" src="/code/snippets/graphics/outlinebetter.png" alt="default focus outline properly outlining an image">
        <img class="third" src="/code/snippets/graphics/outlinebest.png" alt="styled focus outline outlining an image">
    </div>
    <figcaption>
        <p>Various focused links with small images. First is the default behavior without styling, second uses slightly better styling, and third uses optimal styling.</p>
    </figcaption>
</figure>

## Basic Version

{% highlight "css" %}
*:focus-visible, a:focus-visible img {
    outline: auto;
}

a:has(img):focus-visible {
    outline: 0;
}
{% endhighlight %}

This snippet removes the outline from the link *only* if it has an image as a child element and then applies the outline to the image instead. `outline: auto;` will apply the browsers default outline style to the element. If you don't want to bother styling focus outlines, just use `auto`.

## Advanced Version

This is a slightly modified version of the CSS I use for my website:

{% highlight "css" %}
*:focus-visible, a:focus-visible img {
	outline: currentColor solid 0.2rem;
	border-radius: 5px;
	outline-offset: .2rem;
	z-index: 100;
	position: relative;
}

a:has(img):focus-visible {
	outline: 0;
}
{% endhighlight %}

This one's a little more complicated, so let's break it down:

- `outline` styling is mostly taken from <span lang="de">medienbaecker's</span> [beautiful focus outlines](https://medienbaecker.com/articles/focus-outlines). You can customize them similarly to how you would a border by defining the color, width, and border style.
- `border-radius` is just for aesthetic purposes.
- `outline-offset` defines how far the outline is from the element it's focusing on. Setting it helps make sure the outline doesn't cover up the element or hug it too tightly.
- `z-index` and `position` insure that elements are placed in front of all other elements when focused on. If you're playing around with other `position` values, make sure you have that defined *after* the focus styling, so that `position: relative;` is overwritten.