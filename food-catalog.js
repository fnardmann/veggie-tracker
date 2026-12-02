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
      "vita": 1,
      "b1": 0.072,
      "b2": 0.066,
      "b3": 1.046,
      "b4": 34.4,
      "b5": 0.338,
      "b6": 0.116,
      "b9": 68,
      "vitc": 11.7,
      "vitd": 0,
      "vite": 0.19,
      "vitk": 14.8,
      "iron": 1.28,
      "calcium": 44,
      "magnesium": 60,
      "potassium": 370,
      "zinc": 0.49,
      "selenium": 0.2,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169205,
      "description": "Artichokes, (globe or french), raw"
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
      "b1": 0.143,
      "b2": 0.141,
      "b3": 0.978,
      "b4": 16,
      "b5": 0.274,
      "b6": 0.091,
      "b9": 52,
      "vitc": 5.6,
      "vitd": 0,
      "vite": 1.13,
      "vitk": 41.6,
      "iron": 2.14,
      "calcium": 24,
      "magnesium": 14,
      "potassium": 202,
      "zinc": 0.54,
      "selenium": 2.3,
      "b12": 0
    },
    "plantId": "asparagus",
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168389,
      "description": "Asparagus, raw"
    }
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
      "b1": 0.039,
      "b2": 0.037,
      "b3": 0.649,
      "b4": 6.9,
      "b5": 0.281,
      "b6": 0.084,
      "b9": 22,
      "vitc": 2.2,
      "vitd": 0,
      "vite": 0.3,
      "vitk": 3.5,
      "iron": 0.23,
      "calcium": 9,
      "magnesium": 14,
      "potassium": 229,
      "zinc": 0.16,
      "selenium": 0.3,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169228,
      "description": "Eggplant, raw"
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
      "b1": 0.067,
      "b2": 0.13,
      "b3": 1.738,
      "b4": 14.2,
      "b5": 1.389,
      "b6": 0.257,
      "b9": 81,
      "vitc": 10,
      "vitd": 0,
      "vite": 2.07,
      "vitk": 21,
      "iron": 0.55,
      "calcium": 12,
      "magnesium": 29,
      "potassium": 485,
      "zinc": 0.64,
      "selenium": 0.4,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171705,
      "description": "Avocados, raw, all commercial varieties"
    }
  },
  {
    "name": "Bamboo Shoots",
    "category": "vegetables",
    "de": "Bambussprossen",
    "nutrition": {
      "g": 80,
      "fibre": 2.2,
      "vita": 1,
      "b1": 0.15,
      "b2": 0.07,
      "b3": 0.6,
      "b4": 0,
      "b5": 0.161,
      "b6": 0.24,
      "b9": 7,
      "vitc": 4,
      "vitd": 0,
      "vite": 1,
      "vitk": 0,
      "iron": 0.5,
      "calcium": 13,
      "magnesium": 3,
      "potassium": 533,
      "zinc": 1.1,
      "selenium": 0.8,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169210,
      "description": "Bamboo shoots, raw"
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
      "b1": 0.084,
      "b2": 0.124,
      "b3": 0.749,
      "b4": 14.4,
      "b5": 0.38,
      "b6": 0.088,
      "b9": 61,
      "vitc": 13.2,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 33,
      "iron": 0.91,
      "calcium": 13,
      "magnesium": 21,
      "potassium": 149,
      "zinc": 0.41,
      "selenium": 0.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169957,
      "description": "Mung beans, mature seeds, sprouted, raw"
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
      "b1": 0.031,
      "b2": 0.04,
      "b3": 0.334,
      "b4": 6,
      "b5": 0.155,
      "b6": 0.067,
      "b9": 109,
      "vitc": 4.9,
      "vitd": 0,
      "vite": 0.04,
      "vitk": 0.2,
      "iron": 0.8,
      "calcium": 16,
      "magnesium": 23,
      "potassium": 325,
      "zinc": 0.35,
      "selenium": 0.7,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169145,
      "description": "Beets, raw"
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
      "vita": 157.0,
      "b1": 0.054,
      "b2": 0.085,
      "b3": 0.979,
      "b4": 5.6,
      "b5": 0.317,
      "b6": 0.291,
      "b9": 46.0,
      "vitc": 127.7,
      "vitd": 0.0,
      "vite": 1.58,
      "vitk": 4.9,
      "iron": 0.43,
      "calcium": 7.0,
      "magnesium": 12.0,
      "potassium": 211.0,
      "zinc": 0.25,
      "selenium": 0.1,
      "b12": 0.0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170108,
      "description": "Peppers, sweet, red, raw",
      "note": "Rote Paprika als Beispiel für die nicht näher bestimmte Farbe."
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
      "b5": 0.212,
      "b6": 0.043,
      "b9": 72,
      "vitc": 84,
      "vitd": 0,
      "iron": 0.43,
      "calcium": 19,
      "magnesium": 17,
      "potassium": 296,
      "zinc": 0.8,
      "selenium": 0.2,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168393,
      "description": "Balsam-pear (bitter gourd), pods, raw"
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
      "b1": 0.071,
      "b2": 0.117,
      "b3": 0.639,
      "b4": 18.7,
      "b5": 0.573,
      "b6": 0.175,
      "b9": 63,
      "vitc": 89.2,
      "vitd": 0,
      "vite": 0.78,
      "vitk": 101.6,
      "iron": 0.73,
      "calcium": 47,
      "magnesium": 21,
      "potassium": 316,
      "zinc": 0.41,
      "selenium": 2.5,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170379,
      "description": "Broccoli, raw"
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
      "b1": 0.139,
      "b2": 0.09,
      "b3": 0.745,
      "b4": 19.1,
      "b5": 0.309,
      "b6": 0.219,
      "b9": 61,
      "vitc": 85,
      "vitd": 0,
      "vite": 0.88,
      "vitk": 177,
      "iron": 1.4,
      "calcium": 42,
      "magnesium": 23,
      "potassium": 389,
      "zinc": 0.42,
      "selenium": 1.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170383,
      "description": "Brussels sprouts, raw"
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
      "b6": 0.154,
      "b9": 27,
      "vitc": 21,
      "vitd": 0,
      "vite": 1.44,
      "vitk": 1.1,
      "iron": 0.7,
      "calcium": 48,
      "magnesium": 34,
      "potassium": 352,
      "zinc": 0.15,
      "selenium": 0.5,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169295,
      "description": "Squash, winter, butternut, raw"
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
      "b1": 0.061,
      "b2": 0.04,
      "b3": 0.234,
      "b4": 10.7,
      "b5": 0.212,
      "b6": 0.124,
      "b9": 43,
      "vitc": 36.6,
      "vitd": 0,
      "vite": 0.15,
      "vitk": 76,
      "iron": 0.47,
      "calcium": 40,
      "magnesium": 12,
      "potassium": 170,
      "zinc": 0.18,
      "selenium": 0.3,
      "b12": 0
    },
    "plantId": "white cabbage",
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169975,
      "description": "Cabbage, raw"
    }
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
      "b1": 0.066,
      "b2": 0.058,
      "b3": 0.983,
      "b4": 8.8,
      "b5": 0.273,
      "b6": 0.138,
      "b9": 19,
      "vitc": 5.9,
      "vitd": 0,
      "vite": 0.66,
      "vitk": 13.2,
      "iron": 0.3,
      "calcium": 33,
      "magnesium": 12,
      "potassium": 320,
      "zinc": 0.24,
      "selenium": 0.1,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170393,
      "description": "Carrots, raw"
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
      "b3": 0.507,
      "b4": 44.3,
      "b5": 0.667,
      "b6": 0.184,
      "b9": 57,
      "vitc": 48.2,
      "vitd": 0,
      "vite": 0.08,
      "vitk": 15.5,
      "iron": 0.42,
      "calcium": 22,
      "magnesium": 15,
      "potassium": 299,
      "zinc": 0.27,
      "selenium": 0.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169986,
      "description": "Cauliflower, raw"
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
      "b4": 9,
      "b5": 0.352,
      "b6": 0.165,
      "b9": 8,
      "vitc": 8,
      "vitd": 0,
      "vite": 0.36,
      "vitk": 41,
      "iron": 0.7,
      "calcium": 43,
      "magnesium": 20,
      "potassium": 300,
      "zinc": 0.33,
      "selenium": 0.7,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170400,
      "description": "Celeriac, raw"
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
      "b1": 0.021,
      "b2": 0.057,
      "b3": 0.32,
      "b4": 6.1,
      "b5": 0.246,
      "b6": 0.074,
      "b9": 36,
      "vitc": 3.1,
      "vitd": 0,
      "vite": 0.27,
      "vitk": 29.3,
      "iron": 0.2,
      "calcium": 40,
      "magnesium": 11,
      "potassium": 260,
      "zinc": 0.13,
      "selenium": 0.4,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169988,
      "description": "Celery, raw"
    }
  },
  {
    "name": "Chicory",
    "category": "vegetables",
    "de": "Chicorée",
    "nutrition": {
      "g": 80,
      "potassium": 170.0,
      "calcium": 21.0,
      "magnesium": 6.0,
      "iron": 0.4,
      "zinc": 0.2,
      "vitd": 0.0,
      "b1": 0.14,
      "b3": 0.1,
      "b6": 0.01,
      "b12": 0.0,
      "b9": 14.0,
      "vitc": 5.0
    },
    "nutritionSource": {
      "dataset": "UK CoFID 2021",
      "code": "13-225",
      "description": "Chicory, pale variety, raw",
      "url": "https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid",
      "note": "Heller roher Chicorée (Witlof), passend zur deutschen Bezeichnung."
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
      "b1": 0.072,
      "b2": 0.086,
      "b3": 1.244,
      "b4": 10.9,
      "b5": 0.201,
      "b6": 0.506,
      "b9": 23,
      "vitc": 143.7,
      "vitd": 0,
      "vite": 0.69,
      "vitk": 14,
      "iron": 1.03,
      "calcium": 14,
      "magnesium": 23,
      "potassium": 322,
      "zinc": 0.26,
      "selenium": 0.5,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170106,
      "description": "Peppers, hot chili, red, raw"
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
      "b1": 0.078,
      "b2": 0.115,
      "b3": 0.647,
      "b4": 5.2,
      "b5": 0.324,
      "b6": 0.138,
      "b9": 105,
      "vitc": 58.1,
      "vitd": 0,
      "vite": 0.21,
      "vitk": 212.7,
      "iron": 1.6,
      "calcium": 92,
      "magnesium": 42,
      "potassium": 296,
      "zinc": 0.56,
      "selenium": 0.9,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169994,
      "description": "Chives, raw"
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
      "b1": 0.045,
      "b2": 0.094,
      "b3": 0.451,
      "b4": 9.5,
      "b5": 0.204,
      "b6": 0.163,
      "b9": 24,
      "vitc": 17.9,
      "vitd": 0,
      "vite": 0.12,
      "vitk": 4.3,
      "iron": 0.37,
      "calcium": 16,
      "magnesium": 18,
      "potassium": 261,
      "zinc": 0.32,
      "selenium": 0.2,
      "b12": 0
    },
    "legacyLabels": {
      "Zucchini": "Zucchini"
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169291,
      "description": "Squash, summer, zucchini, includes skin, raw"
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
      "b1": 0.027,
      "b2": 0.033,
      "b3": 0.098,
      "b4": 6,
      "b5": 0.259,
      "b6": 0.04,
      "b9": 7,
      "vitc": 2.8,
      "vitd": 0,
      "vite": 0.03,
      "vitk": 16.4,
      "iron": 0.28,
      "calcium": 16,
      "magnesium": 13,
      "potassium": 147,
      "zinc": 0.2,
      "selenium": 0.3,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168409,
      "description": "Cucumber, with peel, raw"
    }
  },
  {
    "name": "Edamame",
    "category": "vegetables",
    "de": "Edamame",
    "nutrition": {
      "g": 80,
      "fibre": 5.2,
      "vita": 15,
      "b1": 0.2,
      "b2": 0.155,
      "b3": 0.915,
      "b4": 56.3,
      "b5": 0.395,
      "b6": 0.1,
      "b9": 311,
      "vitc": 6.1,
      "vitd": 0,
      "vite": 0.68,
      "vitk": 26.7,
      "iron": 2.27,
      "calcium": 63,
      "magnesium": 64,
      "potassium": 436,
      "zinc": 1.37,
      "selenium": 0.8,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168411,
      "description": "Edamame, frozen, prepared"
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
      "b2": 0.075,
      "b3": 0.4,
      "b4": 16.8,
      "b5": 0.9,
      "b6": 0.02,
      "b9": 142,
      "vitc": 6.5,
      "vitd": 0,
      "vite": 0.44,
      "vitk": 231,
      "iron": 0.83,
      "calcium": 52,
      "magnesium": 15,
      "potassium": 314,
      "zinc": 0.79,
      "selenium": 0.2,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168412,
      "description": "Endive, raw"
    }
  },
  {
    "name": "Fennel",
    "category": "vegetables",
    "de": "Fenchel",
    "nutrition": {
      "g": 80,
      "fibre": 3.1,
      "vita": 48,
      "b1": 0.01,
      "b2": 0.032,
      "b3": 0.64,
      "b4": 13.2,
      "b5": 0.232,
      "b6": 0.047,
      "b9": 27,
      "vitc": 12,
      "vitd": 0,
      "vite": 0.58,
      "vitk": 62.8,
      "iron": 0.73,
      "calcium": 49,
      "magnesium": 17,
      "potassium": 414,
      "zinc": 0.2,
      "selenium": 0.7,
      "b12": 0
    },
    "plantId": "fennel",
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169385,
      "description": "Fennel, bulb, raw"
    }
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
      "b4": 23.2,
      "b5": 0.596,
      "b6": 1.235,
      "b9": 3,
      "vitc": 31.2,
      "vitd": 0,
      "vite": 0.08,
      "vitk": 1.7,
      "iron": 1.7,
      "calcium": 181,
      "magnesium": 25,
      "potassium": 401,
      "zinc": 1.16,
      "selenium": 14.2,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169230,
      "description": "Garlic, raw"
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
      "b1": 0.025,
      "b2": 0.034,
      "b3": 0.75,
      "b4": 28.8,
      "b5": 0.203,
      "b6": 0.16,
      "b9": 11,
      "vitc": 5,
      "vitd": 0,
      "vite": 0.26,
      "vitk": 0.1,
      "iron": 0.6,
      "calcium": 16,
      "magnesium": 43,
      "potassium": 415,
      "zinc": 0.34,
      "selenium": 0.7,
      "b12": 0
    },
    "plantId": "ginger",
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169231,
      "description": "Ginger root, raw"
    }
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
      "b1": 0.082,
      "b2": 0.104,
      "b3": 0.734,
      "b4": 15.3,
      "b5": 0.225,
      "b6": 0.141,
      "b9": 33,
      "vitc": 12.2,
      "vitd": 0,
      "vite": 0.41,
      "vitk": 43,
      "iron": 1.03,
      "calcium": 37,
      "magnesium": 25,
      "potassium": 211,
      "zinc": 0.24,
      "selenium": 0.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169961,
      "description": "Beans, snap, green, raw"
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
      "vita": 54,
      "b1": 0.04,
      "b2": 0.07,
      "b3": 1.28,
      "b4": 7.5,
      "b5": 0.315,
      "b6": 0.419,
      "b9": 27,
      "vitc": 118.6,
      "vitd": 0,
      "vite": 3.58,
      "vitk": 18.5,
      "iron": 0.25,
      "calcium": 12,
      "magnesium": 15,
      "potassium": 248,
      "zinc": 0.14,
      "selenium": 0.4,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168576,
      "description": "Peppers, jalapeno, raw"
    }
  },
  {
    "name": "Kale",
    "category": "vegetables",
    "de": "Grünkohl",
    "nutrition": {
      "g": 80,
      "fibre": 4.1,
      "vita": 241.0,
      "b1": 0.113,
      "b2": 0.347,
      "b3": 1.18,
      "b4": 0.5,
      "b5": 0.37,
      "b6": 0.147,
      "b9": 62.0,
      "vitc": 93.4,
      "vitd": 0.0,
      "vite": 0.66,
      "vitk": 389.6,
      "iron": 1.6,
      "calcium": 254.0,
      "magnesium": 33.0,
      "potassium": 348.0,
      "zinc": 0.39,
      "selenium": 0.9,
      "b12": 0.0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168421,
      "description": "Kale, raw"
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
      "b4": 12.3,
      "b5": 0.165,
      "b6": 0.15,
      "b9": 16,
      "vitc": 62,
      "vitd": 0,
      "vite": 0.48,
      "vitk": 0.1,
      "iron": 0.4,
      "calcium": 24,
      "magnesium": 19,
      "potassium": 350,
      "zinc": 0.03,
      "selenium": 0.7,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168424,
      "description": "Kohlrabi, raw"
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
      "b4": 9.5,
      "b5": 0.14,
      "b6": 0.233,
      "b9": 64,
      "vitc": 12,
      "vitd": 0,
      "vite": 0.92,
      "vitk": 47,
      "iron": 2.1,
      "calcium": 59,
      "magnesium": 28,
      "potassium": 180,
      "zinc": 0.12,
      "selenium": 1,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169246,
      "description": "Leeks, (bulb and lower leaf-portion), raw"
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
      "vita": 370.0,
      "b1": 0.07,
      "b2": 0.08,
      "b3": 0.375,
      "b4": 13.6,
      "b5": 0.134,
      "b6": 0.09,
      "b9": 38.0,
      "vitc": 9.2,
      "vitd": 0.0,
      "vite": 0.22,
      "vitk": 126.3,
      "iron": 0.86,
      "calcium": 36.0,
      "magnesium": 13.0,
      "potassium": 194.0,
      "zinc": 0.18,
      "selenium": 0.6,
      "b12": 0.0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169249,
      "description": "Lettuce, green leaf, raw",
      "note": "Grüner Blattsalat als Beispiel für Salat."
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
      "b5": 0.377,
      "b6": 0.258,
      "b9": 13,
      "vitc": 44,
      "vitd": 0,
      "iron": 1.16,
      "calcium": 45,
      "magnesium": 23,
      "potassium": 556,
      "zinc": 0.39,
      "selenium": 0.7,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169250,
      "description": "Lotus root, raw"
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
      "b3": 0.6,
      "b4": 17.4,
      "b5": 0.75,
      "b6": 0.16,
      "b9": 42,
      "vitc": 60,
      "vitd": 0,
      "vite": 0.39,
      "vitk": 25,
      "iron": 2.08,
      "calcium": 43,
      "magnesium": 24,
      "potassium": 200,
      "zinc": 0.27,
      "selenium": 0.7,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170010,
      "description": "Peas, edible-podded, raw"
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
      "b1": 0.081,
      "b2": 0.402,
      "b3": 3.607,
      "b4": 17.3,
      "b5": 1.497,
      "b6": 0.104,
      "b9": 17,
      "vitc": 2.1,
      "vitd": 0.2,
      "vite": 0.01,
      "vitk": 0,
      "iron": 0.5,
      "calcium": 3,
      "magnesium": 9,
      "potassium": 318,
      "zinc": 0.52,
      "selenium": 9.3,
      "b12": 0.04
    },
    "legacyLabels": {
      "Mushrooms": "Pilze"
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169251,
      "description": "Mushrooms, white, raw"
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
      "b4": 12.3,
      "b5": 0.245,
      "b6": 0.215,
      "b9": 60,
      "vitc": 23,
      "vitd": 0,
      "vite": 0.27,
      "vitk": 31.3,
      "iron": 0.62,
      "calcium": 82,
      "magnesium": 57,
      "potassium": 299,
      "zinc": 0.58,
      "selenium": 0.7,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169260,
      "description": "Okra, raw"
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
      "b1": 0.046,
      "b2": 0.027,
      "b3": 0.116,
      "b4": 6.1,
      "b5": 0.123,
      "b6": 0.12,
      "b9": 19,
      "vitc": 7.4,
      "vitd": 0,
      "vite": 0.02,
      "vitk": 0.4,
      "iron": 0.21,
      "calcium": 23,
      "magnesium": 10,
      "potassium": 146,
      "zinc": 0.17,
      "selenium": 0.5,
      "b12": 0
    },
    "plantId": "onion",
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170000,
      "description": "Onions, raw"
    }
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
      "fibre": 2.3,
      "vita": 2,
      "b1": 0.125,
      "b2": 0.349,
      "b3": 4.956,
      "b4": 48.7,
      "b5": 1.294,
      "b6": 0.11,
      "b9": 38,
      "vitc": 0,
      "vitd": 0.7,
      "vite": 0,
      "vitk": 0,
      "iron": 1.33,
      "calcium": 3,
      "magnesium": 18,
      "potassium": 420,
      "zinc": 0.77,
      "selenium": 2.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168580,
      "description": "Mushrooms, oyster, raw"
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
      "vita": 223,
      "b1": 0.04,
      "b2": 0.07,
      "b3": 0.5,
      "b4": 6.4,
      "b5": 0.088,
      "b6": 0.194,
      "b9": 66,
      "vitc": 45,
      "vitd": 0,
      "vite": 0.09,
      "vitk": 45.5,
      "iron": 0.8,
      "calcium": 105,
      "magnesium": 19,
      "potassium": 252,
      "zinc": 0.19,
      "selenium": 0.5,
      "b12": 0
    },
    "legacyLabels": {
      "Bok Choy": "Pak Choi"
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170390,
      "description": "Cabbage, chinese (pak-choi), raw"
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
      "vite": 1.49,
      "vitk": 22.5,
      "iron": 0.59,
      "calcium": 36,
      "magnesium": 29,
      "potassium": 375,
      "zinc": 0.59,
      "selenium": 1.8,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170417,
      "description": "Parsnips, raw"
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
      "b1": 0.266,
      "b2": 0.132,
      "b3": 2.09,
      "b4": 28.4,
      "b5": 0.104,
      "b6": 0.169,
      "b9": 65,
      "vitc": 40,
      "vitd": 0,
      "vite": 0.13,
      "vitk": 24.8,
      "iron": 1.47,
      "calcium": 25,
      "magnesium": 33,
      "potassium": 244,
      "zinc": 1.24,
      "selenium": 1.8,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170419,
      "description": "Peas, green, raw"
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
      "vita": 0.0,
      "b1": 0.059,
      "b2": 0.13,
      "b3": 4.494,
      "b4": 21.2,
      "b5": 1.14,
      "b6": 0.148,
      "b9": 28.0,
      "vitc": 0.0,
      "vitd": 0.3,
      "vite": 0.02,
      "vitk": 0.0,
      "iron": 0.31,
      "calcium": 3.0,
      "potassium": 364.0,
      "zinc": 0.53,
      "selenium": 18.6,
      "b12": 0.05
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169255,
      "description": "Mushrooms, portabella, raw"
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
      "fibre": 2.1,
      "vita": 0,
      "b1": 0.081,
      "b2": 0.032,
      "b3": 1.061,
      "b4": 12.1,
      "b5": 0.295,
      "b6": 0.298,
      "b9": 15,
      "vitc": 19.7,
      "vitd": 0,
      "vite": 0.01,
      "vitk": 2,
      "iron": 0.81,
      "calcium": 12,
      "magnesium": 23,
      "potassium": 425,
      "zinc": 0.3,
      "selenium": 0.4,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170026,
      "description": "Potatoes, flesh and skin, raw"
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
      "b4": 8.2,
      "b5": 0.298,
      "b6": 0.061,
      "b9": 16,
      "vitc": 9,
      "vitd": 0,
      "vite": 1.06,
      "vitk": 1.1,
      "iron": 0.8,
      "calcium": 21,
      "magnesium": 12,
      "potassium": 340,
      "zinc": 0.32,
      "selenium": 0.3,
      "b12": 0
    },
    "plantId": "pumpkin",
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168448,
      "description": "Pumpkin, raw"
    }
  },
  {
    "name": "Radicchio",
    "category": "vegetables",
    "de": "Radicchio",
    "nutrition": {
      "g": 80,
      "fibre": 0.9,
      "vita": 1,
      "b1": 0.016,
      "b2": 0.028,
      "b3": 0.255,
      "b4": 10.9,
      "b5": 0.269,
      "b6": 0.057,
      "b9": 60,
      "vitc": 8,
      "vitd": 0,
      "vite": 2.26,
      "vitk": 255.2,
      "iron": 0.57,
      "calcium": 19,
      "magnesium": 13,
      "potassium": 302,
      "zinc": 0.62,
      "selenium": 0.9,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168564,
      "description": "Radicchio, raw"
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
      "b1": 0.012,
      "b2": 0.039,
      "b3": 0.254,
      "b4": 6.5,
      "b5": 0.165,
      "b6": 0.071,
      "b9": 25,
      "vitc": 14.8,
      "vitd": 0,
      "vite": 0,
      "vitk": 1.3,
      "iron": 0.34,
      "calcium": 25,
      "magnesium": 10,
      "potassium": 233,
      "zinc": 0.28,
      "selenium": 0.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169276,
      "description": "Radishes, raw"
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
      "b1": 0.064,
      "b2": 0.069,
      "b3": 0.418,
      "b4": 17.1,
      "b5": 0.147,
      "b6": 0.209,
      "b9": 18,
      "vitc": 57,
      "vitd": 0,
      "vite": 0.11,
      "vitk": 38.2,
      "iron": 0.8,
      "calcium": 45,
      "magnesium": 16,
      "potassium": 243,
      "zinc": 0.22,
      "selenium": 0.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169977,
      "description": "Cabbage, red, raw"
    }
  },
  {
    "name": "Red Onion",
    "category": "vegetables",
    "de": "Rote Zwiebel",
    "nutrition": {
      "g": 80,
      "fibre": 2.5,
      "calcium": 22.0,
      "iron": 0.19,
      "magnesium": 9.0,
      "potassium": 190.0,
      "zinc": 0.21,
      "vitc": 4.09,
      "b1": 0.029,
      "b3": 0.18,
      "b5": 0.15,
      "b6": 0.049
    },
    "plantId": "onion",
    "nutritionSource": {
      "dataset": "ANSES Ciqual 2025",
      "code": "20238",
      "description": "Oignon rouge, cru",
      "url": "https://doi.org/10.57745/RDMHWY",
      "note": "Roh."
    }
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
      "b1": 0.044,
      "b2": 0.086,
      "b3": 0.305,
      "b4": 15.3,
      "b5": 0.437,
      "b6": 0.073,
      "b9": 97,
      "vitc": 15,
      "vitd": 0,
      "vite": 0.43,
      "vitk": 108.6,
      "iron": 1.46,
      "calcium": 160,
      "magnesium": 47,
      "potassium": 369,
      "zinc": 0.47,
      "selenium": 0.3,
      "b12": 0
    },
    "legacyLabels": {
      "Arugula": "Rucola"
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169387,
      "description": "Arugula, raw"
    }
  },
  {
    "name": "Romanesco",
    "category": "vegetables",
    "de": "Romanesco",
    "nutrition": {
      "g": 80,
      "fibre": 3.2,
      "calcium": 33.0,
      "iron": 0.73,
      "magnesium": 20.0,
      "potassium": 300.0,
      "zinc": 0.64,
      "vitd": 0.0,
      "vitk": 20.2,
      "vitc": 88.1,
      "b1": 0.08,
      "b2": 0.1,
      "b3": 0.73,
      "b5": 0.7,
      "b6": 0.22,
      "b12": 0.0
    },
    "nutritionSource": {
      "dataset": "ANSES Ciqual 2025",
      "code": "20280",
      "description": "Chou romanesco ou brocoli à pomme, cru",
      "url": "https://doi.org/10.57745/RDMHWY",
      "note": "Roh."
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
      "b4": 12.3,
      "b5": 0.187,
      "b6": 0.19,
      "b9": 80,
      "vitc": 31,
      "vitd": 0,
      "vite": 0.17,
      "vitk": 68.8,
      "iron": 0.4,
      "calcium": 35,
      "magnesium": 28,
      "potassium": 230,
      "zinc": 0.27,
      "selenium": 0.9,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170388,
      "description": "Cabbage, savoy, raw"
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
      "vita": 0,
      "b1": 0.06,
      "b2": 0.02,
      "b3": 0.2,
      "b4": 11.3,
      "b5": 0.29,
      "b6": 0.345,
      "b9": 34,
      "vitc": 8,
      "vitd": 0,
      "vite": 0.04,
      "vitk": 0.8,
      "iron": 1.2,
      "calcium": 37,
      "magnesium": 21,
      "potassium": 334,
      "zinc": 0.4,
      "selenium": 1.2,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170499,
      "description": "Shallots, raw"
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
      "b1": 0.015,
      "b2": 0.217,
      "b3": 3.877,
      "b5": 1.5,
      "b6": 0.293,
      "b9": 13,
      "vitd": 0.4,
      "iron": 0.41,
      "calcium": 2,
      "magnesium": 20,
      "potassium": 304,
      "zinc": 1.03,
      "selenium": 5.7
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169242,
      "description": "Mushrooms, shiitake, raw"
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
      "b1": 0.078,
      "b2": 0.189,
      "b3": 0.724,
      "b4": 19.3,
      "b5": 0.065,
      "b6": 0.195,
      "b9": 194,
      "vitc": 28.1,
      "vitd": 0,
      "vite": 2.03,
      "vitk": 482.9,
      "iron": 2.71,
      "calcium": 99,
      "magnesium": 79,
      "potassium": 558,
      "zinc": 0.53,
      "selenium": 1,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168462,
      "description": "Spinach, raw"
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
      "b1": 0.055,
      "b2": 0.08,
      "b3": 0.525,
      "b4": 5.7,
      "b5": 0.075,
      "b6": 0.061,
      "b9": 64,
      "vitc": 18.8,
      "vitd": 0,
      "vite": 0.55,
      "vitk": 207,
      "iron": 1.48,
      "calcium": 72,
      "magnesium": 20,
      "potassium": 276,
      "zinc": 0.39,
      "selenium": 0.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170005,
      "description": "Onions, spring or scallions (includes tops and bulb), raw"
    }
  },
  {
    "name": "Squash",
    "category": "vegetables",
    "de": "Kürbis",
    "nutrition": {
      "g": 80,
      "fibre": 2.0,
      "vita": 532.0,
      "b1": 0.1,
      "b2": 0.02,
      "b3": 1.2,
      "b5": 0.4,
      "b6": 0.154,
      "b9": 27.0,
      "vitc": 21.0,
      "vitd": 0.0,
      "vite": 1.44,
      "vitk": 1.1,
      "iron": 0.7,
      "calcium": 48.0,
      "magnesium": 34.0,
      "potassium": 352.0,
      "zinc": 0.15,
      "selenium": 0.5,
      "b12": 0.0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169295,
      "description": "Squash, winter, butternut, raw",
      "note": "Butternut-Kürbis als Beispiel für Kürbis."
    }
  },
  {
    "name": "Swede",
    "category": "vegetables",
    "de": "Steckrübe",
    "nutrition": {
      "g": 80,
      "fibre": 2.3,
      "vita": 0,
      "b1": 0.09,
      "b2": 0.04,
      "b3": 0.7,
      "b4": 14.1,
      "b5": 0.16,
      "b6": 0.1,
      "b9": 21,
      "vitc": 25,
      "vitd": 0,
      "vite": 0.3,
      "vitk": 0.3,
      "iron": 0.44,
      "calcium": 43,
      "magnesium": 20,
      "potassium": 305,
      "zinc": 0.24,
      "selenium": 0.7,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168454,
      "description": "Rutabagas, raw"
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
      "fibre": 2.7,
      "vita": 0.0,
      "b1": 0.2,
      "b2": 0.06,
      "b3": 1.7,
      "b5": 0.76,
      "b6": 0.055,
      "b9": 46.0,
      "vitc": 6.8,
      "vitd": 0.0,
      "vite": 0.07,
      "vitk": 0.3,
      "iron": 0.52,
      "calcium": 2.0,
      "magnesium": 37.0,
      "potassium": 270.0,
      "zinc": 0.45,
      "selenium": 0.6,
      "b12": 0.0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168538,
      "description": "Corn, sweet, white, raw",
      "note": "Weißer Zuckermais, roh."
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
      "vita": 709,
      "b1": 0.078,
      "b2": 0.061,
      "b3": 0.557,
      "b4": 12.3,
      "b5": 0.8,
      "b6": 0.209,
      "b9": 11,
      "vitc": 2.4,
      "vitd": 0,
      "vite": 0.26,
      "vitk": 1.8,
      "iron": 0.61,
      "calcium": 30,
      "magnesium": 25,
      "potassium": 337,
      "zinc": 0.3,
      "selenium": 0.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168482,
      "description": "Sweet potato, raw, unprepared (Includes foods for USDA's Food Distribution Program)"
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
      "b4": 18,
      "b5": 0.172,
      "b6": 0.099,
      "b9": 14,
      "vitc": 30,
      "vitd": 0,
      "vite": 1.89,
      "vitk": 830,
      "iron": 1.8,
      "calcium": 51,
      "magnesium": 81,
      "potassium": 379,
      "zinc": 0.36,
      "selenium": 0.9,
      "b12": 0
    },
    "legacyLabels": {
      "Chard": "Mangold"
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169991,
      "description": "Chard, swiss, raw"
    }
  },
  {
    "name": "Taro",
    "category": "vegetables",
    "de": "Taro",
    "nutrition": {
      "g": 130,
      "fibre": 4.1,
      "vita": 4,
      "b1": 0.095,
      "b2": 0.025,
      "b3": 0.6,
      "b4": 17.3,
      "b5": 0.303,
      "b6": 0.283,
      "b9": 22,
      "vitc": 4.5,
      "vitd": 0,
      "vite": 2.38,
      "vitk": 1,
      "iron": 0.55,
      "calcium": 43,
      "magnesium": 33,
      "potassium": 591,
      "zinc": 0.23,
      "selenium": 0.7,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169308,
      "description": "Taro, raw"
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
      "fibre": 2.5,
      "calcium": 39,
      "iron": 0.78,
      "magnesium": 21,
      "potassium": 250,
      "selenium": 1.7,
      "zinc": 0.45,
      "b1": 0.07,
      "b2": 0.08,
      "b3": 0,
      "b5": 0.23,
      "b6": 0.06,
      "b12": 0,
      "b9": 123,
      "vitc": 12,
      "vitd": 0,
      "vite": 0.22
    },
    "nutritionSource": {
      "dataset": "Australian Food Composition Database · Release 3",
      "code": "F001909",
      "description": "Broccolini, fresh, raw",
      "url": "https://www.foodstandards.gov.au/science-data/monitoring-nutrients/afcd",
      "note": "Broccolini als Vergleich für Tenderstem; roh."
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
      "b1": 0.037,
      "b2": 0.019,
      "b3": 0.594,
      "b4": 6.7,
      "b5": 0.089,
      "b6": 0.08,
      "b9": 15,
      "vitc": 13.7,
      "vitd": 0,
      "vite": 0.54,
      "vitk": 7.9,
      "iron": 0.27,
      "calcium": 10,
      "magnesium": 11,
      "potassium": 237,
      "zinc": 0.17,
      "selenium": 0,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170457,
      "description": "Tomatoes, red, ripe, raw, year round average"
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
      "b4": 11.1,
      "b5": 0.2,
      "b6": 0.09,
      "b9": 15,
      "vitc": 21,
      "vitd": 0,
      "vite": 0.03,
      "vitk": 0.1,
      "iron": 0.3,
      "calcium": 30,
      "magnesium": 11,
      "potassium": 191,
      "zinc": 0.27,
      "selenium": 0.7,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170465,
      "description": "Turnips, raw"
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
      "b4": 9,
      "b5": 0.31,
      "b6": 0.129,
      "b9": 9,
      "vitc": 43,
      "vitd": 0,
      "vite": 1,
      "vitk": 250,
      "iron": 0.2,
      "calcium": 120,
      "magnesium": 21,
      "potassium": 330,
      "zinc": 0.11,
      "selenium": 0.9,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170068,
      "description": "Watercress, raw"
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
      "b1": 0.061,
      "b2": 0.04,
      "b3": 0.234,
      "b4": 10.7,
      "b5": 0.212,
      "b6": 0.124,
      "b9": 43,
      "vitc": 36.6,
      "vitd": 0,
      "vite": 0.15,
      "vitk": 76,
      "iron": 0.47,
      "calcium": 40,
      "magnesium": 12,
      "potassium": 170,
      "zinc": 0.18,
      "selenium": 0.3,
      "b12": 0
    },
    "plantId": "white cabbage",
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169975,
      "description": "Cabbage, raw"
    }
  },
  {
    "name": "Yam",
    "category": "vegetables",
    "de": "Yams",
    "nutrition": {
      "g": 130,
      "fibre": 4.1,
      "vita": 7,
      "b1": 0.112,
      "b2": 0.032,
      "b3": 0.552,
      "b4": 16.5,
      "b5": 0.314,
      "b6": 0.293,
      "b9": 23,
      "vitc": 17.1,
      "vitd": 0,
      "vite": 0.35,
      "vitk": 2.3,
      "iron": 0.54,
      "calcium": 17,
      "magnesium": 21,
      "potassium": 816,
      "zinc": 0.24,
      "selenium": 0.7,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170071,
      "description": "Yam, raw"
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
      "b1": 0.017,
      "b2": 0.026,
      "b3": 0.091,
      "b4": 3.4,
      "b5": 0.061,
      "b6": 0.041,
      "b9": 3,
      "vitc": 4.6,
      "vitd": 0,
      "vite": 0.18,
      "vitk": 2.2,
      "iron": 0.12,
      "calcium": 6,
      "magnesium": 5,
      "potassium": 107,
      "zinc": 0.04,
      "selenium": 0,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171688,
      "description": "Apples, raw, with skin (Includes foods for USDA's Food Distribution Program)"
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
      "b4": 2.8,
      "b5": 0.24,
      "b6": 0.054,
      "b9": 9,
      "vitc": 10,
      "vitd": 0,
      "vite": 0.89,
      "vitk": 3.3,
      "iron": 0.39,
      "calcium": 13,
      "magnesium": 10,
      "potassium": 259,
      "zinc": 0.2,
      "selenium": 0.1,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171697,
      "description": "Apricots, raw"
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
      "b1": 0.031,
      "b2": 0.073,
      "b3": 0.665,
      "b4": 9.8,
      "b5": 0.334,
      "b6": 0.367,
      "b9": 20,
      "vitc": 8.7,
      "vitd": 0,
      "vite": 0.1,
      "vitk": 0.5,
      "iron": 0.26,
      "calcium": 5,
      "magnesium": 27,
      "potassium": 358,
      "zinc": 0.15,
      "selenium": 1,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 173944,
      "description": "Bananas, raw"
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
      "b2": 0.026,
      "b3": 0.646,
      "b4": 8.5,
      "b5": 0.276,
      "b6": 0.03,
      "b9": 25,
      "vitc": 21,
      "vitd": 0,
      "vite": 1.17,
      "vitk": 19.8,
      "iron": 0.62,
      "calcium": 29,
      "magnesium": 20,
      "potassium": 162,
      "zinc": 0.53,
      "selenium": 0.4,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 173946,
      "description": "Blackberries, raw"
    }
  },
  {
    "name": "Blackcurrant",
    "category": "fruits",
    "de": "Schwarze Johannisbeere",
    "nutrition": {
      "g": 80,
      "vita": 12,
      "b1": 0.05,
      "b2": 0.05,
      "b3": 0.3,
      "b5": 0.398,
      "b6": 0.066,
      "vitc": 181,
      "vite": 1,
      "iron": 1.54,
      "calcium": 55,
      "magnesium": 24,
      "potassium": 322,
      "zinc": 0.27,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 173963,
      "description": "Currants, european black, raw"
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
      "b1": 0.037,
      "b2": 0.041,
      "b3": 0.418,
      "b4": 6,
      "b5": 0.124,
      "b6": 0.052,
      "b9": 6,
      "vitc": 9.7,
      "vitd": 0,
      "vite": 0.57,
      "vitk": 19.3,
      "iron": 0.28,
      "calcium": 6,
      "magnesium": 6,
      "potassium": 77,
      "zinc": 0.16,
      "selenium": 0.1,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171711,
      "description": "Blueberries, raw"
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
      "fibre": 2.1,
      "vita": 3,
      "b1": 0.027,
      "b2": 0.033,
      "b3": 0.154,
      "b4": 6.1,
      "b5": 0.199,
      "b6": 0.049,
      "b9": 4,
      "vitc": 7,
      "vitd": 0,
      "vite": 0.07,
      "vitk": 2.1,
      "iron": 0.36,
      "calcium": 13,
      "magnesium": 11,
      "potassium": 222,
      "zinc": 0.07,
      "selenium": 0,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171719,
      "description": "Cherries, sweet, raw"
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
      "g": 80,
      "fibre": 1.7,
      "b1": 0.086,
      "b2": 0.03,
      "b3": 0.636,
      "b4": 14,
      "b5": 0.151,
      "b6": 0.075,
      "b9": 24,
      "vitc": 48.8,
      "vitd": 0,
      "vite": 0.2,
      "vitk": 0,
      "iron": 0.14,
      "calcium": 30,
      "magnesium": 10,
      "potassium": 177,
      "zinc": 0.06,
      "selenium": 0.1
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168195,
      "description": "Clementines, raw"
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
      "b1": 0.012,
      "b2": 0.02,
      "b3": 0.101,
      "b4": 5.5,
      "b5": 0.295,
      "b6": 0.057,
      "b9": 1,
      "vitc": 14,
      "vitd": 0,
      "vite": 1.32,
      "vitk": 5,
      "iron": 0.23,
      "calcium": 8,
      "magnesium": 6,
      "potassium": 80,
      "zinc": 0.09,
      "selenium": 0.1,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171722,
      "description": "Cranberries, raw"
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
      "fibre": 8.0,
      "vita": 0.0,
      "b1": 0.052,
      "b2": 0.066,
      "b3": 1.274,
      "b4": 6.3,
      "b5": 0.589,
      "b6": 0.165,
      "b9": 19.0,
      "vitc": 0.4,
      "vitd": 0.0,
      "vite": 0.05,
      "vitk": 2.7,
      "iron": 1.02,
      "calcium": 39.0,
      "magnesium": 43.0,
      "potassium": 656.0,
      "zinc": 0.29,
      "selenium": 3.0,
      "b12": 0.0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171726,
      "description": "Dates, deglet noor",
      "note": "Sorte Deglet Noor."
    }
  },
  {
    "name": "Dragon Fruit",
    "category": "fruits",
    "de": "Drachenfrucht",
    "nutrition": {
      "g": 150,
      "fibre": 4.3,
      "vitc": 14.74,
      "potassium": 215.83,
      "magnesium": 29.88
    },
    "nutritionSource": {
      "dataset": "Published analysis of red pitahaya fruit",
      "code": "Tabelle der Fruchtanalyse",
      "description": "Red pitahaya, fresh pulp",
      "url": "https://www.produccioncientificaluz.org/index.php/agronomia/article/view/37580",
      "note": "Rote Pitahaya als Probe; Sorten können abweichen."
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
      "iron": 1.6,
      "calcium": 38,
      "magnesium": 5,
      "potassium": 280,
      "zinc": 0.11,
      "selenium": 0.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171727,
      "description": "Elderberries, raw"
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
      "b4": 4.7,
      "b5": 0.3,
      "b6": 0.113,
      "b9": 6,
      "vitc": 2,
      "vitd": 0,
      "vite": 0.11,
      "vitk": 4.7,
      "iron": 0.37,
      "calcium": 35,
      "magnesium": 17,
      "potassium": 232,
      "zinc": 0.15,
      "selenium": 0.2,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 173021,
      "description": "Figs, raw"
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
      "vita": 15,
      "b1": 0.04,
      "b2": 0.03,
      "b3": 0.3,
      "b5": 0.286,
      "b6": 0.08,
      "b9": 6,
      "vitc": 27.7,
      "vite": 0.37,
      "iron": 0.31,
      "calcium": 25,
      "magnesium": 10,
      "potassium": 198,
      "zinc": 0.12,
      "selenium": 0.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 173030,
      "description": "Gooseberries, raw"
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
      "b1": 0.069,
      "b2": 0.07,
      "b3": 0.188,
      "b4": 5.6,
      "b5": 0.05,
      "b6": 0.086,
      "b9": 2,
      "vitc": 3.2,
      "vitd": 0,
      "vite": 0.19,
      "vitk": 14.6,
      "iron": 0.36,
      "calcium": 10,
      "magnesium": 7,
      "potassium": 191,
      "zinc": 0.07,
      "selenium": 0.1,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 174683,
      "description": "Grapes, red or green (European type, such as Thompson seedless), raw"
    }
  },
  {
    "name": "Grapefruit",
    "category": "fruits",
    "de": "Grapefruit",
    "nutrition": {
      "g": 150,
      "fibre": 1.6,
      "vita": 58,
      "b1": 0.043,
      "b2": 0.031,
      "b3": 0.204,
      "b4": 7.7,
      "b5": 0.262,
      "b6": 0.053,
      "b9": 13,
      "vitc": 31.2,
      "vitd": 0,
      "vite": 0.13,
      "vitk": 0,
      "iron": 0.08,
      "calcium": 22,
      "magnesium": 9,
      "potassium": 135,
      "zinc": 0.07,
      "selenium": 0.1,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 174673,
      "description": "Grapefruit, raw, pink and red, all areas"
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
      "b1": 0.067,
      "b2": 0.04,
      "b3": 1.084,
      "b4": 7.6,
      "b5": 0.451,
      "b6": 0.11,
      "b9": 49,
      "vitc": 228.3,
      "vitd": 0,
      "vite": 0.73,
      "vitk": 2.6,
      "iron": 0.26,
      "calcium": 18,
      "magnesium": 22,
      "potassium": 417,
      "zinc": 0.23,
      "selenium": 0.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 173044,
      "description": "Guavas, common, raw"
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
      "b1": 0.105,
      "b2": 0.055,
      "b3": 0.92,
      "b5": 0.235,
      "b6": 0.329,
      "b9": 24,
      "vitc": 13.7,
      "vite": 0.34,
      "iron": 0.23,
      "calcium": 24,
      "magnesium": 29,
      "potassium": 448,
      "zinc": 0.13,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 174687,
      "description": "Jackfruit, raw"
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
      "b1": 0.027,
      "b2": 0.025,
      "b3": 0.341,
      "b4": 7.8,
      "b5": 0.183,
      "b6": 0.063,
      "b9": 25,
      "vitc": 92.7,
      "vitd": 0,
      "vite": 1.46,
      "vitk": 40.3,
      "iron": 0.31,
      "calcium": 34,
      "magnesium": 17,
      "potassium": 312,
      "zinc": 0.14,
      "selenium": 0.2,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168153,
      "description": "Kiwifruit, green, raw"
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
      "b4": 5.1,
      "b5": 0.19,
      "b6": 0.08,
      "b9": 11,
      "vitc": 53,
      "vitd": 0,
      "vite": 0.15,
      "vitk": 0,
      "iron": 0.6,
      "calcium": 26,
      "magnesium": 8,
      "potassium": 138,
      "zinc": 0.06,
      "selenium": 0.4,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 167746,
      "description": "Lemons, raw, without peel"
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
      "vita": 2,
      "b1": 0.03,
      "b2": 0.02,
      "b3": 0.2,
      "b4": 5.1,
      "b5": 0.217,
      "b6": 0.043,
      "b9": 8,
      "vitc": 29.1,
      "vitd": 0,
      "vite": 0.22,
      "vitk": 0.6,
      "iron": 0.6,
      "calcium": 33,
      "magnesium": 6,
      "potassium": 102,
      "zinc": 0.11,
      "selenium": 0.4,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168155,
      "description": "Limes, raw"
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
      "b1": 0.011,
      "b2": 0.065,
      "b3": 0.603,
      "b4": 7.1,
      "b6": 0.1,
      "b9": 14,
      "vitc": 71.5,
      "vitd": 0,
      "vite": 0.07,
      "vitk": 0.4,
      "iron": 0.31,
      "calcium": 5,
      "magnesium": 10,
      "potassium": 171,
      "zinc": 0.07,
      "selenium": 0.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169086,
      "description": "Litchis, raw"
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
      "b1": 0.028,
      "b2": 0.038,
      "b3": 0.669,
      "b4": 7.6,
      "b5": 0.197,
      "b6": 0.119,
      "b9": 43,
      "vitc": 36.4,
      "vitd": 0,
      "vite": 0.9,
      "vitk": 4.2,
      "iron": 0.16,
      "calcium": 11,
      "magnesium": 10,
      "potassium": 168,
      "zinc": 0.09,
      "selenium": 0.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169910,
      "description": "Mangos, raw"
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
      "b1": 0.041,
      "b2": 0.019,
      "b3": 0.734,
      "b4": 7.6,
      "b5": 0.105,
      "b6": 0.072,
      "b9": 21,
      "vitc": 36.7,
      "vitd": 0,
      "vite": 0.05,
      "vitk": 2.5,
      "iron": 0.21,
      "calcium": 9,
      "magnesium": 12,
      "potassium": 267,
      "zinc": 0.18,
      "selenium": 0.4,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169092,
      "description": "Melons, cantaloupe, raw"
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
      "b1": 0.034,
      "b2": 0.027,
      "b3": 1.125,
      "b4": 6.2,
      "b5": 0.185,
      "b6": 0.025,
      "b9": 5,
      "vitc": 5.4,
      "vitd": 0,
      "vite": 0.77,
      "vitk": 2.2,
      "iron": 0.28,
      "calcium": 6,
      "magnesium": 9,
      "potassium": 201,
      "zinc": 0.17,
      "selenium": 0,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169914,
      "description": "Nectarines, raw"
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
      "b1": 0.087,
      "b2": 0.04,
      "b3": 0.282,
      "b4": 8.4,
      "b5": 0.25,
      "b6": 0.06,
      "b9": 30,
      "vitc": 53.2,
      "vitd": 0,
      "vite": 0.18,
      "vitk": 0,
      "iron": 0.1,
      "calcium": 40,
      "magnesium": 10,
      "potassium": 181,
      "zinc": 0.07,
      "selenium": 0.5,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169097,
      "description": "Oranges, raw, all commercial varieties"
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
      "b1": 0.023,
      "b2": 0.027,
      "b3": 0.357,
      "b4": 6.1,
      "b5": 0.191,
      "b6": 0.038,
      "b9": 37,
      "vitc": 60.9,
      "vitd": 0,
      "vite": 0.3,
      "vitk": 2.6,
      "iron": 0.25,
      "calcium": 20,
      "magnesium": 21,
      "potassium": 182,
      "zinc": 0.08,
      "selenium": 0.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169926,
      "description": "Papayas, raw"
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
      "b4": 7.6,
      "b6": 0.1,
      "b9": 14,
      "vitc": 30,
      "vitd": 0,
      "vite": 0.02,
      "vitk": 0.7,
      "iron": 1.6,
      "calcium": 12,
      "magnesium": 29,
      "potassium": 348,
      "zinc": 0.1,
      "selenium": 0.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169108,
      "description": "Passion-fruit, (granadilla), purple, raw"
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
      "b1": 0.024,
      "b2": 0.031,
      "b3": 0.806,
      "b4": 6.1,
      "b5": 0.153,
      "b6": 0.025,
      "b9": 4,
      "vitc": 6.6,
      "vitd": 0,
      "vite": 0.73,
      "vitk": 2.6,
      "iron": 0.25,
      "calcium": 6,
      "magnesium": 9,
      "potassium": 190,
      "zinc": 0.17,
      "selenium": 0.1,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169928,
      "description": "Peaches, yellow, raw"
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
      "b1": 0.012,
      "b2": 0.026,
      "b3": 0.161,
      "b4": 5.1,
      "b5": 0.049,
      "b6": 0.029,
      "b9": 7,
      "vitc": 4.3,
      "vitd": 0,
      "vite": 0.12,
      "vitk": 4.4,
      "iron": 0.18,
      "calcium": 9,
      "magnesium": 7,
      "potassium": 116,
      "zinc": 0.1,
      "selenium": 0.1,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169118,
      "description": "Pears, raw"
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
      "b1": 0.079,
      "b2": 0.032,
      "b3": 0.5,
      "b4": 5.5,
      "b5": 0.213,
      "b6": 0.112,
      "b9": 18,
      "vitc": 47.8,
      "vitd": 0,
      "vite": 0.02,
      "vitk": 0.7,
      "iron": 0.29,
      "calcium": 13,
      "magnesium": 12,
      "potassium": 109,
      "zinc": 0.12,
      "selenium": 0.1,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169124,
      "description": "Pineapple, raw, all varieties"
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
      "b1": 0.028,
      "b2": 0.026,
      "b3": 0.417,
      "b4": 1.9,
      "b5": 0.135,
      "b6": 0.029,
      "b9": 5,
      "vitc": 9.5,
      "vitd": 0,
      "vite": 0.26,
      "vitk": 6.4,
      "iron": 0.17,
      "calcium": 6,
      "magnesium": 7,
      "potassium": 157,
      "zinc": 0.1,
      "selenium": 0,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169949,
      "description": "Plums, raw"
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
      "b1": 0.067,
      "b2": 0.053,
      "b3": 0.293,
      "b4": 7.6,
      "b5": 0.377,
      "b6": 0.075,
      "b9": 38,
      "vitc": 10.2,
      "vitd": 0,
      "vite": 0.6,
      "vitk": 16.4,
      "iron": 0.3,
      "calcium": 10,
      "magnesium": 12,
      "potassium": 236,
      "zinc": 0.35,
      "selenium": 0.5,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169134,
      "description": "Pomegranates, raw"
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
      "b1": 0.032,
      "b2": 0.038,
      "b3": 0.598,
      "b4": 12.3,
      "b5": 0.329,
      "b6": 0.055,
      "b9": 21,
      "vitc": 26.2,
      "vitd": 0,
      "vite": 0.87,
      "vitk": 7.8,
      "iron": 0.69,
      "calcium": 25,
      "magnesium": 22,
      "potassium": 151,
      "zinc": 0.42,
      "selenium": 0.2,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 167755,
      "description": "Raspberries, raw"
    }
  },
  {
    "name": "Redcurrant",
    "category": "fruits",
    "de": "Rote Johannisbeere",
    "nutrition": {
      "g": 80,
      "fibre": 4.3,
      "vita": 2,
      "b1": 0.04,
      "b2": 0.05,
      "b3": 0.1,
      "b4": 7.6,
      "b5": 0.064,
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
      "zinc": 0.23,
      "selenium": 0.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 173964,
      "description": "Currants, red and white, raw"
    }
  },
  {
    "name": "Satsuma",
    "category": "fruits",
    "de": "Satsuma",
    "nutrition": {
      "g": 80,
      "fibre": 1.5,
      "potassium": 128.0,
      "calcium": 25.0,
      "magnesium": 9.0,
      "iron": 0.09,
      "vitd": 0.0,
      "vite": 0.21,
      "b1": 0.17,
      "b2": 0.03,
      "b3": 0.4,
      "b6": 0.06,
      "b12": 0.0,
      "b9": 19.0,
      "b5": 0.15,
      "b7": 1.4,
      "vitc": 42.0
    },
    "nutritionSource": {
      "dataset": "UK CoFID 2021",
      "code": "14-326",
      "description": "Citrus fruit, soft/easy peelers, flesh only",
      "url": "https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid",
      "note": "Satsumas und andere leicht schälbare Zitrusfrüchte, Fruchtfleisch."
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
      "b1": 0.024,
      "b2": 0.022,
      "b3": 0.386,
      "b4": 5.7,
      "b5": 0.125,
      "b6": 0.047,
      "b9": 24,
      "vitc": 58.8,
      "vitd": 0,
      "vite": 0.29,
      "vitk": 2.2,
      "iron": 0.41,
      "calcium": 16,
      "magnesium": 13,
      "potassium": 153,
      "zinc": 0.14,
      "selenium": 0.4,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 167762,
      "description": "Strawberries, raw"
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
      "b1": 0.058,
      "b2": 0.036,
      "b3": 0.376,
      "b4": 10.2,
      "b5": 0.216,
      "b6": 0.078,
      "b9": 16,
      "vitc": 26.7,
      "vitd": 0,
      "vite": 0.2,
      "vitk": 0,
      "iron": 0.15,
      "calcium": 37,
      "magnesium": 12,
      "potassium": 166,
      "zinc": 0.07,
      "selenium": 0.1,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169105,
      "description": "Tangerines, (mandarin oranges), raw"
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
      "b1": 0.033,
      "b2": 0.021,
      "b3": 0.178,
      "b4": 4.1,
      "b5": 0.221,
      "b6": 0.045,
      "b9": 3,
      "vitc": 8.1,
      "vitd": 0,
      "vite": 0.05,
      "vitk": 0.1,
      "iron": 0.24,
      "calcium": 7,
      "magnesium": 10,
      "potassium": 112,
      "zinc": 0.1,
      "selenium": 0.4,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 167765,
      "description": "Watermelon, raw"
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
      "b1": 0.62,
      "b2": 0.17,
      "b3": 8.83,
      "b9": 49,
      "vitc": 1.6,
      "vite": 0.5,
      "iron": 7.72,
      "calcium": 631,
      "magnesium": 335,
      "potassium": 407,
      "zinc": 4.58,
      "selenium": 55.2,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170554,
      "description": "Seeds, chia seeds, dried"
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
      "b1": 1.644,
      "b2": 0.161,
      "b3": 3.08,
      "b4": 78.7,
      "b5": 0.985,
      "b6": 0.473,
      "b9": 87,
      "vitc": 0.6,
      "vitd": 0,
      "vite": 0.31,
      "vitk": 4.3,
      "iron": 5.73,
      "calcium": 255,
      "magnesium": 392,
      "potassium": 813,
      "zinc": 4.34,
      "selenium": 25.4,
      "b12": 0
    },
    "legacyLabels": {
      "Linseeds": "Leinsamen"
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169414,
      "description": "Seeds, flaxseed"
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
      "vita": 1,
      "b1": 1.275,
      "b2": 0.285,
      "b3": 9.2,
      "b6": 0.6,
      "b9": 110,
      "vitc": 0.5,
      "vite": 0.8,
      "iron": 7.95,
      "calcium": 70,
      "magnesium": 700,
      "potassium": 1200,
      "zinc": 9.9
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170148,
      "description": "Seeds, hemp seed, hulled"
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
      "vita": 1,
      "b1": 0.273,
      "b2": 0.153,
      "b3": 4.987,
      "b4": 63,
      "b5": 0.75,
      "b6": 0.143,
      "b9": 58,
      "vitc": 1.9,
      "vitd": 0,
      "vite": 2.18,
      "vitk": 7.3,
      "iron": 8.82,
      "calcium": 46,
      "magnesium": 592,
      "potassium": 809,
      "zinc": 7.81,
      "selenium": 9.4,
      "b12": 0
    },
    "plantId": "pumpkin",
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170556,
      "description": "Seeds, pumpkin and squash seed kernels, dried"
    }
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
      "b1": 0.791,
      "b2": 0.247,
      "b3": 4.515,
      "b4": 25.6,
      "b5": 0.05,
      "b6": 0.79,
      "b9": 97,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.25,
      "vitk": 0,
      "iron": 14.55,
      "calcium": 975,
      "magnesium": 351,
      "potassium": 468,
      "zinc": 7.75,
      "selenium": 34.4,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170150,
      "description": "Seeds, sesame seeds, whole, dried"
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
      "vita": 3,
      "b1": 1.48,
      "b2": 0.355,
      "b3": 8.335,
      "b4": 55.1,
      "b5": 1.13,
      "b6": 1.345,
      "b9": 227,
      "vitc": 1.4,
      "vitd": 0,
      "vite": 35.17,
      "vitk": 0,
      "iron": 5.25,
      "calcium": 78,
      "magnesium": 325,
      "potassium": 645,
      "zinc": 5,
      "selenium": 53,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170562,
      "description": "Seeds, sunflower seed kernels, dried"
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
      "b1": 0.854,
      "b2": 0.1,
      "b3": 0.896,
      "b4": 8.8,
      "b5": 0.324,
      "b6": 0.247,
      "b9": 82,
      "vitc": 1,
      "vitd": 0,
      "vite": 1.77,
      "vitk": 0,
      "iron": 9.76,
      "calcium": 1438,
      "magnesium": 347,
      "potassium": 719,
      "zinc": 7.9,
      "selenium": 13.5,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171330,
      "description": "Spices, poppy seed"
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
      "b1": 0.205,
      "b2": 1.138,
      "b3": 3.618,
      "b4": 52.1,
      "b5": 0.471,
      "b6": 0.137,
      "b9": 44,
      "vitc": 0,
      "vitd": 0,
      "vite": 25.63,
      "vitk": 0,
      "iron": 3.71,
      "calcium": 269,
      "magnesium": 270,
      "potassium": 733,
      "zinc": 3.12,
      "selenium": 4.1,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170567,
      "description": "Nuts, almonds"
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
      "b1": 0.617,
      "b2": 0.035,
      "b3": 0.295,
      "b4": 28.8,
      "b5": 0.184,
      "b6": 0.101,
      "b9": 22,
      "vitc": 0.7,
      "vitd": 0,
      "vite": 5.65,
      "vitk": 0,
      "iron": 2.43,
      "calcium": 160,
      "magnesium": 376,
      "potassium": 659,
      "zinc": 4.06,
      "selenium": 1917,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170569,
      "description": "Nuts, brazilnuts, dried, unblanched"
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
      "b1": 0.423,
      "b2": 0.058,
      "b3": 1.062,
      "b5": 0.864,
      "b6": 0.417,
      "b9": 25,
      "vitc": 0.5,
      "vitd": 0,
      "vite": 0.9,
      "vitk": 34.1,
      "iron": 6.68,
      "calcium": 37,
      "magnesium": 292,
      "potassium": 660,
      "zinc": 5.78,
      "selenium": 19.9,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170162,
      "description": "Nuts, cashew nuts, raw"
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
      "b1": 0.643,
      "b2": 0.113,
      "b3": 1.8,
      "b4": 45.6,
      "b5": 0.918,
      "b6": 0.563,
      "b9": 113,
      "vitc": 6.3,
      "vitd": 0,
      "vite": 15.03,
      "vitk": 14.2,
      "iron": 4.7,
      "calcium": 114,
      "magnesium": 163,
      "potassium": 680,
      "zinc": 2.45,
      "selenium": 2.4,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170581,
      "description": "Nuts, hazelnuts or filberts"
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
      "b1": 1.195,
      "b2": 0.162,
      "b3": 2.473,
      "b5": 0.758,
      "b6": 0.275,
      "b9": 11,
      "vitc": 1.2,
      "vitd": 0,
      "vite": 0.54,
      "iron": 3.69,
      "calcium": 85,
      "magnesium": 130,
      "potassium": 368,
      "zinc": 1.3,
      "selenium": 3.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170178,
      "description": "Nuts, macadamia nuts, raw"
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
      "b2": 0.135,
      "b3": 12.066,
      "b4": 52.5,
      "b5": 1.767,
      "b6": 0.348,
      "b9": 240,
      "vitc": 0,
      "vitd": 0,
      "vite": 8.33,
      "vitk": 0,
      "iron": 4.58,
      "calcium": 92,
      "magnesium": 168,
      "potassium": 705,
      "zinc": 3.27,
      "selenium": 7.2,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 172430,
      "description": "Peanuts, all types, raw"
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
      "b3": 1.167,
      "b4": 40.5,
      "b5": 0.863,
      "b6": 0.21,
      "b9": 22,
      "vitc": 1.1,
      "vitd": 0,
      "vite": 1.4,
      "vitk": 3.5,
      "iron": 2.53,
      "calcium": 70,
      "magnesium": 121,
      "potassium": 410,
      "zinc": 4.53,
      "selenium": 3.8,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170182,
      "description": "Nuts, pecans"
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
      "b1": 0.364,
      "b2": 0.227,
      "b3": 4.387,
      "b4": 55.8,
      "b5": 0.313,
      "b6": 0.094,
      "b9": 34,
      "vitc": 0.8,
      "vitd": 0,
      "vite": 9.33,
      "vitk": 53.9,
      "iron": 5.53,
      "calcium": 16,
      "magnesium": 251,
      "potassium": 597,
      "zinc": 6.45,
      "selenium": 0.7,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170591,
      "description": "Nuts, pine nuts, dried"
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
      "vite": 2.86,
      "iron": 3.92,
      "calcium": 105,
      "magnesium": 121,
      "potassium": 1025,
      "zinc": 2.2,
      "selenium": 7,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170184,
      "description": "Nuts, pistachio nuts, raw"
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
      "b1": 0.341,
      "b2": 0.15,
      "b3": 1.125,
      "b4": 39.2,
      "b5": 0.57,
      "b6": 0.537,
      "b9": 98,
      "vitc": 1.3,
      "vitd": 0,
      "vite": 0.7,
      "vitk": 2.7,
      "iron": 2.91,
      "calcium": 98,
      "magnesium": 158,
      "potassium": 441,
      "zinc": 3.09,
      "selenium": 4.9,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170187,
      "description": "Nuts, walnuts, english"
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
      "b1": 0.116,
      "b2": 0.063,
      "b3": 0.526,
      "b4": 42.8,
      "b5": 0.286,
      "b6": 0.139,
      "b9": 172,
      "vitc": 1.3,
      "vitd": 0,
      "vite": 0.35,
      "vitk": 4,
      "iron": 2.89,
      "calcium": 49,
      "magnesium": 48,
      "potassium": 291,
      "zinc": 1.53,
      "selenium": 3.7,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 173757,
      "description": "Chickpeas (garbanzo beans, bengal gram), mature seeds, cooked, boiled, without salt"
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
      "vita": 0,
      "b1": 0.169,
      "b2": 0.073,
      "b3": 1.06,
      "b4": 32.7,
      "b5": 0.638,
      "b6": 0.178,
      "b9": 181,
      "vitc": 1.5,
      "vitd": 0,
      "vite": 0.11,
      "vitk": 1.7,
      "iron": 3.33,
      "calcium": 19,
      "magnesium": 36,
      "potassium": 369,
      "zinc": 1.27,
      "selenium": 2.8,
      "b12": 0
    },
    "plantId": "lentils",
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 172421,
      "description": "Lentils, mature seeds, cooked, boiled, without salt"
    }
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
      "fibre": 6.3,
      "potassium": 220,
      "calcium": 10,
      "magnesium": 18,
      "iron": 2.14,
      "zinc": 1.02,
      "selenium": 10,
      "vitd": 0,
      "vite": 0.34,
      "b1": 0.13,
      "b2": 0.04,
      "b3": 0.7,
      "b6": 0.07,
      "b12": 0,
      "b9": 36,
      "b5": 0.33,
      "b7": 0.9
    },
    "plantId": "lentils",
    "nutritionSource": {
      "dataset": "UK CoFID 2021",
      "code": "13-658",
      "description": "Lentils, red, split, dried, boiled in unsalted water",
      "url": "https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid",
      "note": "Gekochte rote Linsen ohne Salz; Gewicht essfertig."
    }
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
      "fibre": 7.4,
      "potassium": 202,
      "calcium": 21,
      "magnesium": 25,
      "iron": 2.11,
      "zinc": 0.79,
      "selenium": 18,
      "vitd": 0,
      "vite": 0.61,
      "b1": 0.1,
      "b2": 0.04,
      "b3": 1.8,
      "b6": 0.19,
      "b12": 0,
      "b9": 152,
      "b5": 0.33,
      "b7": 0.4
    },
    "plantId": "lentils",
    "nutritionSource": {
      "dataset": "UK CoFID 2021",
      "code": "13-661",
      "description": "Lentils, green and brown, whole, dried, boiled in unsalted water",
      "url": "https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid",
      "note": "Gekochte grüne und braune Linsen ohne Salz; Gewicht essfertig."
    }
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
      "b1": 0.244,
      "b2": 0.059,
      "b3": 0.505,
      "b4": 32.6,
      "b5": 0.242,
      "b6": 0.069,
      "b9": 149,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.87,
      "vitk": 3.3,
      "iron": 2.1,
      "calcium": 27,
      "magnesium": 70,
      "potassium": 355,
      "zinc": 1.12,
      "selenium": 1.2,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 173735,
      "description": "Beans, black, mature seeds, cooked, boiled, without salt"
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
      "vita": 0.0,
      "b1": 0.16,
      "b2": 0.058,
      "b3": 0.578,
      "b4": 30.5,
      "b5": 0.22,
      "b6": 0.12,
      "b9": 130.0,
      "vitc": 1.2,
      "vitd": 0.0,
      "vite": 0.03,
      "vitk": 8.4,
      "iron": 2.22,
      "calcium": 35.0,
      "magnesium": 42.0,
      "potassium": 405.0,
      "zinc": 1.0,
      "selenium": 1.1,
      "b12": 0.0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 173740,
      "description": "Beans, kidney, all types, mature seeds, cooked, boiled, without salt",
      "note": "Gekocht, ohne Salz; Gewicht der essfertigen Bohnen."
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
      "fibre": 7,
      "vita": 0,
      "b1": 0.161,
      "b2": 0.055,
      "b3": 0.421,
      "b4": 32.5,
      "b5": 0.422,
      "b6": 0.161,
      "b9": 83,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.18,
      "vitk": 2,
      "iron": 2.39,
      "calcium": 17,
      "magnesium": 43,
      "potassium": 508,
      "zinc": 0.95,
      "selenium": 4.5,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 174253,
      "description": "Lima beans, large, mature seeds, cooked, boiled, without salt"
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
      "vita": 0.0,
      "b1": 0.118,
      "b2": 0.046,
      "b3": 0.14,
      "b4": 35.1,
      "b5": 0.229,
      "b6": 0.093,
      "b9": 81.0,
      "vitc": 0.0,
      "vitd": 0.0,
      "vite": 0.94,
      "vitk": 3.5,
      "iron": 3.7,
      "calcium": 90.0,
      "magnesium": 63.0,
      "potassium": 561.0,
      "zinc": 1.38,
      "selenium": 1.3,
      "b12": 0.0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 175203,
      "description": "Beans, white, mature seeds, cooked, boiled, without salt",
      "note": "Weiße Bohnen als Näherung für Cannellini; gekocht ohne Salz."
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
      "b1": 0.193,
      "b2": 0.062,
      "b3": 0.318,
      "b4": 35.3,
      "b5": 0.21,
      "b6": 0.229,
      "b9": 172,
      "vitc": 0.8,
      "vitd": 0,
      "vite": 0.94,
      "vitk": 3.5,
      "iron": 2.09,
      "calcium": 46,
      "magnesium": 50,
      "potassium": 436,
      "zinc": 0.98,
      "selenium": 6.2,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 175200,
      "description": "Beans, pinto, mature seeds, cooked, boiled, without salt"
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
      "vita": 1,
      "b1": 0.164,
      "b2": 0.061,
      "b3": 0.577,
      "b4": 29.4,
      "b5": 0.41,
      "b6": 0.067,
      "b9": 159,
      "vitc": 1,
      "vitd": 0,
      "vite": 0.15,
      "vitk": 2.7,
      "iron": 1.4,
      "calcium": 27,
      "magnesium": 48,
      "potassium": 266,
      "zinc": 0.84,
      "selenium": 2.5,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 175255,
      "description": "Mung beans, mature seeds, cooked, boiled, with salt"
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
      "vita": 1,
      "b1": 0.097,
      "b2": 0.089,
      "b3": 0.711,
      "b4": 30.6,
      "b5": 0.157,
      "b6": 0.072,
      "b9": 104,
      "vitc": 0.3,
      "vitd": 0,
      "vite": 0.02,
      "vitk": 2.9,
      "iron": 1.5,
      "calcium": 36,
      "magnesium": 43,
      "potassium": 268,
      "zinc": 1.01,
      "selenium": 2.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 173798,
      "description": "Broadbeans (fava beans), mature seeds, cooked, boiled, with salt"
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
      "vita": 0,
      "b1": 0.155,
      "b2": 0.285,
      "b3": 0.399,
      "b5": 0.179,
      "b6": 0.234,
      "b9": 54,
      "vitc": 1.7,
      "vitd": 0,
      "vite": 0.35,
      "vitk": 19.2,
      "iron": 5.14,
      "calcium": 102,
      "magnesium": 86,
      "potassium": 515,
      "zinc": 1.15,
      "selenium": 7.3,
      "b12": 0
    },
    "plantId": "soybeans",
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 174299,
      "description": "Soybeans, mature seeds, cooked, boiled, with salt"
    }
  },
  {
    "name": "Tofu",
    "category": "legumes",
    "de": "Tofu",
    "nutrition": {
      "g": 120,
      "fibre": 0.3,
      "b1": 0.081,
      "b2": 0.052,
      "b3": 0.195,
      "b4": 28.8,
      "b5": 0.068,
      "b6": 0.047,
      "b9": 15,
      "vitc": 0.1,
      "vitd": 0,
      "vite": 0.01,
      "vitk": 2.4,
      "iron": 5.36,
      "calcium": 350,
      "magnesium": 30,
      "potassium": 121,
      "zinc": 0.8,
      "selenium": 8.9,
      "b12": 0
    },
    "plantId": "soybeans",
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 172476,
      "description": "Tofu, raw, regular, prepared with calcium sulfate"
    }
  },
  {
    "name": "Tempeh",
    "category": "legumes",
    "de": "Tempeh",
    "nutrition": {
      "g": 100,
      "vita": 0,
      "b1": 0.078,
      "b2": 0.358,
      "b3": 2.64,
      "b5": 0.278,
      "b6": 0.215,
      "b9": 24,
      "vitc": 0,
      "vitd": 0,
      "iron": 2.7,
      "calcium": 111,
      "magnesium": 81,
      "potassium": 412,
      "zinc": 1.14,
      "selenium": 0,
      "b12": 0.08
    },
    "plantId": "soybeans",
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 174272,
      "description": "Tempeh"
    }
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
      "fibre": 4.5,
      "vita": 0.0,
      "b1": 0.106,
      "b2": 0.125,
      "b3": 0.766,
      "b4": 11.1,
      "b6": 0.174,
      "b9": 5.0,
      "vitc": 2.3,
      "vitd": 0.0,
      "vite": 0.12,
      "vitk": 3.5,
      "iron": 1.79,
      "calcium": 62.0,
      "magnesium": 36.0,
      "potassium": 744.0,
      "zinc": 0.36,
      "selenium": 0.6,
      "b12": 0.0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168165,
      "description": "Raisins, dark, seedless (Includes foods for USDA's Food Distribution Program)",
      "note": "Dunkle kernlose Rosinen."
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
      "potassium": 1060.0,
      "calcium": 64.0,
      "magnesium": 31.0,
      "iron": 2.2,
      "zinc": 0.3,
      "vitd": 0.0,
      "vite": 0.7,
      "b1": 0.09,
      "b2": 0.05,
      "b3": 0.8,
      "b6": 0.25,
      "b12": 0.0,
      "b9": 27.0,
      "b5": 0.09,
      "b7": 4.8
    },
    "nutritionSource": {
      "dataset": "UK CoFID 2021",
      "code": "14-263",
      "description": "Sultanas",
      "url": "https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid"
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
      "b1": 0.015,
      "b2": 0.074,
      "b3": 2.589,
      "b4": 13.9,
      "b5": 0.516,
      "b6": 0.143,
      "b9": 10,
      "vitc": 1,
      "vitd": 0,
      "vite": 4.33,
      "vitk": 3.1,
      "iron": 2.66,
      "calcium": 55,
      "magnesium": 32,
      "potassium": 1162,
      "zinc": 0.39,
      "selenium": 2.2,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 173941,
      "description": "Apricots, dried, sulfured, uncooked"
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
      "b1": 0.051,
      "b2": 0.186,
      "b3": 1.882,
      "b4": 10.1,
      "b5": 0.422,
      "b6": 0.205,
      "b9": 4,
      "vitc": 0.6,
      "vitd": 0,
      "vite": 0.43,
      "vitk": 59.5,
      "iron": 0.93,
      "calcium": 43,
      "magnesium": 41,
      "potassium": 732,
      "zinc": 0.44,
      "selenium": 0.3,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168162,
      "description": "Plums, dried (prunes), uncooked"
    }
  },
  {
    "name": "Dried Cranberries",
    "category": "dried fruits",
    "de": "Getrocknete Cranberries",
    "nutrition": {
      "g": 40,
      "fibre": 5.3,
      "vita": 2.0,
      "b1": 0.013,
      "b2": 0.028,
      "b3": 0.548,
      "b4": 8.3,
      "b6": 0.038,
      "b9": 0.0,
      "vitc": 0.2,
      "vitd": 0.0,
      "vite": 2.1,
      "vitk": 7.6,
      "iron": 0.39,
      "calcium": 9.0,
      "magnesium": 4.0,
      "potassium": 49.0,
      "zinc": 0.1,
      "selenium": 0.6,
      "b12": 0.0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171723,
      "description": "Cranberries, dried, sweetened (Includes foods for USDA's Food Distribution Program)",
      "note": "Gezuckerte getrocknete Cranberrys; ungesüßte Produkte unterscheiden sich."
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
      "b1": 0.085,
      "b2": 0.082,
      "b3": 0.619,
      "b4": 15.8,
      "b5": 0.434,
      "b6": 0.106,
      "b9": 9,
      "vitc": 1.2,
      "vitd": 0,
      "vite": 0.35,
      "vitk": 15.6,
      "iron": 2.03,
      "calcium": 162,
      "magnesium": 68,
      "potassium": 680,
      "zinc": 0.55,
      "selenium": 0.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 174665,
      "description": "Figs, dried, uncooked"
    }
  },
  {
    "name": "Dried Mango",
    "category": "dried fruits",
    "de": "Getrocknete Mango",
    "nutrition": {
      "g": 40,
      "fibre": 2.4,
      "vita": 67.0,
      "b1": 0.062,
      "b2": 0.085,
      "b3": 2.0,
      "b4": 23.7,
      "b6": 0.334,
      "b9": 68.0,
      "vitc": 42.3,
      "vitd": 0.0,
      "vite": 4.02,
      "vitk": 13.2,
      "iron": 0.23,
      "calcium": 0.0,
      "magnesium": 20.0,
      "potassium": 279.0,
      "zinc": 0.3,
      "selenium": 2.1,
      "b12": 0.0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169091,
      "description": "Mango, dried, sweetened",
      "note": "Gezuckerte getrocknete Mango; ungesüßte Produkte unterscheiden sich."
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
      "fibre": 13.0,
      "vitc": 48.4,
      "iron": 6.8,
      "calcium": 190.0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 173032,
      "description": "Goji berries, dried"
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
      "b1": 0.066,
      "b2": 0.02,
      "b3": 0.54,
      "b4": 12.1,
      "b5": 0.3,
      "b6": 0.054,
      "b9": 26,
      "vitc": 3.3,
      "vitd": 0,
      "vite": 0.24,
      "vitk": 0.2,
      "iron": 2.43,
      "calcium": 14,
      "magnesium": 32,
      "potassium": 356,
      "zinc": 1.1,
      "selenium": 10.1,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170169,
      "description": "Nuts, coconut meat, raw"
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
      "b1": 0.029,
      "b2": 0.101,
      "b3": 0.62,
      "b4": 12.3,
      "b6": 0.05,
      "b9": 6,
      "vitc": 36.4,
      "vitd": 0,
      "vite": 0.87,
      "vitk": 7.8,
      "iron": 1.85,
      "calcium": 39,
      "magnesium": 18,
      "potassium": 194,
      "zinc": 0.12,
      "selenium": 0.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169913,
      "description": "Mulberries, raw"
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
      "b4": 7.6,
      "b6": 0.1,
      "b9": 8,
      "vitc": 7.5,
      "vitd": 0,
      "vite": 0.73,
      "vitk": 2.6,
      "iron": 0.15,
      "calcium": 8,
      "magnesium": 9,
      "potassium": 161,
      "zinc": 0.11,
      "selenium": 0.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169941,
      "description": "Persimmons, japanese, raw"
    }
  },
  {
    "name": "Plantain",
    "category": "more fruits",
    "de": "Kochbanane",
    "nutrition": {
      "g": 100,
      "fibre": 1.7,
      "vita": 56.0,
      "b1": 0.062,
      "b2": 0.076,
      "b3": 0.672,
      "b4": 13.5,
      "b5": 0.3,
      "b6": 0.242,
      "b9": 22.0,
      "vitc": 18.4,
      "vitd": 0.0,
      "vite": 0.0,
      "vitk": 28.8,
      "iron": 0.55,
      "calcium": 3.0,
      "magnesium": 36.0,
      "potassium": 487.0,
      "zinc": 0.19,
      "selenium": 1.5,
      "b12": 0.0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169130,
      "description": "Plantains, yellow, raw",
      "note": "Gelbe rohe Kochbanane; Reifegrad beeinflusst die Werte."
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
      "b5": 0.081,
      "b6": 0.04,
      "b9": 3,
      "vitc": 15,
      "iron": 0.7,
      "calcium": 11,
      "magnesium": 8,
      "potassium": 197,
      "zinc": 0.04,
      "selenium": 0.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168163,
      "description": "Quinces, raw"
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
      "b1": 0.086,
      "b2": 0.098,
      "b3": 1.313,
      "b4": 12.8,
      "b5": 0.4,
      "b6": 0.09,
      "b9": 152,
      "vitc": 133,
      "vitd": 0,
      "vite": 0.75,
      "vitk": 1640,
      "iron": 6.2,
      "calcium": 138,
      "magnesium": 50,
      "potassium": 554,
      "zinc": 1.07,
      "selenium": 0.1,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170416,
      "description": "Parsley, fresh"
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
      "b1": 0.067,
      "b2": 0.162,
      "b3": 1.114,
      "b4": 12.8,
      "b5": 0.57,
      "b6": 0.149,
      "b9": 62,
      "vitc": 27,
      "vitd": 0,
      "vite": 2.5,
      "vitk": 310,
      "iron": 1.77,
      "calcium": 67,
      "magnesium": 26,
      "potassium": 521,
      "zinc": 0.5,
      "selenium": 0.9,
      "b12": 0
    },
    "plantId": "coriander",
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169997,
      "description": "Coriander (cilantro) leaves, raw"
    }
  },
  {
    "name": "Mint",
    "category": "fresh herbs",
    "de": "Minze",
    "nutrition": {
      "g": 10,
      "fibre": 8,
      "vita": 212,
      "b1": 0.082,
      "b2": 0.266,
      "b3": 1.706,
      "b5": 0.338,
      "b6": 0.129,
      "b9": 114,
      "vitc": 31.8,
      "vitd": 0,
      "iron": 5.08,
      "calcium": 243,
      "magnesium": 80,
      "potassium": 569,
      "zinc": 1.11,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 173474,
      "description": "Peppermint, fresh"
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
      "b1": 0.034,
      "b2": 0.076,
      "b3": 0.902,
      "b4": 11.4,
      "b5": 0.209,
      "b6": 0.155,
      "b9": 68,
      "vitc": 18,
      "vitd": 0,
      "vite": 0.8,
      "vitk": 414.8,
      "iron": 3.17,
      "calcium": 177,
      "magnesium": 64,
      "potassium": 295,
      "zinc": 0.81,
      "selenium": 0.3,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 172232,
      "description": "Basil, fresh"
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
      "b1": 0.058,
      "b2": 0.296,
      "b3": 1.57,
      "b5": 0.397,
      "b6": 0.185,
      "b9": 150,
      "vitc": 85,
      "vitd": 0,
      "iron": 6.59,
      "calcium": 208,
      "magnesium": 55,
      "potassium": 738,
      "zinc": 0.91,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 172233,
      "description": "Dill weed, fresh"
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
      "b1": 0.177,
      "b2": 0.528,
      "b3": 4.64,
      "b4": 32.3,
      "b5": 0.921,
      "b6": 1.044,
      "b9": 237,
      "vitc": 2.3,
      "vitd": 0,
      "vite": 18.26,
      "vitk": 621.7,
      "iron": 36.8,
      "calcium": 1597,
      "magnesium": 270,
      "potassium": 1260,
      "zinc": 2.69,
      "selenium": 4.5,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171328,
      "description": "Spices, oregano, dried"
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
      "b1": 0.048,
      "b2": 0.471,
      "b3": 1.824,
      "b5": 0.409,
      "b6": 0.348,
      "b9": 45,
      "vitc": 160.1,
      "vitd": 0,
      "iron": 17.45,
      "calcium": 405,
      "magnesium": 160,
      "potassium": 609,
      "zinc": 1.81,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 173470,
      "description": "Thyme, fresh"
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
      "b1": 0.036,
      "b2": 0.152,
      "b3": 0.912,
      "b5": 0.804,
      "b6": 0.336,
      "b9": 109,
      "vitc": 21.8,
      "vitd": 0,
      "iron": 6.65,
      "calcium": 317,
      "magnesium": 91,
      "potassium": 668,
      "zinc": 0.93,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 173473,
      "description": "Rosemary, fresh"
    }
  },
  {
    "name": "Nori",
    "category": "sea vegetables",
    "de": "Nori",
    "nutrition": {
      "g": 5,
      "potassium": 2840.0,
      "calcium": 430.0,
      "magnesium": 12.0,
      "iron": 19.6,
      "zinc": 6.4,
      "vitd": 0.0,
      "b1": 0.24,
      "b2": 1.34,
      "b3": 5.5,
      "b6": 0.07,
      "b12": 27.5,
      "vitc": 14.0
    },
    "nutritionSource": {
      "dataset": "UK CoFID 2021",
      "code": "13-340",
      "description": "Seaweed, nori, dried, raw",
      "url": "https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid",
      "note": "Getrocknete rohe Nori-Algen, nicht geröstete Blätter; gemessenes B12 ist bei Algen kein verlässlicher Ersatz für B12 aus Supplementen."
    }
  },
  {
    "name": "Wakame",
    "category": "sea vegetables",
    "de": "Wakame",
    "nutrition": {
      "g": 20,
      "fibre": 0.5,
      "vita": 18,
      "b1": 0.06,
      "b2": 0.23,
      "b3": 1.6,
      "b4": 13.9,
      "b5": 0.697,
      "b6": 0.002,
      "b9": 196,
      "vitc": 3,
      "vitd": 0,
      "vite": 1,
      "vitk": 5.3,
      "iron": 2.18,
      "calcium": 150,
      "magnesium": 107,
      "potassium": 50,
      "zinc": 0.38,
      "selenium": 0.7,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170496,
      "description": "Seaweed, wakame, raw"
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
      "b3": 0.47,
      "b4": 12.8,
      "b5": 0.642,
      "b6": 0.002,
      "b9": 180,
      "vitc": 3,
      "vitd": 0,
      "vite": 0.87,
      "vitk": 66,
      "iron": 2.85,
      "calcium": 168,
      "magnesium": 121,
      "potassium": 89,
      "zinc": 1.23,
      "selenium": 0.7,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168457,
      "description": "Seaweed, kelp, raw"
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
      "b3": 12.82,
      "b4": 66,
      "b5": 3.48,
      "b6": 0.364,
      "b9": 94,
      "vitc": 10.1,
      "vitd": 0,
      "vite": 5,
      "vitk": 25.5,
      "iron": 28.5,
      "calcium": 120,
      "magnesium": 195,
      "potassium": 1363,
      "zinc": 2,
      "selenium": 7.2,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170495,
      "description": "Seaweed, spirulina, dried"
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
      "fibre": 4.1,
      "potassium": 348,
      "iron": 1.6,
      "calcium": 254,
      "vitc": 93.4,
      "vitk": 389.6
    },
    "nutritionSource": {
      "dataset": "ASL Roma 1 · Frutta e verdura di stagione",
      "code": "Seite 118",
      "description": "Cavolo nero, edible portion per 100 g",
      "url": "https://www.aslroma1.it/uploads/files/01_33_Frutta_e_Verdura__1_.pdf#page=118",
      "note": "Rohes Blattgemüse; Vitamin A als Retinoläquivalent nicht in RAE umgerechnet."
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
      "potassium": 380.0,
      "calcium": 200.0,
      "magnesium": 24.0,
      "iron": 1.9,
      "zinc": 0.5,
      "vitd": 0.0,
      "vite": 1.3,
      "b1": 0.1,
      "b2": 0.12,
      "b3": 0.1,
      "b6": 0.25,
      "b12": 0.0,
      "b9": 195.0,
      "b5": 1.0,
      "b7": 0.5,
      "vitc": 110.0
    },
    "nutritionSource": {
      "dataset": "UK CoFID 2021",
      "code": "13-174",
      "description": "Broccoli, purple sprouting, raw",
      "url": "https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid",
      "note": "Roh."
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
      "b1": 0.143,
      "b2": 0.141,
      "b3": 0.978,
      "b4": 16,
      "b5": 0.274,
      "b6": 0.091,
      "b9": 52,
      "vitc": 5.6,
      "vitd": 0,
      "vite": 1.13,
      "vitk": 41.6,
      "iron": 2.14,
      "calcium": 24,
      "magnesium": 14,
      "potassium": 202,
      "zinc": 0.54,
      "selenium": 2.3,
      "b12": 0
    },
    "plantId": "asparagus",
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168389,
      "description": "Asparagus, raw"
    }
  },
  {
    "name": "Olives",
    "category": "other veg",
    "de": "Oliven",
    "nutrition": {
      "g": 30,
      "fibre": 3.3,
      "vita": 20.0,
      "b1": 0.021,
      "b2": 0.007,
      "b3": 0.237,
      "b4": 14.2,
      "b5": 0.023,
      "b6": 0.031,
      "b9": 3.0,
      "vitc": 0.0,
      "vitd": 0.0,
      "vite": 3.81,
      "vitk": 1.4,
      "iron": 0.49,
      "calcium": 52.0,
      "magnesium": 11.0,
      "potassium": 42.0,
      "zinc": 0.04,
      "selenium": 0.9,
      "b12": 0.0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169096,
      "description": "Olives, pickled, canned or bottled, green",
      "note": "Eingelegte grüne Oliven."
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
      "b1": 0.763,
      "b2": 0.139,
      "b3": 0.961,
      "b5": 1.349,
      "b6": 0.119,
      "b9": 56,
      "vitc": 0,
      "vitd": 0,
      "iron": 4.72,
      "calcium": 54,
      "magnesium": 177,
      "potassium": 429,
      "zinc": 3.97,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169705,
      "description": "Oats (Includes foods for USDA's Food Distribution Program)"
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
      "b2": 0.318,
      "b3": 1.52,
      "b4": 70.2,
      "b5": 0.772,
      "b6": 0.487,
      "b9": 184,
      "vitd": 0,
      "vite": 2.44,
      "vitk": 0,
      "iron": 4.57,
      "calcium": 47,
      "magnesium": 197,
      "potassium": 563,
      "zinc": 3.1,
      "selenium": 8.5,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168874,
      "description": "Quinoa, uncooked"
    }
  },
  {
    "name": "Brown Rice",
    "category": "grains",
    "de": "Brauner Reis",
    "nutrition": {
      "g": 75,
      "fibre": 3.6,
      "vita": 0.0,
      "b1": 0.541,
      "b2": 0.095,
      "b3": 6.494,
      "b4": 21.5,
      "b5": 1.065,
      "b6": 0.477,
      "b9": 23.0,
      "vitc": 0.0,
      "vitd": 0.0,
      "vite": 0.6,
      "vitk": 0.6,
      "iron": 1.29,
      "calcium": 9.0,
      "magnesium": 116.0,
      "potassium": 250.0,
      "zinc": 2.13,
      "selenium": 17.1,
      "b12": 0.0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169703,
      "description": "Rice, brown, long-grain, raw (Includes foods for USDA's Food Distribution Program)",
      "note": "Rohgewicht, langkörniger brauner Reis."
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
      "b1": 0.191,
      "b2": 0.114,
      "b3": 4.604,
      "b4": 37.8,
      "b5": 0.282,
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
      "zinc": 2.13,
      "selenium": 37.7,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170284,
      "description": "Barley, pearled, raw"
    }
  },
  {
    "name": "Rye",
    "category": "grains",
    "de": "Roggen",
    "nutrition": {
      "g": 50,
      "fibre": 15.1,
      "vita": 1,
      "b1": 0.316,
      "b2": 0.251,
      "b3": 4.27,
      "b4": 30.4,
      "b5": 1.456,
      "b6": 0.294,
      "b9": 38,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.85,
      "vitk": 5.9,
      "iron": 2.63,
      "calcium": 24,
      "magnesium": 110,
      "potassium": 510,
      "zinc": 2.65,
      "selenium": 13.9,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 168884,
      "description": "Rye grain"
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
      "b1": 0.101,
      "b2": 0.425,
      "b3": 7.02,
      "b5": 1.233,
      "b6": 0.21,
      "b9": 30,
      "vitc": 0,
      "vitd": 0,
      "iron": 2.2,
      "calcium": 18,
      "magnesium": 231,
      "potassium": 460,
      "zinc": 2.4,
      "selenium": 8.3,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170286,
      "description": "Buckwheat"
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
      "b1": 0.421,
      "b2": 0.29,
      "b3": 4.72,
      "b5": 0.848,
      "b6": 0.384,
      "b9": 85,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.05,
      "vitk": 0.9,
      "iron": 3.01,
      "calcium": 8,
      "magnesium": 114,
      "potassium": 195,
      "zinc": 1.68,
      "selenium": 2.7,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169702,
      "description": "Millet, raw"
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
      "b1": 0.364,
      "b2": 0.113,
      "b3": 6.843,
      "b5": 1.068,
      "b6": 0.23,
      "b9": 45,
      "vitc": 0,
      "vite": 0.79,
      "vitk": 3.6,
      "iron": 4.44,
      "calcium": 27,
      "magnesium": 136,
      "potassium": 388,
      "zinc": 3.28,
      "selenium": 11.7,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169745,
      "description": "Spelt, uncooked"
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
      "b1": 0.116,
      "b2": 0.2,
      "b3": 0.923,
      "b4": 69.8,
      "b5": 1.457,
      "b6": 0.591,
      "b9": 82,
      "vitc": 4.2,
      "vitd": 0,
      "vite": 1.19,
      "vitk": 0,
      "iron": 7.61,
      "calcium": 159,
      "magnesium": 248,
      "potassium": 508,
      "zinc": 2.87,
      "selenium": 18.7,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170682,
      "description": "Amaranth grain, uncooked"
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
      "b3": 3.363,
      "b4": 13.1,
      "b5": 0.942,
      "b6": 0.482,
      "vite": 0.08,
      "vitk": 1.9,
      "iron": 7.63,
      "calcium": 180,
      "magnesium": 184,
      "potassium": 427,
      "zinc": 3.63,
      "selenium": 4.4
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169747,
      "description": "Teff, uncooked"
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
      "b1": 0.332,
      "b2": 0.096,
      "b3": 3.688,
      "b5": 0.367,
      "b6": 0.443,
      "b9": 20,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.5,
      "iron": 3.36,
      "calcium": 13,
      "magnesium": 165,
      "potassium": 363,
      "zinc": 1.67,
      "selenium": 12.2,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169716,
      "description": "Sorghum grain"
    }
  },
  {
    "name": "Farro",
    "category": "grains",
    "de": "Farro",
    "nutrition": {
      "g": 75,
      "fibre": 7.31,
      "b1": 0.376,
      "b3": 5.82,
      "b6": 0.235,
      "b7": 5.49,
      "iron": 3.2,
      "calcium": 25.9,
      "magnesium": 119,
      "potassium": 385,
      "zinc": 3.97
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · Foundation (Oktober 2026)",
      "fdcId": 2710828,
      "description": "Farro, pearled, dry, raw",
      "note": "Perlfarro, trocken; nicht Vollkornfarro."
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
      "b1": 0.115,
      "b2": 0.262,
      "b3": 6.733,
      "b4": 35,
      "b5": 1.074,
      "b6": 0.391,
      "b9": 95,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.82,
      "vitk": 1.9,
      "iron": 1.96,
      "calcium": 21,
      "magnesium": 177,
      "potassium": 427,
      "zinc": 5.96,
      "selenium": 2.8,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169726,
      "description": "Wild rice, raw"
    }
  },
  {
    "name": "Bulgur",
    "category": "grains",
    "de": "Bulgur",
    "nutrition": {
      "g": 60,
      "fibre": 12.5,
      "vita": 0,
      "b1": 0.232,
      "b2": 0.115,
      "b3": 5.114,
      "b4": 28.1,
      "b5": 1.045,
      "b6": 0.342,
      "b9": 27,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.06,
      "vitk": 1.9,
      "iron": 2.46,
      "calcium": 35,
      "magnesium": 164,
      "potassium": 410,
      "zinc": 1.93,
      "selenium": 2.3,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170688,
      "description": "Bulgur, dry"
    }
  },
  {
    "name": "Freekeh",
    "category": "grains",
    "de": "Freekeh",
    "nutrition": {
      "g": 60,
      "fibre": 13.02
    },
    "nutritionSource": {
      "dataset": "Journal of Food Science and Technology · freekeh analysis",
      "code": "Rohprobe",
      "description": "Gaziantep freekeh, uncooked",
      "url": "https://dergipark.org.tr/en/download/article-file/5216091",
      "note": "Nur analysierte Ballaststoffe der ungekochten Probe; Portion ist Rohgewicht."
    }
  },
  {
    "name": "Kamut",
    "category": "grains",
    "de": "Kamut",
    "nutrition": {
      "g": 75,
      "fibre": 11.1,
      "vita": 1.0,
      "b1": 0.566,
      "b2": 0.184,
      "b3": 6.375,
      "b4": 25.8,
      "b5": 0.949,
      "b6": 0.259,
      "vitc": 0.0,
      "vite": 0.61,
      "vitk": 1.8,
      "iron": 3.77,
      "calcium": 22.0,
      "magnesium": 130.0,
      "potassium": 403.0,
      "zinc": 3.68,
      "selenium": 81.5
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169743,
      "description": "Wheat, KAMUT khorasan, uncooked",
      "note": "Khorasan-Weizen, ungekocht."
    }
  },
  {
    "name": "Einkorn",
    "category": "grains",
    "de": "Einkorn",
    "nutrition": {
      "g": 60,
      "fibre": 8.91,
      "b1": 0.49,
      "b3": 5.69,
      "b6": 0.264,
      "b7": 9.98,
      "iron": 3.69,
      "calcium": 41.4,
      "magnesium": 140,
      "potassium": 432,
      "zinc": 5.23
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · Foundation (Oktober 2026)",
      "fdcId": 2710827,
      "description": "Einkorn, grain, dry, raw",
      "note": "Trockenes Einkorn-Getreide."
    }
  },
  {
    "name": "Turmeric",
    "category": "spices (each counts as a separate plant)",
    "de": "Kurkuma",
    "nutrition": {
      "g": 3,
      "fibre": 22.7,
      "vita": 0,
      "b1": 0.058,
      "b2": 0.15,
      "b3": 1.35,
      "b4": 49.2,
      "b5": 0.542,
      "b6": 0.107,
      "b9": 20,
      "vitc": 0.7,
      "vitd": 0,
      "vite": 4.43,
      "vitk": 13.4,
      "iron": 55,
      "calcium": 168,
      "magnesium": 208,
      "potassium": 2080,
      "zinc": 4.5,
      "selenium": 6.2,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 172231,
      "description": "Spices, turmeric, ground"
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
      "b1": 0.628,
      "b2": 0.327,
      "b3": 4.579,
      "b4": 24.7,
      "b6": 0.435,
      "b9": 10,
      "vitc": 7.7,
      "vitd": 0,
      "vite": 3.33,
      "vitk": 5.4,
      "iron": 66.36,
      "calcium": 931,
      "magnesium": 366,
      "potassium": 1788,
      "zinc": 4.8,
      "selenium": 5.2,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170923,
      "description": "Spices, cumin seed"
    }
  },
  {
    "name": "Cardamom",
    "category": "spices (each counts as a separate plant)",
    "de": "Kardamom",
    "nutrition": {
      "g": 2,
      "fibre": 28.0,
      "vita": 0.0,
      "b1": 0.198,
      "b2": 0.182,
      "b3": 1.102,
      "b6": 0.23,
      "vitc": 21.0,
      "vitd": 0.0,
      "iron": 13.97,
      "calcium": 383.0,
      "magnesium": 229.0,
      "potassium": 1119.0,
      "zinc": 7.47,
      "b12": 0.0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170919,
      "description": "Spices, cardamom"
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
      "b1": 0.022,
      "b2": 0.041,
      "b3": 1.332,
      "b4": 11,
      "b5": 0.358,
      "b6": 0.158,
      "b9": 6,
      "vitc": 3.8,
      "vitd": 0,
      "vite": 2.32,
      "vitk": 31.2,
      "iron": 8.32,
      "calcium": 1002,
      "magnesium": 60,
      "potassium": 431,
      "zinc": 1.83,
      "selenium": 3.1,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171320,
      "description": "Spices, cinnamon, ground"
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
      "b1": 0.158,
      "b2": 0.22,
      "b3": 1.56,
      "b4": 37.4,
      "b5": 0.509,
      "b6": 0.391,
      "b9": 25,
      "vitc": 0.2,
      "vitd": 0,
      "vite": 8.82,
      "vitk": 141.8,
      "iron": 11.83,
      "calcium": 632,
      "magnesium": 259,
      "potassium": 1020,
      "zinc": 2.32,
      "selenium": 7.2,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171321,
      "description": "Spices, cloves, ground"
    }
  },
  {
    "name": "Black Pepper",
    "category": "spices (each counts as a separate plant)",
    "de": "Schwarzer Pfeffer",
    "nutrition": {
      "g": 2,
      "fibre": 25.3,
      "vita": 27,
      "b1": 0.108,
      "b2": 0.18,
      "b3": 1.143,
      "b4": 11.3,
      "b5": 1.399,
      "b6": 0.291,
      "b9": 17,
      "vitc": 0,
      "vitd": 0,
      "vite": 1.04,
      "vitk": 163.7,
      "iron": 9.71,
      "calcium": 443,
      "magnesium": 171,
      "potassium": 1329,
      "zinc": 1.19,
      "selenium": 4.9,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170931,
      "description": "Spices, pepper, black"
    }
  },
  {
    "name": "Paprika Powder",
    "category": "spices (each counts as a separate plant)",
    "de": "Paprikapulver",
    "nutrition": {
      "g": 3,
      "fibre": 34.9,
      "vita": 2463,
      "b1": 0.33,
      "b2": 1.23,
      "b3": 10.06,
      "b4": 51.5,
      "b5": 2.51,
      "b6": 2.141,
      "b9": 49,
      "vitc": 0.9,
      "vitd": 0,
      "vite": 29.1,
      "vitk": 80.3,
      "iron": 21.14,
      "calcium": 229,
      "magnesium": 178,
      "potassium": 2280,
      "zinc": 4.33,
      "selenium": 6.3,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171329,
      "description": "Spices, paprika"
    }
  },
  {
    "name": "Fenugreek",
    "category": "spices (each counts as a separate plant)",
    "de": "Bockshornklee",
    "nutrition": {
      "g": 3,
      "fibre": 24.6,
      "vita": 3,
      "b1": 0.322,
      "b2": 0.366,
      "b3": 1.64,
      "b6": 0.6,
      "b9": 57,
      "vitc": 3,
      "vitd": 0,
      "iron": 33.53,
      "calcium": 176,
      "magnesium": 191,
      "potassium": 770,
      "zinc": 2.5,
      "selenium": 6.3,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171324,
      "description": "Spices, fenugreek seed"
    }
  },
  {
    "name": "Mustard Seeds",
    "category": "spices (each counts as a separate plant)",
    "de": "Senfkörner",
    "nutrition": {
      "g": 3,
      "potassium": 680.0,
      "calcium": 520.0,
      "magnesium": 300.0,
      "iron": 18.5,
      "zinc": 4.7,
      "vitd": 0.0,
      "b1": 0.54,
      "b2": 0.38,
      "b3": 7.9,
      "b12": 0.0,
      "b9": 0.0,
      "vitc": 0.0
    },
    "nutritionSource": {
      "dataset": "UK CoFID 2021",
      "code": "13-839",
      "description": "Mustard seeds",
      "url": "https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid"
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
      "b1": 0.383,
      "b2": 0.379,
      "b3": 3.606,
      "b4": 24.7,
      "b6": 0.36,
      "b9": 10,
      "vitc": 21,
      "vitd": 0,
      "vite": 2.5,
      "vitk": 0,
      "iron": 16.23,
      "calcium": 689,
      "magnesium": 258,
      "potassium": 1351,
      "zinc": 5.5,
      "selenium": 12.1,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170918,
      "description": "Spices, caraway seed"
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
      "b1": 0.408,
      "b2": 0.353,
      "b3": 6.05,
      "b6": 0.47,
      "vitc": 21,
      "vitd": 0,
      "iron": 18.54,
      "calcium": 1196,
      "magnesium": 385,
      "potassium": 1694,
      "zinc": 3.7,
      "b12": 0
    },
    "plantId": "fennel",
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171323,
      "description": "Spices, fennel seed"
    }
  },
  {
    "name": "Star Anise",
    "category": "spices (each counts as a separate plant)",
    "de": "Sternanis",
    "nutrition": {
      "g": 2,
      "fibre": 55.06
    },
    "nutritionSource": {
      "dataset": "Czech Food Composition Database · v11.26",
      "code": "1048",
      "description": "Spices, star anise, whole (Illicium verum)",
      "url": "https://www.nutridatabaze.cz/en/food/?id=1048",
      "note": "Nur die ausgewiesenen Ballaststoffe; nicht mit Anissamen verwechseln."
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
      "b1": 0.346,
      "b2": 0.057,
      "b3": 1.299,
      "b4": 8.8,
      "b6": 0.16,
      "b9": 76,
      "vitc": 3,
      "vitd": 0,
      "vite": 0,
      "vitk": 0,
      "iron": 3.04,
      "calcium": 184,
      "magnesium": 183,
      "potassium": 350,
      "zinc": 2.15,
      "selenium": 1.6,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171326,
      "description": "Spices, nutmeg, ground"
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
      "b1": 0.101,
      "b2": 0.063,
      "b3": 2.86,
      "b6": 0.21,
      "b9": 36,
      "vitc": 39.2,
      "vitd": 0,
      "iron": 7.06,
      "calcium": 661,
      "magnesium": 135,
      "potassium": 1044,
      "zinc": 1.01,
      "selenium": 2.7,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171315,
      "description": "Spices, allspice, ground"
    }
  },
  {
    "name": "Chili Powder",
    "category": "spices (each counts as a separate plant)",
    "de": "Chilipulver",
    "nutrition": {
      "g": 3,
      "fibre": 34.8,
      "vita": 1483.0,
      "b1": 0.25,
      "b2": 0.94,
      "b3": 11.6,
      "b4": 66.5,
      "b5": 0.888,
      "b6": 2.094,
      "b9": 28.0,
      "vitc": 0.7,
      "vitd": 0.0,
      "vite": 38.14,
      "vitk": 105.7,
      "iron": 17.3,
      "calcium": 330.0,
      "magnesium": 149.0,
      "potassium": 1950.0,
      "zinc": 4.3,
      "selenium": 20.4,
      "b12": 0.0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171319,
      "description": "Spices, chili powder",
      "note": "Gewürzmischung Chili-Pulver; Rezepturen variieren."
    }
  },
  {
    "name": "Coriander Seeds",
    "category": "spices (each counts as a separate plant)",
    "de": "Koriandersamen",
    "nutrition": {
      "g": 3,
      "fibre": 41.9,
      "vita": 0,
      "b1": 0.239,
      "b2": 0.29,
      "b3": 2.13,
      "b9": 0,
      "vitc": 21,
      "vitd": 0,
      "iron": 16.32,
      "calcium": 709,
      "magnesium": 330,
      "potassium": 1267,
      "zinc": 4.7,
      "selenium": 26.2,
      "b12": 0
    },
    "plantId": "coriander",
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170922,
      "description": "Spices, coriander seed"
    }
  },
  {
    "name": "Cayenne Pepper",
    "category": "spices (each counts as a separate plant)",
    "de": "Cayennepfeffer",
    "nutrition": {
      "g": 2,
      "fibre": 27.2,
      "vita": 2081,
      "b1": 0.328,
      "b2": 0.919,
      "b3": 8.701,
      "b4": 51.5,
      "b6": 2.45,
      "b9": 106,
      "vitc": 76.4,
      "vitd": 0,
      "vite": 29.83,
      "vitk": 80.3,
      "iron": 7.8,
      "calcium": 148,
      "magnesium": 152,
      "potassium": 2014,
      "zinc": 2.48,
      "selenium": 8.8,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170932,
      "description": "Spices, pepper, red or cayenne"
    }
  },
  {
    "name": "Coffee",
    "category": "hot drinks",
    "de": "Kaffee",
    "nutrition": {
      "g": 200,
      "fibre": 0,
      "vita": 0,
      "b1": 0.014,
      "b2": 0.076,
      "b3": 0.191,
      "b4": 2.6,
      "b5": 0.254,
      "b6": 0.001,
      "b9": 2,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.01,
      "vitk": 0.1,
      "iron": 0.01,
      "calcium": 2,
      "magnesium": 3,
      "potassium": 49,
      "zinc": 0.02,
      "selenium": 0,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171890,
      "description": "Beverages, coffee, brewed, prepared with tap water"
    }
  },
  {
    "name": "Green Tea",
    "category": "hot drinks",
    "de": "Grüner Tee",
    "nutrition": {
      "g": 200,
      "fibre": 0,
      "vita": 0,
      "b1": 0.007,
      "b2": 0.058,
      "b3": 0.03,
      "b4": 0,
      "b6": 0.005,
      "b9": 0,
      "vitc": 0,
      "vitd": 0,
      "vite": 0,
      "vitk": 0,
      "iron": 0.02,
      "calcium": 0,
      "magnesium": 1,
      "potassium": 8,
      "zinc": 0.01,
      "selenium": 0,
      "b12": 0
    },
    "plantId": "tea",
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 171917,
      "description": "Beverages, tea, green, brewed, regular"
    }
  },
  {
    "name": "Black Tea",
    "category": "hot drinks",
    "de": "Schwarzer Tee",
    "nutrition": {
      "g": 200,
      "fibre": 0,
      "vita": 0,
      "b1": 0,
      "b2": 0.014,
      "b3": 0,
      "b4": 0.4,
      "b5": 0.011,
      "b6": 0,
      "b9": 5,
      "vitc": 0,
      "vitd": 0,
      "vite": 0,
      "vitk": 0,
      "iron": 0.02,
      "calcium": 0,
      "magnesium": 3,
      "potassium": 37,
      "zinc": 0.02,
      "selenium": 0,
      "b12": 0
    },
    "plantId": "tea",
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 173227,
      "description": "Beverages, tea, black, brewed, prepared with tap water"
    }
  },
  {
    "name": "White Tea",
    "category": "hot drinks",
    "de": "Weißer Tee",
    "nutrition": {
      "g": 200,
      "unit": "ml",
      "potassium": 18.0,
      "calcium": 2.0,
      "magnesium": 1.0,
      "iron": 0.1,
      "vitd": 0.0,
      "b12": 0.0,
      "vitc": 0.0
    },
    "plantId": "tea",
    "nutritionSource": {
      "dataset": "UK CoFID 2021",
      "code": "17-170",
      "description": "Tea, Chinese, leaves, infusion",
      "url": "https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid",
      "note": "Chinesischer Blatttee als Näherung für aufgebrühten weißen Tee; kein sortenspezifischer Messwert."
    }
  },
  {
    "name": "Matcha",
    "category": "hot drinks",
    "de": "Matcha",
    "nutrition": {
      "g": 2,
      "fibre": 38.5,
      "vita": 2400,
      "b1": 0.6,
      "b2": 1.35,
      "b3": 4.0,
      "b5": 3.7,
      "b6": 0.96,
      "b9": 1200,
      "vitc": 60,
      "vitd": 0,
      "vite": 28.0,
      "vitk": 2900,
      "iron": 17,
      "calcium": 420,
      "magnesium": 230,
      "potassium": 2700,
      "zinc": 6.3,
      "b12": 0
    },
    "plantId": "tea",
    "nutritionSource": {
      "dataset": "Japan MEXT · Standard Tables of Food Composition 2023",
      "code": "16035",
      "description": "Matcha, powdered tea",
      "url": "https://fooddb.mext.go.jp/details/details.pl?ITEM_NO=16_16035_7",
      "note": "Pulver, pro 100 g; bei 2 g Portion entsprechend 2 %."
    }
  },
  {
    "name": "Chamomile",
    "category": "hot drinks",
    "de": "Kamille",
    "nutrition": {
      "g": 200,
      "fibre": 0,
      "vita": 1,
      "b1": 0.01,
      "b2": 0.004,
      "b3": 0,
      "b4": 0,
      "b5": 0.011,
      "b6": 0,
      "b9": 1,
      "vitc": 0,
      "vitd": 0,
      "vite": 0,
      "vitk": 0,
      "iron": 0.08,
      "calcium": 2,
      "magnesium": 1,
      "potassium": 9,
      "zinc": 0.04,
      "selenium": 0,
      "b12": 0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 174156,
      "description": "Beverages, tea, herb, brewed, chamomile"
    }
  },
  {
    "name": "Rooibos",
    "category": "hot drinks",
    "de": "Rooibos",
    "nutrition": {
      "g": 200,
      "unit": "ml",
      "potassium": 0.669,
      "magnesium": 0.513,
      "calcium": 0.371,
      "iron": 0.002,
      "zinc": 0.001014,
      "selenium": 0.041
    },
    "nutritionSource": {
      "dataset": "Foods 2024 · doi:10.3390/foods13132145",
      "code": "Tabelle 3",
      "description": "Red rooibos leaf infusion, pod extraction",
      "url": "https://www.mdpi.com/2304-8158/13/13/2145",
      "note": "Rooibos aus Teekapseln: mg/l auf etwa 100 g Aufguss umgerechnet; Zubereitung beeinflusst Werte."
    }
  },
  {
    "name": "Peppermint Tea",
    "category": "hot drinks",
    "de": "Pfefferminztee",
    "nutrition": {
      "g": 200,
      "unit": "ml",
      "calcium": 4.49615,
      "magnesium": 1.3458,
      "iron": 0.01927,
      "zinc": 0.0126
    },
    "nutritionSource": {
      "dataset": "Research Journal of Agricultural Science 53(2), 2021",
      "code": "Tabelle 2",
      "description": "Peppermint (Mentha × piperita) infusion",
      "url": "https://rjas.ro/download/paper_version.paper_file.bf9168a328434797.434f5a4d415f416e746f616e656c612e706466.pdf",
      "note": "Messung je 200 ml, auf ca. 100 g Aufguss umgerechnet; Zubereitung beeinflusst Werte."
    }
  },
  {
    "name": "Ginger Tea",
    "category": "hot drinks",
    "de": "Ingwertee",
    "nutrition": {
      "g": 200,
      "unit": "ml",
      "fibre": 0.0,
      "potassium": 9.0,
      "calcium": 2.0,
      "magnesium": 1.0,
      "iron": 0.1,
      "vitd": 0.0,
      "b1": 0.01,
      "b3": 0.0,
      "b6": 0.0,
      "b12": 0.0,
      "b9": 1.0,
      "b5": 0.01,
      "b7": 0.0,
      "vitc": 0.0
    },
    "plantId": "ginger",
    "nutritionSource": {
      "dataset": "UK CoFID 2021",
      "code": "17-172",
      "description": "Tea, herbal, infusion",
      "url": "https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid",
      "note": "Kräutertee-Aufguss als Näherung für Ingwertee ohne Zusätze; kein ingwerspezifischer Messwert."
    }
  },
  {
    "name": "Kimchi",
    "category": "fermented plant foods",
    "de": "Kimchi",
    "nutrition": {
      "g": 80,
      "fibre": 1.6,
      "vita": 5.0,
      "b1": 0.01,
      "b2": 0.21,
      "b3": 1.1,
      "b4": 15.5,
      "b6": 0.213,
      "b9": 52.0,
      "vitc": 0.0,
      "vitd": 0.0,
      "vite": 0.11,
      "vitk": 43.6,
      "iron": 2.5,
      "calcium": 33.0,
      "magnesium": 14.0,
      "potassium": 151.0,
      "zinc": 0.22,
      "selenium": 0.5,
      "b12": 0.0
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170392,
      "description": "Cabbage, kimchi",
      "note": "Kimchi auf Kohlbasis; Rezepturen variieren."
    }
  },
  {
    "name": "Sauerkraut",
    "category": "fermented plant foods",
    "de": "Sauerkraut",
    "nutrition": {
      "g": 80,
      "fibre": 2.9,
      "vita": 1.0,
      "b1": 0.021,
      "b2": 0.022,
      "b3": 0.143,
      "b4": 10.4,
      "b5": 0.093,
      "b6": 0.13,
      "b9": 24.0,
      "vitc": 14.7,
      "vitd": 0.0,
      "vite": 0.14,
      "vitk": 13.0,
      "iron": 1.47,
      "calcium": 30.0,
      "magnesium": 13.0,
      "potassium": 170.0,
      "zinc": 0.19,
      "selenium": 0.6,
      "b12": 0.0
    },
    "plantId": "white cabbage",
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 169279,
      "description": "Sauerkraut, canned, solids and liquids",
      "note": "Sauerkraut aus der Dose, mit Flüssigkeit."
    }
  },
  {
    "name": "Miso",
    "category": "fermented plant foods",
    "de": "Miso",
    "nutrition": {
      "g": 15,
      "fibre": 5.4,
      "vita": 4,
      "b1": 0.098,
      "b2": 0.233,
      "b3": 0.906,
      "b4": 72.2,
      "b5": 0.337,
      "b6": 0.199,
      "b9": 19,
      "vitc": 0,
      "vitd": 0,
      "vite": 0.01,
      "vitk": 29.3,
      "iron": 2.49,
      "calcium": 57,
      "magnesium": 48,
      "potassium": 210,
      "zinc": 2.56,
      "selenium": 7,
      "b12": 0.08
    },
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 172442,
      "description": "Miso"
    }
  },
  {
    "name": "Kombucha",
    "category": "fermented plant foods",
    "de": "Kombucha",
    "nutrition": {
      "g": 250,
      "unit": "ml",
      "calcium": 5.7,
      "magnesium": 1.5,
      "potassium": 7.7,
      "b5": 0.0077
    },
    "nutritionSource": {
      "dataset": "ANSES Ciqual 2025",
      "code": "18025",
      "description": "Kombucha, préemballé",
      "url": "https://doi.org/10.57745/RDMHWY",
      "note": "Abgepackter Kombucha; Produkte unterscheiden sich, insbesondere durch Zucker."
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
      "b1": 0.034,
      "b2": 0.078,
      "b3": 1.054,
      "b5": 0.418,
      "b6": 0.038,
      "vite": 0.59,
      "vitk": 7.3,
      "iron": 11.9,
      "calcium": 73,
      "magnesium": 228,
      "potassium": 715,
      "zinc": 3.31,
      "selenium": 6.8,
      "b12": 0.28
    },
    "plantId": "cacao",
    "nutritionSource": {
      "dataset": "USDA FoodData Central · SR Legacy (April 2018)",
      "fdcId": 170273,
      "description": "Chocolate, dark, 70-85% cacao solids"
    }
  },
  {
    "name": "Cacao Nibs",
    "category": "cacao",
    "de": "Kakaonibs",
    "nutrition": {
      "g": 20,
      "fibre": 11.2,
      "iron": 3.9,
      "magnesium": 229,
      "potassium": 750,
      "calcium": 71.4,
      "zinc": 3.2,
      "b1": 0.1,
      "b2": 0.1,
      "b3": 0.7,
      "b5": 0.4,
      "b6": 0.1,
      "b9": 0,
      "vitc": 0,
      "vitk": 8.6
    },
    "plantId": "cacao",
    "nutritionSource": {
      "dataset": "OrganicCrops · product specification",
      "code": "Raw cacao nibs",
      "description": "Raw cacao nibs, product-specific nutrition label",
      "url": "https://organiccrops.net/bin/OC_Prod_Cacao-Nibs-Raw_06_EN.pdf",
      "note": "Produktspezifische Nährwertangabe; u. a. B12 0,2 µg in diesem Datenblatt fragwürdig, deshalb nicht übernommen."
    }
  },
  {
    "name": "Psyllium Husk",
    "category": "other",
    "de": "Flohsamenschalen",
    "nutrition": {
      "g": 7,
      "fibre": 88.7,
      "calcium": 190,
      "iron": 24,
      "magnesium": 34,
      "potassium": 860,
      "selenium": 6.2,
      "zinc": 0.62,
      "b1": 0.05,
      "b2": 0,
      "b3": 0,
      "b5": 0.3,
      "b6": 0,
      "b12": 0,
      "b9": 0,
      "vitc": 0,
      "vitd": 0,
      "vite": 0
    },
    "nutritionSource": {
      "dataset": "Australian Food Composition Database · Release 3",
      "code": "F007502",
      "description": "Psyllium, uncooked",
      "url": "https://www.foodstandards.gov.au/science-data/monitoring-nutrients/afcd",
      "note": "Flohsamenprodukt, ungekocht; Form und Verarbeitung können variieren."
    }
  }
];
