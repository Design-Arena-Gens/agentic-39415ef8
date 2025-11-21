import { NextRequest, NextResponse } from 'next/server'

interface GymStudy {
  topic: string
  finding: string
  reference: string
}

const gymStudies: GymStudy[] = [
  {
    topic: 'hipertrofia',
    finding: 'Realizar entre 10-20 series por grupo muscular por semana es óptimo para maximizar la hipertrofia muscular. El volumen debe ajustarse según el nivel de entrenamiento y capacidad de recuperación individual.',
    reference: 'Schoenfeld, B. J., et al. (2017). "Dose-response relationship between weekly resistance training volume and increases in muscle mass." Journal of Sports Sciences, 35(11), 1073-1082.'
  },
  {
    topic: 'proteína',
    finding: 'La ingesta óptima de proteína para maximizar la síntesis proteica muscular es de 1.6-2.2g por kg de peso corporal por día. Distribuir esta cantidad en 4-5 comidas espaciadas cada 3-4 horas maximiza la respuesta anabólica.',
    reference: 'Morton, R. W., et al. (2018). "A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength." British Journal of Sports Medicine, 52(6), 376-384.'
  },
  {
    topic: 'descanso',
    finding: 'Periodos de descanso de 2-3 minutos entre series son más efectivos para hipertrofia y fuerza que descansos más cortos. Para ejercicios compuestos pesados, descansos de 3-5 minutos permiten mejor recuperación y rendimiento.',
    reference: 'Schoenfeld, B. J., et al. (2016). "Longer inter-set rest periods enhance muscle strength and hypertrophy in resistance-trained men." Journal of Strength and Conditioning Research, 30(7), 1805-1812.'
  },
  {
    topic: 'frecuencia',
    finding: 'Entrenar cada grupo muscular 2-3 veces por semana produce mejores resultados de hipertrofia que entrenar una sola vez por semana, cuando el volumen total es igualado.',
    reference: 'Schoenfeld, B. J., et al. (2019). "Resistance training frequency and skeletal muscle hypertrophy: A review of available evidence." Journal of Sports Sciences, 37(11), 1286-1295.'
  },
  {
    topic: 'rango de repeticiones',
    finding: 'Un amplio rango de repeticiones (6-20 reps) puede inducir hipertrofia muscular similar cuando las series se realizan cerca del fallo muscular. La carga no es el único factor determinante.',
    reference: 'Schoenfeld, B. J., et al. (2021). "Resistance training recommendations to maximize muscle hypertrophy in an athletic population." Strength and Conditioning Journal, 43(3), 1-14.'
  },
  {
    topic: 'cardio',
    finding: 'El cardio no interfiere significativamente con las ganancias de masa muscular si se realiza en sesiones separadas del entrenamiento de fuerza y con volumen moderado (150-200 min/semana).',
    reference: 'Wilson, J. M., et al. (2012). "Concurrent training: a meta-analysis examining interference of aerobic and resistance exercises." Journal of Strength and Conditioning Research, 26(8), 2293-2307.'
  },
  {
    topic: 'sueño',
    finding: 'Dormir menos de 7 horas por noche puede reducir las ganancias de masa muscular hasta un 18% y aumentar la pérdida de masa muscular durante un déficit calórico.',
    reference: 'Dattilo, M., et al. (2011). "Sleep and muscle recovery: Endocrinological and molecular basis for a new and promising hypothesis." Medical Hypotheses, 77(2), 220-222.'
  },
  {
    topic: 'déficit calórico',
    finding: 'Un déficit calórico moderado de 500 calorías por día combinado con alto consumo de proteína (2.3-3.1g/kg) y entrenamiento de resistencia permite perder grasa minimizando la pérdida muscular.',
    reference: 'Helms, E. R., et al. (2014). "Evidence-based recommendations for natural bodybuilding contest preparation: nutrition and supplementation." Journal of the International Society of Sports Nutrition, 11(1), 20.'
  },
  {
    topic: 'creatina',
    finding: 'La suplementación con creatina monohidrato (3-5g/día) aumenta la fuerza, potencia y masa muscular magra. Es uno de los suplementos más estudiados y seguros del mercado.',
    reference: 'Kreider, R. B., et al. (2017). "International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine." Journal of the International Society of Sports Nutrition, 14(1), 18.'
  },
  {
    topic: 'tempo',
    finding: 'El tiempo bajo tensión total es importante para hipertrofia, pero no hay ventaja significativa en realizar repeticiones extremadamente lentas (>10 segundos). Un tempo de 2-6 segundos por repetición es óptimo.',
    reference: 'Schoenfeld, B. J., et al. (2015). "Effects of different volume-equated resistance training loading strategies on muscular adaptations in well-trained men." Journal of Strength and Conditioning Research, 29(10), 2909-2918.'
  }
]

function findRelevantStudy(topic: string): GymStudy {
  const topicLower = topic.toLowerCase()

  const relevantStudy = gymStudies.find(study =>
    topicLower.includes(study.topic) || study.topic.includes(topicLower)
  )

  if (relevantStudy) return relevantStudy

  return gymStudies[Math.floor(Math.random() * gymStudies.length)]
}

