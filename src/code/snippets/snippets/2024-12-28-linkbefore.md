---
title: "Link ::before Effects"
date: 2024-12-28
eleventyNavigation:
    excerpt: "Some fun little things you can do with links using <code>::before</code>."
---

{% css %}
    .box ul {
        list-style: none;
    }
    .box .demoone a::before {
        content: url("/code/snippets/graphics/heart-pixel.gif");
        margin-right: 0.5em;
        vertical-align: sub;
    }
    .box .demotwo a::before, .box .demothree a::before {
        content: url("/code/snippets/graphics/mascot1.gif");
        margin-right: 0.5em;
        vertical-align: middle;
    }
    .box .demotwo a:hover::before, .box .demotwo a:focus::before, .box .demothree li a:hover::before, .box .demothree li a:focus::before {
        content: url("/code/snippets/graphics/mascot1-animated.gif");
        margin-right: 0.5em;
    }
    .box .demothree li:nth-of-type(3n-1) a:before {
        content: url("/code/snippets/graphics/mascot2.gif");
    }
    .box .demothree li:nth-of-type(3n-1) a:hover::before, .box .demothree li:nth-of-type(3n-1) a:focus::before {
        content: url("/code/snippets/graphics/mascot2-animated.gif");
    }
    .box .demothree li:nth-of-type(3n) a:before {
        content: url("/code/snippets/graphics/mascot3.gif");
    }
    .box .demothree li:nth-of-type(3n) a:hover::before, .box .demothree li:nth-of-type(3n) a:focus::before {
        content: url("/code/snippets/graphics/mascot3-animated.gif");
    }
    .box .demofour a::before {
        content: url("/code/snippets/graphics/dr-heart.png");
        margin-right: 0.4em;
        visibility: hidden;
    }
    .box .demofour a:hover::before, .box .demofour a:focus::before {
        visibility: visible;
    }
{% endcss %}

{{ eleventyNavigation.excerpt | safe }}

## Base HTML

I'll be using this HTML structure for all of the examples on this page:

{% highlight "html" %}
<ul class="class-name">
    <li><a href="#!">Link #1</a></li>
    <li><a href="#!">Link #2</a></li>
    <li><a href="#!">Link #3</a></li>
</ul>
{% endhighlight %}

## Sprite Before Link { #before-link }

<div class="box">
    <ul class="demoone">
        <li><a href="#">Link #1</a></li>
        <li><a href="#">Link #2</a></li>
        <li><a href="#">Link #3</a></li>
    </ul>
</div>

{% highlight "css" %}
ul.class-name a::before {
    content: url("heart-pixel.gif");
    margin-right: 0.5em; /* Optional, extra spacing */
    vertical-align: sub; /* Vertically centers pixel */
}

ul.class-name {
    list-style: none; /* removes list bullets */
}
{% endhighlight %}

A pretty basic, but fun way to customize links. Best suited for links in simple lists or navigation menus, not in the main content.

## Animate Sprite on Hover { #animate-sprite }

### Single Sprite Type { #single-sprite }

<div class="box">
    <ul class="demotwo">
        <li><a href="#!">Link #1</a></li>
        <li><a href="#!">Link #2</a></li>
        <li><a href="#!">Link #3</a></li>
    </ul>
</div>

{% highlight "css" %}
ul.class-name a::before {
    content: url("mascot.gif"); /* default/still sprite */
    margin-right: 0.5em; /* Optional, extra spacing */
    vertical-align: middle; /* Vertically centers pixel */
}

ul.class-name a:hover::before,
ul.class-name a:focus::before {
    content: url("mascot-animated.gif"); /* animated sprite */
}

ul.class-name {
    list-style: none; /* removes list bullets */
}
{% endhighlight %}

I really like this one. It gives the impression that we've "paused" and "played" the GIF without any fancy scripting! All you have to do is save your regular animated GIF and a still frame from that GIF separately. Set the still one as your default sprite and the animated one for when the link is hovered over or focused on.

You can get the first frame of the GIF by using [Ezgif](https://ezgif.com/split), or any image editor that supports animation. I recommend saving the still image as a GIF. I noticed that saving it as a PNG made the colors a little off. If you want it to seamlessly transition, you'll want the colors to match.

<h3 id="multiple-sprites">Multiple Sprite Types</h3>
<div class="box">
    <ul class="demothree">
        <li><a href="#!">Link #1</a></li>
        <li><a href="#!">Link #2</a></li>
        <li><a href="#!">Link #3</a></li>
    </ul>
</div>

{% highlight "css" %}
ul.class-name li a::before {
    content: url("mascot1.gif"); /* First still sprite */
    margin-right: 0.5em; /* Optional, extra spacing */
}

ul.class-name li a:hover::before,
ul.class-name li a:focus::before {
    content: url("mascot1-animated.gif"); /* First animated sprite */
}

ul.class-name li:nth-of-type(3n-1) a::before {
    content: url("mascot2.gif"); /* Second still sprite */
}

ul.class-name li:nth-of-type(3n-1) a:hover::before,
ul.class-name li:nth-of-type(3n-1) a:focus::before {
    content: url("mascot2-animated.gif"); /* Second animated sprite */
}

ul.class-name li:nth-of-type(3n) a::before {
    content: url("mascot3.gif"); /* Third still sprite */
}

ul.class-name li:nth-of-type(3n) a:hover::before,
ul.class-name li:nth-of-type(3n-1) a:focus::before {
    content: url("mascot3-animated.gif"); /* Third animated sprite */
}

ul.class-name {
    list-style: none; /* removes list bullets */
}
{% endhighlight %}

Here's a little snippet I made for myself that uses multiple images before the links. I was originally going to use it for a project I'm working on, but I didn't like how it looked with the rest of the layout I designed. Still, I thought it was cute and some people might find it useful, so I'm sharing it with you guys now!

I used the `:nth-of-type` pseudo-class to select the second and third links and define them separately from the default link. Note that the second sprite *doesn't* use `:nth-of-type(2n)`. That would select every second link. Instead it uses `:nth-of-type(3n-1)`, which selects the link before every third link. This also creates a repeating pattern, so if I added more links it'd just repeat the pattern of the sprites before them indefinitely.

<h2 id="show-sprite">Show Sprite on Hover</h2>
<div class="box">
    <ul class="demofour">
        <li><a href="#">Link #1</a></li>
        <li><a href="#">Link #2</a></li>
        <li><a href="#">Link #3</a></li>
    </ul>
</div>

{% highlight "css" %}
nav ul a::before {
    content: url("heart.png");
    margin-right: 0.4em; /* Optional, extra spacing */
    visibility: hidden; /* Hides our sprite */
}

nav ul a:hover::before,
nav ul a:focus::before {
    visibility: visible; /* Shows our sprite */
}
{% endhighlight %}

Take note that the `visibility` property is different from the `display` property. `display: none;` treats the element as if it's been completely removed, removing all the space that element takes up. `visibility: hidden;` just makes the element invisible. Our sprite still takes up space, it just isn't shown. This is done to avoid the text shifting around, which can be very annoying.