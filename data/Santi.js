const DATA = [
    {
      id: "torso-a",
      title: "Torso A · Tirón y bíceps",
      items: [
        { id: "h-dominadas",           name: "Dominadas en barra",              equip: "Barra",         series: "4 series", reps: "5–8 reps",            rir: "RIR 2", rest: "Descanso 2 min", note: "Si pasas de 8 reps, suma 2,5 kg entre los pies." },
        { id: "h-jalon-neutro",        name: "Jalón al pecho, agarre neutro",   equip: "Polea",         series: "4 series", reps: "10–12 reps",          rir: "RIR 2", rest: "Descanso 2 min", note: "Baja en 2 s y lleva los codos al bolsillo sin echar atrás la lumbar." },
        { id: "h-remo-mancuerna",      name: "Remo con mancuerna a una mano",   equip: "Mancuerna",     series: "4 series", reps: "12–15 reps / lado",   rir: "RIR 1", rest: "Descanso 60 s",  note: "Rodilla y mano en el banco; tira con el codo, no con la mano." },
        { id: "h-apertura-posterior",  name: "Aperturas posteriores en polea",  equip: "Polea",         series: "3 series", reps: "15–20 reps",          rir: "RIR 1", rest: "Descanso 60 s",  note: "Polea a la altura de la cara; abre y aguanta 1 s." },
        { id: "h-curl-martillo",       name: "Curl martillo alterno",           equip: "Mancuerna",     series: "3 series", reps: "12–15 reps",          rir: "RIR 1", rest: "Descanso 60 s",  note: "Baja en 3 s y no balancees el tronco para ayudar." },
        { id: "h-elev-piernas",        name: "Elevación de piernas en barra",   equip: "Barra",         series: "3 series", reps: "8–12 reps",           rir: "RIR 1", rest: "Descanso 60 s",  note: "Escápulas activas; sube sin balanceo y baja lento." },
      ]
    },
    {
      id: "pierna-a",
      title: "Pierna A · Cuádriceps y glúteo",
      items: [
        { id: "h-goblet",              name: "Sentadilla goblet con KB",        equip: "Kettlebell",    series: "4 series", reps: "10–12 reps",          rir: "RIR 2", rest: "Descanso 2 min", note: "KB al pecho, 3 s de bajada, rodillas en línea con los pies." },
        { id: "h-pm-rumano",           name: "Peso muerto rumano",              equip: "Mancuerna",     series: "4 series", reps: "12 reps",             rir: "RIR 2", rest: "Descanso 2 min", note: "2 × 10 kg: cadera atrás, espalda neutra, estira arriba." },
        { id: "h-bulgara",             name: "Sentadilla búlgara",              equip: "Mancuerna",     series: "4 series", reps: "10–12 reps / pierna", rir: "RIR 1", rest: "Descanso 90 s",  note: "Pie trasero en el banco; tronco algo adelante si buscas glúteo." },
        { id: "h-hip-thrust-banco",    name: "Empuje de cadera en banco",       equip: "Mancuerna",     series: "4 series", reps: "12–15 reps",          rir: "RIR 1", rest: "Descanso 90 s",  note: "Espalda alta en el banco, mentón al pecho, 2 s de apriete arriba." },
        { id: "h-swing",               name: "Swing con kettlebell",            equip: "Kettlebell",    series: "4 series", reps: "15–20 reps",          rir: "RIR 1", rest: "Descanso 60 s",  note: "Es un tirón de cadera, no una sentadilla; brazos relajados." },
        { id: "h-gemelos",             name: "Elevación de talones de pie",     equip: "Kettlebell",    series: "4 series", reps: "15–20 reps",          rir: "RIR 1", rest: "Descanso 60 s",  note: "Pausa 1 s arriba y estiramiento abajo; lastra con la KB." },
      ]
    },
    {
      id: "torso-b",
      title: "Torso B · Empuje, hombro y tríceps",
      items: [
        { id: "h-fondos-banco",        name: "Fondos en banco",                 equip: "Banco",         series: "4 series", reps: "6–10 reps",           rir: "RIR 2", rest: "Descanso 2 min", note: "Tronco vertical = tríceps; inclinado = pecho. Lastra con la KB si sobran reps." },
        { id: "h-press-banca",         name: "Press de banca con mancuernas",   equip: "Mancuerna",     series: "4 series", reps: "10–12 reps",          rir: "RIR 2", rest: "Descanso 2 min", note: "3 s de bajada y 1 s de pausa abajo: así 10 kg rinden como 15." },
        { id: "h-press-militar",       name: "Press militar sentado",           equip: "Mancuerna",     series: "3 series", reps: "10–12 reps",          rir: "RIR 1", rest: "Descanso 90 s",  note: "Codos algo adelantados, costillas abajo, no arquees la lumbar." },
        { id: "h-elev-laterales",      name: "Elevaciones laterales",           equip: "Mancuerna",     series: "3 series", reps: "12–15 reps",          rir: "RIR 1", rest: "Descanso 60 s",  note: "Con 10 kg es fácil balancear: baja en 3 s y guía con el codo." },
        { id: "h-ext-triceps",         name: "Extensión de tríceps en polea",   equip: "Polea",         series: "3 series", reps: "12–15 reps",          rir: "RIR 1", rest: "Descanso 60 s",  note: "Codos pegados al cuerpo; bloquea 1 s abajo sin mover los hombros." },
        { id: "h-flexiones-estrechas", name: "Flexiones con agarre estrecho",   equip: "Peso corporal", series: "3 series", reps: "al fallo −2",         rir: "RIR 0", rest: "Descanso 60 s",  note: "Codos a 45° y cuerpo en tabla; deja 2 reps en recámara." },
      ]
    },
    {
      id: "pierna-b",
      title: "Pierna B · Femoral, glúteo y core",
      items: [
        { id: "h-pm-unipodal",         name: "Peso muerto a una pierna con KB", equip: "Kettlebell",    series: "4 series", reps: "8–10 reps / pierna",  rir: "RIR 2", rest: "Descanso 2 min", note: "KB en la mano contraria a la pierna de apoyo; cadera atrás." },
        { id: "h-zancada-atras",       name: "Zancada hacia atrás",             equip: "Mancuerna",     series: "4 series", reps: "10–12 reps / pierna", rir: "RIR 2", rest: "Descanso 2 min", note: "Paso largo, rodilla trasera al suelo, empuja con el talón delantero." },
        { id: "h-sumo",                name: "Sentadilla sumo con KB",          equip: "Kettlebell",    series: "4 series", reps: "12–15 reps",          rir: "RIR 1", rest: "Descanso 60 s",  note: "Pies anchos y puntas afuera; la KB cuelga entre las piernas." },
        { id: "h-puente-gluteos",      name: "Puente de glúteos",               equip: "Mancuerna",     series: "3 series", reps: "15–20 reps",          rir: "RIR 1", rest: "Descanso 60 s",  note: "A una pierna o con mancuerna en la cadera; 2 s arriba." },
        { id: "h-plancha",             name: "Plancha frontal",                 equip: "Peso corporal", series: "3 series", reps: "40–60 s",             rir: "—",     rest: "Descanso 60 s",  note: "Glúteos y abdomen apretados; cadera sin subir ni hundirse." },
        { id: "h-hollow",              name: "Hollow hold",                     equip: "Peso corporal", series: "3 series", reps: "20–30 s",             rir: "—",     rest: "Descanso 60 s",  note: "Lumbar pegada al suelo; si molesta, flexiona las rodillas." },
      ]
    },
];

