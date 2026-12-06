---
title: "Using Images as Dividers"
date: 2024-12-26
lastUpdated: 2026-11-30
eleventyNavigation:
    excerpt: "How to use an image as a divider using semantic HTML and CSS"
---

{% css %}
    .rainbow-divider {
        background-image: url("/code/snippets/graphics/rainbow-divider.png") !important;
        height: 45px;
        background-size: contain;
        background-repeat: no-repeat;
        background-position: center;
        border: none;
        margin: 0;
    }
    .rainbow-divider::after {content: none;}
    .star-divider {
        background-image: url("/assets/graphics/star-divider.png") !important;
        height: 19px;
        background-size: contain;
        background-repeat: repeat-x;
        border: none;
        margin: 0;
    }
    .star-divider::after {content: none;}
{% endcss %}

Most people just use the `<img>` tag when they want to use an image as a divider, but this method I'm going to show you follows semantic HTML and is easier to edit if you want to change it later. Basically, you just use `<hr>` and then use CSS to set its background to your image of choice.

## Basic Graphics

<div class="box">
    <hr class="rainbow-divider">
</div>

{% highlight "css" %}
hr {
    background-image: url("file/path/to/img.png");
    height: 45px; /* Change this to match the height of your image! */
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    border: none;
}
{% endhighlight %}

This is my recommended styling for basic divider graphics.

- Change `background-image` to the file path to your image.
- Set `height` to the same height as the original image, this keeps the image from being cropped or stretched.
- `background-size: contain;` makes sure that the image doesn't get cropped. The image will be contained to the area of the `<hr>` element, but not exceed it.
- `background-repeat: no-repeat;` keeps the image from repeating.
- `background-position: center;` centers the image.
- `border: none;` removes the default `<hr>` styling.

## Repeating Patterns

<div class="flexcontainer">
    <div class="box full">
        <p>Original image:</p>
        <img src="/assets/graphics/star-divider.png" alt="rainbow star divider">
    </div>
    <div class="box full">
        <p>As a repeating <code>&lt;hr&gt;</code>:</p>
        <hr class="star-divider">
    </div>
</div>

{% highlight "css" %}
hr {
    background-image: url("star-divider.png");
    height: 19px; /* Change this to match the height of your image! */
    background-size: contain;
    background-repeat: repeat-x;
    border: none;
}
{% endhighlight %}

This is a cool little advantage to using background images over HTML images. The code is the same as the first one, except `background-repeat` is now set to `repeat-x`, which will cause the image to repeat infinitely on the x-axis (left and right, not up and down).

It's also responsive to screen size. Change your window size or turn your device sideways, you'll see that the graphic adjusts itself without changing the actual width/height or pushing around other elements on the page.