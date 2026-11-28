(function () {
  // the folder this file was loaded from ("scripts/", or "scripts/min/" for the smaller copy): the project viewer is loaded from it later
  var SCRIPT_DIR = (document.currentScript && document.currentScript.src ? document.currentScript.src.replace(/[^\/]*$/, "") : "") || "scripts/";

  // Paste your secure form endpoint here.
  // Example: Formspree/Basin/Getform endpoint.
  // Do not put Gmail passwords, SMTP credentials, or private API keys in frontend code.
  // Formspree delivers to the address set up in the Formspree dashboard, so the recipient is never written in the page.
  const CONTACT_FORM_ENDPOINT = "https://formspree.io/f/mwlpdepp";
  var CONTACT_FORM_ENDPOINT_PLACEHOLDER = "REPLACE_WITH_YOUR_FORM_ENDPOINT";
  var CONTACT_FORM_ENDPOINT_ALT_PLACEHOLDER = "PASTE_YOUR_FORMSPREE_ENDPOINT_HERE";

  function initContactForm() {
    var form = document.querySelector("[data-contact-form]");
    var response = document.querySelector("[data-form-response]");
    var submitButton = form ? form.querySelector('[type="submit"]') : null;
    var fields = form ? {
      name: form.querySelector('[name="name"]'),
      email: form.querySelector('[name="email"]'),
      message: form.querySelector('[name="message"]')
    } : null;
    var expandingTextareas = Array.prototype.slice.call(document.querySelectorAll("[data-auto-expand]"));
    var isSubmittingContactForm = false;

    if (!form || !response || !submitButton || !fields || !fields.name || !fields.email || !fields.message) {
      return;
    }

    function showResponse(message) {
      response.textContent = message;
      response.classList.toggle("is-visible", Boolean(message));
    }

    /* an invalid field points screen readers at the message that explains it */
    if (!response.id) {
      response.id = "contact-form-response";
    }

    function clearField(field) {
      field.removeAttribute("aria-invalid");
      field.removeAttribute("aria-describedby");
    }

    function clearInvalidState() {
      Object.keys(fields).forEach(function (key) {
        clearField(fields[key]);
      });
    }

    function markInvalid(fieldNames) {
      fieldNames.forEach(function (fieldName) {
        fields[fieldName].setAttribute("aria-invalid", "true");
        fields[fieldName].setAttribute("aria-describedby", response.id);
      });
    }

    function emailIsValid(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function isEndpointConfigured() {
      return CONTACT_FORM_ENDPOINT &&
        CONTACT_FORM_ENDPOINT !== CONTACT_FORM_ENDPOINT_PLACEHOLDER &&
        CONTACT_FORM_ENDPOINT !== CONTACT_FORM_ENDPOINT_ALT_PLACEHOLDER;
    }

    function getTrimmedValues() {
      return {
        name: fields.name.value.trim(),
        email: fields.email.value.trim(),
        message: fields.message.value.trim()
      };
    }

    function validate(values) {
      var missing = [];

      if (!values.name) {
        missing.push("name");
      }

      if (!values.email) {
        missing.push("email");
      }

      if (!values.message) {
        missing.push("message");
      }

      if (missing.length > 1) {
        return {
          message: "please complete all fields before sending.",
          fields: missing
        };
      }

      if (missing.length === 1) {
        if (missing[0] === "name") {
          return {
            message: "please fill in your name.",
            fields: missing
          };
        }

        if (missing[0] === "email") {
          return {
            message: "please fill in your email.",
            fields: missing
          };
        }

        return {
          message: "please write a message.",
          fields: missing
        };
      }

      if (!emailIsValid(values.email)) {
        return {
          message: "please enter a valid email address.",
          fields: ["email"]
        };
      }

      return null;
    }

    function createContactFormData(values) {
      var subject = values.name + " has contacted you through your personal website";
      var body = "Name: " + values.name + "\nEmail: " + values.email + "\n\nMessage:\n" + values.message;
      var formData = new FormData();

      formData.append("name", values.name);
      formData.append("email", values.email);
      formData.append("message", values.message);
      formData.append("body", body);
      formData.append("_subject", subject);
      formData.append("subject", subject);
      formData.append("reply_to", values.email);
      formData.append("_replyto", values.email);
      formData.append("replyTo", values.email);

      return formData;
    }

    function formspreeErrorMessage(result) {
      if (!result) {
        return "";
      }

      if (result.errors && result.errors.length) {
        return result.errors.map(function (error) {
          return error.message;
        }).join(" ");
      }

      return result.error || result.message || "";
    }

    function userMessageForSubmitError(error) {
      var status = error && error.status;

      if (status === 429) {
        return "too many attempts. please wait and try again.";
      }

      if (status === 400 || status === 422) {
        return "please check the form details and try again.";
      }

      if (status === 403) {
        return "something went wrong. please try again later.";
      }

      if (status === 404) {
        return "something went wrong. please try again later.";
      }

      if (status >= 500) {
        return "form service is temporarily unavailable. please try again later.";
      }

      return "something went wrong. please try again.";
    }

    function submitContactForm(values) {
      var formData = createContactFormData(values);

      return fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json"
        }
      }).then(function (submitResponse) {
        return submitResponse.json().catch(function () {
          return null;
        }).then(function (result) {
          var error;
          var message;

          if (!submitResponse.ok) {
            console.error("Contact form submission failed", {
              status: submitResponse.status,
              statusText: submitResponse.statusText,
              result: result
            });

            message = formspreeErrorMessage(result);
            error = new Error(message || "Form submission failed with status " + submitResponse.status);
            error.status = submitResponse.status;
            error.statusText = submitResponse.statusText;
            error.result = result;
            throw error;
          }

          return result;
        });
      });
    }

    function expandTextarea(textarea) {
      textarea.style.height = "auto";
      textarea.style.height = textarea.scrollHeight + "px";
    }

    expandingTextareas.forEach(function (textarea) {
      expandTextarea(textarea);
      textarea.addEventListener("input", function () {
        expandTextarea(textarea);
      });
    });

    Object.keys(fields).forEach(function (key) {
      fields[key].addEventListener("input", function () {
        clearField(fields[key]);
      });
    });

    form.addEventListener("submit", function (event) {
      var values;
      var validation;

      event.preventDefault();

      if (isSubmittingContactForm) {
        return;
      }

      clearInvalidState();

      values = getTrimmedValues();
      validation = validate(values);

      if (validation) {
        markInvalid(validation.fields);
        showResponse(validation.message);
        fields[validation.fields[0]].focus();
        return;
      }

      fields.name.value = values.name;
      fields.email.value = values.email;
      fields.message.value = values.message;

      if (!isEndpointConfigured()) {
        console.warn("Contact form endpoint is missing. Add your secure form endpoint to CONTACT_FORM_ENDPOINT.");
        showResponse("the form isn't working just yet. please try again later.");
        return;
      }

      isSubmittingContactForm = true;
      submitButton.disabled = true;
      submitButton.textContent = "sending";
      showResponse("");

      submitContactForm(values).then(function () {
        form.reset();
        expandingTextareas.forEach(function (textarea) {
          expandTextarea(textarea);
        });
        showResponse("sent. i'll get back to you soon.");
      }).catch(function (error) {
        if (!error || !error.status) {
          console.error("Contact form submission failed", error);
        }

        showResponse(userMessageForSubmitError(error));
      }).finally(function () {
        isSubmittingContactForm = false;
        submitButton.disabled = false;
        submitButton.textContent = "go";
      });
    });
  }

  function initArchivePlaceholders() {
    var items = Array.prototype.slice.call(document.querySelectorAll(".archive-item"));
    var container = document.querySelector(".archive-bars");
    var activeItem = null;

    function setActive(item) {
      if (!container) {
        return;
      }

      if (activeItem && activeItem !== item) {
        activeItem.classList.remove("is-active");
      }

      activeItem = item;

      if (activeItem) {
        activeItem.classList.add("is-active");
        container.classList.add("has-active-archive-item");
      } else {
        container.classList.remove("has-active-archive-item");
      }
    }

    function clearActive(item) {
      if (activeItem !== item) {
        return;
      }

      item.classList.remove("is-active");
      activeItem = null;

      if (container) {
        container.classList.remove("has-active-archive-item");
      }
    }

    items.forEach(function (item) {
      item.addEventListener("click", function () {
        item.blur();
      });

      /* the row (li) is the hover zone: it includes half the space above and below the bar, so moving to the next bar never passes
         through a gap where neither is active. Only the part of the row under the bar counts (a short bar's row is wider than it). */
      var row = item.parentElement;

      function follow(event) {
        if (event.pointerType === "touch") {
          return;
        }

        if (event.clientX >= item.getBoundingClientRect().left) {
          if (activeItem !== item) {
            setActive(item);
          }
        } else {
          clearActive(item);
        }
      }

      row.addEventListener("pointerenter", follow);
      row.addEventListener("pointermove", follow);
      row.addEventListener("pointerleave", function () {
        clearActive(item);
      });

      /* only keyboard focus enlarges a bar: when a project closes, focus is handed back to the bar it was opened from, and that
         returned focus must not leave the bar standing out */
      item.addEventListener("focus", function () {
        var keyboardFocus = true;

        try {
          keyboardFocus = item.matches(":focus-visible");
        } catch (error) {
          keyboardFocus = true;
        }

        if (keyboardFocus) {
          setActive(item);
        }
      });

      item.addEventListener("blur", function () {
        clearActive(item);
      });
    });
  }

  function initPlaceholderLinks() {
    var links = Array.prototype.slice.call(document.querySelectorAll('a[href="#"]'));
    links.forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
      });
    });
  }

  function initViewportEdgeBlur() {
    var topThreshold = 32;
    var clearTopThreshold = 56;
    var bottomThreshold = 48;
    var clearBottomThreshold = 84;
    var frame = 0;
    var currentState = "";

    function setScrollState(nextState) {
      if (nextState === currentState) {
        return;
      }

      currentState = nextState;
      document.body.classList.toggle("is-scroll-top", nextState === "top");
      document.body.classList.toggle("is-scroll-middle", nextState === "middle");
      document.body.classList.toggle("is-scroll-bottom", nextState === "bottom");
    }

    function readScrollState() {
      var scrollY = window.scrollY || window.pageYOffset;
      var scrollHeight = document.documentElement.scrollHeight;
      var bottomDistance = scrollHeight - (scrollY + window.innerHeight);

      if (currentState === "top" && scrollY < clearTopThreshold) {
        return "top";
      }

      if (currentState === "bottom" && bottomDistance < clearBottomThreshold) {
        return "bottom";
      }

      if (scrollY <= topThreshold) {
        return "top";
      }

      if (bottomDistance <= bottomThreshold) {
        return "bottom";
      }

      return "middle";
    }

    function update() {
      frame = 0;
      setScrollState(readScrollState());
    }

    function queueUpdate() {
      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate, { passive: true });
    window.addEventListener("load", queueUpdate, { once: true });
  }

  /*
    Dark vignette on pictures at the top and bottom edge of the screen (the CSS is in styles/main.css, next to the edge fades). Every picture gets
    two strips (top, bottom) with a fixed black gradient as tall as the edge zone. While a picture reaches into an edge zone, its strip is shown
    and moved by a transform so that it stays pinned to the edge of the screen (full black at the edge, clear at the end of the zone) while the
    picture scrolls through it. Only a transform changes while scrolling, nothing is repainted; the rest of the page keeps the paper-coloured fade.
  */
  /* true for a picture whose average brightness is above 0.7 (0 black, 1 white): the archive placeholders are about 0.95, the photographs
     0.14 to 0.5. A picture that cannot be read counts as dark, which keeps the black fade it always had */
  function isLightPicture(img) {
    var canvas = document.createElement("canvas");
    var context = canvas.getContext && canvas.getContext("2d", { willReadFrequently: true });
    var data;
    var sum = 0;
    var i;

    if (!context) {
      return false;
    }

    canvas.width = 16;
    canvas.height = 16;

    try {
      context.drawImage(img, 0, 0, 16, 16);
      data = context.getImageData(0, 0, 16, 16).data;
    } catch (error) {
      return false;
    }

    for (i = 0; i < data.length; i += 4) {
      /* a transparent pixel shows the paper behind it */
      sum += ((0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) * data[i + 3] + 247 * (255 - data[i + 3])) / 255;
    }

    return sum / (data.length / 4) / 255 > 0.7;
  }

  function initImageVignette() {
    var holders = Array.prototype.slice.call(document.querySelectorAll(".work-tile-media, .archive-bar, .about-portrait"));
    var topEdge = document.querySelector(".viewport-edge-blur-top");
    var bottomEdge = document.querySelector(".viewport-edge-blur-bottom");
    var frame = 0;
    var topHeight = 0;
    var bottomHeight = 0;

    if (holders.length === 0 || !topEdge || !bottomEdge) {
      return;
    }

    var strips = holders.map(function (holder) {
      var top = document.createElement("span");
      var bottom = document.createElement("span");

      top.className = "edge-vignette edge-vignette-top";
      bottom.className = "edge-vignette edge-vignette-bottom";
      top.setAttribute("aria-hidden", "true");
      bottom.setAttribute("aria-hidden", "true");
      holder.appendChild(top);
      holder.appendChild(bottom);

      return { top: top, bottom: bottom };
    });

    /* a light picture (the archive placeholders, a pale drawing) fades to paper at the screen edge, like the page around it; only darker
       pictures fade to black. Its brightness is read once from a 16 x 16 copy when it has arrived (and again if a different size of it loads) */
    holders.forEach(function (holder) {
      var img = holder.querySelector("img");

      function judge() {
        holder.classList.toggle("is-light-picture", isLightPicture(img));
      }

      if (!img) {
        return;
      }

      if (img.complete && img.naturalWidth > 0) {
        judge();
      }

      img.addEventListener("load", judge);
    });

    function measureEdges() {
      topHeight = topEdge.getBoundingClientRect().height;
      bottomHeight = bottomEdge.getBoundingClientRect().height;
      document.documentElement.style.setProperty("--vig-top-h", topHeight + "px");
      document.documentElement.style.setProperty("--vig-bottom-h", bottomHeight + "px");
    }

    function setStrip(strip, visible, shift) {
      if (!visible) {
        if (strip.style.display === "block") {
          strip.style.display = "";
        }

        return;
      }

      if (strip.style.display !== "block") {
        strip.style.display = "block";
      }

      strip.style.transform = "translateY(" + shift + "px)";
    }

    function update() {
      var viewHeight = window.innerHeight;
      var body = document.body;
      var topOn = !body.classList.contains("is-scroll-top");
      var bottomOn = !body.classList.contains("is-scroll-bottom");

      frame = 0;

      if (body.classList.contains("is-project-open")) {
        return;
      }

      /* all the measuring first, then all the writing: reads and writes mixed in one loop would make the browser redo the layout for every picture */
      var rects = holders.map(function (holder) {
        return holder.getBoundingClientRect();
      });

      rects.forEach(function (rect, index) {
        var top = Math.round(rect.top);
        var gap = Math.round(viewHeight - rect.bottom);
        var reachesTop = topOn && top < topHeight && rect.bottom > 0;
        var reachesBottom = bottomOn && gap < bottomHeight && rect.top < viewHeight;

        setStrip(strips[index].top, reachesTop, -top);
        setStrip(strips[index].bottom, reachesBottom, gap);
      });
    }

    function queueUpdate() {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    }

    measureEdges();
    update();
    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", function () {
      measureEdges();
      queueUpdate();
    }, { passive: true });
    window.addEventListener("load", function () {
      measureEdges();
      queueUpdate();
    }, { once: true });

    /* the page is not scrolled while a project is open, but it can be resized or turned; the strips are refreshed once the project is closed again */
    if (window.MutationObserver) {
      new MutationObserver(function () {
        if (!document.body.classList.contains("is-project-open")) {
          queueUpdate();
        }
      }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }
  }

  /*
    Over a dark picture the plus turns paper-coloured, exactly where it overlaps the picture: a paper copy of the plus (.plus-light, in
    index.html) sits on top of the ink one and is clipped to the picture's edges, so a plus half over a picture is half paper, half ink.
    Over a light picture (or over paper and text) the plus stays ink. Lightness is read once per picture from a 40 x 40 copy of it and
    averaged under the plus. The clip is written only when it changes.

    Cost while scrolling: next to nothing. The pictures' boxes (in page coordinates, so scrolling only shifts them by scrollY), the boxes
    of whatever clips them and their object-fit are measured once, and again only after something that can move or resize them (a resize,
    a picture or font arriving, a hover or focus change, a class or style change, an animation of a picture's geometry). A test point well
    inside a picture (or well clear of all of them) is answered from those boxes; only a point within a corner radius of a picture's edge,
    or any point while a picture's geometry is animating or a project is open, asks the browser (elementsFromPoint), as every point did
    before. Nothing runs during a ball trip (the plus is hidden then): it is worked out once when the trip ends.
  */
  function initPlusDisc() {
    var nav = document.querySelector(".nav-object");
    var core = nav && nav.querySelector(".nav-core");
    var light = core && core.querySelector(".plus-light");
    var PICTURE = "img, picture, video, canvas, .work-tile-media, .archive-bar, .about-portrait";
    var OUTSIDE = ".nav-object, [data-travel-ball]";
    /* properties whose animation does not move, resize or reshape anything (any other property counts as moving it) */
    var PAINT_ONLY = /^(opacity|filter|color|background-color|border(-(top|right|bottom|left))?-color|box-shadow|text-shadow|outline-color|text-decoration-color|fill|stroke)$/;
    var GRID = 40;
    var REACH = 11; /* half the plus's 22 px bars */
    var frame = 0;
    var box = null;
    var clip = "";
    var wasLight = new WeakMap();
    var grids = {};
    var html = document.documentElement;
    var layout = null; /* the measured boxes (measurePictures); null when they must be measured again */
    var tripWasRunning = false;

    if (!light || !document.elementsFromPoint) {
      return;
    }

    function measure() {
      var rect = core.getBoundingClientRect();

      box = rect.width ? { left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom,
        x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } : null;
    }

    function pictureAt(x, y) {
      var hits = document.elementsFromPoint(x, y);
      var i;

      for (i = 0; i < hits.length; i += 1) {
        if (!hits[i].closest(OUTSIDE)) {
          return hits[i].closest(PICTURE);
        }
      }

      return null;
    }

    /* -------- the measured boxes */

    function invalidate() {
      layout = null;
    }

    function scrollLeft() {
      return window.scrollX || window.pageXOffset || 0;
    }

    function scrollTop() {
      return window.scrollY || window.pageYOffset || 0;
    }

    /* inside something fixed to the window: its box does not move with the page */
    function isFixed(element) {
      var node = element;

      while (node.offsetParent) {
        node = node.offsetParent;
      }

      return node !== document.body && node !== html && window.getComputedStyle(node).position === "fixed";
    }

    function pageBox(rect, fixed, scrollX, scrollY) {
      var dx = fixed ? 0 : scrollX;
      var dy = fixed ? 0 : scrollY;

      return { left: rect.left + dx, top: rect.top + dy, right: rect.right + dx, bottom: rect.bottom + dy, width: rect.width, height: rect.height,
        fixed: fixed };
    }

    function intersect(a, b) {
      return { left: Math.max(a.left, b.left), top: Math.max(a.top, b.top), right: Math.min(a.right, b.right), bottom: Math.min(a.bottom, b.bottom),
        fixed: a.fixed };
    }

    /* an element's widest border and largest corner radius, 2 px to spare: a point that close to its edge, or to a corner, is left to the
       browser (rounded corners, borders that are not the picture, a scale of a percent or so) */
    function edgesOf(style) {
      return {
        line: 2 + Math.max(parseFloat(style.borderTopWidth) || 0, parseFloat(style.borderRightWidth) || 0,
          parseFloat(style.borderBottomWidth) || 0, parseFloat(style.borderLeftWidth) || 0),
        corner: 2 + Math.max(parseFloat(style.borderTopLeftRadius) || 0, parseFloat(style.borderTopRightRadius) || 0,
          parseFloat(style.borderBottomRightRadius) || 0, parseFloat(style.borderBottomLeftRadius) || 0)
      };
    }

    /* animations of a picture's (or an ancestor's) geometry running now: while there are any, the boxes are not to be trusted */
    function geometryIsAnimating(watched) {
      var animations = document.getAnimations ? document.getAnimations() : [];
      var i;
      var k;
      var animation;
      var target;
      var properties;
      var keyframes;

      for (i = 0; i < animations.length; i += 1) {
        animation = animations[i];
        target = animation.effect && animation.effect.target;

        if (!target || !watched.has(target) || animation.playState === "finished" || animation.playState === "idle") {
          continue;
        }

        properties = [];

        if (animation.transitionProperty) {
          properties.push(animation.transitionProperty);
        } else {
          keyframes = animation.effect.getKeyframes ? animation.effect.getKeyframes() : [];

          for (k = 0; k < keyframes.length; k += 1) {
            properties = properties.concat(Object.keys(keyframes[k]));
          }
        }

        for (k = 0; k < properties.length; k += 1) {
          if (!/^(offset|computedOffset|easing|composite)$/.test(properties[k]) &&
            !PAINT_ONLY.test(properties[k].replace(/[A-Z]/g, function (c) { return "-" + c.toLowerCase(); }))) {
            return true;
          }
        }
      }

      return false;
    }

    /*
      Every element a test point can find (what pictureAt returns): its box, and that box cut to whatever clips it (an ancestor that hides
      its overflow). Also the boxes of anything else inside a picture that the pointer can hit (a bar's label lies over its image: a point
      there is left to the browser), and the box and object-fit of each picture's image (for isLight).
    */
    function measurePictures() {
      var scrollX = scrollLeft();
      var scrollY = scrollTop();
      var entries = [];
      var others = [];
      var boxes = new Map();
      var fits = new Map();
      var watched = new Set();
      var clips = new Map();

      /* what clips the inside of an element (its own box if it hides its overflow, cut to whatever clips it in turn), or null */
      function clipOf(node) {
        var known = clips.get(node);
        var style;
        var parentClip;
        var own = null;
        var edges;

        if (known !== undefined) {
          return known;
        }

        if (!node || node === html) {
          return null;
        }

        style = window.getComputedStyle(node);
        parentClip = style.position === "fixed" ? null : clipOf(node.parentElement);

        if (style.overflowX !== "visible" || style.overflowY !== "visible" || style.clipPath !== "none") {
          edges = edgesOf(style);
          own = { box: pageBox(node.getBoundingClientRect(), isFixed(node), scrollX, scrollY), line: edges.line, corner: edges.corner };
        }

        known = own && parentClip
          ? { box: intersect(own.box, parentClip.box), line: Math.max(own.line, parentClip.line), corner: Math.max(own.corner, parentClip.corner) }
          : own || parentClip;
        clips.set(node, known);
        return known;
      }

      Array.prototype.forEach.call(document.querySelectorAll(PICTURE), function (element) {
        var style;
        var rect;
        var entry;
        var img;
        var node;
        var cut;
        var edges;

        if (element.closest(OUTSIDE)) {
          return;
        }

        style = window.getComputedStyle(element);
        rect = element.getBoundingClientRect();

        if (style.pointerEvents !== "none" && style.visibility === "visible" && rect.width && rect.height) {
          edges = edgesOf(style);
          cut = clipOf(element.parentElement);
          entry = { element: element, box: pageBox(rect, isFixed(element), scrollX, scrollY), line: edges.line, corner: edges.corner };
          entry.hit = cut ? intersect(entry.box, cut.box) : entry.box;

          if (cut) {
            entry.line = Math.max(entry.line, cut.line);
            entry.corner = Math.max(entry.corner, cut.corner);
          }

          entries.push(entry);
          boxes.set(element, entry.box);
          Array.prototype.forEach.call(element.children, function collect(child) {
            if (!child.matches(PICTURE) && !child.classList.contains("edge-vignette") && window.getComputedStyle(child).pointerEvents !== "none") {
              var childRect = child.getBoundingClientRect();

              if (childRect.width && childRect.height) {
                others.push(pageBox(childRect, entry.box.fixed, scrollX, scrollY));
              }
            }

            Array.prototype.forEach.call(child.children, collect);
          });
        }

        img = element.tagName === "IMG" ? element : element.querySelector("img");

        if (img && !boxes.has(img)) {
          boxes.set(img, pageBox(img.getBoundingClientRect(), isFixed(img), scrollX, scrollY));
        }

        if (img && !fits.has(img)) {
          fits.set(img, window.getComputedStyle(img).objectFit);
          watched.add(img);
        }

        for (node = element; node; node = node.parentElement) {
          watched.add(node);
        }
      });

      layout = {
        entries: entries,
        others: others,
        boxes: boxes,
        fits: fits,
        /* the boxes are only used when nothing about them is moving; otherwise they are measured again on the next update */
        live: document.body.classList.contains("is-project-open") || geometryIsAnimating(watched)
      };
    }

    /* a measured box where it is on screen now (as getBoundingClientRect gives it) */
    function onScreen(pageRect) {
      var dx = pageRect.fixed ? 0 : scrollLeft();
      var dy = pageRect.fixed ? 0 : scrollTop();

      return { left: pageRect.left - dx, top: pageRect.top - dy, right: pageRect.right - dx, bottom: pageRect.bottom - dy,
        width: pageRect.width, height: pageRect.height };
    }

    function rectOf(element) {
      var known = layout && !layout.live && layout.boxes.get(element);

      return known ? onScreen(known) : element.getBoundingClientRect();
    }

    function fitOf(img) {
      var known = layout && !layout.live && layout.fits.get(img);

      return known || window.getComputedStyle(img).objectFit;
    }

    /*
      What pictureAt(x, y) returns, worked out from the measured boxes; undefined when they cannot tell (the point is near an edge, in a
      corner, on a label, or where two separate pictures overlap): the browser is asked then.
    */
    function pictureFromBoxes(x, y) {
      var entries = layout.entries;
      var others = layout.others;
      var found = null;
      var i;
      var hit;
      var line;
      var corner;
      var dx;
      var dy;

      for (i = 0; i < others.length; i += 1) {
        hit = onScreen(others[i]);

        if (x > hit.left - 2 && x < hit.right + 2 && y > hit.top - 2 && y < hit.bottom + 2) {
          return undefined; /* on (or next to) a label or anything else that lies over a picture */
        }
      }

      for (i = 0; i < entries.length; i += 1) {
        hit = onScreen(entries[i].hit);
        line = entries[i].line;

        if (x <= hit.left - line || x >= hit.right + line || y <= hit.top - line || y >= hit.bottom + line) {
          continue; /* well clear of it */
        }

        dx = Math.min(x - hit.left, hit.right - x);
        dy = Math.min(y - hit.top, hit.bottom - y);
        corner = entries[i].corner;

        if (dx < line || dy < line || (dx < corner && dy < corner)) {
          return undefined; /* near an edge, or in a corner */
        }

        if (found && !found.contains(entries[i].element)) {
          return undefined; /* two pictures, neither inside the other */
        }

        found = entries[i].element; /* document order: a picture inside another one comes after it, and wins, as the browser's hit would */
      }

      return found;
    }

    function pictureNear(x, y) {
      var found = layout && !layout.live ? pictureFromBoxes(x, y) : undefined;

      return found === undefined ? pictureAt(x, y) : found;
    }

    /* the picture's lightness, 0 to 1, as a 40 x 40 grid (null until the picture has arrived, or if it cannot be read) */
    function gridOf(img) {
      var src = img.currentSrc || img.src;
      var canvas;
      var context;
      var data;
      var values;
      var i;

      if (!src || !img.complete || !img.naturalWidth) {
        return null;
      }

      if (grids[src] === undefined) {
        grids[src] = null;

        try {
          canvas = document.createElement("canvas");
          canvas.width = GRID;
          canvas.height = GRID;
          context = canvas.getContext("2d", { willReadFrequently: true });
          context.drawImage(img, 0, 0, GRID, GRID);
          data = context.getImageData(0, 0, GRID, GRID).data;
          values = new Float32Array(GRID * GRID);

          for (i = 0; i < values.length; i += 1) {
            values[i] = (0.2126 * data[i * 4] + 0.7152 * data[i * 4 + 1] + 0.0722 * data[i * 4 + 2]) / 255;
          }

          grids[src] = values;
        } catch (error) {
          grids[src] = null;
        }
      }

      return grids[src];
    }

    /* is the picture light under the plus? (with a little hysteresis so the plus does not flicker on mid-grey) */
    function isLight(picture) {
      var img = picture.tagName === "IMG" ? picture : picture.querySelector("img");
      var grid;
      var rect;
      var fit;
      var scale;
      var width;
      var height;
      var left;
      var top;
      var u0;
      var u1;
      var v0;
      var v1;
      var sum = 0;
      var count = 0;
      var u;
      var v;
      var mean;
      var before;

      if (!img) {
        return false;
      }

      grid = gridOf(img);

      if (!grid) {
        if (!img.complete) {
          img.addEventListener("load", queueUpdate, { once: true });
        }
        return false;
      }

      rect = rectOf(img);
      fit = fitOf(img);
      scale = fit === "cover" ? Math.max(rect.width / img.naturalWidth, rect.height / img.naturalHeight)
        : fit === "contain" ? Math.min(rect.width / img.naturalWidth, rect.height / img.naturalHeight) : 0;
      width = scale ? img.naturalWidth * scale : rect.width;
      height = scale ? img.naturalHeight * scale : rect.height;
      left = rect.left + (rect.width - width) / 2;
      top = rect.top + (rect.height - height) / 2;
      u0 = Math.max(0, Math.floor((box.x - REACH - left) / width * GRID));
      u1 = Math.min(GRID - 1, Math.floor((box.x + REACH - left) / width * GRID));
      v0 = Math.max(0, Math.floor((box.y - REACH - top) / height * GRID));
      v1 = Math.min(GRID - 1, Math.floor((box.y + REACH - top) / height * GRID));

      for (v = v0; v <= v1; v += 1) {
        for (u = u0; u <= u1; u += 1) {
          sum += grid[v * GRID + u];
          count += 1;
        }
      }

      if (!count) {
        return false;
      }

      mean = sum / count;
      before = wasLight.get(picture);
      before = mean > (before ? 0.5 : 0.58);
      wasLight.set(picture, before);
      return before;
    }

    function update() {
      var points;
      var picture = null;
      var best = 0;
      var next = "inset(50%)";
      var i;
      var found;
      var rect;
      var area;

      frame = 0;

      /* during a ball trip the plus is hidden: nothing to do until the trip is over (the observer below asks again then) */
      if (html.classList.contains("is-ball-animating")) {
        tripWasRunning = true;
        return;
      }

      tripWasRunning = false;

      if (!box) {
        return;
      }

      if (!layout || layout.live) {
        measurePictures();
      }

      /* the centre and the four tips of the plus: a picture under any of them counts */
      points = [[box.x, box.y], [box.x - REACH, box.y], [box.x + REACH, box.y], [box.x, box.y - REACH], [box.x, box.y + REACH]];

      for (i = 0; i < points.length; i += 1) {
        found = pictureNear(points[i][0], points[i][1]);

        if (found && found !== picture) {
          rect = rectOf(found);
          area = Math.max(0, Math.min(rect.right, box.right) - Math.max(rect.left, box.left)) *
            Math.max(0, Math.min(rect.bottom, box.bottom) - Math.max(rect.top, box.top));

          if (area > best) {
            best = area;
            picture = found;
          }
        }
      }

      if (picture && !isLight(picture)) {
        rect = rectOf(picture);
        next = "inset(" +
          Math.max(0, rect.top - box.top).toFixed(1) + "px " +
          Math.max(0, box.right - rect.right).toFixed(1) + "px " +
          Math.max(0, box.bottom - rect.bottom).toFixed(1) + "px " +
          Math.max(0, rect.left - box.left).toFixed(1) + "px)";
      }

      if (next !== clip) {
        clip = next;
        light.style.clipPath = clip;
      }
    }

    function queueUpdate() {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    }

    /* anything that can move, resize or reshape a picture (or start or end an animation of one) has the boxes measured again */
    ["mouseover", "mouseout", "focusin", "focusout", "pointerdown", "pointerup", "transitionrun", "transitionend", "transitioncancel",
      "animationstart", "animationend", "animationcancel", "load"].forEach(function (type) {
      document.addEventListener(type, invalidate, { capture: true, passive: true });
    });

    if (document.fonts && document.fonts.addEventListener) {
      document.fonts.addEventListener("loadingdone", invalidate);
    }

    if (window.ResizeObserver) {
      new ResizeObserver(invalidate).observe(document.body);
    }

    if (window.MutationObserver) {
      new MutationObserver(function (records) {
        var i;
        var target;

        for (i = 0; i < records.length; i += 1) {
          target = records[i].target;

          /* the plus, the ball and the edge strips (moved on every frame of a scroll) do not move a picture */
          if (target.nodeType !== 1 || !(target.closest(OUTSIDE) || target.classList.contains("edge-vignette"))) {
            invalidate();
            break;
          }
        }

        /* the trip is over: worked out once, where the page now is */
        if (tripWasRunning && !html.classList.contains("is-ball-animating")) {
          queueUpdate();
        }
      }).observe(html, { subtree: true, childList: true, attributes: true,
        attributeFilter: ["class", "style", "hidden", "src", "srcset", "sizes", "width", "height", "data-tiles", "data-photo", "data-pixel", "data-about"] });
    }

    measure();
    queueUpdate();
    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", function () {
      measure();
      invalidate();
      queueUpdate();
    }, { passive: true });
    window.addEventListener("load", function () {
      measure();
      invalidate();
      queueUpdate();
    }, { once: true });
  }

  /* A work tile, the portrait or an archive bar whose picture has not arrived yet shows its empty frame; the picture fades in when it
     does (no pop-in while scrolling). */
  function initTileImageFade() {
    Array.prototype.forEach.call(document.querySelectorAll(".work-tile img, .about-portrait img, .archive-bar img"), function (img) {
      if (img.complete && img.naturalWidth > 0) {
        return;
      }

      function settle() {
        img.classList.remove("is-loading");
      }

      img.classList.add("is-loading");
      img.addEventListener("load", settle, { once: true });
      img.addEventListener("error", settle, { once: true });
    });
  }

  /*
    A contact link without its real address yet ("#", an empty "mailto:", or marked data-pending, like the CV until its file is in
    assets/documents/) stays visible but does nothing when clicked: no jump back to the top of the page, no download of an error page.
  */
  function initContactLinks() {
    Array.prototype.forEach.call(document.querySelectorAll(".contact-links a"), function (link) {
      var href = (link.getAttribute("href") || "").trim();

      function disable() {
        link.setAttribute("aria-disabled", "true");
        link.classList.add("is-unset");
      }

      link.addEventListener("click", function (event) {
        if (link.getAttribute("aria-disabled") === "true") {
          event.preventDefault();
        }
      });

      if (!href || href === "#" || /^mailto:\s*$/i.test(href) || link.hasAttribute("data-pending")) {
        disable();
      }
    });
  }

  /* the phone browser bar takes the colour of what is on screen: paper for the page, the dark stage while a project is open */
  function initThemeColour() {
    var meta = document.querySelector('meta[name="theme-color"]');
    var paper = meta ? meta.getAttribute("content") : "";

    if (!meta) {
      return;
    }

    document.addEventListener("harini:project-open", function () {
      /* the stage colour from the design tokens (--color-stage), the same black the viewer is drawn in */
      var stage = window.getComputedStyle(document.documentElement).getPropertyValue("--color-stage").trim();

      meta.setAttribute("content", stage || "#050505");
    });
    document.addEventListener("harini:project-closed", function () {
      meta.setAttribute("content", paper);
    });
  }

  /*
    The project viewer and its data (about 100 KB of script) are not needed for the first view, so they are not in index.html: they are
    requested once the page has loaded and the browser is idle, or at once when the visitor presses a key or touches/clicks anything.
    A tile clicked before they have arrived opens as soon as they do. They load from the folder this file came from (scripts/ or scripts/min/).
  */
  function initProjectViewerWhenIdle() {
    var requested = false;
    var ready = false;
    var pendingTrigger = null;
    var intents = ["pointerdown", "touchstart", "keydown"];

    function onEarlyClick(event) {
      var trigger = !ready && event.target && event.target.closest ? event.target.closest("[data-project-trigger]") : null;

      if (trigger) {
        pendingTrigger = trigger;
        request();
      }
    }

    function start() {
      ready = true;
      document.removeEventListener("click", onEarlyClick, true);

      if (window.HariniProjectViewer) {
        window.HariniProjectViewer.init();
      }

      if (pendingTrigger && document.contains(pendingTrigger)) {
        pendingTrigger.click();
      }

      pendingTrigger = null;
    }

    function addScript(name, onload) {
      var el = document.createElement("script");

      el.src = SCRIPT_DIR + name;
      el.async = false; /* the data runs before the viewer */

      if (onload) {
        el.onload = onload;
      }

      document.head.appendChild(el);
    }

    function request() {
      if (requested) {
        return;
      }

      requested = true;
      intents.forEach(function (type) {
        document.removeEventListener(type, request, true);
      });
      addScript("project-data.js");
      addScript("project-viewer.js", start);
    }

    function whenIdle() {
      if (window.requestIdleCallback) {
        window.requestIdleCallback(request, { timeout: 2000 });
      } else {
        window.setTimeout(request, 300);
      }
    }

    /* ?open=project-03 (used by the film page at /rainy-madras/): go straight to that work and open it, then tidy the address */
    var deepLink = /[?&]open=([a-z0-9-]+)(?:&|$)/.exec(location.search);
    var deepTrigger = deepLink ? document.querySelector('[data-project-trigger="' + deepLink[1] + '"]') : null;

    if (deepTrigger) {
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", location.pathname);
      }

      document.documentElement.style.scrollBehavior = "auto";
      deepTrigger.scrollIntoView({ block: "center" });
      document.documentElement.style.scrollBehavior = "";
      pendingTrigger = deepTrigger;
      window.setTimeout(request, 120);
    }

    document.addEventListener("click", onEarlyClick, true);
    intents.forEach(function (type) {
      document.addEventListener(type, request, { capture: true, passive: true });
    });

    if (document.readyState === "complete") {
      whenIdle();
    } else {
      window.addEventListener("load", whenIdle, { once: true });
    }
  }

  /* The ball's trips scroll the page fast, so a lazy picture that first appears during a trip used to be fetched and decoded right then:
     a ~230 ms hitch mid-flight. Once the page is idle after load, the section pictures are fetched one at a time and decoded off the main
     thread, so every trip runs over pictures that are already ready. Nothing changes on screen. */
  function initWarmImages() {
    var started = false;

    function warm() {
      if (started) {
        return;
      }

      started = true;

      var queue = Array.prototype.slice.call(document.querySelectorAll("#about img, #work img, #archive img")).filter(function (img) {
        return img.getAttribute("loading") === "lazy";
      });

      function next() {
        var img = queue.shift();

        if (!img) {
          return;
        }

        img.setAttribute("loading", "eager");

        var done = function () {
          var later = window.requestIdleCallback || function (cb) { return window.setTimeout(cb, 120); };

          later(next);
        };

        if (img.complete && img.naturalWidth) {
          (img.decode ? img.decode() : Promise.resolve()).then(done, done);
        } else {
          img.addEventListener("load", function () {
            (img.decode ? img.decode() : Promise.resolve()).then(done, done);
          }, { once: true });
          img.addEventListener("error", done, { once: true });
        }
      }

      next();
    }

    function afterLoad() {
      window.setTimeout(function () {
        if (window.requestIdleCallback) {
          window.requestIdleCallback(warm, { timeout: 3000 });
        } else {
          warm();
        }
      }, 1500);
    }

    if (document.readyState === "complete") {
      afterLoad();
    } else {
      window.addEventListener("load", afterLoad, { once: true });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (window.HariniNavigationBall) {
      window.HariniNavigationBall.init();
    }

    initProjectViewerWhenIdle();

    initContactForm();
    initArchivePlaceholders();
    initPlaceholderLinks();
    initViewportEdgeBlur();
    initTileImageFade();
    /* the dark fade on pictures at the screen edges is off (Harini, 29 Nov: no shading or fading on the pictures at all) */
    initPlusDisc();
    initContactLinks();
    initThemeColour();
    initWarmImages();
  });
})();
