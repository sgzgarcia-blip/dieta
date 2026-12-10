const DATA = [
    {
      id: "torso",
      title: "Torso en Smith",
      items: [
        { id: "t-press-inclinado",          name: "Press inclinado Smith",                equip: "Smith",     series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 3 min" },
        { id: "t-press-militar",            name: "Press militar Smith",                    equip: "Smith",     series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 3 min" },
        { id: "t-press-plano",              name: "Press plano Smith",                      equip: "Smith",     series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 3 min" },
        { id: "t-elev-laterales",           name: "Elevaciones laterales + Pullover",       equip: "Mancuerna", series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 60 s" },
        { id: "t-apertura-maq",             name: "Apertura en máquina",                    equip: "Máquina",   series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" },
        { id: "t-apertura-trasera",         name: "Apertura trasera máquina",               equip: "Máquina",   series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" },
        { id: "t-ext-triceps",              name: "Extensiones tríceps polea",              equip: "Polea",     series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" },
        { id: "t-curl-polea",               name: "Curl de bíceps polea",                   equip: "Polea",     series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" }
      ]
    },
    {
      id: "cuadriceps",
      title: "Cuádriceps",
      items: [
        { id: "c-aductores",                name: "Aductores",                               equip: "Máquina",   series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 60 s" },
        { id: "c-sentadilla-hack",          name: "Sentadilla Hack",                         equip: "Máquina",   series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 3 min" },
        { id: "c-prensa-inc",               name: "Prensa Inclinada",                        equip: "Máquina",   series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 3 min" },
        { id: "c-pendulo",                  name: "Péndulo",                                 equip: "Máquina",   series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 2 min" },
        { id: "c-extensiones-cuadr",        name: "Extensiones de cuádriceps",               equip: "Máquina",   series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" }
      ]
    },
    {
      id: "espalda",
      title: "Espalda y bíceps",
      items: [
        { id: "e-dominadas",                name: "Dominadas",                                equip: "Peso corporal", series: "4 series", reps: "6–10 reps",  rir: "RIR 2", rest: "Descanso 3 min", note: "lastre" },
        { id: "e-jalon",                    name: "Jalón al pecho",                           equip: "Polea",         series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 2 min" },
        { id: "e-remo-sentado",             name: "Remo sentado en polea",                    equip: "Polea",         series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 2 min" },
        { id: "e-pullover",                 name: "Pullover polea alta",                      equip: "Polea",         series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 60 s" },
        { id: "e-polea-unilateral",         name: "Polea alta unilateral",                    equip: "Polea",         series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" },
        { id: "e-remo-t",                   name: "Remo T en máquina",                        equip: "Máquina",       series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" },
        { id: "e-curl-mancuernas",          name: "Curl de bíceps + martillo con mancuernas", equip: "Mancuerna",     series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" },
        { id: "e-triceps-copa",             name: "Tríceps copa a una mancuerna",             equip: "Mancuerna",     series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" }
      ]
    },
        {
      id: "gluteos",
      title: "Glúteos e Isquios",
      items: [
        { id: "g-sentadilla",               name: "Sentadilla Smith",                         equip: "Smith",     series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 3 min" },
        { id: "g-sentadilla-bul",           name: "Sentadilla búlgara Smith",                 equip: "Smith",     series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 3 min" },
        { id: "g-hip-thrust",               name: "Hip Thrust",                               equip: "Máquina",   series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 90 s" },
        { id: "g-peso-muerto-ru",           name: "Peso Muerto Rumano",                       equip: "Máquina",   series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" },
        { id: "g-curl-femoral",             name: "Curl femoral",                             equip: "Máquina",   series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" },
        { id: "g-gluteos",                  name: "Glúteos",                                  equip: "Máquina",   series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 60 s" }
      ]
    },
];


const alimentos = {
    "Dieta Inversa": {
        "img": "img/dieta-inversa.jpg",
        "dia": {
            "Desayuno": [
                { "nombre": "Avena", "kcal": 372, "proteina": 14, "carbs": 59, "grasa": 7, "gramos": 50 },
                { "nombre": "Proteína de suero", "kcal": 42, "proteina": 78, "carbs": 3.4, "grasa": 8.5, "gramos": 15 },
                { "nombre": "Cacahuetes en polvo", "kcal": 470, "proteina": 47, "carbs": 32.1, "grasa": 14, "gramos": 15 },
                { "nombre": "Leche proteínas", "kcal": 44, "proteina": 6, "carbs": 4.8, "grasa": 0.1 },
                { "nombre": "Tortita", "kcal": 293, "proteina": 18, "carbs": 37, "grasa": 7, "gramos": 40 },
                { "nombre": "Crema de cacahuetes", "kcal": 683, "proteina": 31.9, "carbs": 10.1, "grasa": 55.6, "gramos": 10 },
                { "nombre": "Pasas sultanas", "kcal": 291, "proteina": 2.5, "carbs": 66, "grasa": 1.1, "gramos": 15 },
                { "nombre": "Café", "kcal": 2, "proteina": 6, "carbs": 4.6, "grasa": 0.2, "gramos": 120 }
            ],
            "Media mañana": [
                { "nombre": "Barrita de proteína", "kcal": 376, "proteina": 50, "carbs": 23, "grasa": 13, "gramos": 45 }
            ],
            "Comida": [
                { "nombre": "Quinoa", "kcal": 389, "proteina": 14, "carbs": 66.5, "grasa": 6.1, "gramos": 50 },
                { "nombre": "Arroz", "kcal": 350, "proteina": 7.6, "carbs": 72, "grasa": 2.8, "gramos": 70 },
                { "nombre": "Pollo o Pavo", "kcal": 120, "proteina": 24, "carbs": 0, "grasa": 2, "gramos": 200 }
            ],
            "Cena": [
                { "nombre": "Tortilla claras", "kcal": 42, "proteina": 11, "carbs": 0.5, "grasa": 0.5, "gramos": 320 },
                { "nombre": "Proteína de suero", "kcal": 42, "proteina": 78, "carbs": 3.4, "grasa": 8.5, "gramos": 15 },
                { "nombre": "Crema de arroz", "kcal": 384, "proteina": 8, "carbs": 85, "grasa": 1, "gramos": 25 }
            ],
            "Recena": [
                { "nombre": "Queso batido/cottage", "kcal": 54, "proteina": 8.5, "carbs": 4.9, "grasa": 0.5, "gramos": 200 },
                { "nombre": "Cacahuetes en polvo", "kcal": 470, "proteina": 47, "carbs": 32.1, "grasa": 14, "gramos": 15  },
                { "nombre": "Pasas sultanas", "kcal": 291, "proteina": 2.5, "carbs": 66, "grasa": 1.1 },
                { "nombre": "Miel", "kcal": 304, "proteina": 0.3, "carbs": 82, "grasa": 0, "gramos": 5 }
            ]
        },
        "suplementos": {
            "Creatina_Monohidrato": "5g",
            "Beta_Alanina": "3-6g",
            "L-Citrulina_Malato": "6-8g",
            "Omega-3": "EPA350-DHA250mg",
            "Magnesio": "200-400mg noche"
        }
    },      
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
      "img": "img/alimentos_saludabled.jpg",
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