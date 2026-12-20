// Η αρχική βάση με τα 13 βότανα
export const DEFAULT_HERBS = [
  {
    "id": "senna",
    "name": "Φύλλα Αλεξανδρείας (Σέννα)",
    "inStock": true,
    "waterTemp": "95°C",
    "steepMinutesMin": 5,
    "steepMinutesMax": 5,
    "coverCup": false,
    "roomTempHours": "3-4 ώρες",
    "fridgeHours": "24 ώρες",
    "potency": "Πολύ Υψηλή",
    "maxCupsPerDay": 1,
    "usageCycle": "Μόνο περιστασιακά (έως 2-3 συνεχόμενες ημέρες)",
    "bestTime": [
      "Βράδυ"
    ],
    "goals": [
      "Δυσκοιλιότητα"
    ],
    "benefits": "Ισχυρή αντιμετώπιση δυσκοιλιότητας (διεγείρει το έντερο).",
    "warnings": "Αυστηρά 5' εκχύλιση. Προκαλεί κράμπες και εξάρτηση αν πίνεται συχνά.",
    "pairsWellWith": [
      "chamomile",
      "spearmint"
    ]
  },
  {
    "id": "green_tea",
    "name": "Πράσινο Τσάι",
    "inStock": true,
    "waterTemp": "75-80°C",
    "steepMinutesMin": 3,
    "steepMinutesMax": 5,
    "coverCup": false,
    "roomTempHours": "2-3 ώρες",
    "fridgeHours": "24-36 ώρες",
    "potency": "Υψηλή",
    "maxCupsPerDay": 3,
    "usageCycle": "Καθημερινά (1-3 κούπες)",
    "bestTime": [
      "Πρωί",
      "Μεσημέρι"
    ],
    "goals": [
      "Ενέργεια & Τόνωση",
      "Κατακράτηση & Αποτοξίνωση"
    ],
    "benefits": "Αντιοξειδωτικά, τόνωση, ενέργεια, μεταβολισμός.",
    "warnings": "Περιέχει καφεΐνη. Όχι βράδυ. Όχι αμέσως μετά το φαγητό (μειώνει απορρόφηση σιδήρου). Βάλτε λεμόνι για το ψυγείο.",
    "pairsWellWith": [
      "peppermint",
      "lemon_verbena"
    ]
  },
  {
    "id": "dittany",
    "name": "Δίκταμος",
    "inStock": true,
    "waterTemp": "95°C",
    "steepMinutesMin": 5,
    "steepMinutesMax": 7,
    "coverCup": true,
    "roomTempHours": "4-5 ώρες",
    "fridgeHours": "48 ώρες",
    "potency": "Υψηλή",
    "maxCupsPerDay": 2,
    "usageCycle": "7-10 ημέρες, μετά 1 εβδομάδα διάλειμμα",
    "bestTime": [
      "Πρωί",
      "Μεσημέρι",
      "Απόγευμα"
    ],
    "goals": [
      "Κρυολόγημα & Αναπνευστικό",
      "Φούσκωμα & Πέψη"
    ],
    "benefits": "Αντισηπτικό, καταπραϋντικό στομάχου, κρυολόγημα, πονοκέφαλος.",
    "warnings": "Γίνεται πολύ πικρός/στυφός αν ξεχαστεί το φακελάκι. Σε υπερβολή ερεθίζει το στομάχι.",
    "pairsWellWith": [
      "mountain_tea"
    ]
  },
  {
    "id": "eucalyptus",
    "name": "Ευκάλυπτος",
    "inStock": true,
    "waterTemp": "95°C",
    "steepMinutesMin": 5,
    "steepMinutesMax": 7,
    "coverCup": true,
    "roomTempHours": "4-5 ώρες",
    "fridgeHours": "48 ώρες",
    "potency": "Υψηλή",
    "maxCupsPerDay": 2,
    "usageCycle": "5-7 ημέρες (όσο διαρκούν τα συμπτώματα)",
    "bestTime": [
      "Πρωί",
      "Μεσημέρι",
      "Απόγευμα"
    ],
    "goals": [
      "Κρυολόγημα & Αναπνευστικό"
    ],
    "benefits": "Αποσυμφορητικό αναπνευστικού, βήχας, συνάχι, αντιμικροβιακό.",
    "warnings": "Πίνεται καλύτερα ζεστός. Όχι για συνεχή καθημερινή χρήση χωρίς λόγο.",
    "pairsWellWith": [
      "mountain_tea",
      "peppermint"
    ]
  },
  {
    "id": "saffron_honey_orange",
    "name": "Κρόκος Κοζάνης (Μέλι & Πορτοκάλι)",
    "inStock": true,
    "waterTemp": "95°C",
    "steepMinutesMin": 4,
    "steepMinutesMax": 5,
    "coverCup": false,
    "roomTempHours": "3-4 ώρες",
    "fridgeHours": "24-48 ώρες",
    "potency": "Μέτρια - Υψηλή",
    "maxCupsPerDay": 2,
    "usageCycle": "3-4 εβδομάδες, μετά 1 εβδομάδα διάλειμμα",
    "bestTime": [
      "Πρωί",
      "Μεσημέρι",
      "Απόγευμα"
    ],
    "goals": [
      "Διάθεση & Μνήμη",
      "Ενέργεια & Τόνωση"
    ],
    "benefits": "Αντιοξειδωτικό, βελτίωση διάθεσης, μνήμη, ήπια τόνωση.",
    "warnings": "Περιέχει αποξηραμένο μέλι/πορτοκάλι (θέλει ψυγείο αν κρυώσει).",
    "pairsWellWith": [
      "lemon_balm"
    ]
  },
  {
    "id": "nettle",
    "name": "Τσουκνίδα",
    "inStock": true,
    "waterTemp": "95°C",
    "steepMinutesMin": 5,
    "steepMinutesMax": 8,
    "coverCup": false,
    "roomTempHours": "4-5 ώρες",
    "fridgeHours": "24-48 ώρες",
    "potency": "Μέτρια - Υψηλή",
    "maxCupsPerDay": 2,
    "usageCycle": "2-3 εβδομάδες, μετά 1 εβδομάδα διάλειμμα",
    "bestTime": [
      "Πρωί",
      "Μεσημέρι"
    ],
    "goals": [
      "Κατακράτηση & Αποτοξίνωση"
    ],
    "benefits": "Διουρητικό, αποτοξίνωση, πλούσιο σε σίδηρο & μέταλλα, αρθρώσεις.",
    "warnings": "Όχι βράδυ (έντονη διούρηση). Απόσταση 2 ωρών από φάρμακα/σίδηρο.",
    "pairsWellWith": [
      "lemon_verbena"
    ]
  },
  {
    "id": "spearmint",
    "name": "Δυόσμος",
    "inStock": true,
    "waterTemp": "95°C",
    "steepMinutesMin": 5,
    "steepMinutesMax": 8,
    "coverCup": true,
    "roomTempHours": "5-6 ώρες",
    "fridgeHours": "48-72 ώρες",
    "potency": "Μέτρια",
    "maxCupsPerDay": 3,
    "usageCycle": "Καθημερινά (1-3 κούπες)",
    "bestTime": [
      "Πρωί",
      "Μεσημέρι",
      "Απόγευμα",
      "Βράδυ"
    ],
    "goals": [
      "Φούσκωμα & Πέψη"
    ],
    "benefits": "Χωνευτικό, ανακούφιση από φούσκωμα, ναυτία, πονοκέφαλο.",
    "warnings": "Αποφύγετε σε γαστροοισοφαγική παλινδρόμηση / καούρες.",
    "pairsWellWith": [
      "chamomile",
      "lemon_verbena"
    ]
  },
  {
    "id": "peppermint",
    "name": "Μέντα",
    "inStock": true,
    "waterTemp": "95°C",
    "steepMinutesMin": 5,
    "steepMinutesMax": 8,
    "coverCup": true,
    "roomTempHours": "5-6 ώρες",
    "fridgeHours": "48-72 ώρες",
    "potency": "Μέτρια",
    "maxCupsPerDay": 3,
    "usageCycle": "Καθημερινά (1-3 κούπες)",
    "bestTime": [
      "Πρωί",
      "Μεσημέρι",
      "Απόγευμα"
    ],
    "goals": [
      "Φούσκωμα & Πέψη",
      "Κρυολόγημα & Αναπνευστικό",
      "Ενέργεια & Τόνωση"
    ],
    "benefits": "Χωνευτικό, ανοίγει την αναπνοή, δροσιά, πονοκέφαλος.",
    "warnings": "Αποφύγετε σε καούρες/παλινδρόμηση.",
    "pairsWellWith": [
      "green_tea",
      "eucalyptus",
      "chamomile"
    ]
  },
  {
    "id": "lemon_balm",
    "name": "Μελισσόχορτο",
    "inStock": true,
    "waterTemp": "95°C",
    "steepMinutesMin": 5,
    "steepMinutesMax": 8,
    "coverCup": true,
    "roomTempHours": "5-6 ώρες",
    "fridgeHours": "48-72 ώρες",
    "potency": "Μέτρια",
    "maxCupsPerDay": 3,
    "usageCycle": "3 εβδομάδες, μετά 1 εβδομάδα διάλειμμα",
    "bestTime": [
      "Απόγευμα",
      "Βράδυ"
    ],
    "goals": [
      "Ύπνος & Χαλάρωση",
      "Διάθεση & Μνήμη"
    ],
    "benefits": "Καταπολέμηση άγχους, νευρικότητας, αϋπνίας, ήπιο σπασμολυτικό.",
    "warnings": "Πολύ ασφαλές, ιδανικό και κρύο.",
    "pairsWellWith": [
      "chamomile",
      "saffron_honey_orange"
    ]
  },
  {
    "id": "lemon_verbena",
    "name": "Λουίζα",
    "inStock": true,
    "waterTemp": "95°C",
    "steepMinutesMin": 5,
    "steepMinutesMax": 8,
    "coverCup": true,
    "roomTempHours": "5-6 ώρες",
    "fridgeHours": "48-72 ώρες",
    "potency": "Ήπια - Μέτρια",
    "maxCupsPerDay": 3,
    "usageCycle": "Ελεύθερα (1-3 κούπες/ημέρα)",
    "bestTime": [
      "Πρωί",
      "Μεσημέρι",
      "Απόγευμα"
    ],
    "goals": [
      "Φούσκωμα & Πέψη",
      "Κατακράτηση & Αποτοξίνωση"
    ],
    "benefits": "Χωνευτικό, διουρητικό, κατακράτηση υγρών, ήπια χαλάρωση.",
    "warnings": "Είναι διουρητική, προτιμήστε την μέχρι νωρίς το απόγευμα.",
    "pairsWellWith": [
      "mountain_tea",
      "nettle",
      "green_tea"
    ]
  },
  {
    "id": "chamomile",
    "name": "Χαμομήλι",
    "inStock": true,
    "waterTemp": "95°C",
    "steepMinutesMin": 5,
    "steepMinutesMax": 5,
    "coverCup": true,
    "roomTempHours": "4 ώρες",
    "fridgeHours": "24-48 ώρες",
    "potency": "Ήπια",
    "maxCupsPerDay": 4,
    "usageCycle": "Καθημερινά χωρίς περιορισμό",
    "bestTime": [
      "Απόγευμα",
      "Βράδυ"
    ],
    "goals": [
      "Ύπνος & Χαλάρωση",
      "Φούσκωμα & Πέψη"
    ],
    "benefits": "Χαλάρωση, ύπνος, αντιφλεγμονώδες, ήπιος στομαχόπονος.",
    "warnings": "Βγάλτε το φακελάκι στα 5' για να μην πικρίσει.",
    "pairsWellWith": [
      "lemon_balm",
      "spearmint",
      "senna"
    ]
  },
  {
    "id": "mountain_tea",
    "name": "Τσάι του Βουνού",
    "inStock": true,
    "waterTemp": "95°C",
    "steepMinutesMin": 7,
    "steepMinutesMax": 10,
    "coverCup": false,
    "roomTempHours": "6 ώρες",
    "fridgeHours": "48-72 ώρες",
    "potency": "Ήπια",
    "maxCupsPerDay": 4,
    "usageCycle": "Καθημερινά όλο τον χρόνο",
    "bestTime": [
      "Πρωί",
      "Μεσημέρι",
      "Απόγευμα",
      "Βράδυ"
    ],
    "goals": [
      "Κρυολόγημα & Αναπνευστικό",
      "Φούσκωμα & Πέψη",
      "Ενέργεια & Τόνωση"
    ],
    "benefits": "Αντιοξειδωτικό, θωράκιση ανοσοποιητικού, πεπτικό, χωρίς καφεΐνη.",
    "warnings": "Το πιο ανθεκτικό ελληνικό βότανο, ιδανικό και παγωμένο.",
    "pairsWellWith": [
      "dittany",
      "lemon_verbena",
      "eucalyptus"
    ]
  },
  {
    "id": "fruit_herbal_mix",
    "name": "Μείγμα Φρούτων & Βοτάνων",
    "inStock": true,
    "waterTemp": "95°C",
    "steepMinutesMin": 5,
    "steepMinutesMax": 8,
    "coverCup": false,
    "roomTempHours": "3-4 ώρες",
    "fridgeHours": "48 ώρες",
    "potency": "Ήπια",
    "maxCupsPerDay": 4,
    "usageCycle": "Ελεύθερα (2-4 κούπες/ημέρα)",
    "bestTime": [
      "Πρωί",
      "Μεσημέρι",
      "Απόγευμα"
    ],
    "goals": [
      "Ενέργεια & Τόνωση",
      "Διάθεση & Μνήμη"
    ],
    "benefits": "Ενυδάτωση, βιταμίνες και αντιοξειδωτικά.",
    "warnings": "Τα φρούτα ξινίζουν πιο γρήγορα εκτός ψυγείου. Εξαιρετικό παγωμένο.",
    "pairsWellWith": [
      "peppermint"
    ]
  }
];
