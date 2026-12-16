/* Baked from the 13 December 2026 supplier schedule.
   Day sections follow the approved phone cards: deliveries, Cobble Lane
   despatch lines, order cut-offs, and the closed lists from those cards. */
const SCHEDULE = {
  "title": "Soho Farmhouse – Christmas & New Year Supplier Schedule 2026/27",
  "updated": "Last updated: 16 December 2026",
  "footer": "Source: Soho Farmhouse supplier notices, updated 13 Dec 2026",
  "days": [
    {
      "slug": "mon-21-dec",
      "label": "Mon 21 Dec",
      "weekday": "Mon",
      "date": "21",
      "month": "Dec",
      "iso": "2026-12-21",
      "tag": "",
      "kind": "normal",
      "deliveries": [
        {
          "name": "TMP"
        },
        {
          "name": "Millers"
        },
        {
          "name": "The Bread Factory"
        },
        {
          "name": "Wright Brothers"
        },
        {
          "name": "Harvey & Brockless"
        },
        {
          "name": "Kelmscott"
        },
        {
          "name": "Belazu"
        },
        {
          "name": "Woods"
        }
      ],
      "extra": [],
      "orders": [
        {
          "supplier": "TMP",
          "time": "4pm",
          "early": true,
          "covers": [
            {
              "slug": "thu-24-dec",
              "label": "Thu 24 Dec"
            }
          ]
        },
        {
          "supplier": "Belazu",
          "time": "12pm",
          "early": true,
          "covers": [
            {
              "slug": "wed-30-dec",
              "label": "Wed 30 Dec"
            },
            {
              "slug": "thu-31-dec",
              "label": "Thu 31 Dec"
            }
          ]
        },
        {
          "supplier": "Oliverrilli (general & fresh pasta)",
          "time": "1pm",
          "early": true,
          "covers": [
            {
              "slug": "thu-24-dec",
              "label": "Thu 24 Dec"
            },
            {
              "slug": "mon-28-dec",
              "label": "Mon 28 Dec"
            },
            {
              "slug": "tue-29-dec",
              "label": "Tue 29 Dec"
            }
          ]
        }
      ],
      "closed": []
    },
    {
      "slug": "tue-22-dec",
      "label": "Tue 22 Dec",
      "weekday": "Tue",
      "date": "22",
      "month": "Dec",
      "iso": "2026-12-22",
      "tag": "",
      "kind": "normal",
      "deliveries": [
        {
          "name": "TMP"
        },
        {
          "name": "Millers"
        },
        {
          "name": "The Bread Factory"
        },
        {
          "name": "Wright Brothers"
        },
        {
          "name": "Harvey & Brockless"
        },
        {
          "name": "Belazu"
        },
        {
          "name": "Woods"
        }
      ],
      "extra": [
        "Cobble Lane – last despatch before Christmas (arrives next day) – TBC"
      ],
      "orders": [
        {
          "supplier": "Millers",
          "time": "",
          "early": true,
          "covers": [
            {
              "slug": "thu-24-dec",
              "label": "Thu 24 Dec"
            }
          ]
        }
      ],
      "closed": []
    },
    {
      "slug": "wed-23-dec",
      "label": "Wed 23 Dec",
      "weekday": "Wed",
      "date": "23",
      "month": "Dec",
      "iso": "2026-12-23",
      "tag": "",
      "kind": "normal",
      "deliveries": [
        {
          "name": "TMP"
        },
        {
          "name": "Millers"
        },
        {
          "name": "The Bread Factory"
        },
        {
          "name": "Wright Brothers"
        },
        {
          "name": "Harvey & Brockless"
        },
        {
          "name": "Belazu"
        },
        {
          "name": "Woods"
        }
      ],
      "extra": [],
      "orders": [
        {
          "supplier": "Millers",
          "time": "",
          "early": true,
          "covers": [
            {
              "slug": "mon-28-dec",
              "label": "Mon 28 Dec"
            }
          ]
        },
        {
          "supplier": "TMP",
          "time": "4pm",
          "early": true,
          "covers": [
            {
              "slug": "mon-28-dec",
              "label": "Mon 28 Dec"
            },
            {
              "slug": "tue-29-dec",
              "label": "Tue 29 Dec"
            }
          ]
        },
        {
          "supplier": "Belazu",
          "time": "12pm",
          "early": true,
          "covers": [
            {
              "slug": "mon-4-jan",
              "label": "Mon 4 Jan"
            }
          ]
        }
      ],
      "closed": [
        "Cobble Lane (no despatch – TBC)"
      ]
    },
    {
      "slug": "thu-24-dec",
      "label": "Thu 24 Dec",
      "weekday": "Thu",
      "date": "24",
      "month": "Dec",
      "iso": "2026-12-24",
      "tag": "",
      "kind": "normal",
      "deliveries": [
        {
          "name": "TMP",
          "order": {
            "slug": "mon-21-dec",
            "label": "Mon 21 Dec",
            "time": "4pm",
            "early": true
          }
        },
        {
          "name": "Millers",
          "order": {
            "slug": "tue-22-dec",
            "label": "Tue 22 Dec",
            "time": "",
            "early": true
          }
        },
        {
          "name": "The Bread Factory"
        },
        {
          "name": "Wright Brothers"
        },
        {
          "name": "Harvey & Brockless"
        },
        {
          "name": "Belazu"
        },
        {
          "name": "Woods"
        },
        {
          "name": "Select Meat"
        },
        {
          "name": "Oliverrilli (via TMP)",
          "order": {
            "slug": "mon-21-dec",
            "label": "Mon 21 Dec",
            "time": "1pm",
            "early": true
          }
        }
      ],
      "extra": [],
      "orders": [
        {
          "supplier": "Millers",
          "time": "12:00",
          "early": true,
          "covers": [
            {
              "slug": "tue-29-dec",
              "label": "Tue 29 Dec"
            }
          ]
        }
      ],
      "closed": [
        "Cobble Lane (no despatch – TBC)",
        "Kelmscott"
      ]
    },
    {
      "slug": "fri-25-dec",
      "label": "Fri 25 Dec",
      "weekday": "Fri",
      "date": "25",
      "month": "Dec",
      "iso": "2026-12-25",
      "tag": "Christmas Day",
      "kind": "festive",
      "deliveries": [
        {
          "name": "The Bread Factory"
        }
      ],
      "extra": [],
      "orders": [],
      "closed": [
        "TMP",
        "Millers",
        "Wright Brothers",
        "Cobble Lane (no despatch – TBC)",
        "Harvey & Brockless",
        "Belazu",
        "Woods",
        "Select Meat",
        "Oliverrilli"
      ]
    },
    {
      "slug": "sat-26-dec",
      "label": "Sat 26 Dec",
      "weekday": "Sat",
      "date": "26",
      "month": "Dec",
      "iso": "2026-12-26",
      "tag": "Boxing Day",
      "kind": "festive",
      "deliveries": [
        {
          "name": "The Bread Factory"
        }
      ],
      "extra": [],
      "orders": [],
      "closed": [
        "TMP",
        "Millers",
        "Wright Brothers",
        "Cobble Lane (no despatch – TBC)",
        "Harvey & Brockless",
        "Belazu",
        "Woods",
        "Select Meat",
        "Oliverrilli"
      ]
    },
    {
      "slug": "sun-27-dec",
      "label": "Sun 27 Dec",
      "weekday": "Sun",
      "date": "27",
      "month": "Dec",
      "iso": "2026-12-27",
      "tag": "",
      "kind": "nodel",
      "deliveries": [],
      "extra": [],
      "orders": [],
      "closed": [
        "TMP",
        "Millers",
        "Wright Brothers",
        "Cobble Lane (no despatch – TBC)",
        "Harvey & Brockless",
        "Belazu",
        "Woods",
        "Select Meat",
        "Oliverrilli",
        "The Bread Factory"
      ]
    },
    {
      "slug": "mon-28-dec",
      "label": "Mon 28 Dec",
      "weekday": "Mon",
      "date": "28",
      "month": "Dec",
      "iso": "2026-12-28",
      "tag": "Bank holiday",
      "kind": "bh",
      "deliveries": [
        {
          "name": "TMP",
          "order": {
            "slug": "wed-23-dec",
            "label": "Wed 23 Dec",
            "time": "4pm",
            "early": true
          }
        },
        {
          "name": "Millers",
          "order": {
            "slug": "wed-23-dec",
            "label": "Wed 23 Dec",
            "time": "",
            "early": true
          }
        },
        {
          "name": "The Bread Factory"
        },
        {
          "name": "Oliverrilli (via TMP)",
          "order": {
            "slug": "mon-21-dec",
            "label": "Mon 21 Dec",
            "time": "1pm",
            "early": true
          }
        }
      ],
      "extra": [],
      "orders": [],
      "closed": [
        "Wright Brothers",
        "Cobble Lane (no despatch – TBC)",
        "Harvey & Brockless",
        "Belazu",
        "Woods",
        "Select Meat"
      ]
    },
    {
      "slug": "tue-29-dec",
      "label": "Tue 29 Dec",
      "weekday": "Tue",
      "date": "29",
      "month": "Dec",
      "iso": "2026-12-29",
      "tag": "",
      "kind": "normal",
      "deliveries": [
        {
          "name": "TMP",
          "order": {
            "slug": "wed-23-dec",
            "label": "Wed 23 Dec",
            "time": "4pm",
            "early": true
          }
        },
        {
          "name": "Millers",
          "order": {
            "slug": "thu-24-dec",
            "label": "Thu 24 Dec",
            "time": "12:00",
            "early": true
          }
        },
        {
          "name": "The Bread Factory"
        },
        {
          "name": "Wright Brothers"
        },
        {
          "name": "Harvey & Brockless"
        },
        {
          "name": "Woods"
        },
        {
          "name": "Select Meat"
        },
        {
          "name": "Oliverrilli (via TMP)",
          "order": {
            "slug": "mon-21-dec",
            "label": "Mon 21 Dec",
            "time": "1pm",
            "early": true
          }
        }
      ],
      "extra": [
        "Cobble Lane – despatch (arrives next day) – TBC"
      ],
      "orders": [
        {
          "supplier": "Oliverrilli",
          "time": "2pm",
          "early": true,
          "covers": [
            {
              "slug": "thu-31-dec",
              "label": "Thu 31 Dec"
            }
          ]
        },
        {
          "supplier": "Oliverrilli",
          "time": "1pm",
          "early": true,
          "covers": [
            {
              "slug": "sat-2-jan",
              "label": "Sat 2 Jan"
            }
          ]
        }
      ],
      "closed": [
        "Belazu (no delivery – office open)"
      ]
    },
    {
      "slug": "wed-30-dec",
      "label": "Wed 30 Dec",
      "weekday": "Wed",
      "date": "30",
      "month": "Dec",
      "iso": "2026-12-30",
      "tag": "",
      "kind": "normal",
      "deliveries": [
        {
          "name": "TMP",
          "order": {
            "slug": "mon-28-dec",
            "label": "Mon 28 Dec",
            "time": "",
            "early": true
          }
        },
        {
          "name": "Millers"
        },
        {
          "name": "The Bread Factory"
        },
        {
          "name": "Wright Brothers"
        },
        {
          "name": "Harvey & Brockless"
        },
        {
          "name": "Belazu",
          "order": {
            "slug": "mon-21-dec",
            "label": "Mon 21 Dec",
            "time": "12pm",
            "early": true
          }
        },
        {
          "name": "Woods"
        },
        {
          "name": "Select Meat"
        }
      ],
      "extra": [
        "Cobble Lane – emergencies only despatch (arrives next day) – TBC"
      ],
      "orders": [
        {
          "supplier": "Millers",
          "time": "",
          "early": true,
          "covers": [
            {
              "slug": "sat-2-jan",
              "label": "Sat 2 Jan"
            }
          ]
        },
        {
          "supplier": "TMP",
          "time": "4pm",
          "early": true,
          "covers": [
            {
              "slug": "sat-2-jan",
              "label": "Sat 2 Jan"
            }
          ]
        }
      ],
      "closed": [
        "Oliverrilli"
      ]
    },
    {
      "slug": "thu-31-dec",
      "label": "Thu 31 Dec",
      "weekday": "Thu",
      "date": "31",
      "month": "Dec",
      "iso": "2026-12-31",
      "tag": "",
      "kind": "normal",
      "deliveries": [
        {
          "name": "TMP",
          "order": {
            "slug": "tue-29-dec",
            "label": "Tue 29 Dec",
            "time": "",
            "early": true
          }
        },
        {
          "name": "Millers"
        },
        {
          "name": "The Bread Factory"
        },
        {
          "name": "Wright Brothers"
        },
        {
          "name": "Harvey & Brockless"
        },
        {
          "name": "Belazu",
          "order": {
            "slug": "mon-21-dec",
            "label": "Mon 21 Dec",
            "time": "12pm",
            "early": true
          }
        },
        {
          "name": "Woods"
        },
        {
          "name": "Select Meat"
        },
        {
          "name": "Oliverrilli (via TMP)",
          "order": {
            "slug": "tue-29-dec",
            "label": "Tue 29 Dec",
            "time": "2pm",
            "early": true
          }
        }
      ],
      "extra": [],
      "orders": [
        {
          "supplier": "Millers",
          "time": "",
          "early": true,
          "covers": [
            {
              "slug": "mon-4-jan",
              "label": "Mon 4 Jan"
            }
          ]
        }
      ],
      "closed": [
        "Cobble Lane (no despatch – TBC)",
        "Kelmscott"
      ]
    },
    {
      "slug": "fri-1-jan",
      "label": "Fri 1 Jan",
      "weekday": "Fri",
      "date": "1",
      "month": "Jan",
      "iso": "2027-01-01",
      "tag": "New Year's Day",
      "kind": "festive",
      "deliveries": [
        {
          "name": "The Bread Factory"
        }
      ],
      "extra": [],
      "orders": [],
      "closed": [
        "TMP",
        "Millers",
        "Wright Brothers",
        "Cobble Lane (no despatch – TBC)",
        "Harvey & Brockless",
        "Belazu",
        "Woods",
        "Select Meat",
        "Oliverrilli"
      ]
    },
    {
      "slug": "sat-2-jan",
      "label": "Sat 2 Jan",
      "weekday": "Sat",
      "date": "2",
      "month": "Jan",
      "iso": "2027-01-02",
      "tag": "",
      "kind": "normal",
      "deliveries": [
        {
          "name": "TMP",
          "order": {
            "slug": "wed-30-dec",
            "label": "Wed 30 Dec",
            "time": "4pm",
            "early": true
          }
        },
        {
          "name": "Millers",
          "order": {
            "slug": "wed-30-dec",
            "label": "Wed 30 Dec",
            "time": "",
            "early": true
          }
        },
        {
          "name": "The Bread Factory"
        },
        {
          "name": "Wright Brothers"
        },
        {
          "name": "Harvey & Brockless"
        },
        {
          "name": "Select Meat"
        },
        {
          "name": "Oliverrilli (via TMP)",
          "order": {
            "slug": "tue-29-dec",
            "label": "Tue 29 Dec",
            "time": "1pm",
            "early": true
          }
        }
      ],
      "extra": [],
      "orders": [],
      "closed": [
        "Cobble Lane (no despatch – TBC)",
        "Belazu"
      ]
    },
    {
      "slug": "sun-3-jan",
      "label": "Sun 3 Jan",
      "weekday": "Sun",
      "date": "3",
      "month": "Jan",
      "iso": "2027-01-03",
      "tag": "",
      "kind": "nodel",
      "deliveries": [],
      "extra": [],
      "orders": [],
      "closed": [
        "TMP",
        "Millers",
        "Wright Brothers",
        "Cobble Lane (no despatch – TBC)",
        "Harvey & Brockless",
        "Belazu",
        "Select Meat",
        "Oliverrilli",
        "The Bread Factory"
      ]
    },
    {
      "slug": "mon-4-jan",
      "label": "Mon 4 Jan",
      "weekday": "Mon",
      "date": "4",
      "month": "Jan",
      "iso": "2027-01-04",
      "tag": "",
      "kind": "normal",
      "deliveries": [
        {
          "name": "TMP",
          "order": {
            "slug": "sun-3-jan",
            "label": "Sun 3 Jan",
            "time": "",
            "early": true
          }
        },
        {
          "name": "Millers",
          "order": {
            "slug": "thu-31-dec",
            "label": "Thu 31 Dec",
            "time": "",
            "early": true
          }
        },
        {
          "name": "The Bread Factory"
        },
        {
          "name": "Wright Brothers"
        },
        {
          "name": "Harvey & Brockless"
        },
        {
          "name": "Kelmscott"
        },
        {
          "name": "Belazu",
          "order": {
            "slug": "wed-23-dec",
            "label": "Wed 23 Dec",
            "time": "12pm",
            "early": true
          }
        },
        {
          "name": "Woods"
        }
      ],
      "extra": [
        "Cobble Lane – normal despatch resumes (arrives next day) – TBC"
      ],
      "orders": [
        {
          "supplier": "Oliverrilli",
          "time": "2pm",
          "early": true,
          "covers": [
            {
              "label": "Tue 5 Jan"
            }
          ]
        },
        {
          "supplier": "Oliverrilli fresh pasta",
          "time": "12pm",
          "early": true,
          "covers": [
            {
              "label": "Wed 6 Jan"
            }
          ]
        }
      ],
      "closed": [
        "Oliverrilli"
      ]
    }
  ],
  "contacts": [
    {
      "names": [
        "TMP (The Menu Partners)"
      ],
      "who": "Jack Keating, Senior Account Manager",
      "hideWho": true,
      "people": [
        {
          "name": "Jack Keating",
          "role": "Senior Account Manager",
          "phone": {
            "text": "07768 584466",
            "tel": "+447768584466",
            "whatsapp": true
          },
          "email": "jack.keating@the-menu.com"
        }
      ],
      "general": {
        "phones": [
          {
            "label": "Office",
            "text": "01869 246 164",
            "tel": "+441869246164",
            "whatsapp": false
          }
        ],
        "emails": [
          "bicesterteam@the-menu.com"
        ]
      },
      "notes": [
        "Order cut-offs: Mon 21 Dec by 4pm (for Thu 24 Dec); Wed 23 Dec by 4pm (for Mon 28 & Tue 29 Dec); Wed 30 Dec by 4pm (for Sat 2 Jan).",
        "No deliveries Fri 25 – Sun 27 Dec, Fri 1 Jan or Sun 3 Jan.",
        "Wed 30 & Thu 31 Dec run as normal (ordered Mon 28 & Tue 29). Mon 4 Jan normal, ordered Sun 3 Jan."
      ]
    },
    {
      "names": [
        "Millers · bakery"
      ],
      "who": "Millers Bespoke Bakery Ltd",
      "people": [
        {
          "name": "Paul Bitmead",
          "role": "",
          "phone": {
            "text": "020 7720 1234",
            "tel": "+442077201234",
            "whatsapp": false
          },
          "email": "paul@millersbakery.co.uk"
        }
      ],
      "general": {
        "phones": [],
        "emails": [
          "info@millersbakery.co.uk"
        ]
      },
      "notes": [
        "Contacts: Paul and Sophie.",
        "Standing orders: contact Millers to amend.",
        "Office closed bank holidays and weekends; deliveries still run Mon 28 Dec and Sat 2 Jan.",
        "Christmas office hours: 21–23 Dec 8am–4:30pm; 24 Dec 8am–12pm; 29 & 30 Dec 8:30am–3pm; 31 Dec 8:30am–3:30pm; closed 25–28 Dec and 1–3 Jan; back to 8am–4:30pm on 4 Jan. Get orders in before the office closes."
      ]
    },
    {
      "names": [
        "Oliverrilli · general deliveries",
        "Oliverrilli · fresh pasta"
      ],
      "who": "Claudio Verrilli",
      "hideWho": true,
      "people": [
        {
          "name": "Claudio Verrilli",
          "role": "",
          "phone": {
            "text": "07947 347854",
            "tel": "+447947347854",
            "whatsapp": true
          },
          "email": "claudio@oliverrilli.com"
        },
        {
          "name": "Marta",
          "role": "Office",
          "phone": {
            "text": "020 7627 0106",
            "tel": "+442076270106",
            "whatsapp": false
          },
          "email": null
        }
      ],
      "general": {
        "phones": [],
        "emails": [
          "info@oliverrilli.com"
        ]
      },
      "notes": [
        "Delivered via TMP – arrives on TMP's van, so order early enough to make TMP's run.",
        "Christmas cut-offs: order Mon 21 Dec by 1pm for Thu 24, Mon 28 & Tue 29 Dec; Tue 29 Dec by 2pm for Thu 31 Dec; Tue 29 Dec by 1pm for Sat 2 Jan; Mon 4 Jan by 2pm for Tue 5 Jan.",
        "No Olivieri deliveries Wed 30 Dec or Mon 4 Jan (TMP still runs those days).",
        "Fresh pasta has an 8–10 day shelf life, so order quantities with that in mind. Fresh pasta for Wed 6 Jan: order Mon 4 Jan by 12pm.",
        "TMP is working shorter hours, so send orders earlier where you can."
      ]
    },
    {
      "names": [
        "Wright Brothers · fish"
      ],
      "who": "Alice Bulkeley (Senior Sales Account Manager) and Linda Vaca Gonzalez (Customer Service Executive), Park Royal",
      "hideWho": true,
      "location": "Park Royal",
      "people": [
        {
          "name": "Alice Bulkeley",
          "role": "Senior Sales Account Manager",
          "phone": null,
          "email": "alice.bulkeley@thewrightbrothers.co.uk"
        },
        {
          "name": "Linda Vaca Gonzalez",
          "role": "Customer Service Executive",
          "phone": {
            "text": "07551 525010",
            "tel": "+447551525010",
            "whatsapp": true
          },
          "email": "linda.vacagonzalez@thewrightbrothers.co.uk"
        }
      ],
      "general": {
        "phones": [
          {
            "label": "Main line",
            "text": "0207 403 9559",
            "tel": "+442074039559",
            "whatsapp": false
          }
        ],
        "emails": [
          "wholesale@thewrightbrothers.co.uk",
          "creditcontroller@thewrightbrothers.co.uk"
        ]
      },
      "notes": [
        "For credits, email creditcontroller@thewrightbrothers.co.uk.",
        "Fish limited over festive period – discuss Christmas requirements with your Account Manager ASAP",
        "Oyster orders (Christmas & New Year oyster orders notice): pre-order only for week commencing 21st Dec through to and including week commencing 4th Jan. Order deadline by close of business: French oysters Mon 14 Dec 2026; UK & Irish oysters Tue 15 Dec 2026."
      ]
    },
    {
      "names": [
        "The Bread Factory · bread"
      ],
      "who": "Customer Care (no named account manager)",
      "people": [],
      "general": {
        "phones": [
          {
            "label": "Customer Care",
            "text": "020 8457 2080",
            "tel": "+442084572080",
            "whatsapp": false
          }
        ],
        "emails": [
          "customercare@breadltd.co.uk"
        ]
      },
      "notes": [
        "Ordered through the Bread Factory online portal.",
        "They bake and deliver every day of the year, including Fri 25 Dec as usual. If road closures affect the site, they will get in touch.",
        "Gluten-free bakery closed Thu 24 – Sun 27 Dec; GF deliveries resume as normal from Mon 28 Dec. Remove GF products from standing orders for those dates, or you will be charged for deliveries they cannot fulfil.",
        "Customer Care closed Fri 25 Dec and Fri 1 Jan. Normal hours: Mon–Fri email 7am–4pm, phone 7am–1pm; weekends email 7am–4pm, phone 7am–12pm. Sat 26 Dec: email 7am–2pm, phone 7am–12pm. Mon 28 Dec: email 7am–4pm, phone 7am–12pm.",
        "Ordering as usual through the festive period. Allow a 48-hour lead time: order by 2pm Mon–Fri and by 12.30pm Sat–Sun.",
        "Standing orders run Mon to Sat; none on Sundays."
      ]
    },
    {
      "names": [
        "Cobble Lane Cured · DPD Next Day"
      ],
      "who": "",
      "people": [],
      "general": {
        "phones": [],
        "emails": []
      },
      "notes": [
        "For emergencies: sent by DPD Next Day, so it arrives the day after despatch.",
        "Christmas despatch days are TBC – to be confirmed by Cobble Lane, so check before relying on them."
      ],
      "link": {
        "label": "Price list",
        "href": "https://us.list-manage.com/pi2OPXqOsTm?e=111d92d36a&c2id=1a965cdcb70a0d799b6c061c153d5e44"
      }
    },
    {
      "names": [
        "Woods Foodservice"
      ],
      "who": "",
      "people": [
        {
          "name": "Steve B",
          "role": "",
          "phone": {
            "text": "07741 900108",
            "tel": "+447741900108",
            "whatsapp": true
          },
          "email": "steveb@woodsfoodservice.co.uk"
        },
        {
          "name": "Stefano",
          "role": "Account rep",
          "phone": null,
          "email": "stefano@woodsfoodservice.co.uk"
        }
      ],
      "general": {
        "phones": [],
        "emails": [
          "customerservice@woodsfoodservice.co.uk"
        ]
      },
      "notes": [
        "Discrepancies and credits go to customer service; Stefano is the account rep.",
        "Account rep on annual leave 16 Dec to 4 Jan: email customer service or Steve B and cc the rep. Call Steve B on 07741 900108.",
        "Christmas: closed Fri 25 to Mon 28 Dec and Fri 1 Jan; deliveries as normal on all other days. Fresh and prepped produce may be limited around market closures, so order ahead where possible."
      ]
    },
    {
      "names": [
        "Select Meat"
      ],
      "who": "Jack Griffin and James (account managers)",
      "hideWho": true,
      "people": [
        {
          "name": "Jack Griffin",
          "role": "Account manager (main contact)",
          "phone": {
            "text": "07534 279121",
            "tel": "+447534279121",
            "whatsapp": true
          },
          "email": "jack@selectmeat.co.uk"
        },
        {
          "name": "James",
          "role": "Account manager",
          "phone": {
            "text": "07759 512550",
            "tel": "+447759512550",
            "whatsapp": true
          },
          "email": "james@selectmeat.co.uk"
        },
        {
          "name": "Kirk Newbegin",
          "role": "",
          "phone": {
            "text": "07955 205017",
            "tel": "+447955205017",
            "whatsapp": true
          },
          "email": "kirk@selectmeat.co.uk"
        }
      ],
      "general": {
        "phones": [
          {
            "label": "Office",
            "text": "020 7538 1288",
            "tel": "+442075381288",
            "whatsapp": false
          }
        ],
        "emails": [
          "orders@selectmeat.co.uk",
          "credits@selectmeat.co.uk",
          "info@selectmeat.co.uk"
        ]
      },
      "notes": [
        "Orders to orders@; Jack is the main contact; info@ for general enquiries.",
        "Credits: email credits@selectmeat.co.uk.",
        "Christmas: closed Fri 25 to Mon 28 Dec (bank holiday), Fri 1 Jan and Sun 3 Jan; open as usual Thu 24, Tue 29, Wed 30 and Thu 31 Dec and Sat 2 Jan. Usual order cut-offs apply."
      ]
    },
    {
      "names": [
        "Belazu"
      ],
      "who": "Ollie Langston and Chris Winder",
      "hideWho": true,
      "people": [
        {
          "name": "Ollie Langston",
          "role": "",
          "phone": {
            "text": "07892 792656",
            "tel": "+447892792656",
            "whatsapp": true
          },
          "email": "ollie@belazu.com"
        },
        {
          "name": "Chris Winder",
          "role": "",
          "phone": {
            "text": "07960 861417",
            "tel": "+447960861417",
            "whatsapp": true
          },
          "email": null
        }
      ],
      "general": {
        "phones": [],
        "emails": [
          "sales@belazu.com"
        ]
      },
      "notes": [
        "Ollie is on WhatsApp Business, 08:00 to 17:00.",
        "Delivered by courier, 5 working days' lead time. Christmas: closed weekends, Fri 25 Dec, Mon 28 Dec and Fri 1 Jan; no deliveries Tue 29 Dec.",
        "Order by 12pm Thu 17 Dec for delivery before Christmas, 12pm Mon 21 Dec for Wed 30 or Thu 31 Dec, and 12pm Wed 23 Dec for 4 Jan onwards. Between Christmas and New Year, contact them before 1pm."
      ]
    },
    {
      "names": [
        "Harvey & Brockless"
      ],
      "who": "Joe Holden",
      "hideWho": true,
      "people": [
        {
          "name": "Joe Holden",
          "role": "",
          "phone": {
            "text": "07795 011881",
            "tel": "+447795011881",
            "whatsapp": true
          },
          "email": "joe.holden@harveyandbrockless.co.uk"
        }
      ],
      "general": {
        "phones": [],
        "emails": [
          "central@harveyandbrockless.co.uk"
        ]
      },
      "notes": [
        "Christmas 2026 (own transport): deliveries as normal except no deliveries Sun 20 Dec, Fri 25 to Mon 28 Dec, Fri 1 Jan and Sun 3 Jan. Back as normal Sat 2 Jan and from Mon 4 Jan."
      ]
    },
    {
      "names": [
        "Kelmscott · meat"
      ],
      "who": "Oliver",
      "hideWho": true,
      "people": [
        {
          "name": "Oliver",
          "role": "",
          "phone": {
            "text": "07979 155039",
            "tel": "+447979155039",
            "whatsapp": true
          },
          "email": null
        }
      ],
      "general": {
        "phones": [],
        "emails": []
      },
      "notes": [
        "Usually delivers Monday and Thursday. Christmas: no delivery Thu 24 Dec."
      ]
    }
  ]
};
