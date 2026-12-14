function el(tag, attrs, kids) {
  const node = document.createElement(tag);
  if (attrs) {
    for (const [key, value] of Object.entries(attrs)) {
      if (value == null || value === false) continue;
      if (key === "class") node.className = value;
      else node.setAttribute(key, String(value));
    }
  }
  for (const kid of kids || []) {
    if (kid == null || kid === false) continue;
    node.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  return node;
}

function londonISO(date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date || new Date());
}

function focusDay() {
  const today = londonISO();
  const exact = SCHEDULE.days.findIndex((day) => day.iso === today);
  if (exact >= 0) return { index: exact, mark: "Today" };
  const upcoming = SCHEDULE.days.findIndex((day) => day.iso > today);
  if (upcoming >= 0) return { index: upcoming, mark: "Next" };
  return { index: SCHEDULE.days.length - 1, mark: "" };
}

function parseHash() {
  const raw = decodeURIComponent(location.hash.replace(/^#/, "")).trim().toLowerCase();
  if (!raw || raw === "index") return { name: "index", key: "index" };
  if (raw === "contacts") return { name: "contacts", key: "contacts" };
  const index = SCHEDULE.days.findIndex((day) => day.slug === raw);
  if (index >= 0) return { name: "day", index, key: SCHEDULE.days[index].slug };
  return { name: "index", key: "index" };
}

function sourceLine() {
  return el("p", { class: "source" }, [SCHEDULE.footer]);
}

function brandBar() {
  return el("header", { class: "brandbar" }, [
    el("p", { class: "brand" }, ["Soho Farmhouse"]),
    el("p", { class: "brand-sub" }, ["Christmas & New Year Supplier Schedule 2026/27"]),
  ]);
}

function toolbar() {
  return el("div", { class: "toolbar" }, [
    el("a", { class: "back", href: "#index" }, ["‹ Index"]),
    el("p", { class: "hint" }, ["Tap a day to jump"]),
  ]);
}

function dayStrip(activeSlug) {
  const strip = el("div", { class: "strip" });
  for (const day of SCHEDULE.days) {
    const current = day.slug === activeSlug;
    strip.append(
      el(
        "a",
        {
          class: "chip " + day.kind,
          href: "#" + day.slug,
          "aria-current": current ? "true" : null,
          "aria-label": day.label,
        },
        [
          el("span", { class: "wd" }, [day.weekday]),
          el("span", { class: "dd" }, [day.date]),
          el("span", { class: "mo" }, [day.month]),
        ]
      )
    );
  }
  return el("div", { class: "strip-wrap" }, [strip]);
}

function listCard(className, title, items, emptyText) {
  const body = [el("h2", null, [title])];
  if (!items.length) body.push(el("p", { class: "plain" }, [emptyText]));
  else body.push(el("ul", null, items.map((item) => el("li", null, [item]))));
  return el("section", { class: "card " + className }, [
    el("span", { class: "bar", "aria-hidden": "true" }),
    el("div", { class: "card-body" }, body),
  ]);
}

function dayLink(slug, text) {
  return el("a", { href: "#" + slug }, [text]);
}

function earlyFlag() {
  return el("span", { class: "early" }, ["Early"]);
}

function deliveryCard(day) {
  const items = day.deliveries.map((item) => {
    const kids = [el("span", { class: "supplier-name" }, [item.name])];
    if (item.order) {
      const bits = ["Order by "];
      bits.push(item.order.slug ? dayLink(item.order.slug, item.order.label) : item.order.label);
      if (item.order.time) bits.push(", " + item.order.time);
      const row = [el("span", { class: "order-by" }, bits)];
      if (item.order.early) row.push(earlyFlag());
      kids.push(el("span", { class: "order-by-row" }, row));
    }
    return el("li", { "data-supplier": item.name }, kids);
  });
  return el("section", { class: "card deliveries" }, [
    el("span", { class: "bar", "aria-hidden": "true" }),
    el("div", { class: "card-body" }, [el("h2", null, ["Deliveries"]), el("ul", null, items)]),
  ]);
}

function orderCard(orders) {
  if (!orders.length) return listCard("orders", "Order today", [], "No order cut-off listed for today");
  const items = orders.map((order) => {
    const bits = [order.supplier + " (for "];
    order.covers.forEach((cover, index) => {
      if (index) bits.push(" & ");
      const text = cover.label + " delivery";
      bits.push(cover.slug ? dayLink(cover.slug, text) : text);
    });
    if (order.time) bits.push(", by " + order.time);
    bits.push(")");
    if (order.early) bits.push(earlyFlag());
    return el("li", { "data-supplier": order.supplier }, bits);
  });
  return el("section", { class: "card orders" }, [
    el("span", { class: "bar", "aria-hidden": "true" }),
    el("div", { class: "card-body" }, [el("h2", null, ["Order today"]), el("ul", null, items)]),
  ]);
}

function buildIndex() {
  const focus = focusDay();
  const grid = el("div", { class: "grid" });
  SCHEDULE.days.forEach((day, index) => {
    const bodyKids = [];
    if (day.tag) bodyKids.push(el("span", { class: "tag" }, [day.tag]));
    if (!day.deliveries.length) {
      bodyKids.push(el("span", { class: "none" }, ["No deliveries"]));
    } else {
      for (const item of day.deliveries) bodyKids.push(el("span", { class: "name" }, [item.name]));
      if (day.extra.length) bodyKids.push(el("span", { class: "plus" }, ["+ Cobble Lane"]));
      if (day.orders.some((order) => order.early)) {
        bodyKids.push(el("span", { class: "early-mark" }, ["Early"]));
      }
    }
    if (index === focus.index && focus.mark) {
      bodyKids.push(el("span", { class: "mark" }, [focus.mark]));
    }
    grid.append(
      el(
        "a",
        {
          class: "tile " + day.kind + (index === focus.index ? " is-focus" : ""),
          href: "#" + day.slug,
          "aria-current": index === focus.index ? "date" : null,
        },
        [el("span", { class: "hd" }, [day.label]), el("span", { class: "bd" }, bodyKids)]
      )
    );
  });

  const key = el("p", { class: "key" }, [el("span", { class: "label" }, ["Key:"])]);
  const swatches = [
    ["k-del", "Deliveries"],
    ["k-bh", "Bank holiday"],
    ["k-fest", "Christmas / Boxing Day / New Year's Day"],
    ["k-none", "No deliveries"],
  ];
  for (const [cls, label] of swatches) {
    key.append(el("span", { class: "swatch" }, [el("i", { class: cls, "aria-hidden": "true" }), label]));
  }

  return el("main", { "data-view": "index" }, [
    el("header", { class: "index-head" }, [
      el("p", { class: "eyebrow" }, ["Soho Farmhouse"]),
      el("h1", null, ["Christmas & New Year", el("br"), "Supplier Schedule 2026/27"]),
      el("p", { class: "updated" }, [SCHEDULE.updated]),
    ]),
    el("p", { class: "intro" }, ["Tap a day to see who delivers and whose order is due"]),
    grid,
    el("a", { class: "contacts-btn", href: "#contacts" }, ["Supplier contacts & key notes ›"]),
    key,
    sourceLine(),
  ]);
}

function buildDay(index) {
  const day = SCHEDULE.days[index];
  const prev = SCHEDULE.days[index - 1];
  const next = SCHEDULE.days[index + 1];
  const sections = [];
  if (!day.deliveries.length) {
    const deliveryClass = day.kind === "festive" ? "festive-empty" : "nodel-empty";
    sections.push(listCard(deliveryClass, "Deliveries", [], "No deliveries"));
  } else {
    sections.push(deliveryCard(day));
  }
  if (day.extra.length) {
    sections.push(listCard("cobble", "Cobble Lane (DPD next day)", day.extra, ""));
  }
  sections.push(orderCard(day.orders), listCard("closed", "Closed", day.closed, "No supplier listed as closed"));

  const pager = el("nav", { class: "pager", "aria-label": "Adjacent days" });
  if (prev) pager.append(el("a", { class: "prev", href: "#" + prev.slug }, ["‹ " + prev.label]));
  if (next) pager.append(el("a", { class: "next", href: "#" + next.slug }, [next.label + " ›"]));

  const bannerKids = [el("h1", null, [day.label])];
  if (day.tag) bannerKids.push(el("p", { class: "tag" }, [day.tag]));

  return el("main", { "data-view": "day", "data-slug": day.slug }, [
    brandBar(),
    toolbar(),
    dayStrip(day.slug),
    el("div", { class: "day-banner " + day.kind }, bannerKids),
    ...sections,
    pager,
    sourceLine(),
  ]);
}

function linkLabel(href) {
  return href.split(/(?<=[/?&=])/).flatMap((part, index, all) =>
    index < all.length - 1 ? [part, el("wbr")] : [part]
  );
}

function contactCard(supplier) {
  const kids = supplier.names.map((name) => el("h2", null, [name]));
  if (supplier.who) kids.push(el("p", { class: "who" }, [supplier.who]));
  if (supplier.phones.length) {
    kids.push(
      el(
        "div",
        { class: "phone-row" },
        supplier.phones.map((phone) =>
          el("a", { href: "tel:" + phone.tel, "aria-label": "Call " + phone.text }, [phone.text])
        )
      )
    );
  }
  if (supplier.emails.length) {
    kids.push(
      el(
        "div",
        { class: "mail-row" },
        supplier.emails.map((email) =>
          el("a", { href: "mailto:" + email, "aria-label": "Email " + email }, [email])
        )
      )
    );
  }
  for (const note of supplier.notes) kids.push(el("p", { class: "note" }, [note]));
  if (supplier.link) {
    kids.push(
      el("p", { class: "price-label" }, [supplier.link.label]),
      el(
        "a",
        {
          class: "price-link",
          href: supplier.link.href,
          rel: "noopener noreferrer",
          target: "_blank",
        },
        linkLabel(supplier.link.href)
      )
    );
  }
  return el("article", { class: "supplier" }, kids);
}

function buildContacts() {
  return el("main", { "data-view": "contacts" }, [
    brandBar(),
    toolbar(),
    dayStrip(""),
    el("h1", { class: "contacts-title" }, ["Supplier contacts & key notes"]),
    ...SCHEDULE.contacts.map(contactCard),
    sourceLine(),
  ]);
}

function viewTitle(state) {
  if (state.name === "day") return SCHEDULE.days[state.index].label + " – Supplier schedule";
  if (state.name === "contacts") return "Supplier contacts – Soho Farmhouse";
  return SCHEDULE.title;
}

function centerActiveChip() {
  const chip = document.querySelector('.chip[aria-current="true"]');
  if (!chip) return;
  const strip = chip.closest(".strip");
  strip.scrollLeft = chip.offsetLeft - (strip.clientWidth - chip.offsetWidth) / 2;
}

function revealFocusDay() {
  const tile = document.querySelector(".tile.is-focus");
  if (!tile) return;
  const rect = tile.getBoundingClientRect();
  if (rect.top < 8 || rect.bottom > window.innerHeight - 8) {
    tile.scrollIntoView({ block: "center" });
  }
}

let lastKey = null;

function render() {
  const state = parseHash();
  const view = state.name === "day" ? buildDay(state.index) : state.name === "contacts" ? buildContacts() : buildIndex();
  document.getElementById("app").replaceChildren(view);
  document.title = viewTitle(state);
  const changed = lastKey !== state.key;
  lastKey = state.key;
  requestAnimationFrame(() => {
    if (state.name === "index") revealFocusDay();
    else {
      centerActiveChip();
      if (changed) window.scrollTo(0, 0);
    }
  });
}

let touch = null;

document.addEventListener(
  "touchstart",
  (event) => {
    if (event.target.closest(".strip, a, button")) return;
    const point = event.changedTouches[0];
    touch = { x: point.clientX, y: point.clientY };
  },
  { passive: true }
);

document.addEventListener(
  "touchend",
  (event) => {
    if (!touch) return;
    const point = event.changedTouches[0];
    const dx = point.clientX - touch.x;
    const dy = point.clientY - touch.y;
    touch = null;
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    const state = parseHash();
    if (state.name !== "day") return;
    const next = state.index + (dx < 0 ? 1 : -1);
    if (next < 0 || next >= SCHEDULE.days.length) return;
    history.replaceState(null, "", "#" + SCHEDULE.days[next].slug);
    render();
  },
  { passive: true }
);

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.metaKey || event.ctrlKey) return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  const state = parseHash();
  if (state.name !== "day") return;
  const next = state.index + (event.key === "ArrowRight" ? 1 : -1);
  if (next < 0 || next >= SCHEDULE.days.length) return;
  event.preventDefault();
  location.hash = SCHEDULE.days[next].slug;
});

window.addEventListener("hashchange", render);
window.addEventListener("popstate", render);
render();
