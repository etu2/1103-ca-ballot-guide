// City contests added from Sway's voter guides (https://www.sway.co/voter-guide/california/<city>)
// for cities that had no city contests in the county data. Sway lists only some candidates, so these
// lists may be incomplete; each city's page links back to its Sway guide. A contest with nothing after
// "|" was listed by Sway without candidate names.
// Checked December 2026.
window.CITY_RACES = {
  "Fresno": {
    "Selma": {
      url: "https://www.sway.co/voter-guide/california/selma",
      races: `Selma City Council - District 2 | Bryan Ramirez
Selma City Council - District 3 | Sarah Guerra
Selma City Mayor | Scott Robertson`,
      measures: [
        { id: "Measure A", title: "Hotel Tax Measure" },
        { id: "Measure H", title: "Hospital Lease Measure" },
        { id: "Measure S", title: "Transportation Sales Tax Measure" }
      ]
    }
  },
  "Humboldt": {
    "Ferndale": {
      url: "https://www.sway.co/voter-guide/california/ferndale",
      races: `Ferndale City Council |
Ferndale City Mayor |`
    },
    "Rio Dell": {
      url: "https://www.sway.co/voter-guide/california/rio-dell",
      races: `Rio Dell City Council |`
    }
  },
  "Riverside": {
    "Riverside": {
      url: "https://riversideca.gov/cityclerk/",
      label: "City of Riverside City Clerk candidate list (updated Sept. 16, 2026)",
      official: true,
      races: `City of Riverside — City Council, Ward 2 (runoff) | Aram Ayra (Educator/City Commissioner) ; Gracie Torres (Member, Board of Directors, Western Municipal Water District, Division 2)
City of Riverside — City Council, Ward 4 (runoff) | Chuck Conder (Riverside City Councilman) ; Rich Vandenberg (Finance Professional)`
    },
    "Moreno Valley": {
      url: "https://www.sway.co/voter-guide/california/moreno-valley",
      races: `Moreno Valley City Mayor |`
    }
  },
  "San Luis Obispo": {
    "San Luis Obispo": {
      url: "https://www.sway.co/voter-guide/california/san-luis-obispo",
      races: `San Luis Obispo City Council At-large | Michelle Shoresman
San Luis Obispo City Mayor |`
    }
  },
  "Stanislaus": {
    "Turlock": {
      url: "https://www.sway.co/voter-guide/california/turlock",
      races: `Turlock City Mayor | Amy Bublak`
    }
  }
};
