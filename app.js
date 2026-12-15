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
    decor("tree", "corner"),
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
      decor("tree", "corner"),
      decor("wreath", "title-wreath"),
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

const SVG_NS = "http://www.w3.org/2000/svg";

function svg(markup, className, viewBox) {
  const wrap = el("span", { class: className, "aria-hidden": "true" });
  wrap.innerHTML = '<svg xmlns="' + SVG_NS + '" viewBox="' + viewBox + '" focusable="false">' + markup + "</svg>";
  return wrap;
}

const ICON_WHATSAPP =
  '<path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.47 15.02L2 22l5.1-1.34A9.9 9.9 0 1 0 12.04 2Zm0 18.1c-1.5 0-2.97-.4-4.25-1.17l-.3-.18-3.03.8.81-2.95-.2-.31a8.1 8.1 0 1 1 6.97 3.81Zm4.44-6.07c-.24-.12-1.44-.71-1.66-.8-.22-.08-.39-.12-.55.12-.16.24-.63.8-.77.96-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.8-.2-.47-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z"/>';
const ICON_PHONE =
  '<path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z"/>';
const ICON_MAIL =
  '<path fill="currentColor" d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.2L4.6 7H4v.4l8 5.6 8-5.6V7h-.6L12 12.2ZM4 9.8V17h16V9.8l-8 5.6-8-5.6Z"/>';

function waLink(tel) {
  return "https://wa.me/" + tel.replace(/\D/g, "");
}

function iconButton(cls, href, icon, label, aria, external) {
  return el(
    "a",
    {
      class: "act " + cls,
      href,
      "aria-label": aria,
      target: external ? "_blank" : null,
      rel: external ? "noopener noreferrer" : null,
    },
    [svg(icon, "ico", "0 0 24 24"), el("span", null, [label])]
  );
}

function phoneBlock(phone) {
  const buttons = [];
  if (phone.whatsapp) {
    buttons.push(iconButton("wa", waLink(phone.tel), ICON_WHATSAPP, "WhatsApp", "WhatsApp " + phone.text, true));
  }
  buttons.push(iconButton("call", "tel:" + phone.tel, ICON_PHONE, "Call", "Call " + phone.text, false));
  return [
    el("p", { class: "num" }, [(phone.label ? phone.label + " · " : "") + phone.text]),
    el("div", { class: "act-row" }, buttons),
  ];
}

function emailButton(email) {
  return el("a", { class: "act mail", href: "mailto:" + email, "aria-label": "Email " + email }, [
    svg(ICON_MAIL, "ico", "0 0 24 24"),
    el("span", { class: "addr" }, [email]),
  ]);
}

function personBlock(person) {
  const kids = [el("p", { class: "pname" }, [person.name])];
  if (person.role) kids.push(el("p", { class: "prole" }, [person.role]));
  if (person.phone) kids.push(...phoneBlock(person.phone));
  if (person.email) kids.push(el("div", { class: "mail-row" }, [emailButton(person.email)]));
  return el("section", { class: "person" }, kids);
}

function generalBlock(general) {
  if (!general || (!general.phones.length && !general.emails.length)) return null;
  const kids = [el("p", { class: "pname" }, ["General"])];
  for (const phone of general.phones) kids.push(...phoneBlock(phone));
  if (general.emails.length) {
    kids.push(el("div", { class: "mail-row" }, general.emails.map(emailButton)));
  }
  return el("section", { class: "person general" }, kids);
}

function contactCard(supplier) {
  const kids = supplier.names.map((name) => el("h2", null, [name]));
  if (supplier.who && !supplier.hideWho) kids.push(el("p", { class: "who" }, [supplier.who]));
  if (supplier.location) kids.push(el("p", { class: "who" }, [supplier.location]));
  for (const person of supplier.people) kids.push(personBlock(person));
  kids.push(generalBlock(supplier.general));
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

const DECOR_TREE =
  '<path fill="#4f9f6c" d="M32 4 16 26h8L10 44h10L6 60h52L44 44h10L40 26h8L32 4Z"/>' +
  '<path fill="#2e7d4f" d="M32 4 48 26h-8l14 18H44l14 16H32V4Z" opacity=".55"/>' +
  '<rect x="27" y="60" width="10" height="8" rx="1.5" fill="#7a4a24"/>' +
  '<path fill="#f3c94a" d="m32 0 1.9 3.8 4.1.6-3 2.9.7 4.1L32 9.4l-3.7 2 .7-4.1-3-2.9 4.1-.6L32 0Z"/>' +
  '<circle cx="26" cy="34" r="2.6" fill="#c8323c"/><circle cx="38" cy="30" r="2.4" fill="#f3c94a"/>' +
  '<circle cx="24" cy="50" r="2.8" fill="#f3c94a"/><circle cx="40" cy="52" r="2.8" fill="#c8323c"/><circle cx="32" cy="44" r="2.4" fill="#c8323c"/>';

const DECOR_WREATH =
  '<circle cx="32" cy="32" r="21" fill="none" stroke="#4f9f6c" stroke-width="11"/>' +
  '<circle cx="32" cy="32" r="21" fill="none" stroke="#7cc592" stroke-width="5" stroke-dasharray="4 5"/>' +
  '<circle cx="19" cy="22" r="2.6" fill="#c8323c"/><circle cx="46" cy="24" r="2.6" fill="#c8323c"/>' +
  '<circle cx="14" cy="38" r="2.4" fill="#f3c94a"/><circle cx="50" cy="40" r="2.4" fill="#f3c94a"/>' +
  '<path fill="#c8323c" d="M32 51 22 58l-2-11 12 4Zm0 0 10 7 2-11-12 4Z"/>' +
  '<circle cx="32" cy="51" r="3" fill="#a8222c"/>';

const DECOR_CANE =
  '<path d="M20 58V22a10 10 0 0 1 20 0" fill="none" stroke="#f4f1ea" stroke-width="9" stroke-linecap="round"/>' +
  '<path d="M20 58V22a10 10 0 0 1 20 0" fill="none" stroke="#c8323c" stroke-width="9" stroke-linecap="round" stroke-dasharray="6 6"/>';

function decor(kind, cls) {
  if (kind === "tree") return svg(DECOR_TREE, "decor decor-tree " + (cls || ""), "0 0 64 70");
  if (kind === "wreath") return svg(DECOR_WREATH, "decor decor-wreath " + (cls || ""), "0 0 64 64");
  return svg(DECOR_CANE, "decor decor-cane " + (cls || ""), "0 0 60 64");
}

function candyDivider() {
  return el("div", { class: "candy-rule", "aria-hidden": "true" });
}

function buildContacts() {
  return el("main", { "data-view": "contacts" }, [
    brandBar(),
    toolbar(),
    dayStrip(""),
    el("h1", { class: "contacts-title" }, [decor("cane", "title-cane"), "Supplier contacts & key notes"]),
    candyDivider(),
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
