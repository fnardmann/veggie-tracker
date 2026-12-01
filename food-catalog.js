'use strict';

// One record per selectable plant: names, search terms and nutrients per 100 g.
// `name` is the stable English storage key; keep it unchanged for existing users.
// nutritionKeys retain lookups for older stored names with identical values.
const FOOD_CATALOG = [
  {
    "name": "Artichoke",
    "category": "vegetables",
    "aliases": {
      "en": [
        "artichokes"
      ]
    },
    "de": "Artischocke",
    "nutrition": {
      "g": 80,
      "fibre": 5.4,
      "vita": 2,
      "b1": 0.07,
      "b2": 0.07,
      "b3": 1,
      "b5": 0.34,
      "b6": 0.12,
      "b9": 68,
      "vitc": 12,
      "vitd": 0,
      "vite": 0.2,
      "vitk": 14,
      "iron": 1.3,
      "calcium": 44,
      "magnesium": 42,
      "potassium": 370,
      "zinc": 0.5,
      "b4": 10.3,
      "b7": 0.3
    }
  },
  {
    "name": "Asparagus",
    "category": "vegetables",
    "de": "Spargel",
    "nutrition": {
      "g": 80,
      "fibre": 2.1,
      "vita": 38,
      "b1": 0.14,
      "b2": 0.14,
      "b3": 1,
      "b5": 0.27,
      "b6": 0.09,
      "b9": 52,
      "vitc": 5.6,
      "vitd": 0,
      "vite": 1.1,
      "vitk": 42,
      "iron": 2.1,
      "calcium": 24,
      "magnesium": 14,
      "potassium": 202,
      "zinc": 0.5,
      "b4": 17,
      "b7": 0.5
    },
    "plantId": "asparagus"
  },
  {
    "name": "Aubergine",
    "category": "vegetables",
    "aliases": {
      "de": [
        "auberginen"
      ],
      "en": [
        "eggplant",
        "aubergines",
        "eggplants"
      ]
    },
    "de": "Aubergine",
    "nutrition": {
      "g": 80,
      "fibre": 3,
      "vita": 1,
      "b1": 0.04,
      "b2": 0.04,
      "b3": 0.6,
      "b5": 0.28,
      "b6": 0.08,
      "b9": 22,
      "vitc": 2.2,
      "vitd": 0,
      "vite": 0.3,
      "vitk": 3,
      "iron": 0.2,
      "calcium": 9,
      "magnesium": 14,
      "potassium": 229,
      "zinc": 0.2,
      "b4": 4.7,
      "b7": 0.1
    }
  },
  {
    "name": "Avocado",
    "category": "vegetables",
    "aliases": {
      "de": [
        "avocados"
      ],
      "en": [
        "avocados"
      ]
    },
    "de": "Avocado",
    "nutrition": {
      "g": 80,
      "fibre": 6.7,
      "vita": 7,
      "b1": 0.07,
      "b2": 0.13,
      "b3": 1.7,
      "b5": 1.39,
      "b6": 0.26,
      "b9": 81,
      "vitc": 10,
      "vitd": 0,
      "vite": 2.1,
      "vitk": 21,
      "iron": 0.6,
      "calcium": 12,
      "magnesium": 29,
      "potassium": 485,
      "zinc": 0.6,
      "b4": 12.2,
      "b7": 3.2
    }
  },
  {
    "name": "Bamboo Shoots",
    "category": "vegetables",
    "de": "Bambussprossen",
    "nutrition": {
      "g": 80,
      "fibre": 2.2,
      "vita": 0,
      "b1": 0.15,
      "b2": 0.07,
      "b3": 0.6,
      "b5": 0.16,
      "b6": 0.24,
      "b9": 7,
      "vitc": 4,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 0,
      "iron": 0.5,
      "calcium": 13,
      "magnesium": 3,
      "potassium": 533,
      "zinc": 1.1,
      "b4": 3.2,
      "b7": 0.1
    }
  },
  {
    "name": "Bean Sprouts",
    "category": "vegetables",
    "de": "Bohnensprossen",
    "nutrition": {
      "g": 80,
      "fibre": 1.8,
      "vita": 1,
      "b1": 0.08,
      "b2": 0.12,
      "b3": 0.8,
      "b5": 0.54,
      "b6": 0.09,
      "b9": 61,
      "vitc": 13,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 33,
      "iron": 0.9,
      "calcium": 13,
      "magnesium": 21,
      "potassium": 149,
      "zinc": 0.4,
      "b4": 5.4,
      "b7": 0.2
    }
  },
  {
    "name": "Beetroot",
    "category": "vegetables",
    "aliases": {
      "de": [
        "rote beete"
      ],
      "en": [
        "beet",
        "beets",
        "red beet"
      ]
    },
    "de": "Rote Bete",
    "nutrition": {
      "g": 80,
      "fibre": 2.8,
      "vita": 2,
      "b1": 0.03,
      "b2": 0.04,
      "b3": 0.3,
      "b5": 0.16,
      "b6": 0.07,
      "b9": 109,
      "vitc": 4.9,
      "vitd": 0,
      "vite": 0,
      "vitk": 0.2,
      "iron": 0.8,
      "calcium": 16,
      "magnesium": 23,
      "potassium": 325,
      "zinc": 0.4,
      "b4": 6.2,
      "b7": 0.4
    }
  },
  {
    "name": "Bell Pepper",
    "category": "vegetables",
    "aliases": {
      "en": [
        "bell peppers",
        "sweet pepper",
        "red pepper",
        "green pepper",
        "yellow pepper"
      ]
    },
    "de": "Paprika",
    "nutrition": {
      "g": 80,
      "fibre": 2.1,
      "vita": 157,
      "b1": 0.06,
      "b2": 0.09,
      "b3": 1,
      "b5": 0.32,
      "b6": 0.29,
      "b9": 46,
      "vitc": 128,
      "vitd": 0,
      "vite": 1.6,
      "vitk": 5,
      "iron": 0.4,
      "calcium": 7,
      "magnesium": 12,
      "potassium": 211,
      "zinc": 0.3,
      "b4": 5.7,
      "b7": 0.2
    }
  },
  {
    "name": "Bitter Melon",
    "category": "vegetables",
    "de": "Bittermelone",
    "nutrition": {
      "g": 80,
      "fibre": 2.8,
      "vita": 24,
      "b1": 0.04,
      "b2": 0.04,
      "b3": 0.4,
      "b5": 0.21,
      "b6": 0.04,
      "b9": 72,
      "vitc": 84,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 4,
      "iron": 0.4,
      "calcium": 19,
      "magnesium": 17,
      "potassium": 296,
      "zinc": 0.8,
      "b4": 6.5,
      "b7": 0.2
    }
  },
  {
    "name": "Broccoli",
    "category": "vegetables",
    "de": "Brokkoli",
    "nutrition": {
      "g": 80,
      "fibre": 2.6,
      "vita": 31,
      "b1": 0.07,
      "b2": 0.12,
      "b3": 0.6,
      "b5": 0.57,
      "b6": 0.18,
      "b9": 63,
      "vitc": 89,
      "vitd": 0,
      "vite": 0.8,
      "vitk": 102,
      "iron": 0.7,
      "calcium": 47,
      "magnesium": 21,
      "potassium": 316,
      "zinc": 0.4,
      "b4": 6.1,
      "b7": 0.5
    }
  },
  {
    "name": "Brussels Sprouts",
    "category": "vegetables",
    "aliases": {
      "en": [
        "brussel sprout",
        "brussel sprouts",
        "sprouts"
      ]
    },
    "de": "Rosenkohl",
    "nutrition": {
      "g": 80,
      "fibre": 3.8,
      "vita": 38,
      "b1": 0.14,
      "b2": 0.09,
      "b3": 0.7,
      "b5": 0.31,
      "b6": 0.22,
      "b9": 61,
      "vitc": 85,
      "vitd": 0,
      "vite": 0.9,
      "vitk": 177,
      "iron": 1.4,
      "calcium": 42,
      "magnesium": 23,
      "potassium": 389,
      "zinc": 0.4,
      "b4": 12.1,
      "b7": 0.4
    }
  },
  {
    "name": "Butternut Squash",
    "category": "vegetables",
    "aliases": {
      "en": [
        "butternut"
      ]
    },
    "de": "Butternusskürbis",
    "nutrition": {
      "g": 80,
      "fibre": 2,
      "vita": 532,
      "b1": 0.1,
      "b2": 0.02,
      "b3": 1.2,
      "b5": 0.4,
      "b6": 0.15,
      "b9": 27,
      "vitc": 21,
      "vitd": 0,
      "vite": 1.4,
      "vitk": 1,
      "iron": 0.7,
      "calcium": 48,
      "magnesium": 34,
      "potassium": 352,
      "zinc": 0.2,
      "b4": 6.4,
      "b7": 0.3
    }
  },
  {
    "name": "Cabbage",
    "category": "vegetables",
    "aliases": {
      "de": [
        "weisskohl"
      ]
    },
    "de": "Kohl",
    "nutrition": {
      "g": 80,
      "fibre": 2.5,
      "vita": 5,
      "b1": 0.06,
      "b2": 0.04,
      "b3": 0.2,
      "b5": 0.21,
      "b6": 0.12,
      "b9": 43,
      "vitc": 36,
      "vitd": 0,
      "vite": 0.2,
      "vitk": 76,
      "iron": 0.5,
      "calcium": 40,
      "magnesium": 12,
      "potassium": 170,
      "zinc": 0.2,
      "b4": 6.9,
      "b7": 0.4
    },
    "plantId": "white cabbage"
  },
  {
    "name": "Carrot",
    "category": "vegetables",
    "aliases": {
      "de": [
        "möhre",
        "möhren",
        "karotten"
      ],
      "en": [
        "carrots"
      ]
    },
    "de": "Karotte",
    "nutrition": {
      "g": 80,
      "fibre": 2.8,
      "vita": 835,
      "b1": 0.07,
      "b2": 0.06,
      "b3": 1,
      "b5": 0.27,
      "b6": 0.14,
      "b9": 19,
      "vitc": 5.9,
      "vitd": 0,
      "vite": 0.7,
      "vitk": 13,
      "iron": 0.3,
      "calcium": 33,
      "magnesium": 12,
      "potassium": 320,
      "zinc": 0.2,
      "b4": 8.8,
      "b7": 0.2
    }
  },
  {
    "name": "Cauliflower",
    "category": "vegetables",
    "de": "Blumenkohl",
    "nutrition": {
      "g": 80,
      "fibre": 2,
      "vita": 0,
      "b1": 0.05,
      "b2": 0.06,
      "b3": 0.5,
      "b5": 0.67,
      "b6": 0.18,
      "b9": 57,
      "vitc": 48,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 16,
      "iron": 0.4,
      "calcium": 22,
      "magnesium": 15,
      "potassium": 299,
      "zinc": 0.3,
      "b4": 6.1,
      "b7": 0.4
    }
  },
  {
    "name": "Celeriac",
    "category": "vegetables",
    "aliases": {
      "en": [
        "celery root"
      ]
    },
    "de": "Knollensellerie",
    "nutrition": {
      "g": 80,
      "fibre": 1.8,
      "vita": 0,
      "b1": 0.05,
      "b2": 0.06,
      "b3": 0.7,
      "b5": 0.35,
      "b6": 0.16,
      "b9": 8,
      "vitc": 8,
      "vitd": 0,
      "vite": 0.4,
      "vitk": 41,
      "iron": 0.7,
      "calcium": 43,
      "magnesium": 20,
      "potassium": 300,
      "zinc": 0.3,
      "b4": 6.4,
      "b7": 0.2
    }
  },
  {
    "name": "Celery",
    "category": "vegetables",
    "aliases": {
      "de": [
        "sellerie"
      ]
    },
    "de": "Staudensellerie",
    "nutrition": {
      "g": 80,
      "fibre": 1.6,
      "vita": 22,
      "b1": 0.02,
      "b2": 0.06,
      "b3": 0.3,
      "b5": 0.25,
      "b6": 0.07,
      "b9": 36,
      "vitc": 3.1,
      "vitd": 0,
      "vite": 0.3,
      "vitk": 29,
      "iron": 0.2,
      "calcium": 40,
      "magnesium": 11,
      "potassium": 260,
      "zinc": 0.1,
      "b4": 3.1,
      "b7": 0.1
    }
  },
  {
    "name": "Chicory",
    "category": "vegetables",
    "de": "Chicorée",
    "nutrition": {
      "g": 80,
      "fibre": 4.1,
      "vita": 286,
      "b1": 0.06,
      "b2": 0.1,
      "b3": 0.5,
      "b5": 1.16,
      "b6": 0.11,
      "b9": 110,
      "vitc": 5,
      "vitd": 0,
      "vite": 2.3,
      "vitk": 231,
      "iron": 0.9,
      "calcium": 41,
      "magnesium": 30,
      "potassium": 420,
      "zinc": 0.4,
      "b4": 6.4,
      "b7": 0.4
    }
  },
  {
    "name": "Chilli",
    "category": "vegetables",
    "aliases": {
      "en": [
        "chile",
        "chili",
        "hot pepper"
      ]
    },
    "de": "Chili",
    "nutrition": {
      "g": 15,
      "fibre": 1.5,
      "vita": 48,
      "b1": 0.07,
      "b2": 0.09,
      "b3": 1.2,
      "b5": 0.2,
      "b6": 0.51,
      "b9": 23,
      "vitc": 144,
      "vitd": 0,
      "vite": 0.7,
      "vitk": 14,
      "iron": 1,
      "calcium": 14,
      "magnesium": 25,
      "potassium": 322,
      "zinc": 0.3,
      "b4": 5,
      "b7": 0.4
    }
  },
  {
    "name": "Chives",
    "category": "vegetables",
    "de": "Schnittlauch",
    "nutrition": {
      "g": 10,
      "fibre": 2.5,
      "vita": 218,
      "b1": 0.08,
      "b2": 0.12,
      "b3": 0.6,
      "b5": 0.32,
      "b6": 0.14,
      "b9": 105,
      "vitc": 58,
      "vitd": 0,
      "vite": 0.2,
      "vitk": 213,
      "iron": 1.6,
      "calcium": 92,
      "magnesium": 42,
      "potassium": 296,
      "zinc": 0.6,
      "b4": 1.6,
      "b7": 0.4
    }
  },
  {
    "name": "Courgette",
    "category": "vegetables",
    "aliases": {
      "en": [
        "courgettes",
        "zucchini"
      ]
    },
    "nutritionKeys": [
      "zucchini"
    ],
    "de": "Zucchini",
    "nutrition": {
      "g": 80,
      "fibre": 1,
      "vita": 10,
      "b1": 0.05,
      "b2": 0.09,
      "b3": 0.5,
      "b5": 0.2,
      "b6": 0.16,
      "b9": 24,
      "vitc": 17,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 4,
      "iron": 0.4,
      "calcium": 16,
      "magnesium": 18,
      "potassium": 262,
      "zinc": 0.3,
      "b4": 6.4,
      "b7": 0.3
    },
    "legacyLabels": {
      "Zucchini": "Zucchini"
    }
  },
  {
    "name": "Cucumber",
    "category": "vegetables",
    "aliases": {
      "de": [
        "gurken"
      ],
      "en": [
        "cucumbers"
      ]
    },
    "de": "Gurke",
    "nutrition": {
      "g": 80,
      "fibre": 0.5,
      "vita": 5,
      "b1": 0.03,
      "b2": 0.03,
      "b3": 0.1,
      "b5": 0.26,
      "b6": 0.04,
      "b9": 7,
      "vitc": 2.8,
      "vitd": 0,
      "vite": 0,
      "vitk": 16,
      "iron": 0.3,
      "calcium": 16,
      "magnesium": 13,
      "potassium": 147,
      "zinc": 0.2,
      "b4": 2.4,
      "b7": 0.1
    }
  },
  {
    "name": "Edamame",
    "category": "vegetables",
    "de": "Edamame",
    "nutrition": {
      "g": 80,
      "fibre": 5,
      "vita": 9,
      "b1": 0.2,
      "b2": 0.22,
      "b3": 1.1,
      "b5": 0.45,
      "b6": 0.14,
      "b9": 303,
      "vitc": 6.9,
      "vitd": 0,
      "vite": 0.7,
      "vitk": 26,
      "iron": 2.3,
      "calcium": 63,
      "magnesium": 64,
      "potassium": 436,
      "zinc": 1.4,
      "b4": 15,
      "b7": 0.8
    }
  },
  {
    "name": "Endive",
    "category": "vegetables",
    "de": "Endivie",
    "nutrition": {
      "g": 80,
      "fibre": 3.1,
      "vita": 108,
      "b1": 0.08,
      "b2": 0.08,
      "b3": 0.4,
      "b5": 0.9,
      "b6": 0.02,
      "b9": 142,
      "vitc": 6.5,
      "vitd": 0,
      "vite": 0.4,
      "vitk": 231,
      "iron": 0.8,
      "calcium": 52,
      "magnesium": 15,
      "potassium": 314,
      "zinc": 0.8,
      "b4": 6.4,
      "b7": 0.4
    }
  },
  {
    "name": "Fennel",
    "category": "vegetables",
    "de": "Fenchel",
    "nutrition": {
      "g": 80,
      "fibre": 3.1,
      "vita": 7,
      "b1": 0.01,
      "b2": 0.03,
      "b3": 0.6,
      "b5": 0.47,
      "b6": 0.05,
      "b9": 27,
      "vitc": 12,
      "vitd": 0,
      "vite": 0,
      "vitk": 63,
      "iron": 0.7,
      "calcium": 49,
      "magnesium": 17,
      "potassium": 414,
      "zinc": 0.2,
      "b4": 6.4,
      "b7": 0.4
    },
    "plantId": "fennel"
  },
  {
    "name": "Garlic",
    "category": "vegetables",
    "de": "Knoblauch",
    "nutrition": {
      "g": 10,
      "fibre": 2.1,
      "vita": 0,
      "b1": 0.2,
      "b2": 0.11,
      "b3": 0.7,
      "b5": 0.6,
      "b6": 1.24,
      "b9": 3,
      "vitc": 31,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 1,
      "iron": 1.7,
      "calcium": 181,
      "magnesium": 25,
      "potassium": 401,
      "zinc": 1.2,
      "b4": 5.4,
      "b7": 0.4
    }
  },
  {
    "name": "Ginger",
    "category": "vegetables",
    "de": "Ingwer",
    "nutrition": {
      "g": 10,
      "fibre": 2,
      "vita": 0,
      "b1": 0.03,
      "b2": 0.03,
      "b3": 0.8,
      "b5": 0.2,
      "b6": 0.16,
      "b9": 11,
      "vitc": 5,
      "vitd": 0,
      "vite": 0.3,
      "vitk": 0,
      "iron": 0.6,
      "calcium": 16,
      "magnesium": 43,
      "potassium": 415,
      "zinc": 0.3,
      "b4": 4.3,
      "b7": 0.3
    },
    "plantId": "ginger"
  },
  {
    "name": "Green Beans",
    "category": "vegetables",
    "aliases": {
      "en": [
        "runner beans",
        "french beans",
        "string beans"
      ]
    },
    "de": "Grüne Bohnen",
    "nutrition": {
      "g": 80,
      "fibre": 2.7,
      "vita": 35,
      "b1": 0.08,
      "b2": 0.1,
      "b3": 0.7,
      "b5": 0.23,
      "b6": 0.14,
      "b9": 33,
      "vitc": 12,
      "vitd": 0,
      "vite": 0.4,
      "vitk": 43,
      "iron": 1,
      "calcium": 37,
      "magnesium": 25,
      "potassium": 211,
      "zinc": 0.2,
      "b4": 5.4,
      "b7": 0.2
    }
  },
  {
    "name": "Jalapeño",
    "category": "vegetables",
    "aliases": {
      "de": [
        "jalapeños"
      ],
      "en": [
        "jalapeno",
        "jalapeños"
      ]
    },
    "de": "Jalapeño",
    "nutrition": {
      "g": 15,
      "fibre": 2.8,
      "vita": 30,
      "b1": 0.05,
      "b2": 0.07,
      "b3": 1,
      "b5": 0.2,
      "b6": 0.42,
      "b9": 27,
      "vitc": 119,
      "vitd": 0,
      "vite": 0.7,
      "vitk": 11,
      "iron": 0.3,
      "calcium": 12,
      "magnesium": 15,
      "potassium": 248,
      "zinc": 0.1,
      "b4": 5,
      "b7": 0.4
    }
  },
  {
    "name": "Kale",
    "category": "vegetables",
    "de": "Grünkohl",
    "nutrition": {
      "g": 80,
      "fibre": 3.6,
      "vita": 241,
      "b1": 0.11,
      "b2": 0.13,
      "b3": 1,
      "b5": 0.09,
      "b6": 0.27,
      "b9": 141,
      "vitc": 120,
      "vitd": 0,
      "vite": 1.5,
      "vitk": 705,
      "iron": 1.5,
      "calcium": 150,
      "magnesium": 34,
      "potassium": 491,
      "zinc": 0.6,
      "b4": 0.4,
      "b7": 0.5
    }
  },
  {
    "name": "Kohlrabi",
    "category": "vegetables",
    "de": "Kohlrabi",
    "nutrition": {
      "g": 80,
      "fibre": 3.6,
      "vita": 2,
      "b1": 0.05,
      "b2": 0.02,
      "b3": 0.4,
      "b5": 0.16,
      "b6": 0.15,
      "b9": 16,
      "vitc": 62,
      "vitd": 0,
      "vite": 0.5,
      "vitk": 0.1,
      "iron": 0.4,
      "calcium": 24,
      "magnesium": 19,
      "potassium": 350,
      "zinc": 0,
      "b4": 6.4,
      "b7": 0.3
    }
  },
  {
    "name": "Leek",
    "category": "vegetables",
    "aliases": {
      "en": [
        "leeks"
      ]
    },
    "de": "Lauch",
    "nutrition": {
      "g": 80,
      "fibre": 1.8,
      "vita": 83,
      "b1": 0.06,
      "b2": 0.03,
      "b3": 0.4,
      "b5": 0.14,
      "b6": 0.23,
      "b9": 64,
      "vitc": 12,
      "vitd": 0,
      "vite": 0.9,
      "vitk": 47,
      "iron": 2.1,
      "calcium": 59,
      "magnesium": 28,
      "potassium": 180,
      "zinc": 0.1,
      "b4": 6.4,
      "b7": 0.3
    }
  },
  {
    "name": "Lettuce",
    "category": "vegetables",
    "aliases": {
      "de": [
        "salat",
        "feldsalat",
        "kopfsalat",
        "eisbergsalat"
      ]
    },
    "de": "Kopfsalat",
    "nutrition": {
      "g": 80,
      "fibre": 1.3,
      "vita": 166,
      "b1": 0.07,
      "b2": 0.08,
      "b3": 0.4,
      "b5": 0.13,
      "b6": 0.09,
      "b9": 73,
      "vitc": 9.2,
      "vitd": 0,
      "vite": 0.3,
      "vitk": 102,
      "iron": 0.9,
      "calcium": 36,
      "magnesium": 13,
      "potassium": 194,
      "zinc": 0.2,
      "b4": 1.6,
      "b7": 0.4
    }
  },
  {
    "name": "Lotus Root",
    "category": "vegetables",
    "de": "Lotuswurzel",
    "nutrition": {
      "g": 80,
      "fibre": 4.9,
      "vita": 0,
      "b1": 0.16,
      "b2": 0.22,
      "b3": 0.4,
      "b5": 0.39,
      "b6": 0.26,
      "b9": 13,
      "vitc": 44,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 0.3,
      "iron": 1.2,
      "calcium": 45,
      "magnesium": 23,
      "potassium": 556,
      "zinc": 0.4,
      "b4": 6.4,
      "b7": 0.3
    }
  },
  {
    "name": "Mangetout",
    "category": "vegetables",
    "aliases": {
      "en": [
        "snap peas",
        "snow peas"
      ]
    },
    "de": "Zuckerschoten",
    "nutrition": {
      "g": 80,
      "fibre": 2.6,
      "vita": 54,
      "b1": 0.15,
      "b2": 0.08,
      "b3": 0.9,
      "b5": 0.75,
      "b6": 0.16,
      "b9": 42,
      "vitc": 60,
      "vitd": 0,
      "vite": 0.4,
      "vitk": 25,
      "iron": 2.1,
      "calcium": 43,
      "magnesium": 21,
      "potassium": 200,
      "zinc": 0.3,
      "b4": 5.4,
      "b7": 0.2
    }
  },
  {
    "name": "Mushroom",
    "category": "vegetables",
    "aliases": {
      "de": [
        "champignons",
        "pilz",
        "pilze"
      ],
      "en": [
        "mushrooms"
      ]
    },
    "de": "Champignon",
    "nutrition": {
      "g": 80,
      "fibre": 1,
      "vita": 0,
      "b1": 0.09,
      "b2": 0.35,
      "b3": 3.6,
      "b5": 1.5,
      "b6": 0.1,
      "b9": 17,
      "vitc": 2.1,
      "vitd": 0.2,
      "vite": 0,
      "vitk": 0,
      "iron": 0.5,
      "calcium": 3,
      "magnesium": 9,
      "potassium": 318,
      "zinc": 0.5,
      "selenium": 9,
      "b4": 6.5,
      "b7": 2
    },
    "legacyLabels": {
      "Mushrooms": "Pilze"
    }
  },
  {
    "name": "Okra",
    "category": "vegetables",
    "de": "Okra",
    "nutrition": {
      "g": 80,
      "fibre": 3.2,
      "vita": 36,
      "b1": 0.2,
      "b2": 0.06,
      "b3": 1,
      "b5": 0.24,
      "b6": 0.22,
      "b9": 88,
      "vitc": 23,
      "vitd": 0,
      "vite": 0.4,
      "vitk": 53,
      "iron": 0.6,
      "calcium": 82,
      "magnesium": 57,
      "potassium": 299,
      "zinc": 0.6,
      "b4": 6.4,
      "b7": 0.3
    }
  },
  {
    "name": "Onion",
    "category": "vegetables",
    "aliases": {
      "de": [
        "zwiebeln"
      ],
      "en": [
        "onions"
      ]
    },
    "de": "Zwiebel",
    "nutrition": {
      "g": 80,
      "fibre": 1.7,
      "vita": 0,
      "b1": 0.05,
      "b2": 0.03,
      "b3": 0.1,
      "b5": 0.12,
      "b6": 0.12,
      "b9": 19,
      "vitc": 7.4,
      "vitd": 0,
      "vite": 0,
      "vitk": 0.4,
      "iron": 0.2,
      "calcium": 23,
      "magnesium": 10,
      "potassium": 146,
      "zinc": 0.2,
      "b4": 6.5,
      "b7": 0.2
    },
    "plantId": "onion"
  },
  {
    "name": "Oyster Mushroom",
    "category": "vegetables",
    "aliases": {
      "en": [
        "oyster mushrooms"
      ]
    },
    "de": "Austernpilz",
    "nutrition": {
      "g": 80,
      "fibre": 2,
      "vita": 0,
      "b1": 0.1,
      "b2": 0.35,
      "b3": 4.9,
      "b5": 1.29,
      "b6": 0.11,
      "b9": 38,
      "vitc": 0,
      "vitd": 0.7,
      "vite": 0,
      "vitk": 0,
      "iron": 1.3,
      "calcium": 3,
      "magnesium": 18,
      "potassium": 420,
      "zinc": 0.8,
      "b4": 6.5,
      "b7": 2
    }
  },
  {
    "name": "Pak Choi",
    "category": "vegetables",
    "aliases": {
      "de": [
        "pak-choi"
      ],
      "en": [
        "bok choy"
      ]
    },
    "nutritionKeys": [
      "bok choy"
    ],
    "de": "Pak Choi",
    "nutrition": {
      "g": 80,
      "fibre": 1,
      "vita": 243,
      "b1": 0.04,
      "b2": 0.07,
      "b3": 0.5,
      "b5": 0.09,
      "b6": 0.19,
      "b9": 66,
      "vitc": 45,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 46,
      "iron": 0.8,
      "calcium": 105,
      "magnesium": 19,
      "potassium": 252,
      "zinc": 0.2,
      "b4": 6.4,
      "b7": 0.4
    },
    "legacyLabels": {
      "Bok Choy": "Pak Choi"
    }
  },
  {
    "name": "Parsnip",
    "category": "vegetables",
    "aliases": {
      "en": [
        "parsnips"
      ]
    },
    "de": "Pastinake",
    "nutrition": {
      "g": 80,
      "fibre": 4.9,
      "vita": 0,
      "b1": 0.09,
      "b2": 0.05,
      "b3": 0.7,
      "b5": 0.6,
      "b6": 0.09,
      "b9": 67,
      "vitc": 17,
      "vitd": 0,
      "vite": 1.5,
      "vitk": 23,
      "iron": 0.6,
      "calcium": 36,
      "magnesium": 29,
      "potassium": 375,
      "zinc": 0.6,
      "b4": 6.4,
      "b7": 0.3
    }
  },
  {
    "name": "Peas",
    "category": "vegetables",
    "aliases": {
      "de": [
        "erbse"
      ]
    },
    "de": "Erbsen",
    "nutrition": {
      "g": 80,
      "fibre": 5.7,
      "vita": 38,
      "b1": 0.27,
      "b2": 0.13,
      "b3": 2.1,
      "b5": 0.1,
      "b6": 0.17,
      "b9": 65,
      "vitc": 40,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 25,
      "iron": 1.5,
      "calcium": 25,
      "magnesium": 33,
      "potassium": 244,
      "zinc": 1.2,
      "b4": 28.3,
      "b7": 2
    }
  },
  {
    "name": "Portobello",
    "category": "vegetables",
    "aliases": {
      "en": [
        "portobello mushroom"
      ]
    },
    "de": "Portobello",
    "nutrition": {
      "g": 80,
      "fibre": 1.3,
      "vita": 0,
      "b1": 0.09,
      "b2": 0.33,
      "b3": 3.8,
      "b5": 1.49,
      "b6": 0.15,
      "b9": 17,
      "vitc": 0,
      "vitd": 0.3,
      "vite": 0,
      "vitk": 0,
      "iron": 0.6,
      "calcium": 3,
      "magnesium": 9,
      "potassium": 484,
      "zinc": 0.5,
      "b4": 6.5,
      "b7": 2
    }
  },
  {
    "name": "Potato",
    "category": "vegetables",
    "aliases": {
      "de": [
        "kartoffeln"
      ],
      "en": [
        "potatoes"
      ]
    },
    "de": "Kartoffel",
    "nutrition": {
      "g": 150,
      "fibre": 2.2,
      "vita": 0,
      "b1": 0.08,
      "b2": 0.03,
      "b3": 1.1,
      "b5": 0.3,
      "b6": 0.3,
      "b9": 16,
      "vitc": 19,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 2,
      "iron": 0.8,
      "calcium": 12,
      "magnesium": 23,
      "potassium": 421,
      "zinc": 0.3,
      "b4": 10,
      "b7": 0.1
    }
  },
  {
    "name": "Pumpkin",
    "category": "vegetables",
    "de": "Kürbis",
    "nutrition": {
      "g": 80,
      "fibre": 0.5,
      "vita": 426,
      "b1": 0.05,
      "b2": 0.11,
      "b3": 0.6,
      "b5": 0.3,
      "b6": 0.06,
      "b9": 16,
      "vitc": 9,
      "vitd": 0,
      "vite": 1.1,
      "vitk": 1,
      "iron": 0.8,
      "calcium": 21,
      "magnesium": 12,
      "potassium": 340,
      "zinc": 0.3,
      "b4": 6.4,
      "b7": 0.3
    },
    "plantId": "pumpkin"
  },
  {
    "name": "Radicchio",
    "category": "vegetables",
    "de": "Radicchio",
    "nutrition": {
      "g": 80,
      "fibre": 0.9,
      "vita": 3,
      "b1": 0.02,
      "b2": 0.02,
      "b3": 0.3,
      "b5": 0.15,
      "b6": 0.06,
      "b9": 60,
      "vitc": 8,
      "vitd": 0,
      "vite": 2.3,
      "vitk": 255,
      "iron": 0.6,
      "calcium": 19,
      "magnesium": 13,
      "potassium": 302,
      "zinc": 0.6,
      "b4": 6.4,
      "b7": 0.4
    }
  },
  {
    "name": "Radish",
    "category": "vegetables",
    "de": "Radieschen",
    "nutrition": {
      "g": 80,
      "fibre": 1.6,
      "vita": 0,
      "b1": 0.01,
      "b2": 0.05,
      "b3": 0.3,
      "b5": 0.17,
      "b6": 0.07,
      "b9": 25,
      "vitc": 14.8,
      "vitd": 0,
      "vite": 0,
      "vitk": 1.3,
      "iron": 0.3,
      "calcium": 25,
      "magnesium": 10,
      "potassium": 233,
      "zinc": 0.3,
      "b4": 6.4,
      "b7": 0.3
    }
  },
  {
    "name": "Red Cabbage",
    "category": "vegetables",
    "aliases": {
      "de": [
        "rotkraut",
        "rotkohl",
        "blaukraut"
      ]
    },
    "de": "Rotkraut",
    "nutrition": {
      "g": 80,
      "fibre": 2.1,
      "vita": 56,
      "b1": 0.07,
      "b2": 0.07,
      "b3": 0.4,
      "b5": 0.15,
      "b6": 0.21,
      "b9": 34,
      "vitc": 57,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 38,
      "iron": 0.5,
      "calcium": 45,
      "magnesium": 16,
      "potassium": 243,
      "zinc": 0.2,
      "b4": 6.9,
      "b7": 0.4
    }
  },
  {
    "name": "Red Onion",
    "category": "vegetables",
    "de": "Rote Zwiebel",
    "nutrition": {
      "g": 80,
      "fibre": 1.7,
      "vita": 0,
      "b1": 0.05,
      "b2": 0.03,
      "b3": 0.1,
      "b5": 0.12,
      "b6": 0.12,
      "b9": 19,
      "vitc": 7.4,
      "vitd": 0,
      "vite": 0,
      "vitk": 0.4,
      "iron": 0.2,
      "calcium": 23,
      "magnesium": 10,
      "potassium": 146,
      "zinc": 0.2,
      "b4": 6.5,
      "b7": 0.2
    },
    "plantId": "onion"
  },
  {
    "name": "Rocket",
    "category": "vegetables",
    "aliases": {
      "en": [
        "arugula"
      ]
    },
    "nutritionKeys": [
      "arugula"
    ],
    "de": "Rucola",
    "nutrition": {
      "g": 80,
      "fibre": 1.6,
      "vita": 119,
      "b1": 0.04,
      "b2": 0.09,
      "b3": 0.3,
      "b5": 0.44,
      "b6": 0.07,
      "b9": 97,
      "vitc": 15,
      "vitd": 0,
      "vite": 0.4,
      "vitk": 109,
      "iron": 1.5,
      "calcium": 160,
      "magnesium": 47,
      "potassium": 369,
      "zinc": 0.5,
      "b4": 1.6,
      "b7": 0.4
    },
    "legacyLabels": {
      "Arugula": "Rucola"
    }
  },
  {
    "name": "Romanesco",
    "category": "vegetables",
    "de": "Romanesco",
    "nutrition": {
      "g": 80,
      "fibre": 2,
      "vita": 0,
      "b1": 0.05,
      "b2": 0.06,
      "b3": 0.5,
      "b5": 0.67,
      "b6": 0.18,
      "b9": 57,
      "vitc": 48,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 16,
      "iron": 0.4,
      "calcium": 22,
      "magnesium": 15,
      "potassium": 299,
      "zinc": 0.3,
      "b4": 6.1,
      "b7": 0.5
    }
  },
  {
    "name": "Savoy Cabbage",
    "category": "vegetables",
    "de": "Wirsing",
    "nutrition": {
      "g": 80,
      "fibre": 3.1,
      "vita": 50,
      "b1": 0.07,
      "b2": 0.03,
      "b3": 0.3,
      "b5": 0.19,
      "b6": 0.22,
      "b9": 80,
      "vitc": 31,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 68,
      "iron": 0.4,
      "calcium": 35,
      "magnesium": 18,
      "potassium": 230,
      "zinc": 0.3,
      "b4": 6.9,
      "b7": 0.4
    }
  },
  {
    "name": "Shallot",
    "category": "vegetables",
    "aliases": {
      "en": [
        "shallots"
      ]
    },
    "de": "Schalotte",
    "nutrition": {
      "g": 30,
      "fibre": 3.2,
      "vita": 4,
      "b1": 0.06,
      "b2": 0.02,
      "b3": 0.2,
      "b5": 0.29,
      "b6": 0.35,
      "b9": 34,
      "vitc": 8,
      "vitd": 0,
      "vite": 0,
      "vitk": 0.8,
      "iron": 1.2,
      "calcium": 37,
      "magnesium": 21,
      "potassium": 334,
      "zinc": 0.4,
      "b4": 6.5,
      "b7": 0.3
    }
  },
  {
    "name": "Shiitake",
    "category": "vegetables",
    "aliases": {
      "en": [
        "shiitake mushrooms"
      ]
    },
    "de": "Shiitake",
    "nutrition": {
      "g": 80,
      "fibre": 2.5,
      "vita": 0,
      "b1": 0.02,
      "b2": 0.22,
      "b3": 3.9,
      "b5": 1.5,
      "b6": 0.29,
      "b9": 13,
      "vitc": 0,
      "vitd": 0.4,
      "vite": 0,
      "vitk": 0,
      "iron": 0.4,
      "calcium": 2,
      "magnesium": 20,
      "potassium": 304,
      "zinc": 1,
      "b4": 6.5,
      "b7": 2
    }
  },
  {
    "name": "Spinach",
    "category": "vegetables",
    "de": "Spinat",
    "nutrition": {
      "g": 80,
      "fibre": 2.2,
      "vita": 469,
      "b1": 0.08,
      "b2": 0.19,
      "b3": 0.7,
      "b5": 0.07,
      "b6": 0.2,
      "b9": 194,
      "vitc": 28,
      "vitd": 0,
      "vite": 2,
      "vitk": 483,
      "iron": 2.7,
      "calcium": 99,
      "magnesium": 79,
      "potassium": 558,
      "zinc": 0.5,
      "b4": 6,
      "b7": 0.2
    }
  },
  {
    "name": "Spring Onion",
    "category": "vegetables",
    "aliases": {
      "de": [
        "frühlingszwiebeln"
      ],
      "en": [
        "scallion",
        "scallions",
        "spring onions"
      ]
    },
    "de": "Frühlingszwiebel",
    "nutrition": {
      "g": 30,
      "fibre": 2.6,
      "vita": 50,
      "b1": 0.06,
      "b2": 0.08,
      "b3": 0.5,
      "b5": 0.18,
      "b6": 0.06,
      "b9": 64,
      "vitc": 18,
      "vitd": 0,
      "vite": 0.6,
      "vitk": 207,
      "iron": 1.5,
      "calcium": 72,
      "magnesium": 20,
      "potassium": 276,
      "zinc": 0.4,
      "b4": 6.5,
      "b7": 0.3
    }
  },
  {
    "name": "Squash",
    "category": "vegetables",
    "de": "Kürbis",
    "nutrition": {
      "g": 80,
      "fibre": 2,
      "vita": 532,
      "b1": 0.1,
      "b2": 0.02,
      "b3": 1.2,
      "b5": 0.4,
      "b6": 0.15,
      "b9": 27,
      "vitc": 21,
      "vitd": 0,
      "vite": 1.4,
      "vitk": 1,
      "iron": 0.7,
      "calcium": 48,
      "magnesium": 34,
      "potassium": 352,
      "zinc": 0.2,
      "b4": 6.4,
      "b7": 0.3
    }
  },
  {
    "name": "Swede",
    "category": "vegetables",
    "de": "Steckrübe",
    "nutrition": {
      "g": 80,
      "fibre": 2.3,
      "vita": 1,
      "b1": 0.09,
      "b2": 0.04,
      "b3": 0.7,
      "b5": 0.16,
      "b6": 0.1,
      "b9": 21,
      "vitc": 25,
      "vitd": 0,
      "vite": 0.3,
      "vitk": 0.3,
      "iron": 0.4,
      "calcium": 43,
      "magnesium": 20,
      "potassium": 305,
      "zinc": 0.2,
      "b4": 6.4,
      "b7": 0.3
    }
  },
  {
    "name": "Sweet Corn",
    "category": "vegetables",
    "aliases": {
      "de": [
        "zuckermais",
        "maiskolben"
      ],
      "en": [
        "corn",
        "maize"
      ]
    },
    "de": "Mais",
    "nutrition": {
      "g": 80,
      "fibre": 2.4,
      "vita": 11,
      "b1": 0.2,
      "b2": 0.06,
      "b3": 1.7,
      "b5": 0.76,
      "b6": 0.09,
      "b9": 46,
      "vitc": 6.8,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 0.4,
      "iron": 0.5,
      "calcium": 2,
      "magnesium": 37,
      "potassium": 270,
      "zinc": 0.5,
      "b4": 10,
      "b7": 0.4
    }
  },
  {
    "name": "Sweet Potato",
    "category": "vegetables",
    "aliases": {
      "de": [
        "süßkartoffeln"
      ]
    },
    "de": "Süßkartoffel",
    "nutrition": {
      "g": 130,
      "fibre": 3,
      "vita": 961,
      "b1": 0.08,
      "b2": 0.06,
      "b3": 0.6,
      "b5": 0.8,
      "b6": 0.29,
      "b9": 11,
      "vitc": 2.4,
      "vitd": 0,
      "vite": 0.3,
      "vitk": 2,
      "iron": 0.6,
      "calcium": 30,
      "magnesium": 25,
      "potassium": 337,
      "zinc": 0.3,
      "b4": 13,
      "b7": 0.3
    }
  },
  {
    "name": "Swiss Chard",
    "category": "vegetables",
    "aliases": {
      "en": [
        "chard"
      ]
    },
    "nutritionKeys": [
      "chard"
    ],
    "de": "Mangold",
    "nutrition": {
      "g": 80,
      "fibre": 1.6,
      "vita": 306,
      "b1": 0.04,
      "b2": 0.09,
      "b3": 0.4,
      "b5": 0.17,
      "b6": 0.11,
      "b9": 14,
      "vitc": 30,
      "vitd": 0,
      "vite": 1.9,
      "vitk": 830,
      "iron": 1.8,
      "calcium": 51,
      "magnesium": 81,
      "potassium": 379,
      "zinc": 0.4,
      "b4": 3.1,
      "b7": 0.3
    },
    "legacyLabels": {
      "Chard": "Mangold"
    }
  },
  {
    "name": "Taro",
    "category": "vegetables",
    "de": "Taro",
    "nutrition": {
      "g": 130,
      "fibre": 4.1,
      "vita": 2,
      "b1": 0.09,
      "b2": 0.03,
      "b3": 0.6,
      "b5": 0.3,
      "b6": 0.28,
      "b9": 22,
      "vitc": 4.5,
      "vitd": 0,
      "vite": 2.4,
      "vitk": 1,
      "iron": 0.6,
      "calcium": 43,
      "magnesium": 33,
      "potassium": 591,
      "zinc": 0.2,
      "b4": 6.4,
      "b7": 0.3
    }
  },
  {
    "name": "Tenderstem Broccoli",
    "category": "vegetables",
    "aliases": {
      "en": [
        "tenderstem"
      ]
    },
    "de": "Brokkolini",
    "nutrition": {
      "g": 80,
      "fibre": 2.6,
      "vita": 31,
      "b1": 0.07,
      "b2": 0.12,
      "b3": 0.6,
      "b5": 0.57,
      "b6": 0.18,
      "b9": 63,
      "vitc": 89,
      "vitd": 0,
      "vite": 0.8,
      "vitk": 102,
      "iron": 0.7,
      "calcium": 47,
      "magnesium": 21,
      "potassium": 316,
      "zinc": 0.4,
      "b4": 6.1,
      "b7": 0.5
    }
  },
  {
    "name": "Tomato",
    "category": "vegetables",
    "aliases": {
      "de": [
        "tomaten"
      ],
      "en": [
        "tomatoes"
      ]
    },
    "de": "Tomate",
    "nutrition": {
      "g": 80,
      "fibre": 1.2,
      "vita": 42,
      "b1": 0.04,
      "b2": 0.02,
      "b3": 0.6,
      "b5": 0.09,
      "b6": 0.08,
      "b9": 15,
      "vitc": 13.7,
      "vitd": 0,
      "vite": 0.5,
      "vitk": 8,
      "iron": 0.3,
      "calcium": 10,
      "magnesium": 11,
      "potassium": 237,
      "zinc": 0.2,
      "b4": 6.7,
      "b7": 0.1
    }
  },
  {
    "name": "Turnip",
    "category": "vegetables",
    "aliases": {
      "en": [
        "turnips"
      ]
    },
    "de": "Rübe",
    "nutrition": {
      "g": 80,
      "fibre": 1.8,
      "vita": 0,
      "b1": 0.04,
      "b2": 0.03,
      "b3": 0.4,
      "b5": 0.2,
      "b6": 0.09,
      "b9": 15,
      "vitc": 21,
      "vitd": 0,
      "vite": 0,
      "vitk": 0.1,
      "iron": 0.3,
      "calcium": 30,
      "magnesium": 11,
      "potassium": 191,
      "zinc": 0.3,
      "b4": 6.4,
      "b7": 0.3
    }
  },
  {
    "name": "Watercress",
    "category": "vegetables",
    "aliases": {
      "de": [
        "brunnenkresse"
      ]
    },
    "de": "Brunnenkresse",
    "nutrition": {
      "g": 80,
      "fibre": 0.5,
      "vita": 160,
      "b1": 0.09,
      "b2": 0.12,
      "b3": 0.2,
      "b5": 0.31,
      "b6": 0.13,
      "b9": 9,
      "vitc": 43,
      "vitd": 0,
      "vite": 1,
      "vitk": 250,
      "iron": 0.2,
      "calcium": 120,
      "magnesium": 21,
      "potassium": 330,
      "zinc": 0.1,
      "b4": 1.6,
      "b7": 0.4
    }
  },
  {
    "name": "White Cabbage",
    "category": "vegetables",
    "de": "Weißkohl",
    "nutrition": {
      "g": 80,
      "fibre": 2.5,
      "vita": 5,
      "b1": 0.06,
      "b2": 0.04,
      "b3": 0.2,
      "b5": 0.21,
      "b6": 0.12,
      "b9": 43,
      "vitc": 36,
      "vitd": 0,
      "vite": 0.2,
      "vitk": 76,
      "iron": 0.5,
      "calcium": 40,
      "magnesium": 12,
      "potassium": 170,
      "zinc": 0.2,
      "b4": 6.9,
      "b7": 0.4
    },
    "plantId": "white cabbage"
  },
  {
    "name": "Yam",
    "category": "vegetables",
    "de": "Yams",
    "nutrition": {
      "g": 130,
      "fibre": 4.1,
      "vita": 7,
      "b1": 0.11,
      "b2": 0.03,
      "b3": 0.6,
      "b5": 0.31,
      "b6": 0.29,
      "b9": 23,
      "vitc": 17,
      "vitd": 0,
      "vite": 0.4,
      "vitk": 2,
      "iron": 0.5,
      "calcium": 17,
      "magnesium": 21,
      "potassium": 816,
      "zinc": 0.2,
      "b4": 6.4,
      "b7": 0.3
    }
  },
  {
    "name": "Apple",
    "category": "fruits",
    "aliases": {
      "de": [
        "äpfel"
      ],
      "en": [
        "apples"
      ]
    },
    "de": "Apfel",
    "nutrition": {
      "g": 150,
      "fibre": 2.4,
      "vita": 3,
      "b1": 0.02,
      "b2": 0.03,
      "b3": 0.1,
      "b5": 0.06,
      "b6": 0.04,
      "b9": 3,
      "vitc": 4.6,
      "vitd": 0,
      "vite": 0.2,
      "vitk": 2,
      "iron": 0.1,
      "calcium": 6,
      "magnesium": 5,
      "potassium": 107,
      "zinc": 0,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Apricot",
    "category": "fruits",
    "aliases": {
      "de": [
        "aprikosen"
      ],
      "en": [
        "apricots"
      ]
    },
    "de": "Aprikose",
    "nutrition": {
      "g": 80,
      "fibre": 2,
      "vita": 96,
      "b1": 0.03,
      "b2": 0.04,
      "b3": 0.6,
      "b5": 0.24,
      "b6": 0.05,
      "b9": 9,
      "vitc": 10,
      "vitd": 0,
      "vite": 0.9,
      "vitk": 3,
      "iron": 0.4,
      "calcium": 13,
      "magnesium": 10,
      "potassium": 259,
      "zinc": 0.2,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Banana",
    "category": "fruits",
    "aliases": {
      "de": [
        "bananen"
      ],
      "en": [
        "bananas"
      ]
    },
    "de": "Banane",
    "nutrition": {
      "g": 120,
      "fibre": 2.6,
      "vita": 3,
      "b1": 0.03,
      "b2": 0.07,
      "b3": 0.7,
      "b5": 0.33,
      "b6": 0.37,
      "b9": 20,
      "vitc": 8.7,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 0.5,
      "iron": 0.3,
      "calcium": 5,
      "magnesium": 27,
      "potassium": 358,
      "zinc": 0.2,
      "b4": 9.8,
      "b7": 0.4
    }
  },
  {
    "name": "Blackberry",
    "category": "fruits",
    "aliases": {
      "de": [
        "brombeeren"
      ],
      "en": [
        "blackberries"
      ]
    },
    "de": "Brombeere",
    "nutrition": {
      "g": 80,
      "fibre": 5.3,
      "vita": 11,
      "b1": 0.02,
      "b2": 0.03,
      "b3": 0.6,
      "b5": 0.28,
      "b6": 0.03,
      "b9": 25,
      "vitc": 21,
      "vitd": 0,
      "vite": 1.2,
      "vitk": 20,
      "iron": 0.6,
      "calcium": 29,
      "magnesium": 20,
      "potassium": 162,
      "zinc": 0.5,
      "b4": 6.5,
      "b7": 0.3
    }
  },
  {
    "name": "Blackcurrant",
    "category": "fruits",
    "de": "Schwarze Johannisbeere",
    "nutrition": {
      "g": 80,
      "fibre": 3.6,
      "vita": 12,
      "b1": 0.05,
      "b2": 0.05,
      "b3": 0.3,
      "b5": 0.4,
      "b6": 0.07,
      "b9": 6,
      "vitc": 181,
      "vitd": 0,
      "vite": 1,
      "vitk": 19,
      "iron": 1.5,
      "calcium": 55,
      "magnesium": 24,
      "potassium": 322,
      "zinc": 0.3,
      "b4": 4.7,
      "b7": 0.3
    }
  },
  {
    "name": "Blueberry",
    "category": "fruits",
    "aliases": {
      "de": [
        "heidelbeere",
        "heidelbeeren",
        "blaubeeren"
      ],
      "en": [
        "blueberries"
      ]
    },
    "de": "Blaubeere",
    "nutrition": {
      "g": 80,
      "fibre": 2.4,
      "vita": 3,
      "b1": 0.04,
      "b2": 0.04,
      "b3": 0.4,
      "b5": 0.12,
      "b6": 0.05,
      "b9": 6,
      "vitc": 9.7,
      "vitd": 0,
      "vite": 0.6,
      "vitk": 19,
      "iron": 0.3,
      "calcium": 6,
      "magnesium": 6,
      "potassium": 77,
      "zinc": 0.2,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Cherry",
    "category": "fruits",
    "aliases": {
      "de": [
        "kirschen"
      ],
      "en": [
        "cherries"
      ]
    },
    "de": "Kirsche",
    "nutrition": {
      "g": 80,
      "fibre": 1.6,
      "vita": 3,
      "b1": 0.03,
      "b2": 0.03,
      "b3": 0.2,
      "b5": 0.2,
      "b6": 0.05,
      "b9": 4,
      "vitc": 7,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 2,
      "iron": 0.4,
      "calcium": 13,
      "magnesium": 11,
      "potassium": 222,
      "zinc": 0.1,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Clementine",
    "category": "fruits",
    "aliases": {
      "de": [
        "clementinen"
      ],
      "en": [
        "clementines"
      ]
    },
    "de": "Clementine",
    "nutrition": {
      "b4": 6.5,
      "b7": 0.4
    }
  },
  {
    "name": "Cranberry",
    "category": "fruits",
    "aliases": {
      "de": [
        "cranberrys"
      ],
      "en": [
        "cranberries"
      ]
    },
    "de": "Cranberry",
    "nutrition": {
      "g": 80,
      "fibre": 3.6,
      "vita": 3,
      "b1": 0.01,
      "b2": 0.02,
      "b3": 0.1,
      "b5": 0.29,
      "b6": 0.06,
      "b9": 1,
      "vitc": 13.3,
      "vitd": 0,
      "vite": 1.3,
      "vitk": 5,
      "iron": 0.3,
      "calcium": 8,
      "magnesium": 6,
      "potassium": 85,
      "zinc": 0.1,
      "b4": 3,
      "b7": 0.3
    }
  },
  {
    "name": "Date",
    "category": "fruits",
    "aliases": {
      "de": [
        "datteln"
      ]
    },
    "de": "Dattel",
    "nutrition": {
      "g": 30,
      "fibre": 8,
      "vita": 0,
      "b1": 0.05,
      "b2": 0.06,
      "b3": 1.6,
      "b5": 0.81,
      "b6": 0.25,
      "b9": 15,
      "vitc": 0.4,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 3,
      "iron": 0.9,
      "calcium": 64,
      "magnesium": 54,
      "potassium": 696,
      "zinc": 0.4,
      "b4": 6.5,
      "b7": 0.4
    }
  },
  {
    "name": "Dragon Fruit",
    "category": "fruits",
    "de": "Drachenfrucht",
    "nutrition": {
      "g": 150,
      "fibre": 3,
      "vita": 0,
      "b1": 0.04,
      "b2": 0.05,
      "b3": 0.4,
      "b5": 0.22,
      "b6": 0.04,
      "b9": 6,
      "vitc": 9,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 0,
      "iron": 0.3,
      "calcium": 18,
      "magnesium": 40,
      "potassium": 436,
      "zinc": 0.4,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Elderberry",
    "category": "fruits",
    "aliases": {
      "de": [
        "holunderbeeren"
      ],
      "en": [
        "elderberries"
      ]
    },
    "de": "Holunderbeere",
    "nutrition": {
      "g": 80,
      "fibre": 7,
      "vita": 30,
      "b1": 0.07,
      "b2": 0.06,
      "b3": 0.5,
      "b5": 0.14,
      "b6": 0.23,
      "b9": 6,
      "vitc": 36,
      "vitd": 0,
      "vite": 0.9,
      "vitk": 0,
      "iron": 1.6,
      "calcium": 38,
      "magnesium": 5,
      "potassium": 280,
      "zinc": 0.1,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Fig",
    "category": "fruits",
    "aliases": {
      "de": [
        "feigen"
      ],
      "en": [
        "figs"
      ]
    },
    "de": "Feige",
    "nutrition": {
      "g": 80,
      "fibre": 2.9,
      "vita": 7,
      "b1": 0.06,
      "b2": 0.05,
      "b3": 0.4,
      "b5": 0.3,
      "b6": 0.11,
      "b9": 6,
      "vitc": 2,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 4,
      "iron": 0.4,
      "calcium": 35,
      "magnesium": 17,
      "potassium": 232,
      "zinc": 0.2,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Gooseberry",
    "category": "fruits",
    "aliases": {
      "de": [
        "stachelbeeren"
      ],
      "en": [
        "gooseberries"
      ]
    },
    "de": "Stachelbeere",
    "nutrition": {
      "g": 80,
      "fibre": 4.3,
      "vita": 11,
      "b1": 0.04,
      "b2": 0.03,
      "b3": 0.3,
      "b5": 0.29,
      "b6": 0.06,
      "b9": 6,
      "vitc": 28,
      "vitd": 0,
      "vite": 0.4,
      "vitk": 10,
      "iron": 0.3,
      "calcium": 25,
      "magnesium": 10,
      "potassium": 198,
      "zinc": 0.1,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Grape",
    "category": "fruits",
    "aliases": {
      "de": [
        "weintrauben"
      ],
      "en": [
        "grapes"
      ]
    },
    "de": "Weintraube",
    "nutrition": {
      "g": 80,
      "fibre": 0.9,
      "vita": 3,
      "b1": 0.07,
      "b2": 0.07,
      "b3": 0.2,
      "b5": 0.05,
      "b6": 0.09,
      "b9": 2,
      "vitc": 10,
      "vitd": 0,
      "vite": 0.2,
      "vitk": 14,
      "iron": 0.4,
      "calcium": 10,
      "magnesium": 7,
      "potassium": 191,
      "zinc": 0.1,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Grapefruit",
    "category": "fruits",
    "de": "Grapefruit",
    "nutrition": {
      "g": 150,
      "fibre": 1.6,
      "vita": 23,
      "b1": 0.04,
      "b2": 0.02,
      "b3": 0.3,
      "b5": 0.28,
      "b6": 0.05,
      "b9": 13,
      "vitc": 38,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 0,
      "iron": 0.1,
      "calcium": 22,
      "magnesium": 9,
      "potassium": 135,
      "zinc": 0.1,
      "b4": 6.5,
      "b7": 0.4
    }
  },
  {
    "name": "Guava",
    "category": "fruits",
    "de": "Guave",
    "nutrition": {
      "g": 100,
      "fibre": 5.4,
      "vita": 31,
      "b1": 0.07,
      "b2": 0.04,
      "b3": 1.1,
      "b5": 0.45,
      "b6": 0.11,
      "b9": 49,
      "vitc": 228,
      "vitd": 0,
      "vite": 0.7,
      "vitk": 2,
      "iron": 0.3,
      "calcium": 18,
      "magnesium": 22,
      "potassium": 417,
      "zinc": 0.2,
      "b4": 6.5,
      "b7": 0.4
    }
  },
  {
    "name": "Jackfruit",
    "category": "fruits",
    "de": "Jackfrucht",
    "nutrition": {
      "g": 150,
      "fibre": 1.5,
      "vita": 5,
      "b1": 0.11,
      "b2": 0.11,
      "b3": 0.9,
      "b5": 0.24,
      "b6": 0.33,
      "b9": 24,
      "vitc": 13.7,
      "vitd": 0,
      "vite": 0.3,
      "vitk": 0,
      "iron": 0.2,
      "calcium": 24,
      "magnesium": 29,
      "potassium": 448,
      "zinc": 0.4,
      "b4": 6.5,
      "b7": 0.3
    }
  },
  {
    "name": "Kiwi",
    "category": "fruits",
    "aliases": {
      "de": [
        "kiwifrucht",
        "kiwis"
      ],
      "en": [
        "kiwis"
      ]
    },
    "de": "Kiwi",
    "nutrition": {
      "g": 80,
      "fibre": 3,
      "vita": 4,
      "b1": 0.03,
      "b2": 0.03,
      "b3": 0.3,
      "b5": 0.18,
      "b6": 0.06,
      "b9": 25,
      "vitc": 92,
      "vitd": 0,
      "vite": 1.5,
      "vitk": 40,
      "iron": 0.3,
      "calcium": 34,
      "magnesium": 17,
      "potassium": 312,
      "zinc": 0.1,
      "b4": 6.5,
      "b7": 0.4
    }
  },
  {
    "name": "Lemon",
    "category": "fruits",
    "aliases": {
      "de": [
        "zitronen"
      ],
      "en": [
        "lemons"
      ]
    },
    "de": "Zitrone",
    "nutrition": {
      "g": 30,
      "fibre": 2.8,
      "vita": 1,
      "b1": 0.04,
      "b2": 0.02,
      "b3": 0.1,
      "b5": 0.19,
      "b6": 0.08,
      "b9": 11,
      "vitc": 53,
      "vitd": 0,
      "vite": 0.2,
      "vitk": 0,
      "iron": 0.6,
      "calcium": 26,
      "magnesium": 8,
      "potassium": 138,
      "zinc": 0.1,
      "b4": 6.5,
      "b7": 0.4
    }
  },
  {
    "name": "Lime",
    "category": "fruits",
    "aliases": {
      "de": [
        "limetten"
      ],
      "en": [
        "limes"
      ]
    },
    "de": "Limette",
    "nutrition": {
      "g": 30,
      "fibre": 2.8,
      "vita": 1,
      "b1": 0.03,
      "b2": 0.02,
      "b3": 0.2,
      "b5": 0.22,
      "b6": 0.04,
      "b9": 8,
      "vitc": 29,
      "vitd": 0,
      "vite": 0.2,
      "vitk": 0,
      "iron": 0.6,
      "calcium": 33,
      "magnesium": 6,
      "potassium": 102,
      "zinc": 0.1,
      "b4": 6.5,
      "b7": 0.4
    }
  },
  {
    "name": "Lychee",
    "category": "fruits",
    "de": "Lychee",
    "nutrition": {
      "g": 80,
      "fibre": 1.3,
      "vita": 0,
      "b1": 0.01,
      "b2": 0.07,
      "b3": 0.6,
      "b5": 0.28,
      "b6": 0.1,
      "b9": 14,
      "vitc": 72,
      "vitd": 0,
      "vite": 0,
      "vitk": 0,
      "iron": 0.3,
      "calcium": 5,
      "magnesium": 10,
      "potassium": 171,
      "zinc": 0.1,
      "b4": 6.5,
      "b7": 0.4
    }
  },
  {
    "name": "Mango",
    "category": "fruits",
    "aliases": {
      "de": [
        "mangos"
      ],
      "en": [
        "mangoes",
        "mangos"
      ]
    },
    "de": "Mango",
    "nutrition": {
      "g": 150,
      "fibre": 1.6,
      "vita": 54,
      "b1": 0.03,
      "b2": 0.04,
      "b3": 0.7,
      "b5": 0.2,
      "b6": 0.12,
      "b9": 43,
      "vitc": 36,
      "vitd": 0,
      "vite": 0.9,
      "vitk": 4,
      "iron": 0.2,
      "calcium": 11,
      "magnesium": 10,
      "potassium": 168,
      "zinc": 0.1,
      "b4": 6.5,
      "b7": 0.4
    }
  },
  {
    "name": "Melon",
    "category": "fruits",
    "aliases": {
      "de": [
        "melonen"
      ],
      "en": [
        "melons"
      ]
    },
    "de": "Melone",
    "nutrition": {
      "g": 150,
      "fibre": 0.9,
      "vita": 169,
      "b1": 0.04,
      "b2": 0.02,
      "b3": 0.7,
      "b5": 0.11,
      "b6": 0.07,
      "b9": 21,
      "vitc": 36,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 2,
      "iron": 0.2,
      "calcium": 9,
      "magnesium": 12,
      "potassium": 267,
      "zinc": 0.2,
      "b4": 6.5,
      "b7": 0.4
    }
  },
  {
    "name": "Nectarine",
    "category": "fruits",
    "aliases": {
      "de": [
        "nektarinen"
      ],
      "en": [
        "nectarines"
      ]
    },
    "de": "Nektarine",
    "nutrition": {
      "g": 150,
      "fibre": 1.7,
      "vita": 17,
      "b1": 0.03,
      "b2": 0.03,
      "b3": 1.1,
      "b5": 0.22,
      "b6": 0.02,
      "b9": 5,
      "vitc": 5.4,
      "vitd": 0,
      "vite": 0.8,
      "vitk": 2,
      "iron": 0.3,
      "calcium": 6,
      "magnesium": 9,
      "potassium": 201,
      "zinc": 0.2,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Orange",
    "category": "fruits",
    "aliases": {
      "de": [
        "orangen"
      ],
      "en": [
        "oranges"
      ]
    },
    "de": "Orange",
    "nutrition": {
      "g": 150,
      "fibre": 2.4,
      "vita": 11,
      "b1": 0.09,
      "b2": 0.04,
      "b3": 0.4,
      "b5": 0.25,
      "b6": 0.06,
      "b9": 30,
      "vitc": 53,
      "vitd": 0,
      "vite": 0.2,
      "vitk": 0,
      "iron": 0.1,
      "calcium": 40,
      "magnesium": 10,
      "potassium": 181,
      "zinc": 0.1,
      "b4": 6.5,
      "b7": 0.4
    }
  },
  {
    "name": "Papaya",
    "category": "fruits",
    "aliases": {
      "de": [
        "papayas"
      ]
    },
    "de": "Papaya",
    "nutrition": {
      "g": 150,
      "fibre": 1.7,
      "vita": 47,
      "b1": 0.02,
      "b2": 0.03,
      "b3": 0.4,
      "b5": 0.19,
      "b6": 0.04,
      "b9": 37,
      "vitc": 62,
      "vitd": 0,
      "vite": 0.3,
      "vitk": 2,
      "iron": 0.3,
      "calcium": 20,
      "magnesium": 21,
      "potassium": 182,
      "zinc": 0.1,
      "b4": 6.5,
      "b7": 0.4
    }
  },
  {
    "name": "Passion Fruit",
    "category": "fruits",
    "de": "Passionsfrucht",
    "nutrition": {
      "g": 50,
      "fibre": 10.4,
      "vita": 64,
      "b1": 0,
      "b2": 0.13,
      "b3": 1.5,
      "b5": 0.09,
      "b6": 0.1,
      "b9": 14,
      "vitc": 30,
      "vitd": 0,
      "vite": 0,
      "vitk": 0.7,
      "iron": 1.6,
      "calcium": 12,
      "magnesium": 29,
      "potassium": 348,
      "zinc": 0.1,
      "b4": 6.5,
      "b7": 0.4
    }
  },
  {
    "name": "Peach",
    "category": "fruits",
    "aliases": {
      "de": [
        "pfirsiche"
      ],
      "en": [
        "peaches"
      ]
    },
    "de": "Pfirsich",
    "nutrition": {
      "g": 150,
      "fibre": 1.5,
      "vita": 16,
      "b1": 0.02,
      "b2": 0.03,
      "b3": 0.8,
      "b5": 0.15,
      "b6": 0.02,
      "b9": 4,
      "vitc": 6.6,
      "vitd": 0,
      "vite": 0.7,
      "vitk": 3,
      "iron": 0.3,
      "calcium": 6,
      "magnesium": 9,
      "potassium": 190,
      "zinc": 0.2,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Pear",
    "category": "fruits",
    "aliases": {
      "de": [
        "birnen"
      ],
      "en": [
        "pears"
      ]
    },
    "de": "Birne",
    "nutrition": {
      "g": 150,
      "fibre": 3.1,
      "vita": 1,
      "b1": 0.01,
      "b2": 0.03,
      "b3": 0.2,
      "b5": 0.05,
      "b6": 0.03,
      "b9": 7,
      "vitc": 4.3,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 4,
      "iron": 0.2,
      "calcium": 9,
      "magnesium": 7,
      "potassium": 116,
      "zinc": 0.1,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Pineapple",
    "category": "fruits",
    "de": "Ananas",
    "nutrition": {
      "g": 150,
      "fibre": 1.4,
      "vita": 3,
      "b1": 0.08,
      "b2": 0.03,
      "b3": 0.5,
      "b5": 0.21,
      "b6": 0.11,
      "b9": 18,
      "vitc": 47,
      "vitd": 0,
      "vite": 0,
      "vitk": 0.7,
      "iron": 0.3,
      "calcium": 13,
      "magnesium": 12,
      "potassium": 109,
      "zinc": 0.1,
      "b4": 6.5,
      "b7": 0.4
    }
  },
  {
    "name": "Plum",
    "category": "fruits",
    "aliases": {
      "de": [
        "pflaumen"
      ],
      "en": [
        "plums"
      ]
    },
    "de": "Pflaume",
    "nutrition": {
      "g": 80,
      "fibre": 1.4,
      "vita": 17,
      "b1": 0.03,
      "b2": 0.03,
      "b3": 0.4,
      "b5": 0.13,
      "b6": 0.03,
      "b9": 5,
      "vitc": 9.5,
      "vitd": 0,
      "vite": 0.3,
      "vitk": 6,
      "iron": 0.2,
      "calcium": 6,
      "magnesium": 7,
      "potassium": 157,
      "zinc": 0.1,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Pomegranate",
    "category": "fruits",
    "aliases": {
      "de": [
        "granatäpfel"
      ],
      "en": [
        "pomegranates"
      ]
    },
    "de": "Granatapfel",
    "nutrition": {
      "g": 100,
      "fibre": 4,
      "vita": 0,
      "b1": 0.07,
      "b2": 0.05,
      "b3": 0.3,
      "b5": 0.38,
      "b6": 0.08,
      "b9": 38,
      "vitc": 10.2,
      "vitd": 0,
      "vite": 0.6,
      "vitk": 16,
      "iron": 0.3,
      "calcium": 10,
      "magnesium": 12,
      "potassium": 236,
      "zinc": 0.4,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Raspberry",
    "category": "fruits",
    "aliases": {
      "de": [
        "himbeeren"
      ],
      "en": [
        "raspberries"
      ]
    },
    "de": "Himbeere",
    "nutrition": {
      "g": 80,
      "fibre": 6.5,
      "vita": 2,
      "b1": 0.03,
      "b2": 0.04,
      "b3": 0.6,
      "b5": 0.33,
      "b6": 0.06,
      "b9": 21,
      "vitc": 26,
      "vitd": 0,
      "vite": 0.9,
      "vitk": 8,
      "iron": 0.7,
      "calcium": 25,
      "magnesium": 22,
      "potassium": 151,
      "zinc": 0.4,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Redcurrant",
    "category": "fruits",
    "de": "Rote Johannisbeere",
    "nutrition": {
      "g": 80,
      "fibre": 4.3,
      "vita": 4,
      "b1": 0.04,
      "b2": 0.05,
      "b3": 0.1,
      "b5": 0.07,
      "b6": 0.07,
      "b9": 8,
      "vitc": 41,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 11,
      "iron": 1,
      "calcium": 33,
      "magnesium": 13,
      "potassium": 275,
      "zinc": 0.2,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Satsuma",
    "category": "fruits",
    "de": "Satsuma",
    "nutrition": {
      "g": 80,
      "fibre": 1.7,
      "vita": 12,
      "b1": 0.09,
      "b2": 0.04,
      "b3": 0.6,
      "b5": 0.15,
      "b6": 0.08,
      "b9": 24,
      "vitc": 30,
      "vitd": 0,
      "vite": 0.2,
      "vitk": 0,
      "iron": 0.2,
      "calcium": 33,
      "magnesium": 10,
      "potassium": 166,
      "zinc": 0.1,
      "b4": 6.5,
      "b7": 0.4
    }
  },
  {
    "name": "Strawberry",
    "category": "fruits",
    "aliases": {
      "de": [
        "erdbeeren"
      ],
      "en": [
        "strawberries"
      ]
    },
    "de": "Erdbeere",
    "nutrition": {
      "g": 80,
      "fibre": 2,
      "vita": 1,
      "b1": 0.02,
      "b2": 0.02,
      "b3": 0.4,
      "b5": 0.13,
      "b6": 0.05,
      "b9": 24,
      "vitc": 59,
      "vitd": 0,
      "vite": 0.3,
      "vitk": 2,
      "iron": 0.4,
      "calcium": 16,
      "magnesium": 13,
      "potassium": 153,
      "zinc": 0.1,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Tangerine",
    "category": "fruits",
    "aliases": {
      "de": [
        "mandarinen"
      ],
      "en": [
        "tangerines"
      ]
    },
    "de": "Mandarine",
    "nutrition": {
      "g": 80,
      "fibre": 1.8,
      "vita": 34,
      "b1": 0.06,
      "b2": 0.04,
      "b3": 0.4,
      "b5": 0.22,
      "b6": 0.07,
      "b9": 16,
      "vitc": 27,
      "vitd": 0,
      "vite": 0.2,
      "vitk": 0,
      "iron": 0.1,
      "calcium": 37,
      "magnesium": 12,
      "potassium": 166,
      "zinc": 0.1,
      "b4": 6.5,
      "b7": 0.4
    }
  },
  {
    "name": "Watermelon",
    "category": "fruits",
    "aliases": {
      "de": [
        "wassermelonen"
      ],
      "en": [
        "watermelons"
      ]
    },
    "de": "Wassermelone",
    "nutrition": {
      "g": 200,
      "fibre": 0.4,
      "vita": 28,
      "b1": 0.03,
      "b2": 0.02,
      "b3": 0.2,
      "b5": 0.22,
      "b6": 0.05,
      "b9": 3,
      "vitc": 8.1,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 0.1,
      "iron": 0.2,
      "calcium": 7,
      "magnesium": 10,
      "potassium": 112,
      "zinc": 0.1,
      "b4": 6.5,
      "b7": 0.4
    }
  },
  {
    "name": "Chia Seeds",
    "category": "seeds",
    "aliases": {
      "de": [
        "chia"
      ],
      "en": [
        "chia"
      ]
    },
    "de": "Chiasamen",
    "nutrition": {
      "g": 15,
      "fibre": 34.4,
      "vita": 0,
      "b1": 0.62,
      "b2": 0.17,
      "b3": 8.8,
      "b5": 0.94,
      "b6": 0.48,
      "b9": 49,
      "vitc": 1.6,
      "vitd": 0,
      "vite": 0.5,
      "vitk": 0,
      "iron": 7.7,
      "calcium": 631,
      "magnesium": 335,
      "potassium": 407,
      "zinc": 4.6,
      "selenium": 55,
      "b4": 18,
      "b7": 2.5
    }
  },
  {
    "name": "Flaxseeds",
    "category": "seeds",
    "aliases": {
      "en": [
        "flax",
        "flax seeds",
        "ground flax",
        "linseeds"
      ]
    },
    "nutritionKeys": [
      "linseeds"
    ],
    "de": "Leinsamen",
    "nutrition": {
      "g": 15,
      "fibre": 27.3,
      "vita": 0,
      "b1": 1.64,
      "b2": 0.16,
      "b3": 3.1,
      "b5": 0.99,
      "b6": 0.47,
      "b9": 87,
      "vitc": 0.6,
      "vitd": 0,
      "vite": 0.3,
      "vitk": 4,
      "iron": 5.7,
      "calcium": 255,
      "magnesium": 392,
      "potassium": 813,
      "zinc": 4.3,
      "selenium": 25,
      "b4": 17,
      "b7": 2.5
    },
    "legacyLabels": {
      "Linseeds": "Leinsamen"
    }
  },
  {
    "name": "Hemp Seeds",
    "category": "seeds",
    "aliases": {
      "en": [
        "hemp seed"
      ]
    },
    "de": "Hanfsamen",
    "nutrition": {
      "g": 15,
      "fibre": 4,
      "vita": 0,
      "b1": 0.4,
      "b2": 0.11,
      "b3": 9.2,
      "b5": 0.57,
      "b6": 0.12,
      "b9": 110,
      "vitc": 0.5,
      "vitd": 0,
      "vite": 0.8,
      "vitk": 0,
      "iron": 7.9,
      "calcium": 70,
      "magnesium": 700,
      "potassium": 859,
      "zinc": 9.9,
      "b4": 18,
      "b7": 2
    }
  },
  {
    "name": "Pumpkin Seeds",
    "category": "seeds",
    "aliases": {
      "de": [
        "kürbiskern"
      ],
      "en": [
        "pumpkin seed"
      ]
    },
    "de": "Kürbiskerne",
    "nutrition": {
      "g": 20,
      "fibre": 6,
      "vita": 0,
      "b1": 0.27,
      "b2": 0.15,
      "b3": 4.4,
      "b5": 0.75,
      "b6": 0.14,
      "b9": 57,
      "vitc": 1.9,
      "vitd": 0,
      "vite": 0.3,
      "vitk": 7,
      "iron": 8.8,
      "calcium": 46,
      "magnesium": 592,
      "potassium": 809,
      "zinc": 7.8,
      "b4": 40,
      "b7": 1.5
    },
    "plantId": "pumpkin"
  },
  {
    "name": "Sesame Seeds",
    "category": "seeds",
    "aliases": {
      "de": [
        "sesam"
      ],
      "en": [
        "sesame"
      ]
    },
    "de": "Sesamsamen",
    "nutrition": {
      "g": 15,
      "fibre": 11.8,
      "vita": 0,
      "b1": 0.79,
      "b2": 0.25,
      "b3": 4.5,
      "b5": 0.05,
      "b6": 0.79,
      "b9": 97,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.3,
      "vitk": 0,
      "iron": 14.6,
      "calcium": 975,
      "magnesium": 351,
      "potassium": 468,
      "zinc": 7.8,
      "b4": 25,
      "b7": 2
    }
  },
  {
    "name": "Sunflower Seeds",
    "category": "seeds",
    "aliases": {
      "de": [
        "sonnenblumenkern"
      ],
      "en": [
        "sunflower seed"
      ]
    },
    "de": "Sonnenblumenkerne",
    "nutrition": {
      "g": 20,
      "fibre": 8.6,
      "vita": 1,
      "b1": 1.48,
      "b2": 0.36,
      "b3": 8.3,
      "b5": 6.75,
      "b6": 1.35,
      "b9": 227,
      "vitc": 1.4,
      "vitd": 0,
      "vite": 35.2,
      "vitk": 0,
      "iron": 5.3,
      "calcium": 78,
      "magnesium": 325,
      "potassium": 645,
      "zinc": 5,
      "selenium": 79,
      "b4": 55,
      "b7": 5
    }
  },
  {
    "name": "Poppy Seeds",
    "category": "seeds",
    "aliases": {
      "en": [
        "poppy seed"
      ]
    },
    "de": "Mohnsamen",
    "nutrition": {
      "g": 10,
      "fibre": 19.5,
      "vita": 0,
      "b1": 0.85,
      "b2": 0.1,
      "b3": 0.9,
      "b5": 0.32,
      "b6": 0.25,
      "b9": 82,
      "vitc": 1,
      "vitd": 0,
      "vite": 1.8,
      "vitk": 0,
      "iron": 9.8,
      "calcium": 1438,
      "magnesium": 347,
      "potassium": 719,
      "zinc": 7.9,
      "b4": 5,
      "b7": 0.5
    }
  },
  {
    "name": "Almonds",
    "category": "nuts",
    "aliases": {
      "de": [
        "mandel"
      ],
      "en": [
        "almond"
      ]
    },
    "de": "Mandeln",
    "nutrition": {
      "g": 30,
      "fibre": 12.5,
      "vita": 0,
      "b1": 0.21,
      "b2": 1.01,
      "b3": 3.6,
      "b5": 0.47,
      "b6": 0.14,
      "b9": 44,
      "vitc": 0,
      "vitd": 0,
      "vite": 25.6,
      "vitk": 0,
      "iron": 3.7,
      "calcium": 264,
      "magnesium": 270,
      "potassium": 733,
      "zinc": 3.1,
      "b4": 26,
      "b7": 2
    }
  },
  {
    "name": "Brazil Nuts",
    "category": "nuts",
    "aliases": {
      "de": [
        "paranuss"
      ],
      "en": [
        "brazil nut"
      ]
    },
    "de": "Paranüsse",
    "nutrition": {
      "g": 30,
      "fibre": 7.5,
      "vita": 0,
      "b1": 0.62,
      "b2": 0.04,
      "b3": 0.3,
      "b5": 0.18,
      "b6": 0.1,
      "b9": 22,
      "vitc": 0.7,
      "vitd": 0,
      "vite": 5.7,
      "vitk": 0,
      "iron": 2.4,
      "calcium": 160,
      "magnesium": 376,
      "potassium": 659,
      "zinc": 4.1,
      "selenium": 1917,
      "b4": 27,
      "b7": 2
    }
  },
  {
    "name": "Cashews",
    "category": "nuts",
    "aliases": {
      "de": [
        "cashew"
      ],
      "en": [
        "cashew"
      ]
    },
    "de": "Cashewnüsse",
    "nutrition": {
      "g": 30,
      "fibre": 3.3,
      "vita": 0,
      "b1": 0.42,
      "b2": 0.06,
      "b3": 1.1,
      "b5": 0.86,
      "b6": 0.42,
      "b9": 25,
      "vitc": 0.5,
      "vitd": 0,
      "vite": 0.9,
      "vitk": 35,
      "iron": 6.7,
      "calcium": 37,
      "magnesium": 292,
      "potassium": 660,
      "zinc": 5.8,
      "b4": 27,
      "b7": 1.5
    }
  },
  {
    "name": "Hazelnuts",
    "category": "nuts",
    "aliases": {
      "de": [
        "haselnuss"
      ],
      "en": [
        "hazelnut"
      ]
    },
    "de": "Haselnüsse",
    "nutrition": {
      "g": 30,
      "fibre": 9.7,
      "vita": 1,
      "b1": 0.64,
      "b2": 0.11,
      "b3": 1.8,
      "b5": 0.92,
      "b6": 0.56,
      "b9": 113,
      "vitc": 6.3,
      "vitd": 0,
      "vite": 15,
      "vitk": 14,
      "iron": 4.7,
      "calcium": 114,
      "magnesium": 163,
      "potassium": 680,
      "zinc": 2.5,
      "b4": 27,
      "b7": 1.5
    }
  },
  {
    "name": "Macadamia Nuts",
    "category": "nuts",
    "aliases": {
      "en": [
        "macadamia"
      ]
    },
    "de": "Macadamianüsse",
    "nutrition": {
      "g": 30,
      "fibre": 8.6,
      "vita": 0,
      "b1": 1.2,
      "b2": 0.16,
      "b3": 2.5,
      "b5": 0.76,
      "b6": 0.28,
      "b9": 11,
      "vitc": 1.2,
      "vitd": 0,
      "vite": 0.5,
      "vitk": 0,
      "iron": 3.7,
      "calcium": 85,
      "magnesium": 130,
      "potassium": 368,
      "zinc": 1.3,
      "b4": 27,
      "b7": 1.5
    }
  },
  {
    "name": "Peanuts",
    "category": "nuts",
    "aliases": {
      "de": [
        "erdnuss"
      ],
      "en": [
        "peanut"
      ]
    },
    "de": "Erdnüsse",
    "nutrition": {
      "g": 30,
      "fibre": 8.5,
      "vita": 0,
      "b1": 0.64,
      "b2": 0.13,
      "b3": 12.1,
      "b5": 1.77,
      "b6": 0.35,
      "b9": 240,
      "vitc": 0,
      "vitd": 0,
      "vite": 8.3,
      "vitk": 0,
      "iron": 4.6,
      "calcium": 92,
      "magnesium": 168,
      "potassium": 705,
      "zinc": 3.3,
      "b4": 27,
      "b7": 2
    }
  },
  {
    "name": "Pecans",
    "category": "nuts",
    "aliases": {
      "en": [
        "pecan"
      ]
    },
    "de": "Pekannüsse",
    "nutrition": {
      "g": 30,
      "fibre": 9.6,
      "vita": 3,
      "b1": 0.66,
      "b2": 0.13,
      "b3": 1.2,
      "b5": 0.86,
      "b6": 0.21,
      "b9": 22,
      "vitc": 1.1,
      "vitd": 0,
      "vite": 1.4,
      "vitk": 3,
      "iron": 2.5,
      "calcium": 70,
      "magnesium": 121,
      "potassium": 410,
      "zinc": 4.5,
      "b4": 27,
      "b7": 1.5
    }
  },
  {
    "name": "Pine Nuts",
    "category": "nuts",
    "aliases": {
      "en": [
        "pine nut"
      ]
    },
    "de": "Pinienkerne",
    "nutrition": {
      "g": 30,
      "fibre": 3.7,
      "vita": 1,
      "b1": 0.36,
      "b2": 0.23,
      "b3": 4.4,
      "b5": 0.31,
      "b6": 0.09,
      "b9": 34,
      "vitc": 0.8,
      "vitd": 0,
      "vite": 9.3,
      "vitk": 54,
      "iron": 5.5,
      "calcium": 16,
      "magnesium": 251,
      "potassium": 597,
      "zinc": 6.5,
      "b4": 27,
      "b7": 1.5
    }
  },
  {
    "name": "Pistachios",
    "category": "nuts",
    "aliases": {
      "de": [
        "pistazie"
      ],
      "en": [
        "pistachio"
      ]
    },
    "de": "Pistazien",
    "nutrition": {
      "g": 30,
      "fibre": 10.6,
      "vita": 26,
      "b1": 0.87,
      "b2": 0.16,
      "b3": 1.3,
      "b5": 0.52,
      "b6": 1.7,
      "b9": 51,
      "vitc": 5.6,
      "vitd": 0,
      "vite": 2.9,
      "vitk": 14,
      "iron": 3.9,
      "calcium": 105,
      "magnesium": 121,
      "potassium": 1025,
      "zinc": 2.2,
      "b4": 27,
      "b7": 1.5
    }
  },
  {
    "name": "Walnuts",
    "category": "nuts",
    "aliases": {
      "de": [
        "walnuss"
      ],
      "en": [
        "walnut"
      ]
    },
    "de": "Walnüsse",
    "nutrition": {
      "g": 30,
      "fibre": 6.7,
      "vita": 1,
      "b1": 0.34,
      "b2": 0.15,
      "b3": 1.1,
      "b5": 0.57,
      "b6": 0.54,
      "b9": 98,
      "vitc": 1.3,
      "vitd": 0,
      "vite": 0.7,
      "vitk": 3,
      "iron": 2.9,
      "calcium": 98,
      "magnesium": 158,
      "potassium": 441,
      "zinc": 3.1,
      "b4": 23,
      "b7": 1
    }
  },
  {
    "name": "Chickpeas",
    "category": "legumes",
    "aliases": {
      "de": [
        "kichererbse"
      ],
      "en": [
        "chickpea"
      ]
    },
    "de": "Kichererbsen",
    "nutrition": {
      "g": 150,
      "fibre": 7.6,
      "vita": 1,
      "b1": 0.12,
      "b2": 0.06,
      "b3": 0.5,
      "b5": 0.29,
      "b6": 0.14,
      "b9": 172,
      "vitc": 1.3,
      "vitd": 0,
      "vite": 0.4,
      "vitk": 9,
      "iron": 2.9,
      "calcium": 49,
      "magnesium": 48,
      "potassium": 291,
      "zinc": 1.5,
      "b4": 12,
      "b7": 0.6
    }
  },
  {
    "name": "Lentils",
    "category": "legumes",
    "aliases": {
      "de": [
        "linsen",
        "linse"
      ],
      "en": [
        "lentil"
      ]
    },
    "de": "Linsen",
    "nutrition": {
      "g": 150,
      "fibre": 7.9,
      "vita": 1,
      "b1": 0.17,
      "b2": 0.07,
      "b3": 1.1,
      "b5": 0.64,
      "b6": 0.18,
      "b9": 181,
      "vitc": 1.5,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 2,
      "iron": 3.3,
      "calcium": 19,
      "magnesium": 36,
      "potassium": 369,
      "zinc": 1.3,
      "b4": 20,
      "b7": 1.5
    },
    "plantId": "lentils"
  },
  {
    "name": "Red Lentils",
    "category": "legumes",
    "aliases": {
      "en": [
        "red lentil"
      ]
    },
    "de": "Rote Linsen",
    "nutrition": {
      "g": 150,
      "fibre": 7.9,
      "vita": 1,
      "b1": 0.17,
      "b2": 0.07,
      "b3": 1.1,
      "b5": 0.64,
      "b6": 0.18,
      "b9": 181,
      "vitc": 1.5,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 2,
      "iron": 3.3,
      "calcium": 19,
      "magnesium": 36,
      "potassium": 369,
      "zinc": 1.3,
      "b4": 20,
      "b7": 1.5
    },
    "plantId": "lentils"
  },
  {
    "name": "Green Lentils",
    "category": "legumes",
    "aliases": {
      "en": [
        "green lentil"
      ]
    },
    "de": "Grüne Linsen",
    "nutrition": {
      "g": 150,
      "fibre": 7.9,
      "vita": 1,
      "b1": 0.17,
      "b2": 0.07,
      "b3": 1.1,
      "b5": 0.64,
      "b6": 0.18,
      "b9": 181,
      "vitc": 1.5,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 2,
      "iron": 3.3,
      "calcium": 19,
      "magnesium": 36,
      "potassium": 369,
      "zinc": 1.3,
      "b4": 20,
      "b7": 1.5
    },
    "plantId": "lentils"
  },
  {
    "name": "Black Beans",
    "category": "legumes",
    "aliases": {
      "en": [
        "black bean"
      ]
    },
    "de": "Schwarze Bohnen",
    "nutrition": {
      "g": 150,
      "fibre": 8.7,
      "vita": 0,
      "b1": 0.24,
      "b2": 0.06,
      "b3": 0.5,
      "b5": 0.24,
      "b6": 0.07,
      "b9": 149,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.9,
      "vitk": 5,
      "iron": 2.1,
      "calcium": 27,
      "magnesium": 70,
      "potassium": 355,
      "zinc": 1.1,
      "b4": 27,
      "b7": 0.6
    }
  },
  {
    "name": "Kidney Beans",
    "category": "legumes",
    "aliases": {
      "de": [
        "rote bohnen"
      ],
      "en": [
        "kidney bean"
      ]
    },
    "de": "Kidneybohnen",
    "nutrition": {
      "g": 150,
      "fibre": 6.4,
      "vita": 0,
      "b1": 0.14,
      "b2": 0.06,
      "b3": 0.6,
      "b5": 0.22,
      "b6": 0.12,
      "b9": 130,
      "vitc": 1.2,
      "vitd": 0,
      "vite": 0,
      "vitk": 9,
      "iron": 2.9,
      "calcium": 43,
      "magnesium": 45,
      "potassium": 403,
      "zinc": 1.4,
      "b4": 27,
      "b7": 0.6
    }
  },
  {
    "name": "Butter Beans",
    "category": "legumes",
    "aliases": {
      "en": [
        "butter bean",
        "lima bean",
        "lima beans"
      ]
    },
    "de": "Butterbohnen",
    "nutrition": {
      "g": 150,
      "fibre": 5.4,
      "vita": 0,
      "b1": 0.16,
      "b2": 0.05,
      "b3": 0.5,
      "b5": 0.42,
      "b6": 0.16,
      "b9": 83,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.2,
      "vitk": 2,
      "iron": 2.4,
      "calcium": 34,
      "magnesium": 43,
      "potassium": 507,
      "zinc": 0.9,
      "b4": 25,
      "b7": 0.5
    }
  },
  {
    "name": "Cannellini Beans",
    "category": "legumes",
    "aliases": {
      "en": [
        "cannellini"
      ]
    },
    "de": "Cannellini-Bohnen",
    "nutrition": {
      "g": 150,
      "fibre": 6.3,
      "vita": 0,
      "b1": 0.18,
      "b2": 0.05,
      "b3": 0.5,
      "b5": 0.22,
      "b6": 0.1,
      "b9": 88,
      "vitc": 0,
      "vitd": 0,
      "vite": 0,
      "vitk": 5,
      "iron": 3.7,
      "calcium": 90,
      "magnesium": 60,
      "potassium": 561,
      "zinc": 1.6,
      "b4": 25,
      "b7": 0.5
    }
  },
  {
    "name": "Pinto Beans",
    "category": "legumes",
    "aliases": {
      "en": [
        "pinto bean"
      ]
    },
    "de": "Pintobohnen",
    "nutrition": {
      "g": 150,
      "fibre": 9,
      "vita": 0,
      "b1": 0.26,
      "b2": 0.06,
      "b3": 0.5,
      "b5": 0.22,
      "b6": 0.25,
      "b9": 172,
      "vitc": 0.8,
      "vitd": 0,
      "vite": 0.8,
      "vitk": 3,
      "iron": 2.5,
      "calcium": 46,
      "magnesium": 50,
      "potassium": 436,
      "zinc": 1.2,
      "b4": 27,
      "b7": 0.6
    }
  },
  {
    "name": "Mung Beans",
    "category": "legumes",
    "aliases": {
      "en": [
        "mung bean"
      ]
    },
    "de": "Mungbohnen",
    "nutrition": {
      "g": 150,
      "fibre": 7.6,
      "vita": 2,
      "b1": 0.16,
      "b2": 0.06,
      "b3": 0.9,
      "b5": 0.41,
      "b6": 0.07,
      "b9": 159,
      "vitc": 1,
      "vitd": 0,
      "vite": 0.2,
      "vitk": 9,
      "iron": 1.4,
      "calcium": 27,
      "magnesium": 37,
      "potassium": 266,
      "zinc": 0.8,
      "b4": 15,
      "b7": 0.6
    }
  },
  {
    "name": "Broad Beans",
    "category": "legumes",
    "aliases": {
      "en": [
        "broad bean",
        "fava bean",
        "fava beans"
      ]
    },
    "de": "Dicke Bohnen",
    "nutrition": {
      "g": 80,
      "fibre": 5.4,
      "vita": 5,
      "b1": 0.17,
      "b2": 0.11,
      "b3": 1.5,
      "b5": 0.1,
      "b6": 0.07,
      "b9": 104,
      "vitc": 0.8,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 4,
      "iron": 1.5,
      "calcium": 36,
      "magnesium": 38,
      "potassium": 268,
      "zinc": 0.9,
      "b4": 13,
      "b7": 0.5
    }
  },
  {
    "name": "Soybeans",
    "category": "legumes",
    "aliases": {
      "de": [
        "sojabohne",
        "sojabohnen"
      ]
    },
    "de": "Sojabohnen",
    "nutrition": {
      "g": 150,
      "fibre": 6,
      "vita": 1,
      "b1": 0.16,
      "b2": 0.28,
      "b3": 0.4,
      "b5": 0.15,
      "b6": 0.23,
      "b9": 54,
      "vitc": 1.7,
      "vitd": 0,
      "vite": 0.4,
      "vitk": 33,
      "iron": 5.1,
      "calcium": 145,
      "magnesium": 86,
      "potassium": 539,
      "zinc": 1.2,
      "b4": 28,
      "b7": 1
    },
    "plantId": "soybeans"
  },
  {
    "name": "Tofu",
    "category": "legumes",
    "de": "Tofu",
    "nutrition": {
      "g": 120,
      "fibre": 0.3,
      "vita": 0,
      "b1": 0.08,
      "b2": 0.05,
      "b3": 0.2,
      "b5": 0.06,
      "b6": 0.05,
      "b9": 15,
      "vitc": 0.1,
      "vitd": 0,
      "vite": 0,
      "vitk": 2,
      "iron": 1.6,
      "calcium": 350,
      "magnesium": 30,
      "potassium": 121,
      "zinc": 0.8,
      "b4": 27,
      "b7": 1.5
    },
    "plantId": "soybeans"
  },
  {
    "name": "Tempeh",
    "category": "legumes",
    "de": "Tempeh",
    "nutrition": {
      "g": 100,
      "fibre": 9,
      "vita": 0,
      "b1": 0.08,
      "b2": 0.36,
      "b3": 2.6,
      "b5": 0.28,
      "b6": 0.22,
      "b9": 24,
      "vitc": 0,
      "vitd": 0,
      "vite": 0,
      "vitk": 0,
      "iron": 2.7,
      "calcium": 111,
      "magnesium": 81,
      "potassium": 412,
      "zinc": 1.1,
      "b4": 15,
      "b7": 0.8
    },
    "plantId": "soybeans"
  },
  {
    "name": "Raisins",
    "category": "dried fruits",
    "aliases": {
      "en": [
        "raisin"
      ]
    },
    "de": "Rosinen",
    "nutrition": {
      "g": 40,
      "fibre": 3.7,
      "vita": 0,
      "b1": 0.11,
      "b2": 0.13,
      "b3": 0.8,
      "b5": 0.1,
      "b6": 0.17,
      "b9": 5,
      "vitc": 3.3,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 3,
      "iron": 1.9,
      "calcium": 50,
      "magnesium": 32,
      "potassium": 749,
      "zinc": 0.2,
      "b4": 6.5,
      "b7": 0.3
    }
  },
  {
    "name": "Sultanas",
    "category": "dried fruits",
    "aliases": {
      "en": [
        "sultana"
      ]
    },
    "de": "Sultaninen",
    "nutrition": {
      "g": 40,
      "fibre": 3.7,
      "vita": 0,
      "b1": 0.11,
      "b2": 0.13,
      "b3": 0.8,
      "b5": 0.1,
      "b6": 0.17,
      "b9": 5,
      "vitc": 3.3,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 3,
      "iron": 1.9,
      "calcium": 50,
      "magnesium": 32,
      "potassium": 749,
      "zinc": 0.2,
      "b4": 6.5,
      "b7": 0.3
    }
  },
  {
    "name": "Dried Apricots",
    "category": "dried fruits",
    "de": "Getrocknete Aprikosen",
    "nutrition": {
      "g": 40,
      "fibre": 7.3,
      "vita": 180,
      "b1": 0.01,
      "b2": 0.07,
      "b3": 2.6,
      "b5": 0.52,
      "b6": 0.14,
      "b9": 10,
      "vitc": 1,
      "vitd": 0,
      "vite": 4.3,
      "vitk": 3,
      "iron": 2.7,
      "calcium": 55,
      "magnesium": 32,
      "potassium": 1162,
      "zinc": 0.4,
      "b4": 6.5,
      "b7": 0.4
    }
  },
  {
    "name": "Prunes",
    "category": "dried fruits",
    "aliases": {
      "en": [
        "prune"
      ]
    },
    "de": "Dörrpflaumen",
    "nutrition": {
      "g": 40,
      "fibre": 7.1,
      "vita": 39,
      "b1": 0.05,
      "b2": 0.19,
      "b3": 1.9,
      "b5": 0.42,
      "b6": 0.21,
      "b9": 4,
      "vitc": 0.6,
      "vitd": 0,
      "vite": 0.4,
      "vitk": 60,
      "iron": 0.9,
      "calcium": 43,
      "magnesium": 41,
      "potassium": 732,
      "zinc": 0.4,
      "b4": 6.5,
      "b7": 0.3
    }
  },
  {
    "name": "Dried Cranberries",
    "category": "dried fruits",
    "de": "Getrocknete Cranberries",
    "nutrition": {
      "g": 40,
      "fibre": 5.3,
      "vita": 1,
      "b1": 0.01,
      "b2": 0.02,
      "b3": 0.1,
      "b5": 0.22,
      "b6": 0.04,
      "b9": 1,
      "vitc": 0.2,
      "vitd": 0,
      "vite": 2.1,
      "vitk": 5,
      "iron": 0.2,
      "calcium": 9,
      "magnesium": 6,
      "potassium": 49,
      "zinc": 0.1,
      "b4": 3,
      "b7": 0.3
    }
  },
  {
    "name": "Dried Figs",
    "category": "dried fruits",
    "de": "Getrocknete Feigen",
    "nutrition": {
      "g": 40,
      "fibre": 9.8,
      "vita": 0,
      "b1": 0.09,
      "b2": 0.08,
      "b3": 0.6,
      "b5": 0.43,
      "b6": 0.11,
      "b9": 9,
      "vitc": 1.2,
      "vitd": 0,
      "vite": 0.4,
      "vitk": 16,
      "iron": 2,
      "calcium": 162,
      "magnesium": 68,
      "potassium": 680,
      "zinc": 0.6,
      "b4": 6.5,
      "b7": 0.4
    }
  },
  {
    "name": "Dried Mango",
    "category": "dried fruits",
    "de": "Getrocknete Mango",
    "nutrition": {
      "g": 40,
      "fibre": 1.8,
      "vita": 23,
      "b1": 0.07,
      "b2": 0.05,
      "b3": 1.4,
      "b5": 0.13,
      "b6": 0.13,
      "b9": 17,
      "vitc": 11,
      "vitd": 0,
      "vite": 1.9,
      "vitk": 0,
      "iron": 0.5,
      "calcium": 18,
      "magnesium": 19,
      "potassium": 279,
      "zinc": 0.2,
      "b4": 6.5,
      "b7": 0.4
    }
  },
  {
    "name": "Goji Berries",
    "category": "dried fruits",
    "aliases": {
      "de": [
        "goji-beere"
      ],
      "en": [
        "goji berry"
      ]
    },
    "de": "Goji-Beeren",
    "nutrition": {
      "g": 20,
      "fibre": 13,
      "vita": 150,
      "b1": 0.15,
      "b2": 1.3,
      "b3": 4.1,
      "b5": 1,
      "b6": 1,
      "b9": 75,
      "vitc": 29,
      "vitd": 0,
      "vite": 0,
      "vitk": 0,
      "iron": 6.8,
      "calcium": 190,
      "magnesium": 83,
      "potassium": 1132,
      "zinc": 2,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Coconut",
    "category": "more fruits",
    "de": "Kokosnuss",
    "nutrition": {
      "g": 40,
      "fibre": 9,
      "vita": 0,
      "b1": 0.07,
      "b2": 0.02,
      "b3": 0.5,
      "b5": 0.3,
      "b6": 0.05,
      "b9": 26,
      "vitc": 3.3,
      "vitd": 0,
      "vite": 0.2,
      "vitk": 0.2,
      "iron": 2.4,
      "calcium": 14,
      "magnesium": 32,
      "potassium": 356,
      "zinc": 1.1,
      "b4": 6.2,
      "b7": 0.5
    }
  },
  {
    "name": "Mulberry",
    "category": "more fruits",
    "aliases": {
      "de": [
        "maulbeeren"
      ],
      "en": [
        "mulberries"
      ]
    },
    "de": "Maulbeere",
    "nutrition": {
      "g": 80,
      "fibre": 1.7,
      "vita": 1,
      "b1": 0.03,
      "b2": 0.1,
      "b3": 0.6,
      "b5": 0.05,
      "b6": 0.05,
      "b9": 6,
      "vitc": 36.4,
      "vitd": 0,
      "vite": 0.9,
      "vitk": 7,
      "iron": 1.9,
      "calcium": 39,
      "magnesium": 18,
      "potassium": 194,
      "zinc": 0.1,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Persimmon",
    "category": "more fruits",
    "aliases": {
      "de": [
        "kakis"
      ]
    },
    "de": "Kaki",
    "nutrition": {
      "g": 100,
      "fibre": 3.6,
      "vita": 81,
      "b1": 0.03,
      "b2": 0.02,
      "b3": 0.1,
      "b5": 0.1,
      "b6": 0.1,
      "b9": 8,
      "vitc": 7.5,
      "vitd": 0,
      "vite": 0.7,
      "vitk": 2,
      "iron": 0.1,
      "calcium": 8,
      "magnesium": 9,
      "potassium": 161,
      "zinc": 0.1,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Plantain",
    "category": "more fruits",
    "de": "Kochbanane",
    "nutrition": {
      "g": 100,
      "fibre": 2.3,
      "vita": 56,
      "b1": 0.05,
      "b2": 0.05,
      "b3": 0.7,
      "b5": 0.26,
      "b6": 0.29,
      "b9": 22,
      "vitc": 18.4,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 0.7,
      "iron": 0.6,
      "calcium": 3,
      "magnesium": 37,
      "potassium": 499,
      "zinc": 0.1,
      "b4": 6.5,
      "b7": 0.3
    }
  },
  {
    "name": "Quince",
    "category": "more fruits",
    "de": "Quitte",
    "nutrition": {
      "g": 100,
      "fibre": 1.9,
      "vita": 2,
      "b1": 0.02,
      "b2": 0.03,
      "b3": 0.2,
      "b5": 0.08,
      "b6": 0.04,
      "b9": 3,
      "vitc": 15,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 0,
      "iron": 0.7,
      "calcium": 11,
      "magnesium": 8,
      "potassium": 197,
      "zinc": 0,
      "b4": 4.3,
      "b7": 0.3
    }
  },
  {
    "name": "Parsley",
    "category": "fresh herbs",
    "de": "Petersilie",
    "nutrition": {
      "g": 10,
      "fibre": 3.3,
      "vita": 421,
      "b1": 0.09,
      "b2": 0.1,
      "b3": 1.3,
      "b5": 0.4,
      "b6": 0.09,
      "b9": 152,
      "vitc": 133,
      "vitd": 0,
      "vite": 0.8,
      "vitk": 1640,
      "iron": 6.2,
      "calcium": 138,
      "magnesium": 50,
      "potassium": 554,
      "zinc": 1.1,
      "b4": 1.6,
      "b7": 0.4
    }
  },
  {
    "name": "Coriander",
    "category": "fresh herbs",
    "aliases": {
      "en": [
        "cilantro"
      ]
    },
    "de": "Koriander",
    "nutrition": {
      "g": 10,
      "fibre": 2.8,
      "vita": 337,
      "b1": 0.07,
      "b2": 0.16,
      "b3": 1.1,
      "b5": 0.57,
      "b6": 0.15,
      "b9": 62,
      "vitc": 27,
      "vitd": 0,
      "vite": 2.5,
      "vitk": 310,
      "iron": 1.8,
      "calcium": 67,
      "magnesium": 26,
      "potassium": 521,
      "zinc": 0.5,
      "b4": 1.6,
      "b7": 0.4
    },
    "plantId": "coriander"
  },
  {
    "name": "Mint",
    "category": "fresh herbs",
    "de": "Minze",
    "nutrition": {
      "g": 10,
      "fibre": 8,
      "vita": 212,
      "b1": 0.08,
      "b2": 0.27,
      "b3": 1,
      "b5": 0.25,
      "b6": 0.13,
      "b9": 114,
      "vitc": 31,
      "vitd": 0,
      "vite": 0.9,
      "vitk": 497,
      "iron": 5.1,
      "calcium": 243,
      "magnesium": 80,
      "potassium": 569,
      "zinc": 1.1,
      "b4": 1.6,
      "b7": 0.4
    }
  },
  {
    "name": "Basil",
    "category": "fresh herbs",
    "de": "Basilikum",
    "nutrition": {
      "g": 10,
      "fibre": 1.6,
      "vita": 264,
      "b1": 0.03,
      "b2": 0.08,
      "b3": 0.9,
      "b5": 0.21,
      "b6": 0.16,
      "b9": 68,
      "vitc": 18,
      "vitd": 0,
      "vite": 0.8,
      "vitk": 415,
      "iron": 3.2,
      "calcium": 177,
      "magnesium": 64,
      "potassium": 295,
      "zinc": 0.8,
      "b4": 1.6,
      "b7": 0.3
    }
  },
  {
    "name": "Dill",
    "category": "fresh herbs",
    "de": "Dill",
    "nutrition": {
      "g": 10,
      "fibre": 2.1,
      "vita": 386,
      "b1": 0.06,
      "b2": 0.3,
      "b3": 1.6,
      "b5": 0.4,
      "b6": 0.19,
      "b9": 150,
      "vitc": 85,
      "vitd": 0,
      "vite": 1,
      "vitk": 55,
      "iron": 6.6,
      "calcium": 208,
      "magnesium": 55,
      "potassium": 738,
      "zinc": 0.9,
      "b4": 1.6,
      "b7": 0.4
    }
  },
  {
    "name": "Oregano",
    "category": "fresh herbs",
    "de": "Oregano",
    "nutrition": {
      "g": 5,
      "fibre": 42.5,
      "vita": 85,
      "b1": 0.18,
      "b2": 0.31,
      "b3": 4.6,
      "b5": 0.92,
      "b6": 1.04,
      "b9": 237,
      "vitc": 2.3,
      "vitd": 0,
      "vite": 18.3,
      "vitk": 622,
      "iron": 36.8,
      "calcium": 1597,
      "magnesium": 270,
      "potassium": 1260,
      "zinc": 2.7,
      "b4": 1.6,
      "b7": 0.4
    }
  },
  {
    "name": "Thyme",
    "category": "fresh herbs",
    "de": "Thymian",
    "nutrition": {
      "g": 5,
      "fibre": 14,
      "vita": 238,
      "b1": 0.05,
      "b2": 0.47,
      "b3": 1.8,
      "b5": 0.41,
      "b6": 0.35,
      "b9": 45,
      "vitc": 160,
      "vitd": 0,
      "vite": 0.5,
      "vitk": 1714,
      "iron": 17.5,
      "calcium": 405,
      "magnesium": 160,
      "potassium": 609,
      "zinc": 1.8,
      "b4": 1.6,
      "b7": 0.4
    }
  },
  {
    "name": "Rosemary",
    "category": "fresh herbs",
    "de": "Rosmarin",
    "nutrition": {
      "g": 5,
      "fibre": 14.1,
      "vita": 146,
      "b1": 0.04,
      "b2": 0.15,
      "b3": 0.9,
      "b5": 0.8,
      "b6": 0.34,
      "b9": 109,
      "vitc": 22,
      "vitd": 0,
      "vite": 0,
      "vitk": 0,
      "iron": 6.6,
      "calcium": 317,
      "magnesium": 91,
      "potassium": 668,
      "zinc": 0.9,
      "b4": 1.6,
      "b7": 0.4
    }
  },
  {
    "name": "Nori",
    "category": "sea vegetables",
    "de": "Nori",
    "nutrition": {
      "g": 5,
      "fibre": 0.3,
      "vita": 260,
      "b1": 0.098,
      "b2": 0.446,
      "b3": 1.47,
      "b5": 0.478,
      "b6": 0.159,
      "b9": 146,
      "vitc": 39,
      "vitd": 0,
      "vite": 1,
      "vitk": 4,
      "iron": 1.8,
      "calcium": 70,
      "magnesium": 2,
      "potassium": 356,
      "zinc": 1.05,
      "b4": 4.7,
      "b7": 0.5
    }
  },
  {
    "name": "Wakame",
    "category": "sea vegetables",
    "de": "Wakame",
    "nutrition": {
      "g": 20,
      "fibre": 0.5,
      "vita": 36,
      "b1": 0.06,
      "b2": 0.23,
      "b3": 1.6,
      "b5": 0.7,
      "b6": 0,
      "b9": 196,
      "vitc": 3,
      "vitd": 0,
      "vite": 1,
      "vitk": 5,
      "iron": 2.2,
      "calcium": 150,
      "magnesium": 107,
      "potassium": 50,
      "zinc": 0.4,
      "b4": 4.7,
      "b7": 0.5
    }
  },
  {
    "name": "Kelp",
    "category": "sea vegetables",
    "de": "Kelp",
    "nutrition": {
      "g": 10,
      "fibre": 1.3,
      "vita": 6,
      "b1": 0.05,
      "b2": 0.15,
      "b3": 0.5,
      "b5": 0.64,
      "b6": 0.01,
      "b9": 180,
      "vitc": 3,
      "vitd": 0,
      "vite": 0.9,
      "vitk": 66,
      "iron": 2.9,
      "calcium": 168,
      "magnesium": 121,
      "potassium": 89,
      "zinc": 1.2,
      "b4": 4.7,
      "b7": 0.5
    }
  },
  {
    "name": "Spirulina",
    "category": "sea vegetables",
    "de": "Spirulina",
    "nutrition": {
      "g": 10,
      "fibre": 3.6,
      "vita": 29,
      "b1": 2.38,
      "b2": 3.67,
      "b3": 12.8,
      "b5": 3.48,
      "b6": 0.36,
      "b9": 94,
      "vitc": 10.1,
      "vitd": 0,
      "vite": 5,
      "vitk": 25,
      "iron": 28.5,
      "calcium": 120,
      "magnesium": 195,
      "potassium": 1363,
      "zinc": 2,
      "b4": 12,
      "b7": 0.5
    }
  },
  {
    "name": "Cavolo Nero",
    "category": "other veg",
    "aliases": {
      "de": [
        "schwarzkohl"
      ]
    },
    "de": "Schwarzkohl",
    "nutrition": {
      "g": 80,
      "fibre": 2,
      "vita": 200,
      "b1": 0.08,
      "b2": 0.1,
      "b3": 0.7,
      "b5": 0.08,
      "b6": 0.2,
      "b9": 100,
      "vitc": 93,
      "vitd": 0,
      "vite": 1,
      "vitk": 500,
      "iron": 1.2,
      "calcium": 130,
      "magnesium": 28,
      "potassium": 450,
      "zinc": 0.4,
      "b4": 0.4,
      "b7": 0.5
    }
  },
  {
    "name": "Purple Sprouting Broccoli",
    "category": "other veg",
    "aliases": {
      "en": [
        "purple broccoli"
      ]
    },
    "de": "Lila Brokkolini",
    "nutrition": {
      "g": 80,
      "fibre": 3.5,
      "vita": 45,
      "b1": 0.07,
      "b2": 0.15,
      "b3": 0.7,
      "b5": 0.6,
      "b6": 0.18,
      "b9": 75,
      "vitc": 100,
      "vitd": 0,
      "vite": 0.9,
      "vitk": 120,
      "iron": 1.2,
      "calcium": 56,
      "magnesium": 22,
      "potassium": 340,
      "zinc": 0.5,
      "b4": 6.1,
      "b7": 0.5
    }
  },
  {
    "name": "Green Asparagus",
    "category": "other veg",
    "de": "Grüner Spargel",
    "nutrition": {
      "g": 80,
      "fibre": 2.1,
      "vita": 38,
      "b1": 0.14,
      "b2": 0.14,
      "b3": 1,
      "b5": 0.27,
      "b6": 0.09,
      "b9": 52,
      "vitc": 5.6,
      "vitd": 0,
      "vite": 1.1,
      "vitk": 42,
      "iron": 2.1,
      "calcium": 24,
      "magnesium": 14,
      "potassium": 202,
      "zinc": 0.5,
      "b4": 17,
      "b7": 0.5
    },
    "plantId": "asparagus"
  },
  {
    "name": "Olives",
    "category": "other veg",
    "de": "Oliven",
    "nutrition": {
      "g": 30,
      "fibre": 3.2,
      "vita": 20,
      "b1": 0.02,
      "b2": 0.01,
      "b3": 0.2,
      "b5": 0.02,
      "b6": 0.03,
      "b9": 3,
      "vitc": 0.9,
      "vitd": 0,
      "vite": 3.8,
      "vitk": 1,
      "iron": 3.3,
      "calcium": 88,
      "magnesium": 11,
      "potassium": 8,
      "zinc": 0.2,
      "b4": 6.4,
      "b7": 0.3
    }
  },
  {
    "name": "Oats",
    "category": "grains",
    "aliases": {
      "de": [
        "hafer"
      ]
    },
    "de": "Haferflocken",
    "nutrition": {
      "g": 40,
      "fibre": 10.6,
      "vita": 0,
      "b1": 0.76,
      "b2": 0.14,
      "b3": 0.96,
      "b5": 1.35,
      "b6": 0.12,
      "b9": 56,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.42,
      "vitk": 2,
      "iron": 4.7,
      "calcium": 54,
      "magnesium": 177,
      "potassium": 429,
      "zinc": 4,
      "selenium": 34,
      "b4": 7.4,
      "b7": 1.5
    }
  },
  {
    "name": "Quinoa",
    "category": "grains",
    "de": "Quinoa",
    "nutrition": {
      "g": 60,
      "fibre": 7,
      "vita": 1,
      "b1": 0.36,
      "b2": 0.32,
      "b3": 1.52,
      "b5": 0.77,
      "b6": 0.49,
      "b9": 184,
      "vitc": 0,
      "vitd": 0,
      "vite": 2.44,
      "vitk": 0,
      "iron": 4.57,
      "calcium": 47,
      "magnesium": 197,
      "potassium": 563,
      "zinc": 3.1,
      "selenium": 8.5,
      "b4": 23,
      "b7": 0.5
    }
  },
  {
    "name": "Brown Rice",
    "category": "grains",
    "de": "Brauner Reis",
    "nutrition": {
      "g": 75,
      "fibre": 3.5,
      "vita": 0,
      "b1": 0.4,
      "b2": 0.09,
      "b3": 5.1,
      "b5": 1.49,
      "b6": 0.51,
      "b9": 20,
      "vitc": 0,
      "vitd": 0,
      "vite": 1.2,
      "vitk": 1.9,
      "iron": 1.5,
      "calcium": 23,
      "magnesium": 143,
      "potassium": 223,
      "zinc": 2,
      "selenium": 23,
      "b4": 2.1,
      "b7": 0.6
    }
  },
  {
    "name": "Barley",
    "category": "grains",
    "de": "Gerste",
    "nutrition": {
      "g": 75,
      "fibre": 15.6,
      "vita": 1,
      "b1": 0.19,
      "b2": 0.11,
      "b3": 4.6,
      "b5": 0.28,
      "b6": 0.26,
      "b9": 23,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.02,
      "vitk": 2.2,
      "iron": 2.5,
      "calcium": 29,
      "magnesium": 79,
      "potassium": 280,
      "zinc": 2.1,
      "selenium": 37,
      "b4": 8.6,
      "b7": 0.3
    }
  },
  {
    "name": "Rye",
    "category": "grains",
    "de": "Roggen",
    "nutrition": {
      "g": 50,
      "fibre": 15.1,
      "vita": 0,
      "b1": 0.32,
      "b2": 0.25,
      "b3": 4.3,
      "b5": 1.45,
      "b6": 0.29,
      "b9": 60,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.85,
      "vitk": 5.9,
      "iron": 2.6,
      "calcium": 24,
      "magnesium": 110,
      "potassium": 510,
      "zinc": 2.6,
      "selenium": 13.9,
      "b4": 8.6,
      "b7": 0.3
    }
  },
  {
    "name": "Buckwheat",
    "category": "grains",
    "de": "Buchweizen",
    "nutrition": {
      "g": 60,
      "fibre": 10,
      "vita": 0,
      "b1": 0.1,
      "b2": 0.43,
      "b3": 7,
      "b5": 1.23,
      "b6": 0.21,
      "b9": 30,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.32,
      "vitk": 7,
      "iron": 2.2,
      "calcium": 18,
      "magnesium": 231,
      "potassium": 460,
      "zinc": 2.4,
      "selenium": 8.3,
      "b4": 8.4,
      "b7": 0.4
    }
  },
  {
    "name": "Millet",
    "category": "grains",
    "de": "Hirse",
    "nutrition": {
      "g": 60,
      "fibre": 8.5,
      "vita": 0,
      "b1": 0.42,
      "b2": 0.29,
      "b3": 4.7,
      "b5": 0.85,
      "b6": 0.38,
      "b9": 85,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.05,
      "vitk": 0.9,
      "iron": 3,
      "calcium": 8,
      "magnesium": 114,
      "potassium": 195,
      "zinc": 1.7,
      "selenium": 2.7,
      "b4": 8.6,
      "b7": 0.3
    }
  },
  {
    "name": "Spelt",
    "category": "grains",
    "de": "Dinkel",
    "nutrition": {
      "g": 75,
      "fibre": 10.7,
      "vita": 0,
      "b1": 0.36,
      "b2": 0.11,
      "b3": 6.8,
      "b5": 1.07,
      "b6": 0.23,
      "b9": 45,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.79,
      "vitk": 3.6,
      "iron": 4.4,
      "calcium": 27,
      "magnesium": 136,
      "potassium": 388,
      "zinc": 3.3,
      "selenium": 11.7,
      "b4": 9.4,
      "b7": 0.4
    }
  },
  {
    "name": "Amaranth",
    "category": "grains",
    "de": "Amaranth",
    "nutrition": {
      "g": 50,
      "fibre": 6.7,
      "vita": 0,
      "b1": 0.12,
      "b2": 0.2,
      "b3": 0.92,
      "b5": 1.46,
      "b6": 0.59,
      "b9": 82,
      "vitc": 4.2,
      "vitd": 0,
      "vite": 1.19,
      "vitk": 0,
      "iron": 7.6,
      "calcium": 159,
      "magnesium": 248,
      "potassium": 508,
      "zinc": 2.87,
      "selenium": 18.7,
      "b4": 8.6,
      "b7": 0.4
    }
  },
  {
    "name": "Teff",
    "category": "grains",
    "de": "Teff",
    "nutrition": {
      "g": 50,
      "fibre": 8,
      "vita": 0,
      "b1": 0.39,
      "b2": 0.27,
      "b3": 3.4,
      "b5": 0.94,
      "b6": 0.48,
      "b9": 12,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.08,
      "vitk": 1.9,
      "iron": 7.6,
      "calcium": 180,
      "magnesium": 184,
      "potassium": 427,
      "zinc": 3.6,
      "selenium": 4.1,
      "b4": 8.6,
      "b7": 0.3
    }
  },
  {
    "name": "Sorghum",
    "category": "grains",
    "de": "Sorghum",
    "nutrition": {
      "g": 60,
      "fibre": 6.7,
      "vita": 0,
      "b1": 0.33,
      "b2": 0.1,
      "b3": 3.7,
      "b5": 0.37,
      "b6": 0.44,
      "b9": 20,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.5,
      "vitk": 0,
      "iron": 3.4,
      "calcium": 13,
      "magnesium": 165,
      "potassium": 363,
      "zinc": 1.7,
      "selenium": 12,
      "b4": 8.6,
      "b7": 0.3
    }
  },
  {
    "name": "Farro",
    "category": "grains",
    "de": "Farro",
    "nutrition": {
      "g": 75,
      "fibre": 11,
      "vita": 0,
      "b1": 0.4,
      "b2": 0.2,
      "b3": 5.6,
      "b5": 0.9,
      "b6": 0.23,
      "b9": 40,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.8,
      "vitk": 3.5,
      "iron": 3.3,
      "calcium": 30,
      "magnesium": 140,
      "potassium": 380,
      "zinc": 3,
      "selenium": 10,
      "b4": 9.4,
      "b7": 0.4
    }
  },
  {
    "name": "Wild Rice",
    "category": "grains",
    "de": "Wildreis",
    "nutrition": {
      "g": 75,
      "fibre": 6.2,
      "vita": 1,
      "b1": 0.12,
      "b2": 0.26,
      "b3": 6.7,
      "b5": 1.07,
      "b6": 0.39,
      "b9": 95,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.85,
      "vitk": 1.9,
      "iron": 1.9,
      "calcium": 21,
      "magnesium": 177,
      "potassium": 427,
      "zinc": 5.96,
      "selenium": 2.8,
      "b4": 2.1,
      "b7": 0.6
    }
  },
  {
    "name": "Bulgur",
    "category": "grains",
    "de": "Bulgur",
    "nutrition": {
      "g": 60,
      "fibre": 18.3,
      "vita": 0,
      "b1": 0.23,
      "b2": 0.12,
      "b3": 5.1,
      "b5": 1.04,
      "b6": 0.34,
      "b9": 27,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.06,
      "vitk": 1.9,
      "iron": 2.5,
      "calcium": 35,
      "magnesium": 164,
      "potassium": 410,
      "zinc": 1.9,
      "selenium": 2.3,
      "b4": 9.4,
      "b7": 0.4
    }
  },
  {
    "name": "Freekeh",
    "category": "grains",
    "de": "Freekeh",
    "nutrition": {
      "g": 60,
      "fibre": 13.3,
      "vita": 0,
      "b1": 0.35,
      "b2": 0.12,
      "b3": 5.5,
      "b5": 0.9,
      "b6": 0.28,
      "b9": 38,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.5,
      "vitk": 2,
      "iron": 3.9,
      "calcium": 38,
      "magnesium": 126,
      "potassium": 370,
      "zinc": 3.5,
      "selenium": 9,
      "b4": 9.4,
      "b7": 0.4
    }
  },
  {
    "name": "Kamut",
    "category": "grains",
    "de": "Kamut",
    "nutrition": {
      "g": 75,
      "fibre": 11.1,
      "vita": 0,
      "b1": 0.48,
      "b2": 0.12,
      "b3": 6.38,
      "b5": 0.64,
      "b6": 0.26,
      "b9": 52,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.61,
      "vitk": 1.9,
      "iron": 3.77,
      "calcium": 22,
      "magnesium": 130,
      "potassium": 403,
      "zinc": 3.68,
      "selenium": 81.5,
      "b4": 8.6,
      "b7": 0.3
    }
  },
  {
    "name": "Einkorn",
    "category": "grains",
    "de": "Einkorn",
    "nutrition": {
      "g": 60,
      "fibre": 11,
      "vita": 0,
      "b1": 0.5,
      "b2": 0.3,
      "b3": 5.5,
      "b5": 0.7,
      "b6": 0.21,
      "b9": 45,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.9,
      "vitk": 1.9,
      "iron": 3.8,
      "calcium": 36,
      "magnesium": 120,
      "potassium": 395,
      "zinc": 3.8,
      "selenium": 11,
      "b4": 8.6,
      "b7": 0.3
    }
  },
  {
    "name": "Turmeric",
    "category": "spices (each counts as a separate plant)",
    "de": "Kurkuma",
    "nutrition": {
      "g": 3,
      "fibre": 22.7,
      "b1": 0.15,
      "b2": 0.23,
      "b3": 3.28,
      "b6": 1.8,
      "b9": 20,
      "vitc": 0.7,
      "vite": 0.09,
      "vitk": 13.4,
      "iron": 55,
      "calcium": 168,
      "magnesium": 208,
      "potassium": 2080,
      "zinc": 4.35,
      "b4": 5,
      "b7": 0.4
    }
  },
  {
    "name": "Cumin",
    "category": "spices (each counts as a separate plant)",
    "de": "Kreuzkümmel",
    "nutrition": {
      "g": 2,
      "fibre": 10.5,
      "vita": 64,
      "b1": 0.63,
      "b2": 0.33,
      "b3": 4.58,
      "b5": 0.5,
      "b6": 0.44,
      "b9": 10,
      "vitc": 7.7,
      "vitd": 0,
      "vite": 3.33,
      "vitk": 5.4,
      "iron": 66.4,
      "calcium": 931,
      "magnesium": 366,
      "potassium": 1788,
      "zinc": 4.8,
      "selenium": 5.2,
      "b4": 5,
      "b7": 0.4
    }
  },
  {
    "name": "Cardamom",
    "category": "spices (each counts as a separate plant)",
    "de": "Kardamom",
    "nutrition": {
      "g": 2,
      "fibre": 28,
      "b1": 0.2,
      "b2": 0.18,
      "b3": 1.1,
      "b6": 0.23,
      "b9": 0,
      "vitc": 21,
      "iron": 13.97,
      "calcium": 383,
      "magnesium": 229,
      "potassium": 1119,
      "zinc": 7.47,
      "b4": 5,
      "b7": 0.4
    }
  },
  {
    "name": "Cinnamon",
    "category": "spices (each counts as a separate plant)",
    "de": "Zimt",
    "nutrition": {
      "g": 3,
      "fibre": 53.1,
      "vita": 15,
      "b1": 0.02,
      "b2": 0.04,
      "b3": 1.33,
      "b6": 0.16,
      "b9": 6,
      "vitc": 3.8,
      "vite": 2.32,
      "vitk": 31.2,
      "iron": 8.32,
      "calcium": 1002,
      "magnesium": 60,
      "potassium": 431,
      "zinc": 1.83,
      "b4": 3,
      "b7": 0.4
    }
  },
  {
    "name": "Cloves",
    "category": "spices (each counts as a separate plant)",
    "de": "Nelken",
    "nutrition": {
      "g": 2,
      "fibre": 33.9,
      "vita": 8,
      "b1": 0.16,
      "b2": 0.22,
      "b3": 1.56,
      "b6": 0.39,
      "b9": 25,
      "vitc": 0.2,
      "vite": 8.82,
      "vitk": 141.8,
      "iron": 11.83,
      "calcium": 632,
      "magnesium": 259,
      "potassium": 1020,
      "zinc": 2.32,
      "b4": 5,
      "b7": 0.5
    }
  },
  {
    "name": "Black Pepper",
    "category": "spices (each counts as a separate plant)",
    "de": "Schwarzer Pfeffer",
    "nutrition": {
      "g": 2,
      "fibre": 25.3,
      "vita": 15,
      "b1": 0.11,
      "b2": 0.18,
      "b3": 1.14,
      "b6": 0.33,
      "b9": 17,
      "vitc": 0,
      "vite": 1.04,
      "vitk": 163.7,
      "iron": 9.71,
      "calcium": 443,
      "magnesium": 171,
      "potassium": 1329,
      "zinc": 1.19,
      "b4": 4.3,
      "b7": 0.5
    }
  },
  {
    "name": "Paprika Powder",
    "category": "spices (each counts as a separate plant)",
    "de": "Paprikapulver",
    "nutrition": {
      "g": 3,
      "fibre": 34.9,
      "b1": 0.33,
      "b2": 0.39,
      "b3": 9.89,
      "b5": 2.51,
      "b6": 3.14,
      "b9": 49,
      "vita": 2463,
      "vitc": 0.9,
      "vite": 29.1,
      "vitk": 80.3,
      "iron": 21.14,
      "calcium": 229,
      "magnesium": 178,
      "potassium": 2280,
      "zinc": 4.33,
      "b4": 5,
      "b7": 0.4
    }
  },
  {
    "name": "Fenugreek",
    "category": "spices (each counts as a separate plant)",
    "de": "Bockshornklee",
    "nutrition": {
      "g": 3,
      "fibre": 24.6,
      "b1": 0.32,
      "b2": 0.37,
      "b3": 1.64,
      "b6": 0.6,
      "b9": 57,
      "vitc": 3,
      "iron": 33.53,
      "calcium": 176,
      "magnesium": 191,
      "potassium": 770,
      "zinc": 2.5,
      "b4": 5,
      "b7": 0.4
    }
  },
  {
    "name": "Mustard Seeds",
    "category": "spices (each counts as a separate plant)",
    "de": "Senfkörner",
    "nutrition": {
      "g": 3,
      "fibre": 12.2,
      "b1": 0.81,
      "b2": 0.26,
      "b3": 4.73,
      "b5": 0.81,
      "b6": 0.4,
      "b9": 162,
      "vitc": 7.1,
      "vite": 5.07,
      "vitk": 5.4,
      "iron": 9.21,
      "calcium": 266,
      "magnesium": 370,
      "potassium": 738,
      "zinc": 6.08,
      "b4": 5,
      "b7": 0.5
    }
  },
  {
    "name": "Caraway Seeds",
    "category": "spices (each counts as a separate plant)",
    "de": "Kümmelsamen",
    "nutrition": {
      "g": 2,
      "fibre": 38,
      "vita": 18,
      "b1": 0.38,
      "b2": 0.38,
      "b3": 3.61,
      "b6": 0.36,
      "b9": 10,
      "vitc": 21,
      "vite": 2.5,
      "iron": 16.23,
      "calcium": 689,
      "magnesium": 258,
      "potassium": 1351,
      "zinc": 5.5,
      "b4": 8.4,
      "b7": 0.5
    }
  },
  {
    "name": "Fennel Seeds",
    "category": "spices (each counts as a separate plant)",
    "de": "Fenchelsamen",
    "nutrition": {
      "g": 3,
      "fibre": 39.8,
      "vita": 7,
      "b1": 0.41,
      "b2": 0.35,
      "b3": 6.05,
      "b5": 0.47,
      "b6": 0.47,
      "b9": 0,
      "vitc": 21,
      "vite": 0.18,
      "vitk": 1.9,
      "iron": 18.54,
      "calcium": 1196,
      "magnesium": 385,
      "potassium": 1694,
      "zinc": 3.7,
      "b4": 5,
      "b7": 0.5
    },
    "plantId": "fennel"
  },
  {
    "name": "Star Anise",
    "category": "spices (each counts as a separate plant)",
    "de": "Sternanis",
    "nutrition": {
      "g": 2,
      "fibre": 14.6,
      "b2": 0.29,
      "b3": 3.06,
      "vitc": 21,
      "iron": 36.96,
      "calcium": 646,
      "magnesium": 170,
      "potassium": 1441,
      "zinc": 5.3,
      "b4": 5,
      "b7": 0.4
    }
  },
  {
    "name": "Nutmeg",
    "category": "spices (each counts as a separate plant)",
    "de": "Muskatnuss",
    "nutrition": {
      "g": 2,
      "fibre": 20.8,
      "vita": 5,
      "b1": 0.35,
      "b2": 0.06,
      "b3": 1.3,
      "b6": 0.16,
      "b9": 76,
      "vitc": 3,
      "vite": 0.3,
      "iron": 3.04,
      "calcium": 184,
      "magnesium": 183,
      "potassium": 350,
      "zinc": 2.15,
      "b4": 5,
      "b7": 0.5
    }
  },
  {
    "name": "Allspice",
    "category": "spices (each counts as a separate plant)",
    "de": "Piment",
    "nutrition": {
      "g": 2,
      "fibre": 21.6,
      "vita": 27,
      "b1": 0.1,
      "b2": 0.06,
      "b3": 2.86,
      "b6": 0.21,
      "b9": 36,
      "vitc": 39.2,
      "vite": 0.03,
      "vitk": 0.01,
      "iron": 7.06,
      "calcium": 661,
      "magnesium": 135,
      "potassium": 1044,
      "zinc": 1.01,
      "b4": 5,
      "b7": 0.5
    }
  },
  {
    "name": "Chili Powder",
    "category": "spices (each counts as a separate plant)",
    "de": "Chilipulver",
    "nutrition": {
      "g": 3,
      "fibre": 34.8,
      "b1": 0.3,
      "b2": 0.55,
      "b3": 9.12,
      "b5": 1.44,
      "b6": 2.09,
      "b9": 100,
      "vita": 1483,
      "vitc": 0.7,
      "vite": 29.8,
      "vitk": 105.7,
      "iron": 17.3,
      "calcium": 330,
      "magnesium": 149,
      "potassium": 1950,
      "zinc": 2.7,
      "b4": 5,
      "b7": 0.4
    }
  },
  {
    "name": "Coriander Seeds",
    "category": "spices (each counts as a separate plant)",
    "de": "Koriandersamen",
    "nutrition": {
      "g": 3,
      "fibre": 41.9,
      "b1": 0.24,
      "b2": 0.29,
      "b3": 2.13,
      "b5": 0.57,
      "b6": 0.4,
      "b9": 0,
      "vitc": 21,
      "vite": 2.5,
      "iron": 16.32,
      "calcium": 709,
      "magnesium": 330,
      "potassium": 1267,
      "zinc": 4.7,
      "b4": 5,
      "b7": 0.5
    },
    "plantId": "coriander"
  },
  {
    "name": "Cayenne Pepper",
    "category": "spices (each counts as a separate plant)",
    "de": "Cayennepfeffer",
    "nutrition": {
      "g": 2,
      "fibre": 27.2,
      "b1": 0.29,
      "b2": 0.51,
      "b3": 8.7,
      "b6": 2.45,
      "b9": 106,
      "vita": 2081,
      "vitc": 76.4,
      "vite": 29.8,
      "vitk": 80.3,
      "iron": 7.8,
      "calcium": 148,
      "magnesium": 152,
      "potassium": 2014,
      "zinc": 2.48,
      "b4": 5,
      "b7": 0.4
    }
  },
  {
    "name": "Coffee",
    "category": "hot drinks",
    "de": "Kaffee",
    "nutrition": {
      "g": 200,
      "unit": "ml",
      "fibre": 0,
      "b2": 0.076,
      "b3": 0.191,
      "b5": 0.254,
      "vitc": 0,
      "iron": 0.01,
      "calcium": 2,
      "magnesium": 3,
      "potassium": 49,
      "zinc": 0.04,
      "b4": 1,
      "b7": 0.2
    }
  },
  {
    "name": "Green Tea",
    "category": "hot drinks",
    "de": "Grüner Tee",
    "nutrition": {
      "g": 200,
      "unit": "ml",
      "fibre": 0,
      "vitc": 0.3,
      "b2": 0.058,
      "b3": 0.03,
      "b9": 5,
      "vitk": 0,
      "iron": 0.02,
      "calcium": 0,
      "magnesium": 1,
      "potassium": 8,
      "zinc": 0.01,
      "b4": 1,
      "b7": 0.2
    },
    "plantId": "tea"
  },
  {
    "name": "Black Tea",
    "category": "hot drinks",
    "de": "Schwarzer Tee",
    "nutrition": {
      "g": 200,
      "unit": "ml",
      "fibre": 0,
      "b2": 0.014,
      "b3": 0,
      "b9": 5,
      "vitk": 0,
      "iron": 0.02,
      "calcium": 0,
      "magnesium": 3,
      "potassium": 37,
      "zinc": 0.02,
      "b4": 1,
      "b7": 0.2
    },
    "plantId": "tea"
  },
  {
    "name": "White Tea",
    "category": "hot drinks",
    "de": "Weißer Tee",
    "nutrition": {
      "g": 200,
      "unit": "ml",
      "fibre": 0,
      "b2": 0.04,
      "b3": 0.02,
      "b9": 5,
      "vitk": 0,
      "iron": 0.02,
      "calcium": 0,
      "magnesium": 1,
      "potassium": 8,
      "zinc": 0.01,
      "b4": 1,
      "b7": 0.2
    },
    "plantId": "tea"
  },
  {
    "name": "Matcha",
    "category": "hot drinks",
    "de": "Matcha",
    "nutrition": {
      "g": 2,
      "fibre": 38,
      "b1": 0.68,
      "b2": 2.59,
      "b3": 4.63,
      "b5": 0.22,
      "b6": 0.52,
      "b9": 58,
      "vita": 2400,
      "vitc": 60,
      "vite": 25,
      "vitk": 1090,
      "iron": 17,
      "calcium": 420,
      "magnesium": 230,
      "potassium": 2700,
      "zinc": 6.3,
      "b4": 1,
      "b7": 0.5
    },
    "plantId": "tea"
  },
  {
    "name": "Chamomile",
    "category": "hot drinks",
    "de": "Kamille",
    "nutrition": {
      "g": 200,
      "unit": "ml",
      "fibre": 0,
      "b1": 0,
      "b2": 0,
      "b3": 0,
      "vitc": 0,
      "iron": 0.08,
      "calcium": 2,
      "magnesium": 1,
      "potassium": 9,
      "b4": 1.6,
      "b7": 0.3
    }
  },
  {
    "name": "Rooibos",
    "category": "hot drinks",
    "de": "Rooibos",
    "nutrition": {
      "g": 200,
      "unit": "ml",
      "fibre": 0,
      "vitc": 0,
      "iron": 0.04,
      "calcium": 1,
      "magnesium": 1,
      "potassium": 10,
      "zinc": 0.01,
      "b4": 1,
      "b7": 0.2
    }
  },
  {
    "name": "Peppermint Tea",
    "category": "hot drinks",
    "de": "Pfefferminztee",
    "nutrition": {
      "g": 200,
      "unit": "ml",
      "fibre": 0,
      "b2": 0,
      "b3": 0,
      "vitc": 0.3,
      "iron": 0.13,
      "calcium": 2,
      "magnesium": 2,
      "potassium": 16,
      "b4": 1,
      "b7": 0.2
    }
  },
  {
    "name": "Ginger Tea",
    "category": "hot drinks",
    "de": "Ingwertee",
    "nutrition": {
      "g": 200,
      "unit": "ml",
      "fibre": 0,
      "b6": 0.01,
      "vitc": 0.2,
      "iron": 0.05,
      "calcium": 1,
      "magnesium": 2,
      "potassium": 10,
      "b4": 0.5,
      "b7": 0.1
    },
    "plantId": "ginger"
  },
  {
    "name": "Kimchi",
    "category": "fermented plant foods",
    "de": "Kimchi",
    "nutrition": {
      "g": 80,
      "fibre": 1.3,
      "b1": 0.03,
      "b2": 0.06,
      "b3": 0.5,
      "b6": 0.15,
      "b9": 22,
      "vitc": 14,
      "vitk": 34,
      "iron": 0.4,
      "calcium": 26,
      "magnesium": 11,
      "potassium": 178,
      "zinc": 0.24,
      "b4": 6.4,
      "b7": 0.4
    }
  },
  {
    "name": "Sauerkraut",
    "category": "fermented plant foods",
    "de": "Sauerkraut",
    "nutrition": {
      "g": 80,
      "fibre": 2.3,
      "b1": 0.02,
      "b2": 0.02,
      "b3": 0.14,
      "b6": 0.13,
      "b9": 19,
      "vitc": 12,
      "vitk": 10,
      "iron": 1.2,
      "calcium": 24,
      "magnesium": 10,
      "potassium": 136,
      "zinc": 0.16,
      "b4": 6.4,
      "b7": 0.4
    },
    "plantId": "white cabbage"
  },
  {
    "name": "Miso",
    "category": "fermented plant foods",
    "de": "Miso",
    "nutrition": {
      "g": 15,
      "fibre": 5.4,
      "b1": 0.1,
      "b2": 0.23,
      "b3": 0.91,
      "b5": 0.34,
      "b6": 0.2,
      "b9": 19,
      "vite": 0.01,
      "vitk": 29.3,
      "iron": 2.49,
      "calcium": 57,
      "magnesium": 48,
      "potassium": 210,
      "zinc": 2.56,
      "b4": 12,
      "b7": 0.5
    }
  },
  {
    "name": "Kombucha",
    "category": "fermented plant foods",
    "de": "Kombucha",
    "nutrition": {
      "g": 250,
      "unit": "ml",
      "fibre": 0,
      "b1": 0.01,
      "b2": 0.05,
      "b3": 0.13,
      "vitc": 0,
      "iron": 0.04,
      "calcium": 3,
      "magnesium": 2,
      "potassium": 16,
      "b4": 1.6,
      "b7": 0.1
    }
  },
  {
    "name": "Dark Chocolate",
    "category": "cacao",
    "de": "Dunkle Schokolade",
    "nutrition": {
      "g": 25,
      "fibre": 10.9,
      "vita": 2,
      "b1": 0.03,
      "b2": 0.07,
      "b3": 1.05,
      "b5": 0.18,
      "b6": 0.04,
      "b9": 3,
      "vite": 0.59,
      "vitk": 7.3,
      "iron": 11.9,
      "calcium": 73,
      "magnesium": 228,
      "potassium": 715,
      "zinc": 3.34,
      "b4": 11,
      "b7": 1.5
    },
    "plantId": "cacao"
  },
  {
    "name": "Cacao Nibs",
    "category": "cacao",
    "de": "Kakaonibs",
    "nutrition": {
      "g": 20,
      "fibre": 33,
      "b1": 0.25,
      "b2": 0.2,
      "b3": 5,
      "b5": 2.45,
      "b6": 0.2,
      "b9": 10,
      "vite": 0.1,
      "iron": 14,
      "calcium": 130,
      "magnesium": 272,
      "potassium": 1525,
      "zinc": 6.5,
      "b4": 12,
      "b7": 2
    },
    "plantId": "cacao"
  },
  {
    "name": "Psyllium Husk",
    "category": "other",
    "de": "Flohsamenschalen",
    "nutrition": {
      "g": 7,
      "fibre": 71,
      "b1": 0,
      "iron": 0.57,
      "calcium": 28,
      "magnesium": 143,
      "potassium": 186,
      "zinc": 0.29,
      "b4": 3,
      "b7": 0.3
    }
  }
];