function generateHashtags(platform: string, topic: string): string[] {
  const baseHashtags = [
    '#Fitness',
    '#Gym',
    '#Entrenamiento',
    '#Ciencia',
    '#Musculación'
  ]

  const topicHashtags: { [key: string]: string[] } = {
    hipertrofia: ['#Hipertrofia', '#GananciaMuscular', '#Bodybuilding'],
    proteína: ['#Nutrición', '#Proteína', '#DietaFitness'],
    descanso: ['#Recuperación', '#Descanso', '#Entrenamiento'],
    frecuencia: ['#RutinaGym', '#PlanEntrenamiento', '#FrecuenciaEntrenamiento'],
    cardio: ['#Cardio', '#Aeróbico', '#Resistencia'],
    sueño: ['#Descanso', '#Recuperación', '#Sueño'],
    creatina: ['#Suplementos', '#Creatina', '#Nutrición'],
  }

  const topicLower = topic.toLowerCase()
  let selectedHashtags = [...baseHashtags]

  for (const [key, tags] of Object.entries(topicHashtags)) {
    if (topicLower.includes(key)) {
      selectedHashtags = [...selectedHashtags, ...tags]
      break
    }
  }

  if (platform === 'instagram') {
    selectedHashtags.push('#GymLife', '#FitnessMotivation', '#TrainSmart')
  } else if (platform === 'twitter') {
    selectedHashtags = selectedHashtags.slice(0, 5)
  } else if (platform === 'tiktok') {
    selectedHashtags.push('#FitTok', '#GymTok', '#FitnessEducation')
  }

  return selectedHashtags.slice(0, platform === 'instagram' ? 12 : 8)
}

function generateContent(topic: string, platform: string, study: GymStudy): string {
  const templates = {
    instagram: [
      `🔬 LA CIENCIA DICE:\n\n${study.finding}\n\n💡 ¿Qué significa esto para ti?\n\nEsto te ayudará a optimizar tus resultados en el gym. Aplica esta información basada en evidencia científica y verás la diferencia.\n\n✅ Guarda este post para consultarlo después\n📊 Compártelo con tu compañero de entrenamiento`,
      `⚡ DATO CIENTÍFICO DEL DÍA\n\n¿Sabías que...?\n\n${study.finding}\n\n🎯 Aplícalo en tu entrenamiento y maximiza tus resultados.\n\n💪 La ciencia está de tu lado. Entrena inteligente, no solo duro.`,
      `📚 EVIDENCIA CIENTÍFICA PARA TU PROGRESO\n\n${study.finding}\n\n🔥 Este conocimiento puede cambiar tu forma de entrenar.\n\n👉 Sígueme para más contenido basado en ciencia que te ayudará a alcanzar tus objetivos más rápido.`
    ],
    twitter: [
      `🧵 HILO: Lo que la ciencia dice sobre ${topic}\n\n${study.finding}\n\nSi quieres resultados reales, necesitas entrenar basado en evidencia, no en mitos. 💪🔬`,
      `📊 DATO CIENTÍFICO:\n\n${study.finding}\n\n¿Estás aplicando esto en tu entrenamiento? La diferencia entre resultados mediocres y óptimos está en los detalles. 💡`,
      `⚡ ${study.finding}\n\nEsto es lo que dice la investigación científica. Deja de seguir mitos y empieza a entrenar inteligentemente. 🎯🔬`
    ],
    tiktok: [
      `🚨 LA CIENCIA TE DICE LA VERDAD\n\n${study.finding}\n\n💥 Esto cambia el juego completamente.\n\n✅ Guarda este video\n📤 Compártelo con tu gym bro\n👥 Sígueme para más ciencia fitness`,
      `⚠️ ESTO ES LO QUE DICE LA INVESTIGACIÓN:\n\n${study.finding}\n\n🔥 Si no sabías esto, estás dejando ganancias sobre la mesa.\n\n💡 Entrena basado en ciencia, no en lo que dice el primo del gym.`,
      `📚 CLASE DE CIENCIA FITNESS:\n\n${study.finding}\n\n🎯 Aplica esto y verás resultados más rápido.\n\n✨ Dale like si aprendiste algo nuevo`
    ],
    facebook: [
      `🔬 CIENCIA APLICADA AL GYM 💪\n\n¿Quieres saber qué dice realmente la investigación científica sobre ${topic}?\n\n${study.finding}\n\nEsto no es broscience, es ciencia real que puedes aplicar HOY en tu entrenamiento.\n\n✅ Reacciona si esto te ayudó\n💬 Comenta si tienes dudas\n📤 Comparte para que más personas entrenen inteligentemente`,
      `💡 CONOCIMIENTO BASADO EN EVIDENCIA\n\nLa diferencia entre los que progresan y los que se estancan:\n\n${study.finding}\n\n🎯 Aplicar conocimiento científico en tu rutina es la clave para optimizar resultados.\n\n¿Qué opinas? ¿Ya lo estabas aplicando?`,
      `📊 LO QUE LA CIENCIA NOS ENSEÑA SOBRE EL GYM\n\n${study.finding}\n\n🔥 Este tipo de información es oro puro para cualquiera que quiera resultados reales.\n\nSi te gustó este contenido basado en estudios científicos, sígueme para más. 💪🔬`
    ]
  }

  const platformTemplates = templates[platform as keyof typeof templates] || templates.instagram
  const selectedTemplate = platformTemplates[Math.floor(Math.random() * platformTemplates.length)]

  return selectedTemplate
}

export async function POST(request: NextRequest) {
  try {
    const { topic, platform } = await request.json()

    if (!topic || !platform) {
      return NextResponse.json(
        { error: 'Faltan parámetros requeridos' },
        { status: 400 }
      )
    }

    const study = findRelevantStudy(topic)
    const content = generateContent(topic, platform, study)
    const hashtags = generateHashtags(platform, topic)

    return NextResponse.json({
      platform,
      content,
      hashtags,
      studyReference: study.reference
    })

  } catch (error) {
    console.error('Error generating content:', error)
    return NextResponse.json(
      { error: 'Error al generar contenido' },
      { status: 500 }
    )
  }
}
