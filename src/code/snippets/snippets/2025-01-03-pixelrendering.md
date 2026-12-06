---
title: "Rendering Pixel Art"
date: 2025-01-03
eleventyNavigation:
    excerpt: "Using the CSS image-rendering property to fix blurry pixel art."
---

{% css %}
    img.pixelated {
        image-rendering: crisp-edges;
        image-rendering: pixelated;
        image-rendering: -moz-crisp-edges;
    }
    .flexcontainer {
        flex-wrap: nowrap;
    }
    .flexcontainer img {
        width: 150%;
        height: auto;
    }
{% endcss %}

A super simple one, but one I still see some people struggle with. Modern browsers make pixel art look blurry when scaled up. We can use the CSS <a class="external" href="https://developer.mozilla.org/en-US/docs/Web/CSS/image-rendering">image-rendering property</a> to fix this.

<figure>
    <div class="flexcontainer">
        <div class="half">
            <img src="/code/snippets/graphics/pikachu.png" alt="a blurry classic Pikachu sprite">
        </div>
        <div class="half">
            <img class="pixelated" src="/code/snippets/graphics/pikachu.png" alt="a crisp, clear classic Pikachu sprite">
        </div>
    </div>
    <figcaption>
        <p>An image with no styling (left) vs one with <code>image-rendering: pixelated;</code> (right) </p>
    </figcaption>
</figure>

### HTML

{% highlight "html" %}
<img class="pixelated" src="image.png">
{% endhighlight %}

### CSS (Minimum Compatibility)

Works on all major and modern browsers

{% highlight "css" %}
img.pixelated {
    image-rendering: pixelated;
}
{% endhighlight %}

### CSS (Maximum Compatibility)

Works for older and more obscure browsers.

{% highlight "css" %}
img.pixelated {
    image-rendering: crisp-edges;
    image-rendering: pixelated;
    image-rendering: -moz-crisp-edges;
}
{% endhighlight %}