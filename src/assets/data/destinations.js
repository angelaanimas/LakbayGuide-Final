export const destinationsData = {

  "mall-of-asia": {
    name: "Mall of Asia",
    image: "https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/07/36/72/36.jpg",
    description: "Seaside destination with shopping and sunset views.",
    landmarks: ["MOA Globe", "MOA Arena", "Seaside Bay"],
    map: "https://www.google.com/maps?q=mall+of+asia&output=embed",

    routes: [
      {
  from: "cubao",
  type: "Fastest",
  fare: 50,
  time: "45 mins",
  steps: [
    {
      title: "Walk to Q-Mart",
      desc: "Head to Q-Mart station along EDSA.",
      fare: "Free",
      time: "5 mins"
    },
    {
      title: "Go to Carousel Station",
      desc: "Use the footbridge to access the center island.",
      fare: "Free",
      time: "5 mins"
    },
    {
      title: "Ride EDSA Carousel",
      desc: "Board bus going to MOA.",
      fare: "₱45",
      time: "30 mins"
    },
    {
      title: "Arrive at MOA Globe",
      desc: "You will be dropped directly in front of MOA Globe.",
      fare: "—",
      time: "5 mins"
    }
  ]

      },
      {
        from: "fairview",
        type: "Cheapest",
        fare: 40,
        time: "60 mins",
        steps: [
          "Ride bus to PITX",
          "Ride jeep to MOA",
          "Drop at MOA Globe"
        ]
      },
      {
        from: "sm-north",
        type: "Direct Route",
        fare: 45,
        time: "50 mins",
        steps: [
          "Ride Carousel bus from North Ave",
          "Stay on bus until MOA stop",
          "Walk to MOA Globe"
        ]
      }
    ]
  },

  "intramuros": {
    name: "Intramuros",
    image: "https://www.tripsavvy.com/thmb/NOylj8BEgIl78j3rNc291l3AeJ8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/entrance-to-the-old-fort-santiago-intramuros-manila-luzon-philippines-southeast-asia-asia-515035601-591ae8a85f9b58f4c0be8a6e-092b16c0bac0438e983cfd0a8944107e.jpg",
    description: "Historic walled city in Manila.",
    landmarks: ["Fort Santiago", "San Agustin Church"],
    map: "https://www.google.com/maps?q=intramuros&output=embed",

    routes: [
      {
        from: "cubao",
        type: "Best Route",
        fare: 40,
        time: "50 mins",
        steps: [
          "Ride LRT Cubao → Central Terminal",
          "Walk 10 minutes to Intramuros Gate"
        ]
      },
      {
        from: "taft",
        type: "Fastest",
        fare: 20,
        time: "20 mins",
        steps: [
          "Ride jeep to City Hall",
          "Walk to Intramuros entrance"
        ]
      }
    ]
  },

  "rizal-park": {
    name: "Rizal Park",
    image: "/images/rizal.jpg",
    description: "National park and historical landmark.",
    landmarks: ["Rizal Monument"],
    map: "https://www.google.com/maps?q=rizal+park&output=embed",

    routes: [
      {
        from: "cubao",
        type: "Fastest",
        fare: 30,
        time: "40 mins",
        steps: [
          "Ride LRT Cubao → United Nations",
          "Walk 5 mins to Rizal Park"
        ]
      },
      {
        from: "taft",
        type: "Walk + Jeep",
        fare: 15,
        time: "15 mins",
        steps: [
          "Ride jeep to UN Avenue",
          "Walk to Rizal Park"
        ]
      }
    ]
  },

  "bgc": {
    name: "BGC",
    image: "/images/bgc.jpg",
    description: "Modern business district.",
    landmarks: ["High Street", "Market Market"],
    map: "https://www.google.com/maps?q=bgc&output=embed",

    routes: [
      {
        from: "cubao",
        type: "Best Route",
        fare: 60,
        time: "45 mins",
        steps: [
          "Ride MRT Cubao → Ayala",
          "Walk to BGC Bus terminal",
          "Ride BGC Bus"
        ]
      },
      {
        from: "taft",
        type: "Alternate",
        fare: 50,
        time: "40 mins",
        steps: [
          "Ride MRT Taft → Ayala",
          "Ride BGC Bus"
        ]
      }
    ]
  },

  "binondo": {
    name: "Binondo",
    image: "/images/binondo.jpg",
    description: "World’s oldest Chinatown.",
    landmarks: ["Ongpin Street"],
    map: "https://www.google.com/maps?q=binondo&output=embed",

    routes: [
      {
        from: "cubao",
        type: "Best Route",
        fare: 35,
        time: "45 mins",
        steps: [
          "Ride LRT Cubao → Carriedo",
          "Walk to Binondo"
        ]
      }
    ]
  },

  "national-museum": {
    name: "National Museum",
    image: "/images/museum.jpg",
    description: "Cultural and historical exhibits.",
    landmarks: ["Fine Arts Building"],
    map: "https://www.google.com/maps?q=national+museum&output=embed",

    routes: [
      {
        from: "cubao",
        type: "Fastest",
        fare: 30,
        time: "40 mins",
        steps: [
          "Ride LRT Cubao → UN Avenue",
          "Walk to museum"
        ]
      }
    ]
  },

  "sm-north": {
    name: "SM North EDSA",
    image: "/images/sm-north.jpg",
    description: "Major transport hub in Quezon City.",
    landmarks: ["The Block", "North Towers"],
    map: "https://www.google.com/maps?q=sm+north&output=embed",

    routes: [
      {
        from: "monumento",
        type: "Direct Jeep",
        fare: 20,
        time: "25 mins",
        steps: [
          "Ride jeep to SM North",
          "Drop at main entrance"
        ]
      },
      {
        from: "fairview",
        type: "Bus Route",
        fare: 30,
        time: "45 mins",
        steps: [
          "Ride bus going to SM North",
          "Drop at transport terminal"
        ]
      }
    ]
  }

};