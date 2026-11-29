const DATA = [
    {
      id: "torso",
      title: "Torso en Smith",
      items: [
        { id: "t-press-inclinado",  name: "Press inclinado Smith",       equip: "Smith",     series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 3 min" },
        { id: "t-press-militar",    name: "Press militar Smith",         equip: "Smith",     series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 3 min" },
        { id: "t-press-plano",      name: "Press plano Smith",           equip: "Smith",     series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 3 min" },
        { id: "t-elev-laterales",   name: "Elevaciones laterales",       equip: "Mancuerna", series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 60 s" },
        { id: "t-apertura-maq",     name: "Apertura en máquina",         equip: "Máquina",   series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" },
        { id: "t-apertura-trasera", name: "Apertura trasera máquina",    equip: "Máquina",   series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" },
        { id: "t-ext-triceps",      name: "Extensiones tríceps polea",   equip: "Polea",     series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" },
        { id: "t-curl-polea",       name: "Curl de bíceps polea",        equip: "Polea",     series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" }
      ]
    },
    {
      id: "cuadriceps",
      title: "Cuádriceps",
      items: [
        { id: "c-aductores",        name: "Aductores",                   equip: "Máquina",   series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 60 s" },
        { id: "c-sentadilla-hack",  name: "Sentadilla Hack",             equip: "Máquina",   series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 3 min" },
        { id: "c-prensa-inc",       name: "Prensa Inclinada",            equip: "Máquina",   series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 3 min" },
        { id: "c-pendulo",          name: "Péndulo",                     equip: "Máquina",   series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 2 min" },
        { id: "c-extensiones-cuadr",name: "Extensiones de cuádriceps",   equip: "Máquina",   series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" }
      ]
    },
    {
      id: "espalda",
      title: "Espalda y bíceps",
      items: [
        { id: "e-dominadas",       name: "Dominadas",                     equip: "Peso corporal", series: "4 series", reps: "6–10 reps",  rir: "RIR 2", rest: "Descanso 3 min", note: "lastre" },
        { id: "e-jalon",           name: "Jalón al pecho",                equip: "Polea",         series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 2 min" },
        { id: "e-remo-sentado",    name: "Remo sentado en polea",         equip: "Polea",         series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 2 min" },
        { id: "e-pullover",        name: "Pullover polea alta",           equip: "Polea",         series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 60 s" },
        { id: "e-polea-unilateral",name: "Polea alta unilateral",         equip: "Polea",         series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" },
        { id: "e-remo-t",          name: "Remo T en máquina",             equip: "Máquina",       series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" },
        { id: "e-curl-mancuernas", name: "Curl de bíceps con mancuernas", equip: "Mancuerna",     series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" },
        { id: "e-triceps-copa",    name: "Tríceps copa a una mancuerna",  equip: "Mancuerna",     series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" }
      ]
    },
        {
      id: "gluteos",
      title: "Glúteos e Isquios",
      items: [
        { id: "g-sentadilla",       name: "Sentadilla Smith",            equip: "Smith",     series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 3 min" },
        { id: "g-sentadilla-bul",   name: "Sentadilla búlgara Smith",    equip: "Smith",     series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 3 min" },
        { id: "g-hip-thrust",       name: "Hip Thrust",                  equip: "Máquina",   series: "4 series", reps: "8–12 reps",  rir: "RIR 2", rest: "Descanso 90 s" },
        { id: "g-peso-muerto-ru",   name: "Peso Muerto Rumano",          equip: "Máquina",   series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" },
        { id: "g-curl-femoral",     name: "Curl femoral",                equip: "Máquina",   series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 90 s" },
        { id: "g-gluteos",          name: "Glúteos",                     equip: "Máquina",   series: "4 series", reps: "12–15 reps", rir: "RIR 1", rest: "Descanso 60 s" }
      ]
    },
];

const alimentos = {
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
            "Creatina_Monohidrato": "5g"
        }  
    },
    "Dieta Carla B": {
        "dia": {
            "Desayuno": [
                { "nombre": "Zumo de naranja. etc", "kcal": 45, "proteina": 0.7, "carbs": 11, "grasa": 0.1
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
            "Creatina_Monohidrato": "5g"
        }  
    }
}
