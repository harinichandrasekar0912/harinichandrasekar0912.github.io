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
    averaged under the plus. Cost: a few hit tests per animation frame while the page scrolls or resizes, nothing when idle, and the clip is
    written only when it changes.
  */
  function initPlusDisc() {
    var nav = document.querySelector(".nav-object");
    var core = nav && nav.querySelector(".nav-core");
    var light = core && core.querySelector(".plus-light");
    var PICTURE = "img, picture, video, canvas, .work-tile-media, .archive-bar, .about-portrait";
    var GRID = 40;
    var REACH = 11; /* half the plus's 22 px bars */
    var frame = 0;
    var box = null;
    var clip = "";
    var wasLight = new WeakMap();
    var grids = {};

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
        if (!hits[i].closest(".nav-object, [data-travel-ball]")) {
          return hits[i].closest(PICTURE);
        }
      }

      return null;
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

      rect = img.getBoundingClientRect();
      fit = window.getComputedStyle(img).objectFit;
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

      if (!box) {
        return;
      }

      /* the centre and the four tips of the plus: a picture under any of them counts */
      points = [[box.x, box.y], [box.x - REACH, box.y], [box.x + REACH, box.y], [box.x, box.y - REACH], [box.x, box.y + REACH]];

      for (i = 0; i < points.length; i += 1) {
        found = pictureAt(points[i][0], points[i][1]);

        if (found && found !== picture) {
          rect = found.getBoundingClientRect();
          area = Math.max(0, Math.min(rect.right, box.right) - Math.max(rect.left, box.left)) *
            Math.max(0, Math.min(rect.bottom, box.bottom) - Math.max(rect.top, box.top));

          if (area > best) {
            best = area;
            picture = found;
          }
        }
      }

      if (picture && !isLight(picture)) {
        rect = picture.getBoundingClientRect();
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

    measure();
    queueUpdate();
    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", function () {
      measure();
      queueUpdate();
    }, { passive: true });
    window.addEventListener("load", function () {
      measure();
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