const alimentos = {      
    "Dieta Santi A": {
        "dia": {
            "Desayuno": [
                { "nombre": "Tortilla claras", "kcal": 42, "proteina": 11, "carbs": 0.5, "grasa": 0.5, "gramos": 320 },
                { "nombre": "Tortita", "kcal": 293, "proteina": 18, "carbs": 37, "grasa": 7, "gramos": 40 },
                { "nombre": "Crema de cacahuetes", "kcal": 683, "proteina": 31.9, "carbs": 10.1, "grasa": 55.6 },
                { "nombre": "Café", "kcal": 2, "proteina": 6, "carbs": 4.6, "grasa": 0.2, "gramos": 120 },
                { "nombre": "Avena", "kcal": 372, "proteina": 14, "carbs": 59, "grasa": 7, "gramos": 40 }
            ],
            "Media mañana": [
                { "nombre": "Barrita de proteína", "kcal": 376, "proteina": 50, "carbs": 23, "grasa": 13, "gramos": 45 }
            ],
            "Comida": [
                { "nombre": "Quinoa", "kcal": 389, "proteina": 14, "carbs": 66.5, "grasa": 6.1, "gramos": 50 },
                { "nombre": "Arroz", "kcal": 350, "proteina": 7.6, "carbs": 72, "grasa": 2.8 },
                { "nombre": "Pollo o Pavo", "kcal": 120, "proteina": 24, "carbs": 0, "grasa": 2, "gramos": 180 }
            ],
            "Merienda": [
                { "nombre": "Proteína de suero", "kcal": 42, "proteina": 78, "carbs": 3.4, "grasa": 8.5, "gramos": 30 },
                { "nombre": "Crema de arroz", "kcal": 384, "proteina": 8, "carbs": 85, "grasa": 1, "gramos": 45 },
                { "nombre": "Crema de cacahuetes", "kcal": 683, "proteina": 31.9, "carbs": 10.1, "grasa": 55.6 },
                { "nombre": "Manzana", "kcal": 52, "proteina": 0.3, "carbs": 22, "grasa": 0, "gramos": 120 }
            ],
            "Cena": [
                { "nombre": "Pescado blanco", "kcal": 100, "proteina": 20, "carbs": 20, "grasa": 3, "gramos": 200},
                { "nombre": "Queso cottage", "kcal": 98, "proteina": 11.5, "carbs": 2.8, "grasa": 4.5, "gramos": 200 },
                { "nombre": "Cacahuetes en polvo", "kcal": 470, "proteina": 47, "carbs": 32.1, "grasa": 14 },
                { "nombre": "Miel", "kcal": 304, "proteina": 0.3, "carbs": 82, "grasa": 0, "gramos": 10 },
            ]
        },
        "suplementos": {
            "Creatina_Monohidrato": "5g",
            "Beta_Alanina": "3-6g",
            "L-Citrulina_Malato": "6-8g",
            "Tribulus_Terrestris": "750mg",
            "Ashwagandha": "300-600mg",
            "Cafeina": "100-200mg pre",
            "Bicarbonato": "0.2-0.3g/kg pre-H",
            "Magnesio": "200-400mg noche"
        }
    },
    "Dieta Santi B": {
        "dia": {
            "Desayuno": [
                { "nombre": "Tortilla claras", "kcal": 42, "proteina": 11, "carbs": 0.5, "grasa": 0.5, "gramos": 320 },
                { "nombre": "Tortita", "kcal": 293, "proteina": 18, "carbs": 37, "grasa": 7, "gramos": 40 },
                { "nombre": "Pollo o Pavo", "kcal": 125, "proteina": 26.8, "carbs": 0.5, "grasa": 2, "gramos": 42 },
                { "nombre": "Café", "kcal": 2, "proteina": 6, "carbs": 4.6, "grasa": 0.2, "gramos": 120 },
                { "nombre": "Avena", "kcal": 372, "proteina": 14, "carbs": 59, "grasa": 7 }
            ],
            "Media mañana": [
                { "nombre": "Tortita", "kcal": 293, "proteina": 18, "carbs": 37, "grasa": 7, "gramos": 40 },
                { "nombre": "Crema de cacahuetes", "kcal": 683, "proteina": 31.9, "carbs": 10.1, "grasa": 55.6 }
            ],
            "Comida": [
                { "nombre": "Quinoa", "kcal": 389, "proteina": 14, "carbs": 66.5, "grasa": 6.1, "gramos": 50 },
                { "nombre": "Arroz", "kcal": 350, "proteina": 7.6, "carbs": 72, "grasa": 2.8 },
                { "nombre": "Pollo o Pavo", "kcal": 120, "proteina": 24, "carbs": 0, "grasa": 2, "gramos": 180 }
            ],
            "Merienda": [
                { "nombre": "Proteína de suero", "kcal": 42, "proteina": 78, "carbs": 3.4, "grasa": 8.5, "gramos": 30 },
                { "nombre": "Crema de arroz", "kcal": 384, "proteina": 8, "carbs": 85, "grasa": 1, "gramos": 45 },
                { "nombre": "Crema de cacahuetes", "kcal": 683, "proteina": 31.9, "carbs": 10.1, "grasa": 55.6 },
                { "nombre": "Manzana", "kcal": 52, "proteina": 0.3, "carbs": 22, "grasa": 0, "gramos": 120 }
            ],
            "Cena": [
                { "nombre": "Pescado blanco", "kcal": 100, "proteina": 20, "carbs": 20, "grasa": 3, "gramos": 200},
                { "nombre": "Mozzarella", "kcal": 98, "proteina": 20.5, "carbs": 1.5, "grasa": 8.5, "gramos": 125 },
                { "nombre": "Cacahuetes en polvo", "kcal": 470, "proteina": 47, "carbs": 32.1, "grasa": 14 },
                { "nombre": "Miel", "kcal": 304, "proteina": 0.3, "carbs": 82, "grasa": 0, "gramos": 10 },
            ]
        },
        "suplementos": {
            "Creatina_Monohidrato": "5g",
            "Beta_Alanina": "3-6g",
            "L-Citrulina_Malato": "6-8g",
            "Tribulus_Terrestris": "750mg",
            "Ashwagandha": "300-600mg",
            "Cafeina": "100-200mg pre",
            "Bicarbonato": "0.2-0.3g/kg pre-H",
            "Magnesio": "200-400mg noche"
        }
    },
    "Dieta Santi C": {
        "dia": {
            "Desayuno": [
                { "nombre": "Tortilla claras", "kcal": 42, "proteina": 11, "carbs": 0.5, "grasa": 0.5, "gramos": 320 },
                { "nombre": "Tortita", "kcal": 293, "proteina": 18, "carbs": 37, "grasa": 7, "gramos": 40 },
                { "nombre": "Pollo o Pavo", "kcal": 125, "proteina": 26.8, "carbs": 0.5, "grasa": 2, "gramos": 42 },
                { "nombre": "Café", "kcal": 2, "proteina": 6, "carbs": 4.6, "grasa": 0.2, "gramos": 120 },
                { "nombre": "Avena", "kcal": 372, "proteina": 14, "carbs": 59, "grasa": 7, "gramos": 20 }
            ],
            "Media mañana": [
                { "nombre": "Barrita de proteína", "kcal": 376, "proteina": 50, "carbs": 23, "grasa": 13, "gramos": 45 }
            ],
            "Comida": [
                { "nombre": "Quinoa", "kcal": 389, "proteina": 14, "carbs": 66.5, "grasa": 6.1, "gramos": 50 },
                { "nombre": "Arroz", "kcal": 350, "proteina": 7.6, "carbs": 72, "grasa": 2.8, "gramos": 50 },
                { "nombre": "Pollo o Pavo", "kcal": 120, "proteina": 24, "carbs": 0, "grasa": 2, "gramos": 180 }
            ],
            "Merienda": [
                { "nombre": "Proteína de suero", "kcal": 42, "proteina": 78, "carbs": 3.4, "grasa": 8.5, "gramos": 30 },
                { "nombre": "Crema de arroz", "kcal": 384, "proteina": 8, "carbs": 85, "grasa": 1, "gramos": 45 },
                { "nombre": "Crema de cacahuetes", "kcal": 683, "proteina": 31.9, "carbs": 10.1, "grasa": 55.6 },
                { "nombre": "Manzana", "kcal": 52, "proteina": 0.3, "carbs": 22, "grasa": 0, "gramos": 120 }
            ],
            "Cena": [
              { "nombre": "Caldo", "kcal": 4.2, "proteina": 0.3, "carbs": 0.2, "grasa": 0.3, "gramos": 120 },
              { "nombre": "Queso en polvo", "kcal": 286, "proteina": 23.7, "carbs": 8.6, "grasa": 17.4, "gramos": 30 },
              { "nombre": "Proteína guisante", "kcal": 347, "proteina": 50, "carbs": 17, "grasa": 5 },
              { "nombre": "Proteína soja", "kcal": 324, "proteina": 51, "carbs": 20, "grasa": 0.8, "gramos": 50 }
          ]
        },
        "suplementos": {
            "Creatina_Monohidrato": "5g",
            "Beta_Alanina": "3-6g",
            "L-Citrulina_Malato": "6-8g",
            "Tribulus_Terrestris": "750mg",
            "Ashwagandha": "300-600mg",
            "Cafeina": "100-200mg pre",
            "Bicarbonato": "0.2-0.3g/kg pre-H",
            "Magnesio": "200-400mg noche"
        }
    },
    "Dieta Santi D": {
        "dia": {
            "Desayuno": [
                { "nombre": "Tortilla claras", "kcal": 42, "proteina": 11, "carbs": 0.5, "grasa": 0.5, "gramos": 320 },
                { "nombre": "Tortita", "kcal": 293, "proteina": 18, "carbs": 37, "grasa": 7, "gramos": 40 },
                { "nombre": "Pollo o Pavo", "kcal": 125, "proteina": 26.8, "carbs": 0.5, "grasa": 2, "gramos": 42 },
                { "nombre": "Café", "kcal": 2, "proteina": 6, "carbs": 4.6, "grasa": 0.2, "gramos": 120 },
                { "nombre": "Avena", "kcal": 372, "proteina": 14, "carbs": 59, "grasa": 7, "gramos": 20 }
            ],
            "Media mañana": [
                { "nombre": "Tortita", "kcal": 293, "proteina": 18, "carbs": 37, "grasa": 7, "gramos": 40 },
                { "nombre": "Crema de cacahuetes", "kcal": 683, "proteina": 31.9, "carbs": 10.1, "grasa": 55.6 }
            ],
            "Comida": [
                { "nombre": "Lentejas", "kcal": 89, "proteina": 8.2, "carbs": 10.7, "grasa": 0.4, "gramos": 210 },
                { "nombre": "Pollo o Pavo", "kcal": 120, "proteina": 24, "carbs": 0, "grasa": 2, "gramos": 180 }
            ],
            "Merienda": [
                { "nombre": "Proteína de suero", "kcal": 42, "proteina": 78, "carbs": 3.4, "grasa": 8.5, "gramos": 30 },
                { "nombre": "Crema de arroz", "kcal": 384, "proteina": 8, "carbs": 85, "grasa": 1, "gramos": 45 },
                { "nombre": "Crema de cacahuetes", "kcal": 683, "proteina": 31.9, "carbs": 10.1, "grasa": 55.6 },
                { "nombre": "Manzana", "kcal": 52, "proteina": 0.3, "carbs": 22, "grasa": 0, "gramos": 120 }
            ],
            "Cena": [
              { "nombre": "Caldo", "kcal": 4.2, "proteina": 0.3, "carbs": 0.2, "grasa": 0.3, "gramos": 120 },
              { "nombre": "Queso en polvo", "kcal": 286, "proteina": 23.7, "carbs": 8.6, "grasa": 17.4, "gramos": 30 },
              { "nombre": "Proteína guisante", "kcal": 347, "proteina": 50, "carbs": 17, "grasa": 5 },
              { "nombre": "Proteína soja", "kcal": 324, "proteina": 51, "carbs": 20, "grasa": 0.8, "gramos": 50 }
          ]
        },
        "suplementos": {
            "Creatina_Monohidrato": "5g",
            "Beta_Alanina": "3-6g",
            "L-Citrulina_Malato": "6-8g",
            "Tribulus_Terrestris": "750mg",
            "Ashwagandha": "300-600mg",
            "Cafeina": "100-200mg pre",
            "Bicarbonato": "0.2-0.3g/kg pre-H",
            "Magnesio": "200-400mg noche"
        }
    },
    "Dieta Santi E": {
        "dia": {
            "Desayuno": [
                { "nombre": "Tortilla claras", "kcal": 42, "proteina": 11, "carbs": 0.5, "grasa": 0.5, "gramos": 320 },
                { "nombre": "Tortita", "kcal": 293, "proteina": 18, "carbs": 37, "grasa": 7, "gramos": 40 },
                { "nombre": "Pollo o Pavo", "kcal": 125, "proteina": 26.8, "carbs": 0.5, "grasa": 2, "gramos": 42 },
                { "nombre": "Café", "kcal": 2, "proteina": 6, "carbs": 4.6, "grasa": 0.2, "gramos": 120 },
                { "nombre": "Avena", "kcal": 372, "proteina": 14, "carbs": 59, "grasa": 7, "gramos": 20 }
            ],
            "Media mañana": [
                { "nombre": "Barrita de proteína", "kcal": 376, "proteina": 50, "carbs": 23, "grasa": 13, "gramos": 45 }
            ],
            "Comida": [
                { "nombre": "Garbanzos", "kcal": 90, "proteina": 5.5, "carbs": 9.5, "grasa": 2.2, "gramos": 210 },
                { "nombre": "Pollo o Pavo", "kcal": 120, "proteina": 24, "carbs": 0, "grasa": 2, "gramos": 180 }
            ],
            "Merienda": [
                { "nombre": "Proteína de suero", "kcal": 42, "proteina": 78, "carbs": 3.4, "grasa": 8.5, "gramos": 30 },
                { "nombre": "Crema de arroz", "kcal": 384, "proteina": 8, "carbs": 85, "grasa": 1, "gramos": 45 },
                { "nombre": "Crema de cacahuetes", "kcal": 683, "proteina": 31.9, "carbs": 10.1, "grasa": 55.6 },
                { "nombre": "Manzana", "kcal": 52, "proteina": 0.3, "carbs": 22, "grasa": 0, "gramos": 120 }
            ],
            "Cena": [
              { "nombre": "Caldo", "kcal": 4.2, "proteina": 0.3, "carbs": 0.2, "grasa": 0.3, "gramos": 120 },
              { "nombre": "Queso en polvo", "kcal": 286, "proteina": 23.7, "carbs": 8.6, "grasa": 17.4, "gramos": 30 },
              { "nombre": "Proteína guisante", "kcal": 347, "proteina": 50, "carbs": 17, "grasa": 5 },
              { "nombre": "Proteína soja", "kcal": 324, "proteina": 51, "carbs": 20, "grasa": 0.8, "gramos": 50 }
          ]
        },
        "suplementos": {
            "Creatina_Monohidrato": "5g",
            "Beta_Alanina": "3-6g",
            "L-Citrulina_Malato": "6-8g",
            "Tribulus_Terrestris": "750mg",
            "Ashwagandha": "300-600mg",
            "Cafeina": "100-200mg pre",
            "Bicarbonato": "0.2-0.3g/kg pre-H",
            "Magnesio": "200-400mg noche"
        }
    },
    "Dieta Kathy A": {
      "dia": {
        "Desayuno": [
          { "nombre": "Tortilla claras", "kcal": 42, "proteina": 11, "carbs": 0.5, "grasa": 0.5, "gramos": 220},
          { "nombre": "Arroz cocido", "kcal": 350, "proteina": 7.6, "carbs": 72, "grasa": 2.8, "gramos": 75},
          { "nombre": "Rodaja de piña o Fresas", "kcal": 32, "proteina": 0.7, "carbs": 7.7, "grasa": 0.3, "gramos": 100},
          { "nombre": "Café o Té o Manzanilla", "kcal": 2, "proteina": 6, "carbs": 4.6, "grasa": 0.2, "gramos": 120}
        ],
        "Media mañana": [
          { "nombre": "Atún natural", "kcal": 333, "proteina": 18, "carbs": 0.5, "grasa": 0.6, "gramos": 56},
          { "nombre": "Arroz cocido", "kcal": 350, "proteina": 7.6, "carbs": 72, "grasa": 2.8, "gramos": 50},
          { "nombre": "Rodaja de piña", "kcal": 50, "proteina": 0.5, "carbs": 13, "grasa": 0.1, "gramos": 100}
        ],
        "Comida": [
          { "nombre": "Pollo o Pavo", "kcal": 165, "proteina": 35, "carbs": 0, "grasa": 3, "gramos": 180},
          { "nombre": "Arroz cocido", "kcal": 350, "proteina": 7.6, "carbs": 72, "grasa": 2.8, "gramos": 75},
          { "nombre": "Verduras cocida sin sal", "kcal": 35, "proteina": 3, "carbs": 7, "grasa": 0.5, "gramos": 150},
          { "nombre": "Remolacha cocida", "kcal": 44, "proteina": 1.7, "carbs": 10, "grasa": 0.2, "gramos": 100}
        ],
        "Merienda": [
          { "nombre": "Proteína de suero", "kcal": 42, "proteina": 78, "carbs": 3.4, "grasa": 8.5, "gramos": 30},
          { "nombre": "Arroz cocido", "kcal": 350, "proteina": 7.6, "carbs": 72, "grasa": 2.8, "gramos": 50}
        ],
        "Cena": [
          { "nombre": "Pescado blanco", "kcal": 100, "proteina": 20, "carbs": 20, "grasa": 3, "gramos": 200},
          { "nombre": "Patata dulce", "kcal": 200, "proteina": 5, "carbs": 45, "grasa": 0, "gramos": 100},
          { "nombre": "Brócoli", "kcal": 34, "proteina": 2.8, "carbs": 7, "grasa": 0.4, "gramos": 100}
        ]
      },
      "suplementos": {
        "Al levantarte": {
          "Argiol": "3CAP",
          "Benadon": "Media"
        },
        "Desayuno": {
          "MultiVitaminico": "1CAP",
          "BCAA": "2CAP",
          "EAA": "2TAB",
          "Auxina E 200mg": "Perlita"
        },
        "Comida": {
          "BCAA": "2CAP",
          "EAA": "2TAB"
        },
        "Merienda": {
          "BCAA": "2CAP",
          "EAA": "2TAB",
          "MultiVitaminico": "1CAP"
        },
        "Cena": {
          "BCAA": "2CAP",
          "EAA": "2TAB"
        },
        "Pre-entreno": {
          "Tribulus": "3CAP",
          "Glutamina": "4CAP",
        },
        "Pos-entreno": {
          "Glutamina": "3CAP",
          "BCAA": "4CAP",
          "VitaminaC-REDOXON 1g": "1CAP",
          "Acetilcisteina 600mg": "1CAP"
        },
        "Antes de dormir": {
          "Algiol": "3CAP"
        }
      }  
    },
    "Dieta Kathy B": {
      "dia": {
        "Desayuno": [
          { "nombre": "Tortilla claras", "kcal": 42, "proteina": 11, "carbs": 0.5, "grasa": 0.5, "gramos": 220},
          { "nombre": "Arroz cocido", "kcal": 350, "proteina": 7.6, "carbs": 72, "grasa": 2.8, "gramos": 75},
          { "nombre": "Rodaja de piña o Fresas", "kcal": 32, "proteina": 0.7, "carbs": 7.7, "grasa": 0.3, "gramos": 100},
          { "nombre": "Café o Té o Manzanilla", "kcal": 2, "proteina": 6, "carbs": 4.6, "grasa": 0.2, "gramos": 120}
        ],
        "Media mañana": [
          { "nombre": "Atún natural", "kcal": 333, "proteina": 18, "carbs": 0.5, "grasa": 0.6, "gramos": 56},
          { "nombre": "Arroz cocido", "kcal": 350, "proteina": 7.6, "carbs": 72, "grasa": 2.8, "gramos": 50},
          { "nombre": "Rodaja de piña", "kcal": 50, "proteina": 0.5, "carbs": 13, "grasa": 0.1, "gramos": 100}
        ],
        "Comida": [
          { "nombre": "Pollo o Pavo", "kcal": 165, "proteina": 35, "carbs": 0, "grasa": 3, "gramos": 180},
          { "nombre": "Arroz cocido", "kcal": 350, "proteina": 7.6, "carbs": 72, "grasa": 2.8, "gramos": 75},
          { "nombre": "Verduras cocida sin sal", "kcal": 35, "proteina": 3, "carbs": 7, "grasa": 0.5, "gramos": 150},
          { "nombre": "Remolacha cocida", "kcal": 44, "proteina": 1.7, "carbs": 10, "grasa": 0.2, "gramos": 100}
        ],
        "Merienda": [
          { "nombre": "Atún natural", "kcal": 333, "proteina": 18, "carbs": 0.5, "grasa": 0.6, "gramos": 56},
          { "nombre": "Arroz cocido", "kcal": 350, "proteina": 7.6, "carbs": 72, "grasa": 2.8, "gramos": 50}
        ],
        "Cena": [
          { "nombre": "Pescado blanco", "kcal": 100, "proteina": 20, "carbs": 20, "grasa": 3, "gramos": 200},
          { "nombre": "Patata dulce", "kcal": 200, "proteina": 5, "carbs": 45, "grasa": 0, "gramos": 100},
          { "nombre": "Brócoli", "kcal": 34, "proteina": 2.8, "carbs": 7, "grasa": 0.4, "gramos": 100}
        ]
      },
      "suplementos": {

        "Al levantarte": {
          "Argiol": "3CAP",
          "Benadon": "Media"
        },
        "Desayuno": {
          "MultiVitaminico": "1CAP",
          "BCAA": "2CAP",
          "EAA": "2TAB",
          "Auxina E 200mg": "Perlita"
        },
        "Comida": {
          "BCAA": "2CAP",
          "EAA": "2TAB"
        },
        "Merienda": {
          "BCAA": "2CAP",
          "EAA": "2TAB",
          "MultiVitaminico": "1CAP"
        },
        "Cena": {
          "BCAA": "2CAP",
          "EAA": "2TAB"
        },
        "Pre-entreno": {
          "Tribulus": "3CAP",
          "Glutamina": "4CAP",
        },
        "Pos-entreno": {
          "Glutamina": "3CAP",
          "BCAA": "4CAP",
          "VitaminaC-REDOXON 1g": "1CAP",
          "Acetilcisteina 600mg": "1CAP"
        },
        "Antes de dormir": {
          "Algiol": "3CAP"
        }
      }  
    },
    "Dieta Kathy C": {
      "dia": {
        "Desayuno": [
          { "nombre": "Tortilla claras", "kcal": 42, "proteina": 11, "carbs": 0.5, "grasa": 0.5, "gramos": 220},
          { "nombre": "Arroz cocido", "kcal": 350, "proteina": 7.6, "carbs": 72, "grasa": 2.8, "gramos": 75},
          { "nombre": "Rodaja de piña o Fresas", "kcal": 32, "proteina": 0.7, "carbs": 7.7, "grasa": 0.3, "gramos": 100},
          { "nombre": "Café o Té o Manzanilla", "kcal": 2, "proteina": 6, "carbs": 4.6, "grasa": 0.2, "gramos": 120}
        ],
        "Media mañana": [
          { "nombre": "Proteína de suero", "kcal": 42, "proteina": 78, "carbs": 3.4, "grasa": 8.5, "gramos": 30},
          { "nombre": "Arroz cocido", "kcal": 350, "proteina": 7.6, "carbs": 72, "grasa": 2.8, "gramos": 50},
          { "nombre": "Rodaja de piña", "kcal": 50, "proteina": 0.5, "carbs": 13, "grasa": 0.1, "gramos": 100}
        ],
        "Comida": [
          { "nombre": "Pollo o Pavo", "kcal": 165, "proteina": 35, "carbs": 0, "grasa": 3, "gramos": 180},
          { "nombre": "Arroz cocido", "kcal": 350, "proteina": 7.6, "carbs": 72, "grasa": 2.8, "gramos": 75},
          { "nombre": "Verduras cocida sin sal", "kcal": 35, "proteina": 3, "carbs": 7, "grasa": 0.5, "gramos": 150},
          { "nombre": "Remolacha cocida", "kcal": 44, "proteina": 1.7, "carbs": 10, "grasa": 0.2, "gramos": 100}
        ],
        "Merienda": [
          { "nombre": "Proteína de suero", "kcal": 42, "proteina": 78, "carbs": 3.4, "grasa": 8.5, "gramos": 30},
          { "nombre": "Arroz cocido", "kcal": 350, "proteina": 7.6, "carbs": 72, "grasa": 2.8, "gramos": 50}
        ],
        "Cena": [
          { "nombre": "Pescado blanco", "kcal": 100, "proteina": 20, "carbs": 20, "grasa": 3, "gramos": 200},
          { "nombre": "Patata dulce", "kcal": 200, "proteina": 5, "carbs": 45, "grasa": 0, "gramos": 100},
          { "nombre": "Brócoli", "kcal": 34, "proteina": 2.8, "carbs": 7, "grasa": 0.4, "gramos": 100}
        ]
      },
      "suplementos": {
        "Al levantarte": {
          "Argiol": "3CAP",
          "Benadon": "Media"
        },
        "Desayuno": {
          "MultiVitaminico": "1CAP",
          "BCAA": "2CAP",
          "EAA": "2TAB",
          "Auxina E 200mg": "Perlita"
        },
        "Comida": {
          "BCAA": "2CAP",
          "EAA": "2TAB"
        },
        "Merienda": {
          "BCAA": "2CAP",
          "EAA": "2TAB",
          "MultiVitaminico": "1CAP"
        },
        "Cena": {
          "BCAA": "2CAP",
          "EAA": "2TAB"
        },
        "Pre-entreno": {
          "Tribulus": "3CAP",
          "Glutamina": "4CAP",
        },
        "Pos-entreno": {
          "Glutamina": "3CAP",
          "BCAA": "4CAP",
          "VitaminaC-REDOXON 1g": "1CAP",
          "Acetilcisteina 600mg": "1CAP"
        },
        "Antes de dormir": {
          "Algiol": "3CAP"
        }
      }  
    },
   "Dieta Carla A": {
        "dia": {
            "Desayuno": [
                { "nombre": "Zumo de naranja", "kcal": 45, "proteina": 0.7, "carbs": 11, "grasa": 0.1, "gramos": 200
                },
                { "nombre": "Cefé o poleto de té", "kcal": 2, "proteina": 6, "carbs": 4.6, "grasa": 0.2, "gramos": 200
                },
                { "nombre": "Claras de huevo", "kcal": 42, "proteina": 11, "carbs": 0.5, "grasa": 0.5, "gramos": 120
                },
                { "nombre": "Tostada integral", "kcal": 110, "proteina": 4, "carbs": 20, "grasa": 1.5, "gramos": 30
                }
            ],
            "Media mañana": [
                { "nombre": "Proteína de suero", "kcal": 42, "proteina": 78, "carbs": 3.4, "grasa": 8.5, "gramos": 30
                },
                { "nombre": "Manzana o Piña", "kcal": 52, "proteina": 0.3, "carbs": 22, "grasa": 0, "gramos": 90
                }
            ],
            "Comida": [
                { "nombre": "Pollo o pavo o ternera", "kcal": 120, "proteina": 24, "carbs": 0, "grasa": 2, "gramos": 150
                },
                { "nombre": "Patata cocida o arroz", "kcal": 350, "proteina": 7.6, "carbs": 72, "grasa": 2.8, "gramos": 100
                },
                { "nombre": "Tomate y lechuga", "kcal": 18, "proteina": 0.9, "carbs": 3.5, "grasa": 0.2, "gramos": 150
                },
                { "nombre": "Verduras cocida sin sal", "kcal": 35, "proteina": 3, "carbs": 7, "grasa": 0.5, "gramos": 100
                }
            
            ],
            "Merienda": [
                { "nombre": "Proteína de suero", "kcal": 42, "proteina": 78, "carbs": 3.4, "grasa": 8.5, "gramos": 30
                },
                { "nombre": "Manzana o Piña", "kcal": 52, "proteina": 0.3, "carbs": 22, "grasa": 0, "gramos": 90
                }
            ],
            "Cena": [
                { "nombre": "Pescado", "kcal": 100, "proteina": 20, "carbs": 20, "grasa": 3, "gramos": 200
                },
                { "nombre": "Verduras", "kcal": 35, "proteina": 3, "carbs": 7, "grasa": 0.5, "gramos": 200
                }
            ]
        },
        "suplementos": {
            "Creatina_Monohidrato": "5g",
            "Beta_Alanina": "3-6g",
            "Ashwagandha": "300-600mg",
            "Cafeina": "100-200mg pre",
            "Bicarbonato": "0.2-0.3g/kg pre-H",
            "Magnesio": "200-400mg noche"
        }
    },
    "Dieta Carla B": {
        "dia": {
            "Desayuno": [
                { "nombre": "Zumo de naranja", "kcal": 45, "proteina": 0.7, "carbs": 11, "grasa": 0.1
                },
                { "nombre": "Cefé o poleto de té", "kcal": 2, "proteina": 6, "carbs": 4.6, "grasa": 0.2
                },
                { "nombre": "Claras de huevo", "kcal": 42, "proteina": 11, "carbs": 0.5, "grasa": 0.5
                },
                { "nombre": "Tostada integral", "kcal": 110, "proteina": 4, "carbs": 20, "grasa": 1.5
                },
                { "nombre": "Crema de cacahuetes", "kcal": 683, "proteina": 31.9, "carbs": 10.1, "grasa": 55.6
                },
            ],
            "Media mañana": [
                { "nombre": "Proteína de suero", "kcal": 42, "proteina": 78, "carbs": 3.4, "grasa": 8.5
                },
                { "nombre": "Manzana o Piña", "kcal": 52, "proteina": 0.3, "carbs": 22, "grasa": 0
                }
            ],
            "Comida": [
                { "nombre": "Pollo o pavo o ternera", "kcal": 120, "proteina": 24, "carbs": 0, "grasa": 2
                },
                { "nombre": "Patata cocida o arroz", "kcal": 350, "proteina": 7.6, "carbs": 72, "grasa": 2.8
                },
                { "nombre": "Tomate y lechuga", "kcal": 18, "proteina": 0.9, "carbs": 3.5, "grasa": 0.2
                },
                { "nombre": "Verduras cocida sin sal", "kcal": 35, "proteina": 3, "carbs": 7, "grasa": 0.5
                }
            
            ],
            "Merienda": [
                { "nombre": "Proteína de suero", "kcal": 42, "proteina": 78, "carbs": 3.4, "grasa": 8.5
                },
                { "nombre": "Manzana o Piña", "kcal": 52, "proteina": 0.3, "carbs": 22, "grasa": 0
                }
            ],
            "Cena": [
                { "nombre": "Pescado", "kcal": 100, "proteina": 20, "carbs": 20, "grasa": 3
                },
                { "nombre": "Verduras o Ensalada", "kcal": 35, "proteina": 3, "carbs": 7, "grasa": 0.5
                }
            ]
        },
        "suplementos": {
            "Creatina_Monohidrato": "5g",
            "Beta_Alanina": "3-6g",
            "Ashwagandha": "300-600mg",
            "Cafeina": "100-200mg pre",
            "Bicarbonato": "0.2-0.3g/kg pre-H",
            "Magnesio": "200-400mg noche"
        }
    }
}
