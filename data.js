var APP_DATA = {
  "scenes": [
    {
      "id": "0-gate",
      "name": "Gate",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2752,
      "initialViewParameters": {
        "yaw": -0.1887390680710972,
        "pitch": -0.3209612383850988,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": -1.008421851448304,
          "pitch": 0.08393073068951296,
          "rotation": 0,
          "target": "1-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-entrance",
      "name": "Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2752,
      "initialViewParameters": {
        "yaw": -0.11891059394860903,
        "pitch": -0.10760550188634355,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": -1.9089017961398973,
          "pitch": 0.17728993791479297,
          "rotation": 0,
          "target": "2-garden"
        },
        {
          "yaw": 1.2435974215008567,
          "pitch": 0.2468835818962578,
          "rotation": 0,
          "target": "0-gate"
        },
        {
          "yaw": -0.1626500406820952,
          "pitch": 0.1040024852677135,
          "rotation": 0,
          "target": "3-gf-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-garden",
      "name": "Garden",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2752,
      "initialViewParameters": {
        "yaw": 0.3420094023836455,
        "pitch": 0.18556635876762861,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": 0.07802987827609087,
          "pitch": 0.49814137588522556,
          "rotation": 0,
          "target": "1-entrance"
        },
        {
          "yaw": -0.8906068085710608,
          "pitch": 0.1982388090168108,
          "rotation": 0,
          "target": "3-gf-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-gf-hallway",
      "name": "GF Hallway",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2752,
      "initialViewParameters": {
        "yaw": -0.13304562336465509,
        "pitch": 0.07809101200106738,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": 2.94997374420372,
          "pitch": 0.15641773296029982,
          "rotation": 0,
          "target": "1-entrance"
        },
        {
          "yaw": -0.2863273484771991,
          "pitch": 0.14293777543786845,
          "rotation": 0,
          "target": "6-stairs-1"
        },
        {
          "yaw": -1.7586907932653713,
          "pitch": 0.18200935768627957,
          "rotation": 0,
          "target": "5-gf-living"
        },
        {
          "yaw": 1.5330459225345034,
          "pitch": 0.17571317842649847,
          "rotation": 0,
          "target": "4-gf-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-gf-kitchen",
      "name": "GF Kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2752,
      "initialViewParameters": {
        "yaw": 3.122988900251567,
        "pitch": 0.21705604994834182,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": 0.9024275786736631,
          "pitch": 0.33022828358825507,
          "rotation": 0,
          "target": "3-gf-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-gf-living",
      "name": "GF Living",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2752,
      "initialViewParameters": {
        "yaw": -1.7332986139694384,
        "pitch": 0.15207427082008884,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": 2.0579873999201963,
          "pitch": 0.25996934962679674,
          "rotation": 0,
          "target": "3-gf-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-stairs-1",
      "name": "Stairs 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2752,
      "initialViewParameters": {
        "yaw": -3.138850395496325,
        "pitch": 0.10204043055507128,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": -2.699255902358681,
          "pitch": 0.5178079775078004,
          "rotation": 0,
          "target": "3-gf-hallway"
        },
        {
          "yaw": 2.435899903652377,
          "pitch": -0.059338376802580584,
          "rotation": 0,
          "target": "8-first-floor---living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-first-floor---m-bedroom",
      "name": "First Floor - M. Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2752,
      "initialViewParameters": {
        "yaw": -2.788786853608306,
        "pitch": -0.05368965287114413,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": 0.5028252368848865,
          "pitch": 0.14219073209580912,
          "rotation": 0,
          "target": "8-first-floor---living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-first-floor---living",
      "name": "First Floor - Living",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2752,
      "initialViewParameters": {
        "yaw": 0.04459509182171928,
        "pitch": 0.023710032744334697,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": 1.0302989500594304,
          "pitch": 0.07823625186406602,
          "rotation": 0,
          "target": "7-first-floor---m-bedroom"
        },
        {
          "yaw": -0.10806296450193642,
          "pitch": 0.11418459157393812,
          "rotation": 0,
          "target": "10-stairs-2"
        },
        {
          "yaw": 0.5343401898792912,
          "pitch": 0.25376966494976827,
          "rotation": 0,
          "target": "3-gf-hallway"
        },
        {
          "yaw": -0.6939578052697755,
          "pitch": 0.10678459944095309,
          "rotation": 0,
          "target": "9-first-floor---m-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-first-floor---m-bedroom",
      "name": "First Floor - M Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2752,
      "initialViewParameters": {
        "yaw": 0.00038196429215986427,
        "pitch": 0.20593466740315236,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": -1.971906387333382,
          "pitch": 0.08596290542503482,
          "rotation": 0,
          "target": "8-first-floor---living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-stairs-2",
      "name": "Stairs 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2752,
      "initialViewParameters": {
        "yaw": -2.259712593877552,
        "pitch": -0.36176697473523944,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": -1.6684891815729763,
          "pitch": 0.4633843758047984,
          "rotation": 0,
          "target": "8-first-floor---living"
        },
        {
          "yaw": -2.6998163717857135,
          "pitch": -0.0632321135792111,
          "rotation": 0,
          "target": "12-tf-corridor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-tf-beedroom",
      "name": "TF Beedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2752,
      "initialViewParameters": {
        "yaw": 0.12754322480036961,
        "pitch": -0.04081588002584802,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": 0.8335111372882231,
          "pitch": 0.036367407626269,
          "rotation": 0,
          "target": "12-tf-corridor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-tf-corridor",
      "name": "TF Corridor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2752,
      "initialViewParameters": {
        "yaw": -2.5093058734441875,
        "pitch": -0.09090809642121478,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": -2.407191563570411,
          "pitch": 0.5422747291358725,
          "rotation": 0,
          "target": "8-first-floor---living"
        },
        {
          "yaw": 2.1339792395455106,
          "pitch": 0.2150035415773992,
          "rotation": 0,
          "target": "11-tf-beedroom"
        },
        {
          "yaw": 0.003192820064956692,
          "pitch": -0.08241603233734551,
          "rotation": 0,
          "target": "14-tf-terrace-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-tf-pooja-room",
      "name": "TF-Pooja Room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2752,
      "initialViewParameters": {
        "yaw": 0.013425609630726143,
        "pitch": -0.06493435458658503,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": -3.066385902346699,
          "pitch": 0.006560569876072009,
          "rotation": 0,
          "target": "14-tf-terrace-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-tf-terrace-",
      "name": "TF-Terrace ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2752,
      "initialViewParameters": {
        "yaw": 3.009259514805116,
        "pitch": -0.04267114729975496,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": 2.96951860177313,
          "pitch": 0.10059742180642672,
          "rotation": 0,
          "target": "12-tf-corridor"
        },
        {
          "yaw": -2.8613049502993775,
          "pitch": 0.07427011350434576,
          "rotation": 0,
          "target": "13-tf-pooja-room"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Mansadevi Homes - Budhanilkantha",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
