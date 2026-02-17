/* ========================================
   STROBURRY IA - JAVASCRIPT
   Complete AI Assistant with Calculator & Formulas
   ======================================== */

// ========================================
// GLOBAL STATE
// ========================================

const STATE = {
    currentLanguage: 'es',
    currentSpecialty: 'general',
    currentMode: 'internet',
    isDarkMode: true,
    isAdminActive: false,
    blockedWords: [],
    learnedData: {},
    unknownQuestions: [], // Nueva: preguntas sin respuesta
    chatHistory: [],
    adminCode: 'Odie260181'
};

// ========================================
// TRANSLATIONS
// ========================================

const TRANSLATIONS = {
    es: {
        general: 'Chat General',
        science: 'Ciencia',
        math: 'Matemáticas',
        technology: 'Tecnología',
        ai: 'IA',
        education: 'Educación',
        travel: 'Viajes',
        news: 'Noticias',
        physics: 'Física',
        biology: 'Biología',
        chemistry: 'Química',
        medicine: 'Medicina',
        astronomy: 'Astronomía',
        weather: 'Clima',
        algebra: 'Álgebra',
        geometry: 'Geometría',
        calculus: 'Cálculo',
        statistics: 'Estadística',
        programming: 'Programación',
        mode: 'Modo',
        language: 'Idioma',
        admin: 'Admin',
        activateAdmin: 'Activar Admin',
        deactivateAdmin: 'Desactivar Admin',
        adminActive: '¡Modo admin activado!',
        teachStroburry: 'Enseñar a Stroburry',
        blockWords: 'Bloquear Palabras',
        memory: 'Memoria',
        darkMode: 'Modo Oscuro',
        clearChat: 'Limpiar Chat',
        downloadChat: 'Descargar Chat',
        ready: 'Listo',
        welcomeTitle: '¡Bienvenido a Stroburry IA!',
        welcomeMessage: 'Tu asistente inteligente con calculadora científica, 100 fórmulas, Wikipedia, clima, noticias, y mucho más.',
        calcFeature: 'Calculadora Científica',
        formulasFeature: '100 Fórmulas',
        wikipediaFeature: 'Wikipedia',
        multiLang: '5 Idiomas',
        inputPlaceholder: 'Escribe tu mensaje...',
        hint1: 'Ej: "clima en París", "chiste", "Bitcoin", "noticias", "foto de gato"',
        loading: 'Procesando...',
        teach: 'Enseñar',
        add: 'Agregar',
        viewBlocked: 'Ver Bloqueadas',
        clearBlocked: 'Limpiar Bloqueadas',
        saveMemory: 'Guardar Memoria',
        clearMemory: 'Limpiar Memoria',
        exportMemory: 'Exportar Memoria',
        importMemory: 'Importar Memoria',
        unknownQuestions: 'Preguntas Sin Respuesta',
        viewUnknown: 'Ver Preguntas',
        clearUnknown: 'Limpiar Lista',
        internet: 'INTERNET (Wikipedia/Weather/Time)',
        offline: 'Offline + Modo Internet',
        adminCode: 'Ingresa código admin...',
        teachQuestion: 'Pregunta (ej: capital de méxico)',
        teachAnswer: 'Respuesta (ej: Ciudad de México)',
        blockWord: 'Agregar palabra bloqueada...'
    },
    en: {
        general: 'General Chat',
        science: 'Science',
        math: 'Mathematics',
        technology: 'Technology',
        ai: 'AI',
        education: 'Education',
        travel: 'Travel',
        news: 'News',
        physics: 'Physics',
        biology: 'Biology',
        chemistry: 'Chemistry',
        medicine: 'Medicine',
        astronomy: 'Astronomy',
        weather: 'Weather',
        algebra: 'Algebra',
        geometry: 'Geometry',
        calculus: 'Calculus',
        statistics: 'Statistics',
        programming: 'Programming',
        mode: 'Mode',
        language: 'Language',
        admin: 'Admin',
        activateAdmin: 'Activate Admin',
        deactivateAdmin: 'Deactivate Admin',
        adminActive: 'Admin mode activated!',
        teachStroburry: 'Teach Stroburry',
        blockWords: 'Block Words',
        memory: 'Memory',
        darkMode: 'Dark Mode',
        clearChat: 'Clear Chat',
        downloadChat: 'Download Chat',
        ready: 'Ready',
        welcomeTitle: 'Welcome to Stroburry IA!',
        welcomeMessage: 'Your intelligent assistant with scientific calculator, 100 formulas, Wikipedia, weather, news, and much more.',
        calcFeature: 'Scientific Calculator',
        formulasFeature: '100 Formulas',
        wikipediaFeature: 'Wikipedia',
        multiLang: '5 Languages',
        inputPlaceholder: 'Type your message...',
        hint1: 'Ex: "weather in Paris", "joke", "Bitcoin", "news", "cat photo"',
        loading: 'Processing...',
        teach: 'Teach',
        add: 'Add',
        viewBlocked: 'View Blocked',
        clearBlocked: 'Clear Blocked',
        saveMemory: 'Save Memory',
        clearMemory: 'Clear Memory',
        exportMemory: 'Export Memory',
        importMemory: 'Import Memory',
        unknownQuestions: 'Unknown Questions',
        viewUnknown: 'View Questions',
        clearUnknown: 'Clear List',
        internet: 'INTERNET (Wikipedia/Weather/Time)',
        offline: 'Offline + Internet Mode',
        adminCode: 'Enter admin code...',
        teachQuestion: 'Question (ex: capital of mexico)',
        teachAnswer: 'Answer (ex: Mexico City)',
        blockWord: 'Add blocked word...'
    },
    fr: {
        general: 'Chat Général',
        science: 'Science',
        math: 'Mathématiques',
        technology: 'Technologie',
        ai: 'IA',
        education: 'Éducation',
        travel: 'Voyage',
        news: 'Actualités',
        physics: 'Physique',
        biology: 'Biologie',
        chemistry: 'Chimie',
        medicine: 'Médecine',
        astronomy: 'Astronomie',
        weather: 'Météo',
        algebra: 'Algèbre',
        geometry: 'Géométrie',
        calculus: 'Calcul',
        statistics: 'Statistiques',
        programming: 'Programmation',
        mode: 'Mode',
        language: 'Langue',
        admin: 'Admin',
        activateAdmin: 'Activer Admin',
        deactivateAdmin: 'Désactiver Admin',
        adminActive: 'Mode admin activé!',
        teachStroburry: 'Enseigner à Stroburry',
        blockWords: 'Bloquer des Mots',
        memory: 'Mémoire',
        darkMode: 'Mode Sombre',
        clearChat: 'Effacer Chat',
        downloadChat: 'Télécharger Chat',
        ready: 'Prêt',
        welcomeTitle: 'Bienvenue à Stroburry IA!',
        welcomeMessage: 'Votre assistant intelligent avec calculatrice scientifique, 100 formules et connexion internet.',
        calcFeature: 'Calculatrice Scientifique',
        formulasFeature: '100 Formules',
        wikipediaFeature: 'Wikipedia',
        multiLang: '5 Langues',
        inputPlaceholder: 'Tapez votre message...',
        hint1: 'Ex: "sqrt(144)", "Qu\'est-ce que E=mc²?", "2x + 5 = 15"',
        loading: 'Traitement...',
        teach: 'Enseigner',
        add: 'Ajouter',
        viewBlocked: 'Voir Bloqués',
        clearBlocked: 'Effacer Bloqués',
        saveMemory: 'Sauvegarder Mémoire',
        clearMemory: 'Effacer Mémoire',
        exportMemory: 'Exporter Mémoire',
        importMemory: 'Importer Mémoire',
        internet: 'INTERNET (Wikipedia/Météo/Heure)',
        offline: 'Offline + Mode Internet',
        adminCode: 'Entrez le code admin...',
        teachQuestion: 'Question (ex: capitale du mexique)',
        teachAnswer: 'Réponse (ex: Mexico)',
        blockWord: 'Ajouter mot bloqué...'
    },
    de: {
        general: 'Allgemeiner Chat',
        science: 'Wissenschaft',
        math: 'Mathematik',
        technology: 'Technologie',
        ai: 'KI',
        education: 'Bildung',
        travel: 'Reisen',
        news: 'Nachrichten',
        physics: 'Physik',
        biology: 'Biologie',
        chemistry: 'Chemie',
        medicine: 'Medizin',
        astronomy: 'Astronomie',
        weather: 'Wetter',
        algebra: 'Algebra',
        geometry: 'Geometrie',
        calculus: 'Kalkül',
        statistics: 'Statistik',
        programming: 'Programmierung',
        mode: 'Modus',
        language: 'Sprache',
        admin: 'Admin',
        activateAdmin: 'Admin Aktivieren',
        deactivateAdmin: 'Admin Deaktivieren',
        adminActive: 'Admin-Modus aktiviert!',
        teachStroburry: 'Stroburry Beibringen',
        blockWords: 'Wörter Blockieren',
        memory: 'Speicher',
        darkMode: 'Dunkler Modus',
        clearChat: 'Chat Löschen',
        downloadChat: 'Chat Herunterladen',
        ready: 'Bereit',
        welcomeTitle: 'Willkommen bei Stroburry IA!',
        welcomeMessage: 'Ihr intelligenter Assistent mit wissenschaftlichem Taschenrechner, 100 Formeln und Internetverbindung.',
        calcFeature: 'Wissenschaftlicher Rechner',
        formulasFeature: '100 Formeln',
        wikipediaFeature: 'Wikipedia',
        multiLang: '5 Sprachen',
        inputPlaceholder: 'Nachricht eingeben...',
        hint1: 'z.B.: "sqrt(144)", "Was ist E=mc²?", "2x + 5 = 15"',
        loading: 'Verarbeitung...',
        teach: 'Lehren',
        add: 'Hinzufügen',
        viewBlocked: 'Blockierte Anzeigen',
        clearBlocked: 'Blockierte Löschen',
        saveMemory: 'Speicher Sichern',
        clearMemory: 'Speicher Löschen',
        exportMemory: 'Speicher Exportieren',
        importMemory: 'Speicher Importieren',
        internet: 'INTERNET (Wikipedia/Wetter/Zeit)',
        offline: 'Offline + Internet-Modus',
        adminCode: 'Admin-Code eingeben...',
        teachQuestion: 'Frage (z.B.: Hauptstadt von Mexiko)',
        teachAnswer: 'Antwort (z.B.: Mexiko-Stadt)',
        blockWord: 'Blockiertes Wort hinzufügen...'
    },
    ko: {
        general: '일반 채팅',
        science: '과학',
        math: '수학',
        technology: '기술',
        ai: 'AI',
        education: '교육',
        travel: '여행',
        news: '뉴스',
        physics: '물리학',
        biology: '생물학',
        chemistry: '화학',
        medicine: '의학',
        astronomy: '천문학',
        weather: '날씨',
        algebra: '대수학',
        geometry: '기하학',
        calculus: '미적분',
        statistics: '통계',
        programming: '프로그래밍',
        mode: '모드',
        language: '언어',
        admin: '관리자',
        activateAdmin: '관리자 활성화',
        deactivateAdmin: '관리자 비활성화',
        adminActive: '관리자 모드 활성화!',
        teachStroburry: 'Stroburry 가르치기',
        blockWords: '단어 차단',
        memory: '메모리',
        darkMode: '다크 모드',
        clearChat: '채팅 지우기',
        downloadChat: '채팅 다운로드',
        ready: '준비됨',
        welcomeTitle: 'Stroburry IA에 오신 것을 환영합니다!',
        welcomeMessage: '과학 계산기, 100개의 공식, 인터넷 연결을 갖춘 지능형 어시스턴트입니다.',
        calcFeature: '과학 계산기',
        formulasFeature: '100개 공식',
        wikipediaFeature: 'Wikipedia',
        multiLang: '5개 언어',
        inputPlaceholder: '메시지를 입력하세요...',
        hint1: '예: "sqrt(144)", "E=mc²이란?", "2x + 5 = 15"',
        loading: '처리 중...',
        teach: '가르치기',
        add: '추가',
        viewBlocked: '차단된 보기',
        clearBlocked: '차단 지우기',
        saveMemory: '메모리 저장',
        clearMemory: '메모리 지우기',
        exportMemory: '메모리 내보내기',
        importMemory: '메모리 가져오기',
        internet: '인터넷 (Wikipedia/날씨/시간)',
        offline: '오프라인 + 인터넷 모드',
        adminCode: '관리자 코드 입력...',
        teachQuestion: '질문 (예: 멕시코 수도)',
        teachAnswer: '답변 (예: 멕시코시티)',
        blockWord: '차단 단어 추가...'
    }
};

// ========================================
// 100 FORMULAS DATABASE
// ========================================

const FORMULAS = {
    // Physics Formulas (50)
    physics: [
        { name: 'Energía Cinética', formula: 'E = (1/2)mv²', description: 'Energía de un objeto en movimiento', category: 'Mecánica' },
        { name: 'Energía Potencial', formula: 'E = mgh', description: 'Energía debido a la posición', category: 'Mecánica' },
        { name: 'Segunda Ley de Newton', formula: 'F = ma', description: 'Fuerza = masa × aceleración', category: 'Mecánica' },
        { name: 'Trabajo', formula: 'W = Fd', description: 'Trabajo = fuerza × distancia', category: 'Mecánica' },
        { name: 'Potencia', formula: 'P = W/t', description: 'Potencia = trabajo / tiempo', category: 'Mecánica' },
        { name: 'Momento', formula: 'p = mv', description: 'Momento = masa × velocidad', category: 'Mecánica' },
        { name: 'Ley de Gravitación Universal', formula: 'F = G(m₁m₂)/r²', description: 'Fuerza gravitacional entre dos masas', category: 'Mecánica' },
        { name: 'Velocidad', formula: 'v = d/t', description: 'Velocidad = distancia / tiempo', category: 'Cinemática' },
        { name: 'Aceleración', formula: 'a = Δv/Δt', description: 'Cambio de velocidad en el tiempo', category: 'Cinemática' },
        { name: 'Ecuación de Movimiento', formula: 'd = v₀t + (1/2)at²', description: 'Distancia con aceleración constante', category: 'Cinemática' },
        { name: 'Ecuación de Velocidad Final', formula: 'v = v₀ + at', description: 'Velocidad final con aceleración', category: 'Cinemática' },
        { name: 'Ecuación de Velocidad-Distancia', formula: 'v² = v₀² + 2ad', description: 'Relación velocidad-distancia', category: 'Cinemática' },
        { name: 'Densidad', formula: 'ρ = m/V', description: 'Densidad = masa / volumen', category: 'Mecánica' },
        { name: 'Presión', formula: 'P = F/A', description: 'Presión = fuerza / área', category: 'Fluidos' },
        { name: 'Ley de Hooke', formula: 'F = -kx', description: 'Fuerza de un resorte', category: 'Mecánica' },
        { name: 'Impulso', formula: 'J = FΔt', description: 'Impulso = fuerza × tiempo', category: 'Mecánica' },
        { name: 'Energía de Einstein', formula: 'E = mc²', description: 'Equivalencia masa-energía', category: 'Relatividad' },
        { name: 'Ley de Coulomb', formula: 'F = k(q₁q₂)/r²', description: 'Fuerza electrostática', category: 'Electromagnetismo' },
        { name: 'Ley de Ohm', formula: 'V = IR', description: 'Voltaje = corriente × resistencia', category: 'Electricidad' },
        { name: 'Potencia Eléctrica', formula: 'P = VI', description: 'Potencia = voltaje × corriente', category: 'Electricidad' },
        { name: 'Energía Eléctrica', formula: 'E = Pt', description: 'Energía = potencia × tiempo', category: 'Electricidad' },
        { name: 'Resistencias en Serie', formula: 'R_total = R₁ + R₂ + R₃...', description: 'Resistencia total en serie', category: 'Electricidad' },
        { name: 'Resistencias en Paralelo', formula: '1/R_total = 1/R₁ + 1/R₂ + 1/R₃...', description: 'Resistencia total en paralelo', category: 'Electricidad' },
        { name: 'Campo Eléctrico', formula: 'E = F/q', description: 'Campo eléctrico = fuerza / carga', category: 'Electromagnetismo' },
        { name: 'Capacitancia', formula: 'C = Q/V', description: 'Capacitancia = carga / voltaje', category: 'Electricidad' },
        { name: 'Energía en Capacitor', formula: 'E = (1/2)CV²', description: 'Energía almacenada en capacitor', category: 'Electricidad' },
        { name: 'Frecuencia', formula: 'f = 1/T', description: 'Frecuencia = 1 / período', category: 'Ondas' },
        { name: 'Velocidad de Onda', formula: 'v = fλ', description: 'Velocidad = frecuencia × longitud de onda', category: 'Ondas' },
        { name: 'Ley de Snell', formula: 'n₁sin(θ₁) = n₂sin(θ₂)', description: 'Refracción de la luz', category: 'Óptica' },
        { name: 'Ley de Lentes Delgadas', formula: '1/f = 1/d_o + 1/d_i', description: 'Relación focal en lentes', category: 'Óptica' },
        { name: 'Magnitud Aumento', formula: 'm = -d_i/d_o', description: 'Aumento en lentes', category: 'Óptica' },
        { name: 'Energía de Fotón', formula: 'E = hf', description: 'Energía = constante Planck × frecuencia', category: 'Cuántica' },
        { name: 'Efecto Fotoeléctrico', formula: 'E_k = hf - φ', description: 'Energía cinética de electrones', category: 'Cuántica' },
        { name: 'Longitud de Onda de De Broglie', formula: 'λ = h/p', description: 'Dualidad onda-partícula', category: 'Cuántica' },
        { name: 'Primera Ley Termodinámica', formula: 'ΔU = Q - W', description: 'Conservación de energía', category: 'Termodinámica' },
        { name: 'Calor Específico', formula: 'Q = mcΔT', description: 'Calor = masa × calor específico × cambio temp', category: 'Termodinámica' },
        { name: 'Dilatación Lineal', formula: 'ΔL = αL₀ΔT', description: 'Cambio de longitud por temperatura', category: 'Termodinámica' },
        { name: 'Ley de Gases Ideales', formula: 'PV = nRT', description: 'Presión × volumen = moles × R × temperatura', category: 'Termodinámica' },
        { name: 'Ecuación de Bernoulli', formula: 'P + (1/2)ρv² + ρgh = constante', description: 'Conservación energía en fluidos', category: 'Fluidos' },
        { name: 'Ecuación de Continuidad', formula: 'A₁v₁ = A₂v₂', description: 'Flujo en tubo', category: 'Fluidos' },
        { name: 'Fuerza de Empuje', formula: 'F_e = ρVg', description: 'Principio de Arquímedes', category: 'Fluidos' },
        { name: 'Tensión Superficial', formula: 'γ = F/L', description: 'Tensión = fuerza / longitud', category: 'Fluidos' },
        { name: 'Ley de Stefan-Boltzmann', formula: 'P = σAT⁴', description: 'Radiación de cuerpo negro', category: 'Termodinámica' },
        { name: 'Ley de Wien', formula: 'λ_max = b/T', description: 'Longitud de onda máxima', category: 'Termodinámica' },
        { name: 'Período de Péndulo', formula: 'T = 2π√(L/g)', description: 'Período de oscilación', category: 'Oscilaciones' },
        { name: 'Frecuencia Angular', formula: 'ω = 2πf', description: 'Velocidad angular', category: 'Oscilaciones' },
        { name: 'Fuerza Centrípeta', formula: 'F_c = mv²/r', description: 'Fuerza hacia el centro', category: 'Movimiento Circular' },
        { name: 'Aceleración Centrípeta', formula: 'a_c = v²/r', description: 'Aceleración circular', category: 'Movimiento Circular' },
        { name: 'Velocidad Angular', formula: 'ω = v/r', description: 'Velocidad angular = velocidad / radio', category: 'Movimiento Circular' },
        { name: 'Momento de Inercia', formula: 'I = mr²', description: 'Resistencia a rotación', category: 'Rotación' }
    ],
    
    // Chemistry Formulas (50)
    chemistry: [
        { name: 'Masa Molar', formula: 'M = m/n', description: 'Masa molar = masa / moles', category: 'Estequiometría' },
        { name: 'Número de Moles', formula: 'n = m/M', description: 'Moles = masa / masa molar', category: 'Estequiometría' },
        { name: 'Número de Avogadro', formula: 'N = n × N_A', description: 'N_A = 6.022×10²³', category: 'Estequiometría' },
        { name: 'Concentración Molar', formula: 'M = n/V', description: 'Molaridad = moles / litros', category: 'Soluciones' },
        { name: 'Dilución', formula: 'M₁V₁ = M₂V₂', description: 'Relación de dilución', category: 'Soluciones' },
        { name: 'Porcentaje Masa', formula: '%m = (m_soluto/m_solución) × 100', description: 'Concentración en %', category: 'Soluciones' },
        { name: 'Fracción Molar', formula: 'X = n_componente/n_total', description: 'Proporción molar', category: 'Soluciones' },
        { name: 'Densidad', formula: 'd = m/V', description: 'Densidad = masa / volumen', category: 'Propiedades' },
        { name: 'Ley de Gases Ideales', formula: 'PV = nRT', description: 'Ecuación de estado', category: 'Gases' },
        { name: 'Ley de Boyle', formula: 'P₁V₁ = P₂V₂', description: 'A temperatura constante', category: 'Gases' },
        { name: 'Ley de Charles', formula: 'V₁/T₁ = V₂/T₂', description: 'A presión constante', category: 'Gases' },
        { name: 'Ley de Gay-Lussac', formula: 'P₁/T₁ = P₂/T₂', description: 'A volumen constante', category: 'Gases' },
        { name: 'Ley Combinada Gases', formula: '(P₁V₁)/T₁ = (P₂V₂)/T₂', description: 'Combinación de leyes', category: 'Gases' },
        { name: 'Presión Parcial', formula: 'P_i = X_i × P_total', description: 'Ley de Dalton', category: 'Gases' },
        { name: 'Densidad de Gas', formula: 'd = (PM)/(RT)', description: 'Densidad en condiciones variables', category: 'Gases' },
        { name: 'Velocidad Cuadrática Media', formula: 'v_rms = √(3RT/M)', description: 'Velocidad promedio moléculas', category: 'Gases' },
        { name: 'Energía de Ionización', formula: 'E = 13.6(Z²/n²) eV', description: 'Energía para remover electrón', category: 'Átomica' },
        { name: 'Ecuación de Planck', formula: 'E = hf', description: 'Energía de fotón', category: 'Cuántica' },
        { name: 'Ecuación de Einstein', formula: 'E = hf - φ', description: 'Efecto fotoeléctrico', category: 'Cuántica' },
        { name: 'Longitud de Onda', formula: 'λ = c/f', description: 'Relación onda-frecuencia', category: 'Espectroscopia' },
        { name: 'Energía de Enlace', formula: 'ΔH = Σ(enlaces rotos) - Σ(enlaces formados)', description: 'Cambio entálpico', category: 'Termoquímica' },
        { name: 'Ecuación de Arrhenius', formula: 'k = Ae^(-E_a/RT)', description: 'Constante de velocidad', category: 'Cinética' },
        { name: 'Velocidad de Reacción', formula: 'v = k[A]^m[B]^n', description: 'Ley de velocidad', category: 'Cinética' },
        { name: 'Vida Media', formula: 't_{1/2} = 0.693/k', description: 'Reacción de primer orden', category: 'Cinética' },
        { name: 'Constante de Equilibrio', formula: 'K_c = [productos]/[reactivos]', description: 'Equilibrio químico', category: 'Equilibrio' },
        { name: 'Cociente de Reacción', formula: 'Q = [productos]/[reactivos]', description: 'Estado actual', category: 'Equilibrio' },
        { name: 'Principio de Le Chatelier', formula: 'K_p = K_c(RT)^Δn', description: 'Relación K_p y K_c', category: 'Equilibrio' },
        { name: 'pH', formula: 'pH = -log[H⁺]', description: 'Acidez', category: 'Ácido-Base' },
        { name: 'pOH', formula: 'pOH = -log[OH⁻]', description: 'Basicidad', category: 'Ácido-Base' },
        { name: 'Relación pH-pOH', formula: 'pH + pOH = 14', description: 'A 25°C', category: 'Ácido-Base' },
        { name: 'Constante de Ionización', formula: 'K_a = [H⁺][A⁻]/[HA]', description: 'Ácido débil', category: 'Ácido-Base' },
        { name: 'pK_a', formula: 'pK_a = -log(K_a)', description: 'Fuerza ácida', category: 'Ácido-Base' },
        { name: 'Ecuación Henderson-Hasselbalch', formula: 'pH = pK_a + log([A⁻]/[HA])', description: 'Buffer', category: 'Ácido-Base' },
        { name: 'Producto Iónico Agua', formula: 'K_w = [H⁺][OH⁻] = 1×10⁻¹⁴', description: 'A 25°C', category: 'Ácido-Base' },
        { name: 'Entalpía de Reacción', formula: 'ΔH = H_productos - H_reactivos', description: 'Cambio entálpico', category: 'Termoquímica' },
        { name: 'Entropía de Reacción', formula: 'ΔS = S_productos - S_reactivos', description: 'Cambio entrópico', category: 'Termoquímica' },
        { name: 'Energía Libre Gibbs', formula: 'ΔG = ΔH - TΔS', description: 'Espontaneidad', category: 'Termoquímica' },
        { name: 'Relación ΔG-K', formula: 'ΔG° = -RT ln(K)', description: 'Energía libre estándar', category: 'Termoquímica' },
        { name: 'Ecuación de Nernst', formula: 'E = E° - (RT/nF)ln(Q)', description: 'Potencial celda', category: 'Electroquímica' },
        { name: 'Ley de Faraday', formula: 'm = (QM)/(nF)', description: 'Masa depositada', category: 'Electroquímica' },
        { name: 'Carga Eléctrica', formula: 'Q = It', description: 'Coulombios', category: 'Electroquímica' },
        { name: 'Conductividad', formula: 'κ = 1/R', description: 'Inversa resistencia', category: 'Electroquímica' },
        { name: 'Presión Osmótica', formula: 'π = MRT', description: 'Propiedades coligativas', category: 'Soluciones' },
        { name: 'Elevación Ebulloscópica', formula: 'ΔT_e = K_e × m', description: 'Aumento punto ebullición', category: 'Soluciones' },
        { name: 'Descenso Crioscópico', formula: 'ΔT_f = K_f × m', description: 'Disminución punto fusión', category: 'Soluciones' },
        { name: 'Ley de Raoult', formula: 'P_solución = X_solvente × P°_solvente', description: 'Presión vapor', category: 'Soluciones' },
        { name: 'Molalidad', formula: 'm = n_soluto/kg_solvente', description: 'Concentración molal', category: 'Soluciones' },
        { name: 'Normalidad', formula: 'N = (n × M)', description: 'Equivalentes por litro', category: 'Soluciones' },
        { name: 'ppm', formula: 'ppm = (mg_soluto/L_solución)', description: 'Partes por millón', category: 'Soluciones' },
        { name: 'Rendimiento', formula: '%R = (real/teórico) × 100', description: 'Porcentaje rendimiento', category: 'Estequiometría' }
    ]
};

// ========================================
// CALCULATOR FUNCTIONS
// ========================================

class ScientificCalculator {
    static degreesToRadians(degrees) {
        return degrees * (Math.PI / 180);
    }

    static evaluate(expression) {
        try {
            let original = expression;
            let normalized = expression.toLowerCase();
            
            // Replace π and pi with actual value
            normalized = normalized.replace(/π/g, Math.PI.toString());
            normalized = normalized.replace(/\bpi\b/g, Math.PI.toString());
            
            // Replace e constant
            normalized = normalized.replace(/\be\b(?!\w)/g, Math.E.toString());
            
            // Handle variable assignments like "x = 1+1" or "y = 5"
            const assignmentMatch = normalized.match(/^([a-z])\s*=\s*(.+)$/);
            if (assignmentMatch) {
                const variable = assignmentMatch[1];
                const valueExpr = assignmentMatch[2];
                try {
                    // Evaluate the right side recursively
                    const evalResult = ScientificCalculator.evaluate(valueExpr);
                    return {
                        type: 'assignment',
                        variable: variable,
                        value: evalResult.result,
                        expression: `${variable} = ${valueExpr}`,
                        result: evalResult.result
                    };
                } catch (error) {
                    throw new Error(`No se pudo evaluar: ${valueExpr}`);
                }
            }

            // Natural language processing for calculations
            // Suma/addition
            const sumaMatch = normalized.match(/(?:cuanto es |cual es |calcula )?(?:la )?suma (?:de )?(\d+\.?\d*)\s*(?:y|mas|\+)\s*(\d+\.?\d*)/);
            if (sumaMatch) {
                const [, a, b] = sumaMatch;
                const result = parseFloat(a) + parseFloat(b);
                return { result, type: 'calculation', expression: `${a} + ${b}` };
            }

            // Resta/subtraction
            const restaMatch = normalized.match(/(?:cuanto es |cual es |calcula )?(?:la )?resta (?:de )?(\d+\.?\d*)\s*(?:y|menos|\-)\s*(\d+\.?\d*)/);
            if (restaMatch) {
                const [, a, b] = restaMatch;
                const result = parseFloat(a) - parseFloat(b);
                return { result, type: 'calculation', expression: `${a} - ${b}` };
            }

            // Multiplicación/multiplication
            const multMatch = normalized.match(/(?:cuanto es |cual es |calcula )?(?:la )?(?:multiplicaci[oó]n (?:de )?)?(\d+\.?\d*)\s*(?:por|x|×|\*|multiplicado por)\s*(\d+\.?\d*)/);
            if (multMatch) {
                const [, a, b] = multMatch;
                const result = parseFloat(a) * parseFloat(b);
                return { result, type: 'calculation', expression: `${a} × ${b}` };
            }

            // División/division
            const divMatch = normalized.match(/(?:cuanto es |cual es |calcula )?(?:la )?divisi[oó]n (?:de )?(\d+\.?\d*)\s*(?:entre|dividido por|\/)\s*(\d+\.?\d*)/);
            if (divMatch) {
                const [, a, b] = divMatch;
                const result = parseFloat(a) / parseFloat(b);
                return { result, type: 'calculation', expression: `${a} ÷ ${b}` };
            }

            // Raíz cuadrada (natural language)
            const raizMatch = normalized.match(/(?:cual es |cuanto es )?(?:la )?ra[ií]z (?:cuadrada )?(?:de )?(\d+\.?\d*)/);
            if (raizMatch) {
                const num = parseFloat(raizMatch[1]);
                const result = Math.sqrt(num);
                return { result, type: 'calculation', expression: `√${num}` };
            }

            // Seno en grados (natural language)
            const senoMatch = normalized.match(/(?:cual es |cuanto es )?(?:el )?seno (?:de )?(\d+\.?\d*)/);
            if (senoMatch) {
                const degrees = parseFloat(senoMatch[1]);
                const result = Math.sin(this.degreesToRadians(degrees));
                return { result, type: 'trigonometry', expression: `sen(${degrees}°)` };
            }

            // Coseno en grados (natural language)
            const cosenoMatch = normalized.match(/(?:cual es |cuanto es )?(?:el )?coseno (?:de )?(\d+\.?\d*)/);
            if (cosenoMatch) {
                const degrees = parseFloat(cosenoMatch[1]);
                const result = Math.cos(this.degreesToRadians(degrees));
                return { result, type: 'trigonometry', expression: `cos(${degrees}°)` };
            }

            // Tangente en grados (natural language)
            const tangenteMatch = normalized.match(/(?:cual es |cuanto es )?(?:la )?tangente (?:de )?(\d+\.?\d*)/);
            if (tangenteMatch) {
                const degrees = parseFloat(tangenteMatch[1]);
                const result = Math.tan(this.degreesToRadians(degrees));
                return { result, type: 'trigonometry', expression: `tan(${degrees}°)` };
            }

            // Potencia (natural language)
            const potenciaMatch = normalized.match(/(?:cuanto es )?(\d+\.?\d*)\s*(?:elevado a|a la potencia de|a la)\s*(\d+\.?\d*)/);
            if (potenciaMatch) {
                const [, base, exp] = potenciaMatch;
                const result = Math.pow(parseFloat(base), parseFloat(exp));
                return { result, type: 'calculation', expression: `${base}^${exp}` };
            }

            // Normalize mathematical expression
            normalized = normalized
                // Handle "x = expression" format (assignment) - IMPROVED
                .replace(/^([xyz])\s*=\s*(.+)$/i, (match, variable, expr) => {
                    // Evaluate the right side first
                    try {
                        let rightSide = expr
                            .replace(/\bpi\b/g, 'Math.PI')
                            .replace(/π/g, 'Math.PI')
                            .replace(/\s*x\s*/g, '*'); // Handle multiplication
                        const value = eval(rightSide);
                        // Return a special marker that we'll detect later
                        return `__ASSIGN__${variable}__${value}`;
                    } catch {
                        return match;
                    }
                })
                // Pi variations
                .replace(/\bpi\b/g, 'Math.PI')
                .replace(/π/g, 'Math.PI')
                // Implicit multiplication with variables: 2x → 2*x, 3y → 3*y
                .replace(/(\d+\.?\d*)([xyz])/g, '$1*$2')
                // Multiplication signs: x * y, 2 * 3
                .replace(/\s*x\s*/g, '*')  // "2 x 3" → "2 * 3"
                // Implicit multiplication: 2pi → 2*pi
                .replace(/(\d+\.?\d*)(Math\.PI)/g, '$1*$2')
                // Standard operators
                .replace(/×/g, '*')
                .replace(/÷/g, '/')
                .replace(/√/g, 'sqrt')
                .replace(/raiz\s+de\s+(\d+\.?\d*)/g, 'Math.sqrt($1)')
                .replace(/sqrt\(([^)]+)\)/g, 'Math.sqrt($1)')
                .replace(/sqrt\s+(\d+\.?\d*)/g, 'Math.sqrt($1)')
                .replace(/\^/g, '**')
                // Trigonometry in DEGREES
                .replace(/sen\((\d+\.?\d*)\)/g, (match, deg) => `Math.sin(${parseFloat(deg) * Math.PI / 180})`)
                .replace(/cos\((\d+\.?\d*)\)/g, (match, deg) => `Math.cos(${parseFloat(deg) * Math.PI / 180})`)
                .replace(/tan\((\d+\.?\d*)\)/g, (match, deg) => `Math.tan(${parseFloat(deg) * Math.PI / 180})`)
                .replace(/sin\((\d+\.?\d*)\)/g, (match, deg) => `Math.sin(${parseFloat(deg) * Math.PI / 180})`)
                .replace(/log/g, 'Math.log10')
                .replace(/ln/g, 'Math.log')
                .replace(/abs/g, 'Math.abs')
                .replace(/ceil/g, 'Math.ceil')
                .replace(/floor/g, 'Math.floor')
                .replace(/round/g, 'Math.round')
                .replace(/exp/g, 'Math.exp')
                .replace(/\be\b(?![a-z])/g, 'Math.E');

            console.log('📐 Calculator normalized:', normalized);
            
            // Check if it's a variable assignment
            const assignMatch = normalized.match(/^__ASSIGN__([xyz])__(.+)$/);
            if (assignMatch) {
                const variable = assignMatch[1];
                const value = parseFloat(assignMatch[2]);
                return { 
                    result: value, 
                    type: 'assignment', 
                    variable: variable,
                    expression: `${variable} = ${value}`
                };
            }

            // Solve simple algebra (x and y) - improved patterns
            // Pattern: 2x + 3 = 7, 5x - 2 = 13, x + 5 = 10, 3y + 2 = 11
            const algebraXMatch = normalized.match(/(\d*\.?\d*)\*?x\s*([+\-])\s*(\d+\.?\d*)\s*=\s*(\d+\.?\d*)/);
            const algebraYMatch = normalized.match(/(\d*\.?\d*)\*?y\s*([+\-])\s*(\d+\.?\d*)\s*=\s*(\d+\.?\d*)/);
            
            if (algebraXMatch || algebraYMatch) {
                const match = algebraXMatch || algebraYMatch;
                const variable = algebraXMatch ? 'x' : 'y';
                const [, a, op, b, result] = match;
                const coef = parseFloat(a || 1);
                const constant = parseFloat(b);
                const target = parseFloat(result);
                
                let solution;
                if (op === '+') {
                    solution = (target - constant) / coef;
                } else {
                    solution = (target + constant) / coef;
                }
                return { result: solution, type: 'algebra', equation: original, variable };
            }
            
            // Simple algebra: just "x = 5" or "2x = 10" or "3y = 15"
            const simpleAlgebraX = normalized.match(/(\d*\.?\d*)\*?x\s*=\s*(\d+\.?\d*)/);
            const simpleAlgebraY = normalized.match(/(\d*\.?\d*)\*?y\s*=\s*(\d+\.?\d*)/);
            
            if (simpleAlgebraX || simpleAlgebraY) {
                const match = simpleAlgebraX || simpleAlgebraY;
                const variable = simpleAlgebraX ? 'x' : 'y';
                const [, a, result] = match;
                const coef = parseFloat(a || 1);
                const target = parseFloat(result);
                const solution = target / coef;
                return { result: solution, type: 'algebra', equation: original, variable };
            }

            // Evaluate mathematical expression
            const result = eval(normalized);
            return { result, type: 'calculation', expression: original };
            
        } catch (error) {
            throw new Error('Error en el cálculo: ' + error.message);
        }
    }

    static factorial(n) {
        if (n === 0 || n === 1) return 1;
        return n * this.factorial(n - 1);
    }
}

// ========================================
// AI RESPONSE SYSTEM
// ========================================

class AISystem {
    constructor() {
        this.responses = {
            // Multilingual greetings
            greetings: {
                es: ['¡Hola! Soy Stroburry IA. ¿En qué puedo ayudarte hoy? 🍓', '¡Hola! ¿Cómo estás? Estoy aquí para lo que necesites.', '¡Saludos! ¿Qué puedo hacer por ti hoy?', '¡Hola! Un placer ayudarte. ¿Qué necesitas?'],
                en: ['Hello! I\'m Stroburry IA. How can I help you today? 🍓', 'Hi there! How are you? I\'m here to assist you.', 'Greetings! What can I do for you today?', 'Hello! Nice to help you. What do you need?'],
                fr: ['Bonjour! Je suis Stroburry IA. Comment puis-je vous aider aujourd\'hui? 🍓', 'Salut! Comment allez-vous? Je suis là pour vous aider.', 'Bonjour! Que puis-je faire pour vous aujourd\'hui?', 'Salut! Ravi de vous aider. De quoi avez-vous besoin?'],
                de: ['Hallo! Ich bin Stroburry IA. Wie kann ich Ihnen heute helfen? 🍓', 'Hallo! Wie geht es Ihnen? Ich bin hier um zu helfen.', 'Grüße! Was kann ich heute für Sie tun?', 'Hallo! Schön, Ihnen zu helfen. Was brauchen Sie?'],
                ko: ['안녕하세요! 저는 Stroburry IA입니다. 오늘 무엇을 도와드릴까요? 🍓', '안녕! 어떻게 지내세요? 도와드리겠습니다.', '반갑습니다! 오늘 무엇을 도와드릴까요?', '안녕하세요! 도와드리게 되어 기쁩니다. 무엇이 필요하세요?']
            },
            thanks: {
                es: ['¡De nada! ¿Hay algo más en lo que pueda ayudarte? 😊', '¡Con mucho gusto! ¿Necesitas algo más?', '¡Para eso estoy aquí! ¿Algo más?', '¡Un placer ayudarte! ¿Necesitas algo más?'],
                en: ['You\'re welcome! Is there anything else I can help you with? 😊', 'My pleasure! Do you need anything else?', 'That\'s what I\'m here for! Anything else?', 'Happy to help! Need anything else?'],
                fr: ['De rien! Y a-t-il autre chose que je puisse faire pour vous? 😊', 'Avec plaisir! Avez-vous besoin d\'autre chose?', 'C\'est pour ça que je suis là! Autre chose?', 'Ravi de vous aider! Besoin d\'autre chose?'],
                de: ['Gern geschehen! Kann ich Ihnen noch mit etwas helfen? 😊', 'Mit Vergnügen! Brauchen Sie noch etwas?', 'Dafür bin ich da! Noch etwas?', 'Gerne geholfen! Brauchen Sie noch etwas?'],
                ko: ['천만에요! 다른 도움이 필요하세요? 😊', '기쁘게 도와드렸습니다! 더 필요한 것이 있나요?', '제가 여기 있는 이유입니다! 다른 것?', '도와드려서 기쁩니다! 더 필요한가요?']
            },
            farewell: {
                es: ['¡Hasta luego! Que tengas un excelente día. 👋', '¡Adiós! Vuelve cuando necesites ayuda. 😊', '¡Nos vemos! Cuídate mucho.', '¡Chao! Siempre estaré aquí para ayudarte.'],
                en: ['Goodbye! Have a great day. 👋', 'See you! Come back whenever you need help. 😊', 'Take care! See you soon.', 'Bye! I\'ll always be here to help.'],
                fr: ['Au revoir! Passez une excellente journée. 👋', 'À bientôt! Revenez quand vous aurez besoin d\'aide. 😊', 'Prenez soin de vous! À bientôt.', 'Salut! Je serai toujours là pour vous aider.'],
                de: ['Auf Wiedersehen! Haben Sie einen schönen Tag. 👋', 'Bis bald! Kommen Sie zurück wenn Sie Hilfe brauchen. 😊', 'Passen Sie auf sich auf! Bis bald.', 'Tschüss! Ich bin immer hier um zu helfen.'],
                ko: ['안녕히 가세요! 좋은 하루 보내세요. 👋', '또 봐요! 도움이 필요할 때 다시 오세요. 😊', '조심하세요! 곧 봐요.', '안녕! 항상 도와드리겠습니다.']
            },
            unknown: ['Interesante pregunta. Déjame buscar eso para ti.', 'No estoy completamente seguro, pero voy a buscar información.', 'Esa es una buena pregunta.']
        };
    }

    async generateResponse(message, specialty, mode) {
        // Detect language from message to respond in the same language
        const detectedLang = this.detectLanguageFromMessage(message);
        
        // Check for blocked words
        const hasBlockedWord = STATE.blockedWords.some(word => 
            message.toLowerCase().includes(word.toLowerCase())
        );
        
        if (hasBlockedWord) {
            const msgs = {
                es: 'Lo siento, tu mensaje contiene una palabra bloqueada.',
                en: 'Sorry, your message contains a blocked word.',
                fr: 'Désolé, votre message contient un mot bloqué.',
                de: 'Entschuldigung, Ihre Nachricht enthält ein blockiertes Wort.',
                ko: '죄송합니다. 메시지에 차단된 단어가 포함되어 있습니다.'
            };
            return msgs[detectedLang] || msgs.es;
        }

        // Check learned data first (with flexible matching)
        const learned = this.checkLearnedData(message);
        if (learned) {
            return learned;
        }

        // Try to calculate
        if (this.isCalculation(message)) {
            try {
                const calc = ScientificCalculator.evaluate(message);
                if (calc.type === 'algebra') {
                    const variable = calc.variable || 'x';
                    return `Resolviendo: ${calc.equation}\n\nResultado: ${variable} = ${calc.result}`;
                } else if (message.toLowerCase().match(/^[xyz]\s*=/)) {
                    // Variable assignment like "x = 1+1"
                    const varMatch = message.match(/^([xyz])\s*=/i);
                    if (varMatch) {
                        return `Asignación: ${varMatch[1]} = ${calc.result}`;
                    }
                } else if (/\bpi\b|π/.test(message.toLowerCase())) {
                    // If asking about pi
                    return `Cálculo: ${calc.expression || message}\n\nResultado: ${calc.result}\n\n💡 π (pi) ≈ 3.14159265359`;
                } else {
                    return `Cálculo: ${calc.expression || message}\n\nResultado: ${calc.result}`;
                }
            } catch (error) {
                console.error('Calculation error:', error);
                return 'Error en el cálculo. Verifica la sintaxis.\n\n💡 Ejemplos: "2+2", "seno de 30", "2x+5=15", "pi", "x=1+1"';
            }
        }

        // Check for formula request
        const formulaResponse = this.findFormula(message);
        if (formulaResponse) {
            return formulaResponse;
        }

        // Try to get contextual response
        const response = await this.generateContextualResponse(message, specialty, mode, detectedLang);
        
        // Check if response indicates unknown knowledge
        const isGenericResponse = this.isGenericResponse(response);
        
        console.log('===== DEBUG SAVE QUESTION =====');
        console.log('Message:', message);
        console.log('Response:', response.substring(0, 150));
        console.log('Is Generic?', isGenericResponse);
        
        // Save unknown questions when response is generic
        // Exclude only very obvious non-questions
        const isGreeting = /^(hola|hello|hi|hey|bonjour|salut|hallo|guten|안녕)\s*$/i.test(message.trim());
        const isThanks = /^(gracias|thanks|thank you|merci|danke|감사)\s*$/i.test(message.trim());
        const isFarewell = /^(adiós|adios|goodbye|bye|au revoir|chao|잘)\s*$/i.test(message.trim());
        
        console.log('Filters:', { isGreeting, isThanks, isFarewell });
        
        if (isGenericResponse && !isGreeting && !isThanks && !isFarewell) {
            console.log('✅✅✅ SAVING QUESTION:', message);
            this.saveUnknownQuestion(message);
            console.log('Current unknown questions:', STATE.unknownQuestions.length);
            
            const tipMessages = {
                es: '\n\n💡 Tip: Si conoces la respuesta, puedes enseñármela en el modo Admin.',
                en: '\n\n💡 Tip: If you know the answer, you can teach me in Admin mode.',
                fr: '\n\n💡 Astuce: Si vous connaissez la réponse, vous pouvez me l\'enseigner en mode Admin.',
                de: '\n\n💡 Tipp: Wenn Sie die Antwort kennen, können Sie es mir im Admin-Modus beibringen.',
                ko: '\n\n💡 팁: 답을 알고 있다면 관리자 모드에서 가르쳐주실 수 있습니다.'
            };
            
            return response + (tipMessages[STATE.currentLanguage] || tipMessages.es);
        } else {
            console.log('❌❌❌ NOT SAVING - Why?', 
                !isGenericResponse ? 'Not generic response' :
                isGreeting ? 'Is greeting' :
                isThanks ? 'Is thanks' :
                isFarewell ? 'Is farewell' : 'Unknown'
            );
        }
        console.log('===============================');
        
        return response;
    }

    isGenericResponse(response) {
        const genericPhrases = [
            // Wikipedia errors
            'no encontré información',
            'intenta con otro término',
            'no se encontró información',
            "couldn't find",
            "didn't find information",
            'try another term',
            // Spanish - General
            'interesante pregunta',
            'no estoy completamente seguro',
            'buena pregunta',
            'podría darme más contexto',
            'podrías darme más contexto',
            'déjame darte mi perspectiva',
            'dejame darte mi perspectiva',
            'hay varios aspectos',
            'varios aspectos a considerar',
            'entiendo lo que me preguntas',
            'esa es una buena pregunta',
            // Spanish - Math
            'ese es un concepto muy interesante',
            'podrías darme más detalles',
            'matemáticamente hablando',
            'hay varias formas de abordar',
            'qué específicamente te interesa',
            'me encanta ayudar con matemáticas',
            // Spanish - Science
            'punto de vista científico',
            'esto es fascinante',
            'qué aspecto específico te interesa',
            'la ciencia nos dice',
            'muchos factores a considerar',
            'tema científico muy interesante',
            'qué parte quieres explorar',
            // English - General
            'interesting question',
            'could you give me more context',
            'good question',
            'several aspects',
            'let me give you my perspective',
            'i understand what you',
            "that's a good question",
            // English - Math
            'very interesting concept',
            'could you give me more details',
            'mathematically speaking',
            'several ways to approach',
            'what specifically interests you',
            'i love helping with math',
            // English - Science
            'scientific point of view',
            'this is fascinating',
            'what specific aspect interests',
            'science tells us',
            'many factors to consider',
            'very interesting scientific topic',
            'what part do you want to explore',
            // French
            'question intéressante',
            'pourriez-vous me donner',
            'laissez-moi vous donner',
            'plusieurs aspects',
            'je comprends ce que',
            'concept très intéressant',
            'mathématiquement parlant',
            'plusieurs façons',
            'point de vue scientifique',
            'c\'est fascinant',
            // German
            'interessante frage',
            'könnten sie mir mehr',
            'lassen sie mich',
            'mehrere aspekte',
            'ich verstehe was',
            'sehr interessantes konzept',
            'mathematisch gesehen',
            'mehrere möglichkeiten',
            'wissenschaftlicher sicht',
            'das ist faszinierend',
            // Korean
            '흥미로운 질문',
            '더 많은 맥락',
            '제 관점',
            '여러 측면',
            '매우 흥미로운 개념',
            '수학적으로 말하면',
            '여러 방법',
            '과학적 관점',
            '매우 흥미롭습니다'
        ];
        
        const lowerResponse = response.toLowerCase();
        return genericPhrases.some(phrase => lowerResponse.includes(phrase));
    }

    saveUnknownQuestion(question) {
        const normalized = question.trim();
        
        // Avoid duplicates (flexible matching)
        const exists = STATE.unknownQuestions.some(q => {
            const normalizedExisting = q.question.toLowerCase()
                .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
                .replace(/[¿?¡!.,;:]/g, '');
            const normalizedNew = normalized.toLowerCase()
                .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
                .replace(/[¿?¡!.,;:]/g, '');
            return normalizedExisting === normalizedNew;
        });
        
        if (!exists) {
            STATE.unknownQuestions.unshift({ // Add to beginning for newest first
                question: normalized,
                timestamp: new Date().toISOString(),
                count: 1
            });
            
            // Limit to 50 questions max
            if (STATE.unknownQuestions.length > 50) {
                STATE.unknownQuestions = STATE.unknownQuestions.slice(0, 50);
            }
            
            saveState();
            console.log('📝 Pregunta guardada:', normalized);
        } else {
            // Increment count if already exists
            const index = STATE.unknownQuestions.findIndex(q => {
                const normalizedExisting = q.question.toLowerCase()
                    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
                    .replace(/[¿?¡!.,;:]/g, '');
                const normalizedNew = normalized.toLowerCase()
                    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
                    .replace(/[¿?¡!.,;:]/g, '');
                return normalizedExisting === normalizedNew;
            });
            
            if (index !== -1) {
                STATE.unknownQuestions[index].count++;
                STATE.unknownQuestions[index].timestamp = new Date().toISOString(); // Update timestamp
                saveState();
                console.log('📝 Pregunta incrementada:', normalized, '- Count:', STATE.unknownQuestions[index].count);
            }
        }
    }

    isCalculation(message) {
        const calcPatterns = [
            /\d+\s*[+\-x×÷*/^]\s*\d+/,
            /\bpi\b/i,  // Detect pi
            /π/,  // Detect pi symbol
            /\d+x/i,  // Detect variables like 2x, 5x
            /\d+y/i,  // Detect variables like 3y
            /[xy]\s*[+\-]\s*\d+/i,  // x + 5, y - 3
            /\d+\s*\*\s*x/i,  // 2 * x
            /\d+\s*\*\s*y/i,  // 3 * y
            /sqrt\(/,
            /raiz\s+de/,
            /\d+x\s*[+\-]\s*\d+\s*=\s*\d+/,
            /x\s*[+\-]\s*\d+\s*=\s*\d+/,  // x + 5 = 10
            /sen\(|cos\(|tan\(/,
            /sin\(|cos\(|tan\(/,
            /log\(|ln\(/,
            // Natural language patterns
            /suma (?:de )?\d+/,
            /resta (?:de )?\d+/,
            /multiplicaci[oó]n (?:de )?\d+/,
            /divisi[oó]n (?:de )?\d+/,
            /ra[ií]z (?:cuadrada )?(?:de )?\d+/,
            /seno (?:de )?\d+/,
            /coseno (?:de )?\d+/,
            /tangente (?:de )?\d+/,
            /\d+\s*elevado a/,
            /cuanto es.*\d+/,
            /cual es.*\d+/
        ];
        
        return calcPatterns.some(pattern => pattern.test(message.toLowerCase()));
    }

    checkLearnedData(message) {
        const normalized = message.toLowerCase()
            .trim()
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // Remove accents
            .replace(/[¿?¡!.,;:]/g, ''); // Remove punctuation
        
        // Check for exact or similar matches
        for (const [question, answer] of Object.entries(STATE.learnedData)) {
            const normalizedQuestion = question.toLowerCase()
                .trim()
                .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
                .replace(/[¿?¡!.,;:]/g, '');
            
            // Check if the message contains the learned question (flexible matching)
            if (normalized.includes(normalizedQuestion) || 
                normalizedQuestion.includes(normalized) ||
                this.similarityCheck(normalized, normalizedQuestion)) {
                return answer;
            }
        }
        return null;
    }

    // Check similarity between strings (fuzzy matching)
    similarityCheck(str1, str2) {
        // Split into words
        const words1 = str1.split(/\s+/);
        const words2 = str2.split(/\s+/);
        
        // Count matching words
        let matches = 0;
        for (const word1 of words1) {
            for (const word2 of words2) {
                if (word1 === word2 || 
                    word1.includes(word2) || 
                    word2.includes(word1)) {
                    matches++;
                    break;
                }
            }
        }
        
        // If more than 60% of words match, consider it similar
        const totalWords = Math.max(words1.length, words2.length);
        return (matches / totalWords) > 0.6;
    }

    findFormula(message) {
        const normalized = message.toLowerCase();
        
        // Direct search in formulas first (name, equation, description)
        for (const category in FORMULAS) {
            for (const formula of FORMULAS[category]) {
                const formulaName = formula.name.toLowerCase();
                const formulaEquation = formula.formula.toLowerCase();
                const formulaDesc = formula.description.toLowerCase();
                
                // Check if any part matches
                if (normalized.includes(formulaName) || 
                    formulaName.includes(normalized.trim()) ||
                    normalized.includes(formulaEquation) ||
                    formulaDesc.includes(normalized.trim())) {
                    return this.formatFormula(formula);
                }
            }
        }
        
        // Multilingual keyword search
        const keywordMap = {
            // Velocity/Speed
            'velocidad': ['velocidad', 'speed', 'velocity', 'vitesse', 'geschwindigkeit'],
            'speed': ['velocidad', 'speed', 'velocity', 'vitesse', 'geschwindigkeit'],
            'velocity': ['velocidad', 'speed', 'velocity', 'vitesse', 'geschwindigkeit'],
            'vitesse': ['velocidad', 'speed', 'velocity', 'vitesse', 'geschwindigkeit'],
            
            // Energy
            'energia': ['energía', 'energia', 'energy', 'énergie', 'energie'],
            'energy': ['energía', 'energia', 'energy', 'énergie', 'energie'],
            'energía': ['energía', 'energia', 'energy', 'énergie', 'energie'],
            
            // Kinetic
            'cinetica': ['cinética', 'cinetica', 'kinetic', 'cinétique', 'kinetisch'],
            'kinetic': ['cinética', 'cinetica', 'kinetic', 'cinétique', 'kinetisch'],
            
            // Force
            'fuerza': ['fuerza', 'force', 'kraft'],
            'force': ['fuerza', 'force', 'kraft'],
            
            // Newton
            'newton': ['newton'],
            
            // Ohm
            'ohm': ['ohm'],
            
            // Voltage
            'voltaje': ['voltaje', 'voltage', 'tension', 'spannung'],
            'voltage': ['voltaje', 'voltage', 'tension', 'spannung'],
            
            // pH
            'ph': ['ph'],
            
            // Molarity
            'molaridad': ['molaridad', 'molarity', 'molarité'],
            'molarity': ['molaridad', 'molarity', 'molarité'],
            
            // Gas
            'gas': ['gas', 'gaz'],
            'ideal': ['ideal', 'idéal'],
            
            // Work
            'trabajo': ['trabajo', 'work', 'travail', 'arbeit'],
            'work': ['trabajo', 'work', 'travail', 'arbeit'],
            
            // Power
            'potencia': ['potencia', 'power', 'puissance', 'leistung'],
            'power': ['potencia', 'power', 'puissance', 'leistung'],
            
            // Momentum
            'momento': ['momento', 'momentum', 'impuls'],
            'momentum': ['momento', 'momentum', 'impuls']
        };
        
        // Search by keywords
        for (const word of normalized.split(/\s+/)) {
            if (keywordMap[word]) {
                // Search for formulas containing any of the mapped keywords
                for (const category in FORMULAS) {
                    for (const formula of FORMULAS[category]) {
                        const searchText = (formula.name + ' ' + formula.description).toLowerCase();
                        
                        // Check if any mapped keyword matches
                        for (const mappedWord of keywordMap[word]) {
                            if (searchText.includes(mappedWord)) {
                                return this.formatFormula(formula);
                            }
                        }
                    }
                }
            }
        }
        
        // List formulas if general request
        if (normalized.match(/fórmula|formula|formule|formel/)) {
            if (normalized.match(/física|physics|physique|physik/)) {
                return this.listFormulas('physics');
            } else if (normalized.match(/química|chemistry|chimie|chemie/)) {
                return this.listFormulas('chemistry');
            } else if (normalized.match(/todas|all|toutes|alle/) || 
                       (normalized.includes('formula') && normalized.split(/\s+/).length <= 3)) {
                return this.listAllFormulas();
            }
        }
        
        return null;
    }

    listAllFormulas() {
        const text = {
            es: '📚 **100 Fórmulas Disponibles**\n\n⚛️ Física: 50 fórmulas\n🧪 Química: 50 fórmulas\n\nPregunta por:\n• "fórmulas de física"\n• "fórmulas de química"\n• "speed formula", "pH formula", etc.',
            en: '📚 **100 Formulas Available**\n\n⚛️ Physics: 50 formulas\n🧪 Chemistry: 50 formulas\n\nAsk for:\n• "physics formulas"\n• "chemistry formulas"\n• "speed formula", "pH formula", etc.',
            fr: '📚 **100 Formules Disponibles**\n\n⚛️ Physique: 50 formules\n🧪 Chimie: 50 formules\n\nDemandez:\n• "formules de physique"\n• "formules de chimie"\n• "speed formula", "pH formula", etc.',
            de: '📚 **100 Formeln Verfügbar**\n\n⚛️ Physik: 50 formeln\n🧪 Chemie: 50 formeln\n\nFragen Sie:\n• "physik formeln"\n• "chemie formeln"\n• "speed formula", "pH formula", etc.',
            ko: '📚 **사용 가능한 100개 공식**\n\n⚛️ 물리학: 50개 공식\n🧪 화학: 50개 공식\n\n질문하세요:\n• "물리학 공식"\n• "화학 공식"\n• "speed formula", "pH formula", 등'
        };
        
        return text[STATE.currentLanguage] || text.es;
    }

    formatFormula(formula) {
        const translations = {
            es: {
                formula: 'Fórmula',
                description: 'Descripción',
                category: 'Categoría'
            },
            en: {
                formula: 'Formula',
                description: 'Description',
                category: 'Category'
            },
            fr: {
                formula: 'Formule',
                description: 'Description',
                category: 'Catégorie'
            },
            de: {
                formula: 'Formel',
                description: 'Beschreibung',
                category: 'Kategorie'
            },
            ko: {
                formula: '공식',
                description: '설명',
                category: '범주'
            }
        };
        
        const lang = STATE.currentLanguage || 'es';
        const t = translations[lang] || translations.es;
        
        return `📐 **${formula.name}**\n\n${t.formula}: ${formula.formula}\n\n${t.description}: ${formula.description}\n\n${t.category}: ${formula.category}`;
    }

    listFormulas(category) {
        const formulas = FORMULAS[category];
        
        const categoryNames = {
            physics: {
                es: 'Física',
                en: 'Physics',
                fr: 'Physique',
                de: 'Physik',
                ko: '물리학'
            },
            chemistry: {
                es: 'Química',
                en: 'Chemistry',
                fr: 'Chimie',
                de: 'Chemie',
                ko: '화학'
            }
        };
        
        const availableText = {
            es: 'disponibles',
            en: 'available',
            fr: 'disponibles',
            de: 'verfügbar',
            ko: '사용 가능'
        };
        
        const seeSpecificText = {
            es: 'Para ver una fórmula específica, pregúntame por su nombre.',
            en: 'To see a specific formula, ask me by its name.',
            fr: 'Pour voir une formule spécifique, demandez-moi par son nom.',
            de: 'Um eine bestimmte Formel zu sehen, fragen Sie mich nach ihrem Namen.',
            ko: '특정 공식을 보려면 이름을 물어보세요.'
        };
        
        const lang = STATE.currentLanguage || 'es';
        const categoryName = categoryNames[category][lang] || categoryNames[category].es;
        
        let response = `📚 **${lang === 'es' ? 'Fórmulas de' : lang === 'en' ? 'Formulas of' : lang === 'fr' ? 'Formules de' : lang === 'de' ? 'Formeln von' : ''} ${categoryName}** (${formulas.length} ${availableText[lang]})\n\n`;
        
        // Group by category
        const grouped = {};
        formulas.forEach(f => {
            if (!grouped[f.category]) grouped[f.category] = [];
            grouped[f.category].push(f);
        });
        
        for (const [cat, forms] of Object.entries(grouped)) {
            response += `\n**${cat}:**\n`;
            forms.forEach((f, i) => {
                if (i < 5) { // Show first 5 of each category
                    response += `  • ${f.name}: ${f.formula}\n`;
                }
            });
        }
        
        response += `\n\n${seeSpecificText[lang]}`;
        return response;
    }

    detectLanguageFromMessage(text) {
        const normalized = text.toLowerCase();
        
        // Korean - has unique characters
        if (/[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(text)) {
            return 'ko';
        }
        
        // English patterns
        if (/\b(what|who|where|when|why|how|do|does|did|is|are|was|were|the|a|an)\b/.test(normalized)) {
            return 'en';
        }
        
        // French patterns  
        if (/\b(qu'est-ce|quoi|qui|où|quand|pourquoi|comment|est-ce|le|la|les|un|une|des)\b/.test(normalized)) {
            return 'fr';
        }
        
        // German patterns
        if (/\b(was|wer|wo|wann|warum|wie|ist|sind|war|waren|der|die|das|ein|eine)\b/.test(normalized)) {
            return 'de';
        }
        
        // Default to current interface language
        return STATE.currentLanguage || 'es';
    }

    async generateContextualResponse(message, specialty, mode, detectedLang) {
        // Use detected language or fall back to current language
        const responseLang = detectedLang || STATE.currentLanguage || 'es';
        const normalized = message.toLowerCase();
        
        // Greetings detection (multilingual)
        const greetingPatterns = {
            es: /\b(hola|buenos días|buenas tardes|buenas noches|hey|saludos|qué tal|cómo estás)\b/,
            en: /\b(hello|hi|hey|good morning|good afternoon|good evening|greetings|howdy|what's up|how are you)\b/,
            fr: /\b(bonjour|salut|bonsoir|coucou|allô|comment allez-vous|comment ça va|ça va)\b/,
            de: /\b(hallo|guten tag|guten morgen|guten abend|grüß gott|servus|moin|wie geht es|wie gehts)\b/,
            ko: /\b(안녕|안녕하세요|반갑습니다|좋은 아침|안녕히)\b/
        };

        let isGreeting = false;
        for (const [lang, pattern] of Object.entries(greetingPatterns)) {
            if (pattern.test(normalized)) {
                isGreeting = true;
                detectedLang = lang;
                break;
            }
        }

        if (isGreeting) {
            const greetings = this.responses.greetings[detectedLang] || this.responses.greetings.es;
            return greetings[Math.floor(Math.random() * greetings.length)];
        }

        // Thanks detection (multilingual)
        const thanksPatterns = {
            es: /\b(gracias|muchas gracias|te agradezco|mil gracias|grax)\b/,
            en: /\b(thanks|thank you|thx|ty|appreciate|grateful)\b/,
            fr: /\b(merci|merci beaucoup|je vous remercie)\b/,
            de: /\b(danke|danke schön|vielen dank|dankeschön)\b/,
            ko: /\b(감사|감사합니다|고마워|고맙습니다)\b/
        };

        for (const [lang, pattern] of Object.entries(thanksPatterns)) {
            if (pattern.test(normalized)) {
                const thanks = this.responses.thanks[lang] || this.responses.thanks.es;
                return thanks[Math.floor(Math.random() * thanks.length)];
            }
        }

        // Farewell detection (multilingual)
        const farewellPatterns = {
            es: /\b(adiós|adios|hasta luego|hasta pronto|nos vemos|chao|bye|me voy)\b/,
            en: /\b(goodbye|bye|see you|farewell|see ya|later|take care)\b/,
            fr: /\b(au revoir|adieu|à bientôt|à plus|salut|ciao)\b/,
            de: /\b(auf wiedersehen|tschüss|bis bald|bis dann|ciao|servus)\b/,
            ko: /\b(안녕히 가세요|잘 가|다음에 봐|또 봐)\b/
        };

        for (const [lang, pattern] of Object.entries(farewellPatterns)) {
            if (pattern.test(normalized)) {
                const farewell = this.responses.farewell[lang] || this.responses.farewell.es;
                return farewell[Math.floor(Math.random() * farewell.length)];
            }
        }

        // How are you responses (multilingual)
        if (normalized.match(/comment (allez-vous|ça va)|ça va\?/)) {
            return '¡Très bien, merci! Je suis prêt à vous aider. Et vous? 😊';
        }
        if (normalized.match(/wie (geht es|gehts)/)) {
            return '¡Mir geht es sehr gut, danke! Ich bin bereit zu helfen. Und Ihnen? 😊';
        }
        if (normalized.match(/어떻게|잘 지내/)) {
            return '잘 지내고 있어요, 감사합니다! 도와드릴 준비가 되어 있습니다. 당신은요? 😊';
        }

        // Weather requests
        if (normalized.includes('clima') || normalized.includes('weather') || normalized.includes('temperatura') || 
            normalized.includes('météo') || normalized.includes('wetter') || normalized.includes('날씨')) {
            if (mode === 'internet') {
                return await this.getWeatherInfo(message);
            } else {
                const weatherMsg = {
                    es: 'Para obtener información del clima, activa el modo Internet.',
                    en: 'To get weather information, activate Internet mode.',
                    fr: 'Pour obtenir des informations météo, activez le mode Internet.',
                    de: 'Um Wetterinformationen zu erhalten, aktivieren Sie den Internet-Modus.',
                    ko: '날씨 정보를 얻으려면 인터넷 모드를 활성화하세요.'
                };
                return weatherMsg[STATE.currentLanguage] || weatherMsg.es;
            }
        }

        // Random fact
        if ((normalized.includes('dato curioso') || normalized.includes('dato interesante') || 
             normalized.includes('random fact') || normalized.includes('fun fact') || 
             normalized.includes('curiosidad')) && mode === 'internet') {
            return await this.getRandomFact();
        }

        // Quote
        if ((normalized.includes('frase') || normalized.includes('quote') || 
             normalized.includes('cita inspiradora') || normalized.includes('inspiración')) && mode === 'internet') {
            return await this.getRandomQuote();
        }

        // Joke
        if ((normalized.includes('chiste') || normalized.includes('joke') || 
             normalized.includes('cuéntame un chiste') || normalized.includes('tell me a joke') ||
             normalized.includes('hazme reír')) && mode === 'internet') {
            return await this.getJoke();
        }

        // Dog image
        if ((normalized.includes('perro') || normalized.includes('dog') || 
             normalized.includes('perrito') || normalized.includes('puppy')) && 
            (normalized.includes('imagen') || normalized.includes('photo') || 
             normalized.includes('foto') || normalized.includes('picture') ||
             normalized.includes('muéstrame') || normalized.includes('show me')) && mode === 'internet') {
            return await this.getDogImage();
        }

        // Cat image
        if ((normalized.includes('gato') || normalized.includes('cat') || 
             normalized.includes('gatito') || normalized.includes('kitten')) && 
            (normalized.includes('imagen') || normalized.includes('photo') || 
             normalized.includes('foto') || normalized.includes('picture') ||
             normalized.includes('muéstrame') || normalized.includes('show me')) && mode === 'internet') {
            return await this.getCatImage();
        }

        // Advice
        if ((normalized.includes('consejo') || normalized.includes('advice') || 
             normalized.includes('recomendación') || normalized.includes('suggestion')) && mode === 'internet') {
            return await this.getAdvice();
        }

        // News
        if ((normalized.includes('noticias') || normalized.includes('news') || 
             normalized.includes('actualidad') || normalized.includes('últimas noticias')) && mode === 'internet') {
            return await this.getNews();
        }

        // Crypto prices
        if ((normalized.includes('criptomoneda') || normalized.includes('crypto') || 
             normalized.includes('bitcoin') || normalized.includes('ethereum') ||
             normalized.includes('precio') && (normalized.includes('btc') || normalized.includes('eth'))) && mode === 'internet') {
            return await this.getCryptoPrices();
        }

        // Country info
        const countryMatch = normalized.match(/(?:información|info|datos|tell me|cuéntame).*?(?:sobre|about|de)\s+([a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+?)(?:\s|$)/);
        if (countryMatch && (normalized.includes('país') || normalized.includes('country')) && mode === 'internet') {
            return await this.getCountryInfo(countryMatch[1].trim());
        }

        // Time requests
        if (normalized.includes('hora') || normalized.includes('time') || normalized.includes('qué hora') ||
            normalized.includes('heure') || normalized.includes('uhrzeit') || normalized.includes('시간')) {
            const timeMsg = {
                es: `La hora actual es: ${new Date().toLocaleTimeString('es-ES')} ⏰`,
                en: `Current time is: ${new Date().toLocaleTimeString('en-US')} ⏰`,
                fr: `L'heure actuelle est: ${new Date().toLocaleTimeString('fr-FR')} ⏰`,
                de: `Die aktuelle Zeit ist: ${new Date().toLocaleTimeString('de-DE')} ⏰`,
                ko: `현재 시간: ${new Date().toLocaleTimeString('ko-KR')} ⏰`
            };
            return timeMsg[STATE.currentLanguage] || timeMsg.es;
        }

        // Date requests
        if (normalized.includes('fecha') || normalized.includes('date') || normalized.includes('día') ||
            normalized.includes('datum') || normalized.includes('날짜')) {
            const dateMsg = {
                es: `La fecha actual es: ${new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} 📅`,
                en: `Current date is: ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} 📅`,
                fr: `La date actuelle est: ${new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} 📅`,
                de: `Das aktuelle Datum ist: ${new Date().toLocaleDateString('de-DE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} 📅`,
                ko: `현재 날짜: ${new Date().toLocaleDateString('ko-KR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} 📅`
            };
            return dateMsg[STATE.currentLanguage] || dateMsg.es;
        }

        // Wikipedia search - improved detection (ONLY in Internet mode)
        const wikiPatterns = [
            /(?:qué es|que es|qu[eé] es)\s+(?:un|una|el|la|los|las)?\s*(.+)/i,
            /(?:quién es|quien es|qui[eé]n es)\s+(.+)/i,
            /(?:dónde está|donde esta|d[oó]nde est[aá]|dónde queda|donde queda)\s+(?:el|la|los|las)?\s*(.+)/i,
            /(?:what is|define|explain)\s+(?:a|an|the)?\s*(.+)/i,
            /(?:who is|tell me about)\s+(.+)/i,
            /(?:where is)\s+(?:the)?\s*(.+)/i,
            /(?:qu'est-ce que|qu'est ce que)\s+(?:un|une|le|la)?\s*(.+)/i,
            /(?:was ist|wo ist)\s+(?:ein|eine|der|die|das)?\s*(.+)/i
        ];

        let matchedWikiPattern = false;
        
        // ONLY search Wikipedia if mode is INTERNET
        if (mode === 'internet') {
            for (const pattern of wikiPatterns) {
                const match = message.match(pattern);
                if (match) {
                    matchedWikiPattern = true;
                    const query = match[1].trim();
                    
                    console.log('🔍 Wikipedia search - Query extracted:', query);
                    
                    // Check learned data FIRST before searching Wikipedia
                    const learnedAnswer = this.checkLearnedData(message);
                    if (learnedAnswer) {
                        console.log('✅ Found in learned data, NOT searching Wikipedia');
                        return learnedAnswer;
                    }
                    
                    // Search Wikipedia
                    console.log('🌐 Searching Wikipedia for:', query);
                    return await this.searchWikipedia(query, responseLang);
                }
            }
        } else {
            // In OFFLINE mode, check if it matches wiki pattern
            for (const pattern of wikiPatterns) {
                if (pattern.test(message)) {
                    matchedWikiPattern = true;
                    break;
                }
            }
        }

        // Direct search command
        if ((normalized.includes('busca en wikipedia') || normalized.includes('search wikipedia') || 
             normalized.includes('wikipedia')) && mode === 'internet') {
            const query = message
                .replace(/busca en wikipedia|search wikipedia|wikipedia|buscar|search/gi, '')
                .replace(/:|sobre|about/gi, '')
                .trim();
            if (query.length > 0) {
                return await this.searchWikipedia(query, responseLang);
            }
        }

        // Specialty-specific responses
        if (specialty === 'math') {
            return this.getMathResponse(message);
        } else if (specialty === 'science') {
            return this.getScienceResponse(message);
        } else {
            return this.getGeneralResponse(message);
        }
    }

    getMathResponse(message) {
        const responses = {
            es: [
                'En matemáticas, ese es un concepto muy interesante. ¿Podrías darme más detalles? 🔢',
                'Matemáticamente hablando, hay varias formas de abordar esto. ¿Qué específicamente te interesa? 📐',
                'Me encanta ayudar con matemáticas. ¿Tienes algún dato específico o quieres que te explique algo? 🧮'
            ],
            en: [
                'In mathematics, that\'s a very interesting concept. Could you give me more details? 🔢',
                'Mathematically speaking, there are several ways to approach this. What specifically interests you? 📐',
                'I love helping with math. Do you have any specific data or want me to explain something? 🧮'
            ],
            fr: [
                'En mathématiques, c\'est un concept très intéressant. Pourriez-vous me donner plus de détails? 🔢',
                'Mathématiquement parlant, il y a plusieurs façons d\'aborder cela. Qu\'est-ce qui vous intéresse spécifiquement? 📐',
                'J\'adore aider avec les mathématiques. Avez-vous des données spécifiques ou voulez-vous que j\'explique quelque chose? 🧮'
            ],
            de: [
                'In der Mathematik ist das ein sehr interessantes Konzept. Könnten Sie mir mehr Details geben? 🔢',
                'Mathematisch gesehen gibt es mehrere Möglichkeiten, dies anzugehen. Was interessiert Sie speziell? 📐',
                'Ich helfe gerne bei Mathematik. Haben Sie spezifische Daten oder möchten Sie, dass ich etwas erkläre? 🧮'
            ],
            ko: [
                '수학에서 그것은 매우 흥미로운 개념입니다. 더 자세히 알려주시겠어요? 🔢',
                '수학적으로 말하면, 이것을 접근하는 여러 방법이 있습니다. 구체적으로 무엇이 궁금하세요? 📐',
                '수학을 도와드리는 것을 좋아합니다. 특정 데이터가 있거나 설명을 원하시나요? 🧮'
            ]
        };
        const langResponses = responses[STATE.currentLanguage] || responses.es;
        return langResponses[Math.floor(Math.random() * langResponses.length)];
    }

    getScienceResponse(message) {
        const responses = {
            es: [
                'Desde el punto de vista científico, esto es fascinante. ¿Qué aspecto específico te interesa más? 🔬',
                'La ciencia nos dice que hay muchos factores a considerar aquí. ¿Quieres que profundicemos en algo? 🧪',
                'Ese es un tema científico muy interesante. ¡Me encanta! ¿Qué parte quieres explorar? ⚗️'
            ],
            en: [
                'From a scientific point of view, this is fascinating. What specific aspect interests you most? 🔬',
                'Science tells us there are many factors to consider here. Want me to delve deeper into something? 🧪',
                'That\'s a very interesting scientific topic. I love it! What part do you want to explore? ⚗️'
            ],
            fr: [
                'D\'un point de vue scientifique, c\'est fascinant. Quel aspect spécifique vous intéresse le plus? 🔬',
                'La science nous dit qu\'il y a beaucoup de facteurs à considérer ici. Voulez-vous approfondir quelque chose? 🧪',
                'C\'est un sujet scientifique très intéressant. J\'adore! Quelle partie voulez-vous explorer? ⚗️'
            ],
            de: [
                'Aus wissenschaftlicher Sicht ist das faszinierend. Welcher spezifische Aspekt interessiert Sie am meisten? 🔬',
                'Die Wissenschaft sagt uns, dass es hier viele Faktoren zu berücksichtigen gibt. Möchten Sie etwas vertiefen? 🧪',
                'Das ist ein sehr interessantes wissenschaftliches Thema. Ich liebe es! Welchen Teil möchten Sie erkunden? ⚗️'
            ],
            ko: [
                '과학적 관점에서 이것은 매우 흥미롭습니다. 어떤 특정 측면이 가장 궁금하세요? 🔬',
                '과학은 여기에 고려해야 할 많은 요소가 있다고 말합니다. 무언가를 더 깊이 파고들까요? 🧪',
                '그것은 매우 흥미로운 과학 주제입니다. 좋아요! 어떤 부분을 탐구하고 싶으세요? ⚗️'
            ]
        };
        const langResponses = responses[STATE.currentLanguage] || responses.es;
        return langResponses[Math.floor(Math.random() * langResponses.length)];
    }

    getGeneralResponse(message) {
        const responses = {
            es: [
                'Interesante pregunta. ¿Podrías darme más contexto para ayudarte mejor? 💭',
                'Entiendo lo que me preguntas. Déjame darte mi perspectiva. 💡',
                'Esa es una buena pregunta. Hay varios aspectos a considerar. ¿Cuál te interesa más? 🤔'
            ],
            en: [
                'Interesting question. Could you give me more context to help you better? 💭',
                'I understand what you\'re asking. Let me give you my perspective. 💡',
                'That\'s a good question. There are several aspects to consider. Which one interests you most? 🤔'
            ],
            fr: [
                'Question intéressante. Pourriez-vous me donner plus de contexte pour mieux vous aider? 💭',
                'Je comprends ce que vous demandez. Laissez-moi vous donner mon point de vue. 💡',
                'C\'est une bonne question. Il y a plusieurs aspects à considérer. Lequel vous intéresse le plus? 🤔'
            ],
            de: [
                'Interessante Frage. Könnten Sie mir mehr Kontext geben, um Ihnen besser zu helfen? 💭',
                'Ich verstehe, was Sie fragen. Lassen Sie mich Ihnen meine Perspektive geben. 💡',
                'Das ist eine gute Frage. Es gibt mehrere Aspekte zu berücksichtigen. Welcher interessiert Sie am meisten? 🤔'
            ],
            ko: [
                '흥미로운 질문입니다. 더 나은 도움을 위해 더 많은 맥락을 알려주시겠어요? 💭',
                '무엇을 묻는지 이해합니다. 제 관점을 말씀드리겠습니다. 💡',
                '좋은 질문입니다. 고려해야 할 여러 측면이 있습니다. 어떤 것이 가장 궁금하세요? 🤔'
            ]
        };
        const langResponses = responses[STATE.currentLanguage] || responses.es;
        return langResponses[Math.floor(Math.random() * langResponses.length)];
    }

    async getWeatherInfo(message) {
        try {
            // Using wttr.in - Free weather service, no API key needed
            // Extract city from message
            let city = 'Mexico City';
            const cityMatch = message.match(/(?:clima|weather|temperatura|temp).*?(?:en|in|de|of)\s+([a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+)/i);
            if (cityMatch) {
                city = cityMatch[1].trim();
            }
            
            const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;
            const response = await fetch(url);
            
            if (!response.ok) {
                return `⚠️ No pude obtener el clima para "${city}". Verifica el nombre de la ciudad.`;
            }
            
            const data = await response.json();
            const current = data.current_condition[0];
            const location = data.nearest_area[0];
            
            const temp = current.temp_C;
            const feelsLike = current.FeelsLikeC;
            const desc = current.weatherDesc[0].value;
            const humidity = current.humidity;
            const windSpeed = current.windspeedKmph;
            const cityName = location.areaName[0].value;
            const country = location.country[0].value;
            
            return `🌡️ **Clima en ${cityName}, ${country}**\n\n` +
                   `Temperatura: ${temp}°C (se siente como ${feelsLike}°C)\n` +
                   `Condiciones: ${desc}\n` +
                   `Humedad: ${humidity}%\n` +
                   `Viento: ${windSpeed} km/h\n\n` +
                   `📊 Datos en tiempo real`;
            
        } catch (error) {
            console.error('Weather error:', error);
            return '⚠️ Error al obtener información del clima. Verifica tu conexión a internet.';
        }
    }

    async searchWikipedia(query, detectedLang) {
        try {
            // Wikipedia API - completely free, no API key needed
            const cleanQuery = query.trim();
            
            // Determine Wikipedia language based on detected language or current interface language
            const wikiLangCodes = {
                'es': 'es',
                'en': 'en',
                'fr': 'fr',
                'de': 'de',
                'ko': 'ko'
            };
            
            const wikiLang = wikiLangCodes[detectedLang || STATE.currentLanguage] || 'es';
            const url = `https://${wikiLang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cleanQuery)}`;
            
            console.log(`🔍 Searching ${wikiLang.toUpperCase()} Wikipedia for:`, cleanQuery);
            
            const response = await fetch(url);
            
            if (!response.ok) {
                // Try English Wikipedia as fallback
                if (wikiLang !== 'en') {
                    console.log('⚠️ Not found in', wikiLang, '- trying English...');
                    const enUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cleanQuery)}`;
                    const enResponse = await fetch(enUrl);
                    
                    if (!enResponse.ok) {
                        const notFoundMsg = {
                            es: `❌ No encontré información sobre "${cleanQuery}" en Wikipedia. Intenta con otro término o verifica la ortografía.`,
                            en: `❌ Couldn't find information about "${cleanQuery}" on Wikipedia. Try another term or check spelling.`,
                            fr: `❌ Je n'ai pas trouvé d'informations sur "${cleanQuery}" sur Wikipedia. Essayez un autre terme.`,
                            de: `❌ Ich habe keine Informationen über "${cleanQuery}" auf Wikipedia gefunden. Versuchen Sie einen anderen Begriff.`,
                            ko: `❌ Wikipedia에서 "${cleanQuery}"에 대한 정보를 찾을 수 없습니다. 다른 용어를 시도하세요.`
                        };
                        return notFoundMsg[detectedLang || STATE.currentLanguage] || notFoundMsg.es;
                    }
                    
                    const enData = await enResponse.json();
                    return `📖 **${enData.title}** (Wikipedia EN)\n\n${enData.extract}\n\n🔗 ${enData.content_urls.desktop.page}`;
                }
                
                const notFoundMsg = {
                    es: `❌ No encontré información sobre "${cleanQuery}" en Wikipedia. Intenta con otro término o verifica la ortografía.`,
                    en: `❌ Couldn't find information about "${cleanQuery}" on Wikipedia. Try another term or check spelling.`,
                    fr: `❌ Je n'ai pas trouvé d'informations sur "${cleanQuery}" sur Wikipedia. Essayez un autre terme.`,
                    de: `❌ Ich habe keine Informationen über "${cleanQuery}" auf Wikipedia gefunden. Versuchen Sie einen anderen Begriff.`,
                    ko: `❌ Wikipedia에서 "${cleanQuery}"에 대한 정보를 찾을 수 없습니다. 다른 용어를 시도하세요.`
                };
                return notFoundMsg[detectedLang || STATE.currentLanguage] || notFoundMsg.es;
            }
            
            const data = await response.json();
            
            // Check if it's a disambiguation or not found
            if (data.type === 'disambiguation') {
                const disambigMsg = {
                    es: `🔀 "${cleanQuery}" tiene múltiples significados en Wikipedia. Por favor, sé más específico.`,
                    en: `🔀 "${cleanQuery}" has multiple meanings on Wikipedia. Please be more specific.`,
                    fr: `🔀 "${cleanQuery}" a plusieurs significations sur Wikipedia. Veuillez être plus précis.`,
                    de: `🔀 "${cleanQuery}" hat mehrere Bedeutungen auf Wikipedia. Bitte seien Sie genauer.`,
                    ko: `🔀 "${cleanQuery}"는 Wikipedia에 여러 의미가 있습니다. 더 구체적으로 말씀해주세요.`
                };
                return disambigMsg[detectedLang || STATE.currentLanguage] || disambigMsg.es;
            }
            
            // Return the summary
            const wikiLabel = {
                es: 'Wikipedia',
                en: 'Wikipedia',
                fr: 'Wikipédia',
                de: 'Wikipedia',
                ko: '위키백과'
            };
            
            let response_text = `📖 **${data.title}** (${wikiLabel[detectedLang || STATE.currentLanguage]} ${wikiLang.toUpperCase()})\n\n${data.extract}`;
            
            // Add link to full article
            if (data.content_urls && data.content_urls.desktop) {
                response_text += `\n\n🔗 ${data.content_urls.desktop.page}`;
            }
            
            return response_text;
            
        } catch (error) {
            console.error('Wikipedia search error:', error);
            const errorMsg = {
                es: `⚠️ Error al buscar en Wikipedia. Verifica tu conexión a internet o intenta con otro término.`,
                en: `⚠️ Error searching Wikipedia. Check your internet connection or try another term.`,
                fr: `⚠️ Erreur lors de la recherche sur Wikipedia. Vérifiez votre connexion internet.`,
                de: `⚠️ Fehler bei der Wikipedia-Suche. Überprüfen Sie Ihre Internetverbindung.`,
                ko: `⚠️ Wikipedia 검색 오류. 인터넷 연결을 확인하거나 다른 용어를 시도하세요.`
            };
            return errorMsg[detectedLang || STATE.currentLanguage] || errorMsg.es;
        }
    }

    async getRandomFact() {
        try {
            // uselessfacts.jsph.pl - Free random facts API, no key needed
            const url = 'https://uselessfacts.jsph.pl/random.json?language=en';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '🤔 No pude obtener un dato curioso en este momento.';
            }
            
            const data = await response.json();
            return `💡 **Dato Curioso:**\n\n${data.text}`;
            
        } catch (error) {
            return '⚠️ Error al obtener datos curiosos.';
        }
    }

    async getRandomQuote() {
        try {
            // quotable.io - Free quotes API, no key needed
            const url = 'https://api.quotable.io/random';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '💭 No pude obtener una frase en este momento.';
            }
            
            const data = await response.json();
            return `💭 **Frase Inspiradora:**\n\n"${data.content}"\n\n— ${data.author}`;
            
        } catch (error) {
            return '⚠️ Error al obtener frases.';
        }
    }

    async getJoke() {
        try {
            // Official Joke API - Free, no key needed
            const url = 'https://official-joke-api.appspot.com/random_joke';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '😄 No pude obtener un chiste en este momento.';
            }
            
            const data = await response.json();
            return `😄 **Chiste:**\n\n${data.setup}\n\n${data.punchline}`;
            
        } catch (error) {
            return '⚠️ Error al obtener chistes.';
        }
    }

    async getDogImage() {
        try {
            // Dog API - Free, no key needed
            const url = 'https://dog.ceo/api/breeds/image/random';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '🐕 No pude obtener una imagen de perro en este momento.';
            }
            
            const data = await response.json();
            return `🐕 **Perrito Aleatorio:**\n\n${data.message}\n\n(Copia el link para ver la imagen)`;
            
        } catch (error) {
            return '⚠️ Error al obtener imagen de perro.';
        }
    }

    async getCatImage() {
        try {
            // Cat API - Free, no key needed
            const url = 'https://api.thecatapi.com/v1/images/search';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '🐱 No pude obtener una imagen de gato en este momento.';
            }
            
            const data = await response.json();
            return `🐱 **Gatito Aleatorio:**\n\n${data[0].url}\n\n(Copia el link para ver la imagen)`;
            
        } catch (error) {
            return '⚠️ Error al obtener imagen de gato.';
        }
    }

    async getAdvice() {
        try {
            // Advice Slip API - Free, no key needed
            const url = 'https://api.adviceslip.com/advice';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '💡 No pude obtener un consejo en este momento.';
            }
            
            const data = await response.json();
            return `💡 **Consejo del Día:**\n\n${data.slip.advice}`;
            
        } catch (error) {
            return '⚠️ Error al obtener consejos.';
        }
    }

    async getNews() {
        try {
            // News API - Using free tier without key (limited)
            // Alternative: Using RSS feeds through RSS2JSON (free, no key)
            const url = 'https://api.rss2json.com/v1/api.json?rss_url=https://feeds.bbci.co.uk/news/world/rss.xml';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '📰 No pude obtener noticias en este momento.';
            }
            
            const data = await response.json();
            const items = data.items.slice(0, 5);
            
            let newsText = '📰 **Últimas Noticias (BBC World):**\n\n';
            items.forEach((item, index) => {
                newsText += `${index + 1}. ${item.title}\n`;
            });
            
            return newsText;
            
        } catch (error) {
            return '⚠️ Error al obtener noticias.';
        }
    }

    async getCryptoPrices() {
        try {
            // CoinGecko API - Free, no key needed
            const url = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,cardano&vs_currencies=usd';
            const response = await fetch(url);
            
            if (!response.ok) {
                return '💰 No pude obtener precios de criptomonedas en este momento.';
            }
            
            const data = await response.json();
            
            return `💰 **Precios de Criptomonedas:**\n\n` +
                   `₿ Bitcoin: $${data.bitcoin.usd.toLocaleString()}\n` +
                   `Ξ Ethereum: $${data.ethereum.usd.toLocaleString()}\n` +
                   `₳ Cardano: $${data.cardano.usd.toLocaleString()}\n\n` +
                   `📊 Datos en tiempo real (CoinGecko)`;
            
        } catch (error) {
            return '⚠️ Error al obtener precios de criptomonedas.';
        }
    }

    async getCountryInfo(country) {
        try {
            // REST Countries API - Free, no key needed
            const url = `https://restcountries.com/v3.1/name/${encodeURIComponent(country)}`;
            const response = await fetch(url);
            
            if (!response.ok) {
                return `❌ No encontré información sobre "${country}".`;
            }
            
            const data = await response.json();
            const info = data[0];
            
            const name = info.name.common;
            const capital = info.capital ? info.capital[0] : 'N/A';
            const population = info.population.toLocaleString();
            const region = info.region;
            const languages = Object.values(info.languages || {}).join(', ');
            const currency = Object.values(info.currencies || {})[0];
            
            return `🌍 **${name}**\n\n` +
                   `Capital: ${capital}\n` +
                   `Población: ${population}\n` +
                   `Región: ${region}\n` +
                   `Idiomas: ${languages}\n` +
                   `Moneda: ${currency ? currency.name : 'N/A'} (${currency ? currency.symbol : 'N/A'})\n` +
                   `Bandera: ${info.flag}`;
            
        } catch (error) {
            return `⚠️ Error al obtener información del país.`;
        }
    }
}

const aiSystem = new AISystem();

// ========================================
// UI FUNCTIONS
// ========================================

function translate(lang = STATE.currentLanguage) {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            el.textContent = TRANSLATIONS[lang][key];
        }
    });

    // Translate placeholders
    const placeholders = document.querySelectorAll('[data-i18n-placeholder]');
    placeholders.forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            el.placeholder = TRANSLATIONS[lang][key];
        }
    });

    // Translate select options
    const options = document.querySelectorAll('[data-i18n-option]');
    options.forEach(opt => {
        const key = opt.getAttribute('data-i18n-option');
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            opt.textContent = TRANSLATIONS[lang][key];
        }
    });

    STATE.currentLanguage = lang;
    saveState();
}

function switchSpecialty(specialty) {
    // Update active specialty tab
    document.querySelectorAll('.specialty-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.specialty === specialty);
    });

    // Update active topics list
    document.querySelectorAll('.topics-list').forEach(list => {
        list.classList.toggle('active', list.dataset.specialty === specialty);
    });

    // Update chat title
    const titleMap = {
        general: 'General Chat',
        science: 'Ciencia',
        math: 'Matemáticas'
    };
    document.getElementById('chatTitle').textContent = titleMap[specialty] || 'General Chat';

    STATE.currentSpecialty = specialty;
    saveState();
}

function addMessage(content, isUser = false) {
    const messagesContainer = document.getElementById('chatMessages');
    const welcomeMessage = messagesContainer.querySelector('.welcome-message');
    if (welcomeMessage) {
        welcomeMessage.remove();
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'ai'}`;
    
    const time = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    
    messageDiv.innerHTML = `
        <div class="message-avatar">${isUser ? '👤' : '🍓'}</div>
        <div class="message-content">
            <div class="message-bubble">${content.replace(/\n/g, '<br>')}</div>
            <span class="message-time">${time}</span>
        </div>
    `;

    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Add to history
    STATE.chatHistory.push({
        content,
        isUser,
        time: new Date().toISOString(),
        specialty: STATE.currentSpecialty
    });

    saveState();
}

async function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;

    // Add user message
    addMessage(message, true);
    input.value = '';
    input.style.height = 'auto';

    // Show loading
    const loadingOverlay = document.getElementById('loadingOverlay');
    loadingOverlay.style.display = 'flex';

    try {
        // Generate AI response
        const response = await aiSystem.generateResponse(
            message,
            STATE.currentSpecialty,
            STATE.currentMode
        );

        // Hide loading
        setTimeout(() => {
            loadingOverlay.style.display = 'none';
            addMessage(response, false);
        }, 500);

    } catch (error) {
        loadingOverlay.style.display = 'none';
        addMessage('Lo siento, ocurrió un error al procesar tu mensaje.', false);
    }
}

function clearChat() {
    const messagesContainer = document.getElementById('chatMessages');
    messagesContainer.innerHTML = `
        <div class="welcome-message">
            <div class="welcome-icon">🍓</div>
            <h2 data-i18n="welcomeTitle">¡Bienvenido a Stroburry IA!</h2>
            <p data-i18n="welcomeMessage">Tu asistente inteligente con calculadora científica, 100 fórmulas, y conexión a internet.</p>
            <div class="features-grid">
                <div class="feature-card">
                    <i class="fas fa-calculator"></i>
                    <span data-i18n="calcFeature">Calculadora Científica</span>
                </div>
                <div class="feature-card">
                    <i class="fas fa-flask"></i>
                    <span data-i18n="formulasFeature">100 Fórmulas</span>
                </div>
                <div class="feature-card">
                    <i class="fas fa-globe"></i>
                    <span data-i18n="internetFeature">Internet Mode</span>
                </div>
                <div class="feature-card">
                    <i class="fas fa-language"></i>
                    <span data-i18n="multiLang">5 Idiomas</span>
                </div>
            </div>
        </div>
    `;
    STATE.chatHistory = [];
    saveState();
    translate(STATE.currentLanguage);
}

function downloadChat() {
    const chatData = {
        date: new Date().toISOString(),
        specialty: STATE.currentSpecialty,
        language: STATE.currentLanguage,
        messages: STATE.chatHistory
    };

    const dataStr = JSON.stringify(chatData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `stroburry-chat-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    STATE.isDarkMode = document.body.classList.contains('dark-mode');
    
    const btn = document.getElementById('darkModeBtn');
    const icon = btn.querySelector('i');
    const text = btn.querySelector('span');
    
    if (STATE.isDarkMode) {
        icon.className = 'fas fa-sun';
        text.textContent = 'Light Mode';
    } else {
        icon.className = 'fas fa-moon';
        text.textContent = 'Dark Mode';
    }
    
    saveState();
}

function activateAdmin() {
    const code = document.getElementById('adminCode').value;
    
    if (code === STATE.adminCode) {
        STATE.isAdminActive = true;
        document.getElementById('adminPanel').style.display = 'block';
        addMessage('✅ ¡Modo admin activado!', false);
        document.getElementById('adminCode').value = ''; // Clear code input
        
        // Auto-load lists
        updateBlockedWordsList();
        viewUnknownQuestions(); // Show unknown questions automatically
        
        saveState();
    } else {
        const input = document.getElementById('adminCode');
        input.classList.add('shake');
        setTimeout(() => input.classList.remove('shake'), 500);
        addMessage('❌ Código admin incorrecto.', false);
    }
}

function deactivateAdmin() {
    STATE.isAdminActive = false;
    document.getElementById('adminPanel').style.display = 'none';
    addMessage('🔒 Modo admin desactivado.', false);
    saveState();
}

function teachStroburry() {
    const question = document.getElementById('teachQuestion').value.trim();
    const answer = document.getElementById('teachAnswer').value.trim();
    
    if (!question || !answer) {
        alert('Por favor completa ambos campos.');
        return;
    }
    
    // Normalize question for storage
    const normalizedQuestion = question.toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[¿?¡!.,;:]/g, '')
        .trim();
    
    STATE.learnedData[normalizedQuestion] = answer;
    
    // Remove from unknown questions if it exists
    const unknownIndex = STATE.unknownQuestions.findIndex(q => {
        const normalizedUnknown = q.question.toLowerCase()
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
            .replace(/[¿?¡!.,;:]/g, '')
            .trim();
        return normalizedUnknown === normalizedQuestion || 
               normalizedQuestion.includes(normalizedUnknown) ||
               normalizedUnknown.includes(normalizedQuestion);
    });
    
    if (unknownIndex !== -1) {
        STATE.unknownQuestions.splice(unknownIndex, 1);
        viewUnknownQuestions(); // Refresh the list
    }
    
    saveState();
    
    addMessage(`📚 ¡Aprendí algo nuevo!\n\nPregunta: ${question}\nRespuesta: ${answer}\n\n✅ Ahora puedo responder variaciones de esta pregunta sin importar la ortografía.`, false);
    
    document.getElementById('teachQuestion').value = '';
    document.getElementById('teachAnswer').value = '';
}

function addBlockedWord() {
    const word = document.getElementById('blockWordInput').value.trim();
    
    if (!word) {
        alert('Ingresa una palabra para bloquear.');
        return;
    }
    
    if (STATE.blockedWords.includes(word.toLowerCase())) {
        alert('Esta palabra ya está bloqueada.');
        return;
    }
    
    STATE.blockedWords.push(word.toLowerCase());
    saveState();
    updateBlockedWordsList();
    
    document.getElementById('blockWordInput').value = '';
    addMessage(`🚫 Palabra bloqueada: "${word}"`, false);
}

function updateBlockedWordsList() {
    const listContainer = document.getElementById('blockedWordsList');
    
    if (STATE.blockedWords.length === 0) {
        listContainer.innerHTML = '<p style="color: var(--text-secondary); font-size: 12px; padding: 8px;">No hay palabras bloqueadas.</p>';
        return;
    }
    
    listContainer.innerHTML = STATE.blockedWords.map((word, index) => `
        <div class="blocked-item">
            <span>${word}</span>
            <button onclick="removeBlockedWord(${index})"><i class="fas fa-times"></i></button>
        </div>
    `).join('');
}

function removeBlockedWord(index) {
    const word = STATE.blockedWords[index];
    STATE.blockedWords.splice(index, 1);
    saveState();
    updateBlockedWordsList();
    addMessage(`✅ Palabra desbloqueada: "${word}"`, false);
}

function viewBlockedWords() {
    if (STATE.blockedWords.length === 0) {
        addMessage('No hay palabras bloqueadas actualmente.', false);
    } else {
        const list = STATE.blockedWords.map(w => `• ${w}`).join('\n');
        addMessage(`🚫 Palabras bloqueadas (${STATE.blockedWords.length}):\n\n${list}`, false);
    }
}

function clearBlockedWords() {
    if (confirm('¿Estás seguro de que quieres eliminar todas las palabras bloqueadas?')) {
        STATE.blockedWords = [];
        saveState();
        updateBlockedWordsList();
        addMessage('✅ Todas las palabras bloqueadas han sido eliminadas.', false);
    }
}

function saveMemory() {
    const memoryData = {
        learnedData: STATE.learnedData,
        blockedWords: STATE.blockedWords,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('stroburry_memory', JSON.stringify(memoryData));
    addMessage('💾 Memoria guardada exitosamente.', false);
}

function clearMemory() {
    if (confirm('¿Estás seguro de que quieres borrar toda la memoria aprendida?')) {
        STATE.learnedData = {};
        saveState();
        addMessage('🗑️ Memoria limpiada.', false);
    }
}

function exportMemory() {
    const memoryData = {
        learnedData: STATE.learnedData,
        blockedWords: STATE.blockedWords,
        exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(memoryData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `stroburry-memory-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    
    addMessage('📤 Memoria exportada exitosamente.', false);
}

function importMemory() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();
        
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target.result);
                
                if (data.learnedData) {
                    STATE.learnedData = { ...STATE.learnedData, ...data.learnedData };
                }
                if (data.blockedWords) {
                    STATE.blockedWords = [...new Set([...STATE.blockedWords, ...data.blockedWords])];
                    updateBlockedWordsList();
                }
                
                saveState();
                addMessage('📥 Memoria importada exitosamente.', false);
            } catch (error) {
                addMessage('❌ Error al importar memoria: archivo inválido.', false);
            }
        };
        
        reader.readAsText(file);
    };
    
    input.click();
}

function viewUnknownQuestions() {
    const container = document.getElementById('unknownQuestionsList');
    
    if (!STATE.unknownQuestions || STATE.unknownQuestions.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary); font-size: 12px; padding: 8px; text-align: center;">No hay preguntas sin respuesta.</p>';
        return;
    }
    
    // Sort by count (most asked first)
    const sorted = [...STATE.unknownQuestions].sort((a, b) => b.count - a.count);
    
    container.innerHTML = sorted.map((item, index) => `
        <div class="unknown-item">
            <div style="flex: 1;">
                <div class="unknown-question">${item.question}</div>
                <div class="unknown-meta">Preguntado ${item.count} ${item.count === 1 ? 'vez' : 'veces'}</div>
            </div>
            <div class="unknown-actions">
                <button class="teach-btn-mini" onclick="teachFromUnknown(${index})">
                    <i class="fas fa-graduation-cap"></i> Enseñar
                </button>
                <button class="delete-btn-mini" onclick="deleteUnknownQuestion(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function teachFromUnknown(index) {
    const sorted = [...STATE.unknownQuestions].sort((a, b) => b.count - a.count);
    const question = sorted[index].question;
    
    // Auto-fill the teach form
    document.getElementById('teachQuestion').value = question;
    document.getElementById('teachAnswer').focus();
    
    // Scroll to teach section
    document.getElementById('teachAnswer').scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    addMessage(`💡 Ahora puedes enseñarme la respuesta para: "${question}"`, false);
}

function deleteUnknownQuestion(index) {
    const sorted = [...STATE.unknownQuestions].sort((a, b) => b.count - a.count);
    const questionToDelete = sorted[index].question;
    
    // Find and remove from original array
    const originalIndex = STATE.unknownQuestions.findIndex(q => q.question === questionToDelete);
    if (originalIndex !== -1) {
        STATE.unknownQuestions.splice(originalIndex, 1);
        saveState();
        viewUnknownQuestions();
        addMessage(`🗑️ Pregunta eliminada de la lista.`, false);
    }
}

function clearUnknownQuestions() {
    if (confirm('¿Estás seguro de que quieres limpiar todas las preguntas sin respuesta?')) {
        STATE.unknownQuestions = [];
        saveState();
        viewUnknownQuestions();
        addMessage('🗑️ Lista de preguntas sin respuesta limpiada.', false);
    }
}

function saveState() {
    localStorage.setItem('stroburry_state', JSON.stringify(STATE));
}

function loadState() {
    const savedState = localStorage.getItem('stroburry_state');
    if (savedState) {
        const loaded = JSON.parse(savedState);
        Object.assign(STATE, loaded);
    }

    const savedMemory = localStorage.getItem('stroburry_memory');
    if (savedMemory) {
        const memory = JSON.parse(savedMemory);
        STATE.learnedData = memory.learnedData || {};
        STATE.blockedWords = memory.blockedWords || [];
    }

    // Apply saved state to UI
    document.getElementById('languageSelect').value = STATE.currentLanguage;
    document.getElementById('modeSelect').value = STATE.currentMode;
    
    if (STATE.isDarkMode) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }

    translate(STATE.currentLanguage);
    switchSpecialty(STATE.currentSpecialty);
    
    if (STATE.isAdminActive) {
        document.getElementById('adminPanel').style.display = 'block';
        updateBlockedWordsList();
        viewUnknownQuestions(); // Load unknown questions if admin is active
    }
    
    updateBlockedWordsList();
}

// ========================================
// EVENT LISTENERS
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    loadState();

    // Specialty tabs
    document.querySelectorAll('.specialty-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            switchSpecialty(tab.dataset.specialty);
        });
    });

    // Language selector
    document.getElementById('languageSelect').addEventListener('change', (e) => {
        translate(e.target.value);
    });

    // Mode selector
    document.getElementById('modeSelect').addEventListener('change', (e) => {
        STATE.currentMode = e.target.value;
        saveState();
        
        const status = e.target.value === 'internet' ? 
            'Stroburry IA (Modo Internet Activo)' : 
            'Stroburry IA (Offline + Internet Mode)';
        document.getElementById('statusText').textContent = status;
    });

    // Admin activation
    document.getElementById('activateAdmin').addEventListener('click', activateAdmin);
    document.getElementById('deactivateAdmin').addEventListener('click', deactivateAdmin);
    document.getElementById('adminCode').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') activateAdmin();
    });

    // Admin features
    document.getElementById('teachBtn').addEventListener('click', teachStroburry);
    document.getElementById('addBlockBtn').addEventListener('click', addBlockedWord);
    document.getElementById('viewBlockBtn').addEventListener('click', viewBlockedWords);
    document.getElementById('clearBlockBtn').addEventListener('click', clearBlockedWords);
    document.getElementById('saveMemoryBtn').addEventListener('click', saveMemory);
    document.getElementById('clearMemoryBtn').addEventListener('click', clearMemory);
    document.getElementById('exportMemoryBtn').addEventListener('click', exportMemory);
    document.getElementById('importMemoryBtn').addEventListener('click', importMemory);
    document.getElementById('viewUnknownBtn').addEventListener('click', viewUnknownQuestions);
    document.getElementById('clearUnknownBtn').addEventListener('click', clearUnknownQuestions);

    // Action buttons
    document.getElementById('darkModeBtn').addEventListener('click', toggleDarkMode);
    document.getElementById('clearChatBtn').addEventListener('click', clearChat);
    document.getElementById('downloadChatBtn').addEventListener('click', downloadChat);

    // Chat input
    const chatInput = document.getElementById('chatInput');
    chatInput.addEventListener('input', () => {
        chatInput.style.height = 'auto';
        chatInput.style.height = Math.min(chatInput.scrollHeight, 150) + 'px';
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Send button
    document.getElementById('sendBtn').addEventListener('click', sendMessage);

    // Menu toggle for mobile
    document.getElementById('menuToggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('active');
    });

    // Calculator modal controls
    document.getElementById('calcFloatingBtn').addEventListener('click', () => {
        document.getElementById('calcModal').classList.add('active');
    });

    document.getElementById('closeCalc').addEventListener('click', () => {
        document.getElementById('calcModal').classList.remove('active');
    });

    document.getElementById('calcModal').addEventListener('click', (e) => {
        if (e.target.id === 'calcModal') {
            document.getElementById('calcModal').classList.remove('active');
        }
    });

    // Translator modal controls
    document.getElementById('translateFloatingBtn').addEventListener('click', () => {
        document.getElementById('translateModal').classList.add('active');
    });

    document.getElementById('closeTranslate').addEventListener('click', () => {
        document.getElementById('translateModal').classList.remove('active');
    });

    document.getElementById('translateModal').addEventListener('click', (e) => {
        if (e.target.id === 'translateModal') {
            document.getElementById('translateModal').classList.remove('active');
        }
    });

    // Auto-translate on input (with debounce)
    let translateTimeout;
    document.getElementById('translateInput').addEventListener('input', () => {
        clearTimeout(translateTimeout);
        translateTimeout = setTimeout(() => {
            translateText();
        }, 1000);
    });

    // Globe modal controls
    document.getElementById('globeFloatingBtn').addEventListener('click', () => {
        console.log('🌍 Botón globo clickeado');
        const modal = document.getElementById('globeModal');
        modal.classList.add('active');
        console.log('📦 Modal activado');
        
        setTimeout(() => {
            console.log('⏰ Iniciando globo...');
            initGlobe();
        }, 100);
    });

    document.getElementById('closeGlobe').addEventListener('click', () => {
        console.log('❌ Cerrando globo');
        document.getElementById('globeModal').classList.remove('active');
        stopGlobeAnimation();
    });

    document.getElementById('globeModal').addEventListener('click', (e) => {
        if (e.target.id === 'globeModal') {
            console.log('❌ Click fuera del globo - cerrando');
            document.getElementById('globeModal').classList.remove('active');
            stopGlobeAnimation();
        }
    });

    console.log('🍓 Stroburry IA initialized successfully!');
});

// ========================================
// SCIENTIFIC CALCULATOR FUNCTIONS
// ========================================

let calcCurrentValue = '0';
let calcLastAnswer = 0;
let calcAngleMode = 'deg'; // 'deg' or 'rad'

function calcInput(value) {
    // Remove initial zero when first input
    if (calcCurrentValue === '0' && value !== '.') {
        calcCurrentValue = value;
    } else {
        calcCurrentValue += value;
    }
    updateCalcDisplay();
}

function calcFunction(fn) {
    switch(fn) {
        case 'π':
            // Remove initial zero before adding π
            if (calcCurrentValue === '0') {
                calcCurrentValue = 'π';
            } else {
                calcCurrentValue += 'π';
            }
            break;
        case 'e':
            if (calcCurrentValue === '0') {
                calcCurrentValue = 'e';
            } else {
                calcCurrentValue += 'e';
            }
            break;
        case 'sin':
        case 'cos':
        case 'tan':
            if (calcCurrentValue === '0') {
                calcCurrentValue = fn + '(';
            } else {
                calcCurrentValue += fn + '(';
            }
            break;
        case 'sqrt':
            if (calcCurrentValue === '0') {
                calcCurrentValue = '√(';
            } else {
                calcCurrentValue += '√(';
            }
            break;
        case 'ln':
            if (calcCurrentValue === '0') {
                calcCurrentValue = 'ln(';
            } else {
                calcCurrentValue += 'ln(';
            }
            break;
        case 'log':
            if (calcCurrentValue === '0') {
                calcCurrentValue = 'log(';
            } else {
                calcCurrentValue += 'log(';
            }
            break;
        case 'pow':
            calcCurrentValue += '^';
            break;
        case 'ans':
            if (calcCurrentValue === '0') {
                calcCurrentValue = calcLastAnswer.toString();
            } else {
                calcCurrentValue += calcLastAnswer.toString();
            }
            break;
        case 'deg':
            calcAngleMode = 'deg';
            document.querySelector('[onclick="calcFunction(\'deg\')"]').style.background = 'var(--accent-gradient)';
            document.querySelector('[onclick="calcFunction(\'deg\')"]').style.color = 'white';
            document.querySelector('[onclick="calcFunction(\'rad\')"]').style.background = '';
            document.querySelector('[onclick="calcFunction(\'rad\')"]').style.color = '';
            break;
        case 'rad':
            calcAngleMode = 'rad';
            document.querySelector('[onclick="calcFunction(\'rad\')"]').style.background = 'var(--accent-gradient)';
            document.querySelector('[onclick="calcFunction(\'rad\')"]').style.color = 'white';
            document.querySelector('[onclick="calcFunction(\'deg\')"]').style.background = '';
            document.querySelector('[onclick="calcFunction(\'deg\')"]').style.color = '';
            break;
        case 'factorial':
            calcCurrentValue += '!';
            break;
        case 'exp':
            calcCurrentValue += 'e^';
            break;
        case 'inv':
            calcCurrentValue = '1/(' + calcCurrentValue + ')';
            break;
    }
    updateCalcDisplay();
}

function calcClear() {
    calcCurrentValue = '0';
    updateCalcDisplay();
}

function calcEquals() {
    try {
        let expr = calcCurrentValue;
        
        // Handle implicit multiplication: )(  →  )*(
        expr = expr.replace(/\)\(/g, ')*(');
        // Handle implicit multiplication: 2( → 2*(
        expr = expr.replace(/(\d)\(/g, '$1*(');
        // Handle implicit multiplication: )2 → )*2
        expr = expr.replace(/\)(\d)/g, ')*$1');
        
        // Replace symbols
        expr = expr.replace(/π/g, Math.PI);
        expr = expr.replace(/\be\b/g, Math.E);
        expr = expr.replace(/×/g, '*');
        expr = expr.replace(/÷/g, '/');
        expr = expr.replace(/−/g, '-');
        
        // Handle square root
        expr = expr.replace(/√\(([^)]+)\)/g, 'Math.sqrt($1)');
        
        // Handle trig functions (convert to radians if needed)
        if (calcAngleMode === 'deg') {
            expr = expr.replace(/sin\(([^)]+)\)/g, 'Math.sin(($1)*Math.PI/180)');
            expr = expr.replace(/cos\(([^)]+)\)/g, 'Math.cos(($1)*Math.PI/180)');
            expr = expr.replace(/tan\(([^)]+)\)/g, 'Math.tan(($1)*Math.PI/180)');
        } else {
            expr = expr.replace(/sin\(([^)]+)\)/g, 'Math.sin($1)');
            expr = expr.replace(/cos\(([^)]+)\)/g, 'Math.cos($1)');
            expr = expr.replace(/tan\(([^)]+)\)/g, 'Math.tan($1)');
        }
        
        // Handle logarithms
        expr = expr.replace(/ln\(([^)]+)\)/g, 'Math.log($1)');
        expr = expr.replace(/log\(([^)]+)\)/g, 'Math.log10($1)');
        
        // Handle power
        expr = expr.replace(/\^/g, '**');
        
        // Handle factorial
        expr = expr.replace(/(\d+)!/g, (match, num) => {
            let n = parseInt(num);
            let result = 1;
            for (let i = 2; i <= n; i++) result *= i;
            return result;
        });
        
        // Evaluate
        const result = eval(expr);
        calcLastAnswer = result;
        calcCurrentValue = result.toString();
        updateCalcDisplay();
        
    } catch (error) {
        calcCurrentValue = 'Error';
        updateCalcDisplay();
        setTimeout(() => {
            calcCurrentValue = '0';
            updateCalcDisplay();
        }, 1500);
    }
}

function updateCalcDisplay() {
    document.getElementById('calcDisplay').textContent = calcCurrentValue;
}

// ========================================
// TRANSLATOR FUNCTIONS
// ========================================

function swapLanguages() {
    const from = document.getElementById('translateFrom');
    const to = document.getElementById('translateTo');
    const input = document.getElementById('translateInput');
    const output = document.getElementById('translateOutput');
    
    // Swap select values
    const tempValue = from.value;
    from.value = to.value;
    to.value = tempValue;
    
    // Swap text content
    const tempText = input.value;
    input.value = output.value;
    output.value = tempText;
}

async function translateText() {
    const from = document.getElementById('translateFrom').value;
    const to = document.getElementById('translateTo').value;
    const text = document.getElementById('translateInput').value.trim();
    const output = document.getElementById('translateOutput');
    
    if (!text) {
        output.value = '';
        return;
    }
    
    output.value = 'Traduciendo...';
    
    try {
        // Using MyMemory Translation API (free, no key needed)
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from === 'auto' ? '' : from}|${to}`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.responseData && data.responseData.translatedText) {
            output.value = data.responseData.translatedText;
        } else {
            output.value = 'Error: No se pudo traducir el texto.';
        }
    } catch (error) {
        console.error('Translation error:', error);
        output.value = 'Error: No se pudo conectar al servicio de traducción.';
    }
}

// ========================================
// 3D GLOBE FUNCTIONS
// ========================================

let globeScene, globeCamera, globeRenderer, globe, globeControls;
let globeAnimationId;
let autoRotate = false;
let targetZoom = 3;
let targetRotation = { x: 0, y: -Math.PI / 2 };
let velocity = { x: 0, y: 0 };
let clouds, starField; // References to animated objects

function initGlobe() {
    console.log('🚀 initGlobe() llamada');
    
    const canvas = document.getElementById('globeCanvas');
    console.log('📍 Canvas encontrado:', canvas ? 'SÍ' : 'NO');
    
    if (!canvas) {
        console.error('❌ Canvas no encontrado');
        alert('Error: Canvas no encontrado. Verifica el HTML.');
        return;
    }
    
    const container = canvas.parentElement;
    console.log('📦 Container:', container ? 'SÍ' : 'NO');
    
    console.log('🌍 Configurando canvas...');
    
    // Set canvas size
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;
    
    console.log(`📏 Canvas size: ${canvas.width}x${canvas.height}`);
    
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        console.error('❌ Canvas 2D no soportado');
        document.getElementById('locationInfo').innerHTML = '<div class="location-name">❌ Canvas no soportado</div>';
        alert('Error: Tu navegador no soporta Canvas 2D');
        return;
    }
    
    console.log('✅ Context 2D obtenido');
    
    // Globe state
    let rotationX = 0;
    let rotationY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;
    let isDragging = false;
    let lastMouseX = 0;
    let lastMouseY = 0;
    let zoom = 1;
    
    // Mouse controls
    canvas.addEventListener('mousedown', (e) => {
        isDragging = true;
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
        autoRotate = false;
    });
    
    canvas.addEventListener('mousemove', (e) => {
        if (isDragging) {
            const deltaX = e.clientX - lastMouseX;
            const deltaY = e.clientY - lastMouseY;
            targetRotationY += deltaX * 0.01;
            targetRotationX += deltaY * 0.01;
            targetRotationX = Math.max(-Math.PI / 4, Math.min(Math.PI / 4, targetRotationX));
            lastMouseX = e.clientX;
            lastMouseY = e.clientY;
        }
    });
    
    canvas.addEventListener('mouseup', () => {
        isDragging = false;
    });
    
    canvas.addEventListener('mouseleave', () => {
        isDragging = false;
    });
    
    canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        zoom += e.deltaY * -0.001;
        zoom = Math.max(0.5, Math.min(2, zoom));
    });
    
    // Touch controls
    let touchStartX = 0;
    let touchStartY = 0;
    
    canvas.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        autoRotate = false;
    });
    
    canvas.addEventListener('touchmove', (e) => {
        e.preventDefault();
        const deltaX = e.touches[0].clientX - touchStartX;
        const deltaY = e.touches[0].clientY - touchStartY;
        targetRotationY += deltaX * 0.01;
        targetRotationX += deltaY * 0.01;
        targetRotationX = Math.max(-Math.PI / 4, Math.min(Math.PI / 4, targetRotationX));
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    });
    
    // Resize
    window.addEventListener('resize', () => {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
    });
    
    // Draw stars
    const stars = [];
    for (let i = 0; i < 200; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5,
            opacity: Math.random() * 0.5 + 0.5
        });
    }
    
    // Draw function
    function drawGlobe() {
        // TEST: Draw red rectangle to verify canvas works
        ctx.fillStyle = 'red';
        ctx.fillRect(10, 10, 100, 100);
        
        // Clear canvas
        ctx.fillStyle = '#000510';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw stars
        stars.forEach(star => {
            ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fill();
        });
        
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.min(canvas.width, canvas.height) * 0.35 * zoom;
        
        // Smooth rotation
        rotationX += (targetRotationX - rotationX) * 0.1;
        rotationY += (targetRotationY - rotationY) * 0.1;
        
        if (autoRotate) {
            targetRotationY += 0.005;
        }
        
        // Draw atmosphere glow
        const gradient = ctx.createRadialGradient(centerX, centerY, radius * 0.8, centerX, centerY, radius * 1.3);
        gradient.addColorStop(0, 'rgba(100, 150, 255, 0)');
        gradient.addColorStop(0.7, 'rgba(100, 150, 255, 0.3)');
        gradient.addColorStop(1, 'rgba(100, 150, 255, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius * 1.3, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw ocean (main sphere)
        const oceanGradient = ctx.createRadialGradient(
            centerX - radius * 0.3, centerY - radius * 0.3, 0,
            centerX, centerY, radius
        );
        oceanGradient.addColorStop(0, '#4a9eff');
        oceanGradient.addColorStop(0.5, '#2196f3');
        oceanGradient.addColorStop(1, '#0d47a1');
        ctx.fillStyle = oceanGradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw continents (simplified)
        ctx.fillStyle = '#4a7c59';
        ctx.globalAlpha = 0.8;
        
        // Function to draw rotated ellipse (continent)
        function drawContinent(offsetX, offsetY, width, height, angle = 0) {
            const x = centerX + offsetX * radius * Math.cos(rotationY);
            const y = centerY + offsetY * radius + Math.sin(rotationX) * offsetY * radius * 0.3;
            
            // Only draw if on visible hemisphere
            const z = Math.sin(rotationY) * offsetX;
            if (z > -0.3) {
                const scale = 1 - Math.abs(z) * 0.5;
                ctx.save();
                ctx.translate(x, y);
                ctx.rotate(angle + rotationY * 0.3);
                ctx.scale(scale, scale);
                ctx.beginPath();
                ctx.ellipse(0, 0, width * radius * 0.4, height * radius * 0.3, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }
        
        // Draw simplified continents
        drawContinent(-0.5, -0.2, 0.4, 0.5, 0.2);  // North America
        drawContinent(-0.3, 0.4, 0.3, 0.4, 0);     // South America
        drawContinent(0.1, -0.1, 0.4, 0.3, 0);     // Europe
        drawContinent(0.2, 0.3, 0.4, 0.5, 0.1);    // Africa
        drawContinent(0.5, -0.2, 0.6, 0.4, -0.1);  // Asia
        drawContinent(0.6, 0.5, 0.25, 0.2, 0);     // Australia
        
        ctx.globalAlpha = 1;
        
        // Draw grid lines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = 1;
        
        // Latitude lines
        for (let lat = -60; lat <= 60; lat += 30) {
            ctx.beginPath();
            const latRad = (lat * Math.PI) / 180;
            const latRadius = Math.cos(latRad) * radius;
            const latY = centerY + Math.sin(latRad) * radius;
            ctx.ellipse(centerX, latY, latRadius, latRadius * 0.1, 0, 0, Math.PI * 2);
            ctx.stroke();
        }
        
        // Longitude lines
        for (let lon = 0; lon < 360; lon += 30) {
            ctx.beginPath();
            const lonRad = ((lon + rotationY * 180 / Math.PI) * Math.PI) / 180;
            for (let lat = -90; lat <= 90; lat += 5) {
                const latRad = (lat * Math.PI) / 180;
                const x = centerX + Math.sin(lonRad) * Math.cos(latRad) * radius;
                const y = centerY + Math.sin(latRad) * radius;
                const z = Math.cos(lonRad) * Math.cos(latRad);
                
                if (z > 0) {
                    if (lat === -90) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
            }
            ctx.stroke();
        }
        
        // Outer border
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.stroke();
    }
    
    // Animation loop
    function animate() {
        globeAnimationId = requestAnimationFrame(animate);
        drawGlobe();
    }
    
    console.log('🎬 Iniciando animación...');
    animate();
    
    // Test: Force first draw
    console.log('🎨 Primer dibujado forzado');
    drawGlobe();
    
    document.getElementById('locationInfo').innerHTML = '<div class="location-name">🌍 Planeta Tierra (Canvas 2D)</div><div class="location-coords">Arrastra para rotar • Scroll para zoom</div>';
    console.log('✅ Globo 2D funcionando - TODO LISTO');
}

function stopGlobeAnimation() {
    globeScene.background = new THREE.Color(0x000510); // Dark space background
    
    // Camera setup
    globeCamera = new THREE.PerspectiveCamera(
        50,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    globeCamera.position.z = 2.5;
    
    // Renderer setup
    globeRenderer = new THREE.WebGLRenderer({ 
        canvas: canvas, 
        antialias: true
    });
    globeRenderer.setSize(container.clientWidth, container.clientHeight);
    globeRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    console.log('📷 Cámara y renderer configurados');
    
    // EARTH - Simple but beautiful
    const earthGeometry = new THREE.SphereGeometry(1, 32, 32); // Less polygons = faster
    
    // Beautiful gradient material
    const earthMaterial = new THREE.MeshPhongMaterial({
        color: 0x2196f3,
        emissive: 0x0d47a1,
        specular: 0x88ccff,
        shininess: 25,
        flatShading: false
    });
    
    globe = new THREE.Mesh(earthGeometry, earthMaterial);
    globeScene.add(globe);
    
    console.log('🌎 Tierra creada');
    
    // Add simple grid for continents effect
    const gridGeometry = new THREE.SphereGeometry(1.01, 16, 16);
    const gridMaterial = new THREE.MeshBasicMaterial({
        color: 0x44aa88,
        wireframe: true,
        transparent: true,
        opacity: 0.3
    });
    const gridMesh = new THREE.Mesh(gridGeometry, gridMaterial);
    globeScene.add(gridMesh);
    
    console.log('🗺️ Grid agregado');
    
    // Atmosphere glow
    const glowGeometry = new THREE.SphereGeometry(1.2, 32, 32);
    const glowMaterial = new THREE.ShaderMaterial({
        uniforms: {},
        vertexShader: `
            varying vec3 vNormal;
            void main() {
                vNormal = normalize(normalMatrix * normal);
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `,
        fragmentShader: `
            varying vec3 vNormal;
            void main() {
                float intensity = pow(0.6 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
                gl_FragColor = vec4(0.3, 0.6, 1.0, 0.8) * intensity;
            }
        `,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        transparent: true
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    globeScene.add(glow);
    
    console.log('💫 Atmósfera agregada');
    
    // Stars
    const starsGeometry = new THREE.BufferGeometry();
    const starPositions = [];
    for (let i = 0; i < 3000; i++) {
        const x = (Math.random() - 0.5) * 1000;
        const y = (Math.random() - 0.5) * 1000;
        const z = (Math.random() - 0.5) * 1000;
        starPositions.push(x, y, z);
    }
    starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
    const starsMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 2,
        transparent: true,
        opacity: 0.8
    });
    starField = new THREE.Points(starsGeometry, starsMaterial);
    globeScene.add(starField);
    
    console.log('⭐ Estrellas agregadas');
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    globeScene.add(ambientLight);
    
    const sunLight = new THREE.DirectionalLight(0xffffff, 1.5);
    sunLight.position.set(5, 3, 5);
    globeScene.add(sunLight);
    
    const fillLight = new THREE.DirectionalLight(0x4488ff, 0.5);
    fillLight.position.set(-5, -3, -5);
    globeScene.add(fillLight);
    
    console.log('💡 Luces configuradas');
    
    // Mouse/Touch controls
    let isDragging = false;
    let previousMouse = { x: 0, y: 0 };
    
    canvas.addEventListener('mousedown', (e) => {
        isDragging = true;
        previousMouse = { x: e.clientX, y: e.clientY };
    });
    
    canvas.addEventListener('mousemove', (e) => {
        if (isDragging) {
            const deltaX = e.clientX - previousMouse.x;
            const deltaY = e.clientY - previousMouse.y;
            
            targetRotation.y += deltaX * 0.01;
            targetRotation.x += deltaY * 0.01;
            targetRotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, targetRotation.x));
            
            previousMouse = { x: e.clientX, y: e.clientY };
            autoRotate = false;
        }
    });
    
    canvas.addEventListener('mouseup', () => isDragging = false);
    canvas.addEventListener('mouseleave', () => isDragging = false);
    
    // Zoom
    canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        targetZoom += e.deltaY * 0.001;
        targetZoom = Math.max(1.5, Math.min(5, targetZoom));
    });
    
    // Touch
    let touchStart = null;
    canvas.addEventListener('touchstart', (e) => {
        touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    });
    
    canvas.addEventListener('touchmove', (e) => {
        if (touchStart) {
            const deltaX = e.touches[0].clientX - touchStart.x;
            const deltaY = e.touches[0].clientY - touchStart.y;
            
            targetRotation.y += deltaX * 0.01;
            targetRotation.x += deltaY * 0.01;
            targetRotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, targetRotation.x));
            
            touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
            autoRotate = false;
        }
    });
    
    canvas.addEventListener('touchend', () => touchStart = null);
    
    // Resize
    window.addEventListener('resize', () => {
        if (globeCamera && globeRenderer) {
            globeCamera.aspect = container.clientWidth / container.clientHeight;
            globeCamera.updateProjectionMatrix();
            globeRenderer.setSize(container.clientWidth, container.clientHeight);
        }
    });
    
    // Update info
    document.getElementById('locationInfo').innerHTML = '<div class="location-name">🌍 Planeta Tierra</div><div class="location-coords">Arrastra para rotar • Scroll para zoom</div>';
    
    // Animation loop
    function animate() {
        globeAnimationId = requestAnimationFrame(animate);
        
        // Smooth zoom
        globeCamera.position.z += (targetZoom - globeCamera.position.z) * 0.1;
        
        // Smooth rotation
        globe.rotation.x += (targetRotation.x - globe.rotation.x) * 0.1;
        globe.rotation.y += (targetRotation.y - globe.rotation.y) * 0.1;
        gridMesh.rotation.x = globe.rotation.x;
        gridMesh.rotation.y = globe.rotation.y;
        
        // Auto-rotate
        if (autoRotate) {
            targetRotation.y += 0.003;
        }
        
        // Rotate stars slowly
        starField.rotation.y += 0.0002;
        
        // Render
        globeRenderer.render(globeScene, globeCamera);
    }
    
    animate();
    console.log('✅ Globo 3D funcionando');
}

function stopGlobeAnimation() {
    
    // Create beautiful starfield background
    const starsGeometry = new THREE.BufferGeometry();
    const starsMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 2,
        transparent: true,
        opacity: 0.8
    });
    
    const starsVertices = [];
    for (let i = 0; i < 6000; i++) {
        const x = (Math.random() - 0.5) * 2000;
        const y = (Math.random() - 0.5) * 2000;
        const z = (Math.random() - 0.5) * 2000;
        starsVertices.push(x, y, z);
    }
    
    starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsVertices, 3));
    starField = new THREE.Points(starsGeometry, starsMaterial);
    globeScene.add(starField);
    
    // Camera setup
    globeCamera = new THREE.PerspectiveCamera(
        45,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    globeCamera.position.z = 3;
    
    // Renderer setup
    globeRenderer = new THREE.WebGLRenderer({ 
        canvas: canvas, 
        antialias: true,
        alpha: true 
    });
    globeRenderer.setSize(container.clientWidth, container.clientHeight);
    globeRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Create Earth with procedural texture
    const geometry = new THREE.SphereGeometry(1, 64, 64);
    
    // Create canvas texture for Earth
    const textureCanvas = document.createElement('canvas');
    textureCanvas.width = 2048;
    textureCanvas.height = 1024;
    const ctx = textureCanvas.getContext('2d');
    
    // Ocean background
    const oceanGradient = ctx.createLinearGradient(0, 0, 0, 1024);
    oceanGradient.addColorStop(0, '#1a4d7a');
    oceanGradient.addColorStop(0.5, '#2d5f9f');
    oceanGradient.addColorStop(1, '#1a4d7a');
    ctx.fillStyle = oceanGradient;
    ctx.fillRect(0, 0, 2048, 1024);
    
    // Draw continents (simplified shapes)
    ctx.fillStyle = '#4a7c59';
    
    // North America
    ctx.beginPath();
    ctx.ellipse(300, 350, 200, 250, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // South America
    ctx.beginPath();
    ctx.ellipse(450, 650, 120, 200, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Europe
    ctx.beginPath();
    ctx.ellipse(1024, 300, 150, 120, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Africa
    ctx.beginPath();
    ctx.ellipse(1100, 550, 180, 250, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Asia
    ctx.beginPath();
    ctx.ellipse(1500, 350, 300, 200, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Australia
    ctx.beginPath();
    ctx.ellipse(1700, 750, 120, 100, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Add some texture variation
    for (let i = 0; i < 500; i++) {
        ctx.fillStyle = `rgba(74, 124, 89, ${Math.random() * 0.3})`;
        const x = Math.random() * 2048;
        const y = Math.random() * 1024;
        const r = Math.random() * 30 + 10;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Create THREE.js texture from canvas
    const earthTexture = new THREE.CanvasTexture(textureCanvas);
    earthTexture.needsUpdate = true;
    
    // Earth material
    const earthMaterial = new THREE.MeshPhongMaterial({
        map: earthTexture,
        specular: new THREE.Color(0x333333),
        shininess: 15,
        emissive: new THREE.Color(0x112244),
        emissiveIntensity: 0.1
    });
    
    globe = new THREE.Mesh(geometry, earthMaterial);
    globe.rotation.y = -Math.PI / 2;
    globeScene.add(globe);
    
    // Cloud layer
    const cloudGeometry = new THREE.SphereGeometry(1.01, 64, 64);
    const cloudCanvas = document.createElement('canvas');
    cloudCanvas.width = 1024;
    cloudCanvas.height = 512;
    const cloudCtx = cloudCanvas.getContext('2d');
    
    // Draw clouds
    cloudCtx.fillStyle = 'rgba(0,0,0,0)';
    cloudCtx.fillRect(0, 0, 1024, 512);
    
    for (let i = 0; i < 200; i++) {
        const x = Math.random() * 1024;
        const y = Math.random() * 512;
        const r = Math.random() * 50 + 20;
        const gradient = cloudCtx.createRadialGradient(x, y, 0, x, y, r);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.4)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        cloudCtx.fillStyle = gradient;
        cloudCtx.beginPath();
        cloudCtx.arc(x, y, r, 0, Math.PI * 2);
        cloudCtx.fill();
    }
    
    const cloudTexture = new THREE.CanvasTexture(cloudCanvas);
    const cloudMaterial = new THREE.MeshPhongMaterial({
        map: cloudTexture,
        transparent: true,
        opacity: 0.4,
        depthWrite: false
    });
    clouds = new THREE.Mesh(cloudGeometry, cloudMaterial);
    globeScene.add(clouds);
    
    // Atmosphere glow
    const atmosphereGeometry = new THREE.SphereGeometry(1.15, 64, 64);
    const atmosphereMaterial = new THREE.ShaderMaterial({
        vertexShader: `
            varying vec3 vNormal;
            void main() {
                vNormal = normalize(normalMatrix * normal);
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `,
        fragmentShader: `
            varying vec3 vNormal;
            void main() {
                float intensity = pow(0.65 - dot(vNormal, vec3(0, 0, 1.0)), 2.0);
                gl_FragColor = vec4(0.3, 0.6, 1.0, 1.0) * intensity;
            }
        `,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true
    });
    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    globeScene.add(atmosphere);
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 1.5);
    globeScene.add(ambientLight);
    
    const sunLight = new THREE.DirectionalLight(0xffffff, 2);
    sunLight.position.set(5, 3, 5);
    globeScene.add(sunLight);
    
    const fillLight = new THREE.DirectionalLight(0x8899ff, 0.5);
    fillLight.position.set(-5, -2, -5);
    globeScene.add(fillLight);
    
    // Mouse interaction
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    
    canvas.addEventListener('mousedown', (e) => {
        isDragging = true;
        previousMousePosition = { x: e.clientX, y: e.clientY };
        velocity = { x: 0, y: 0 };
    });
    
    canvas.addEventListener('mousemove', (e) => {
        if (isDragging) {
            const deltaX = e.clientX - previousMousePosition.x;
            const deltaY = e.clientY - previousMousePosition.y;
            
            velocity.x = deltaY * 0.01;
            velocity.y = deltaX * 0.01;
            
            targetRotation.x += velocity.x;
            targetRotation.y += velocity.y;
            targetRotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, targetRotation.x));
            
            previousMousePosition = { x: e.clientX, y: e.clientY };
            autoRotate = false;
        }
    });
    
    canvas.addEventListener('mouseup', () => {
        isDragging = false;
    });
    
    canvas.addEventListener('mouseleave', () => {
        isDragging = false;
    });
    
    // Zoom
    targetZoom = globeCamera.position.z;
    canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        targetZoom += e.deltaY * 0.002;
        targetZoom = Math.max(1.5, Math.min(6, targetZoom));
    });
    
    // Touch support
    let touchStart = null;
    canvas.addEventListener('touchstart', (e) => {
        touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    });
    
    canvas.addEventListener('touchmove', (e) => {
        if (touchStart) {
            const deltaX = e.touches[0].clientX - touchStart.x;
            const deltaY = e.touches[0].clientY - touchStart.y;
            
            velocity.x = deltaY * 0.01;
            velocity.y = deltaX * 0.01;
            
            targetRotation.x += velocity.x;
            targetRotation.y += velocity.y;
            targetRotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, targetRotation.x));
            
            touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
            autoRotate = false;
        }
    });
    
    canvas.addEventListener('touchend', () => {
        touchStart = null;
    });
    
    // Resize handler
    window.addEventListener('resize', () => {
        if (globeRenderer && document.getElementById('globeModal').classList.contains('active')) {
            globeCamera.aspect = container.clientWidth / container.clientHeight;
            globeCamera.updateProjectionMatrix();
            globeRenderer.setSize(container.clientWidth, container.clientHeight);
        }
    });
    
    // Update location info
    document.getElementById('locationInfo').innerHTML = '<div class="location-name">🌍 Tierra</div><div class="location-coords">Arrastra para explorar • Scroll para zoom</div>';
    
    // Animation loop
    function animateGlobe() {
        globeAnimationId = requestAnimationFrame(animateGlobe);
        
        // Smooth zoom
        globeCamera.position.z += (targetZoom - globeCamera.position.z) * 0.1;
        
        // Rotation
        if (!isDragging && !touchStart) {
            if (autoRotate) {
                targetRotation.y += 0.003;
            }
            
            velocity.x *= 0.95;
            velocity.y *= 0.95;
            
            if (Math.abs(velocity.x) > 0.0001 || Math.abs(velocity.y) > 0.0001) {
                targetRotation.x += velocity.x;
                targetRotation.y += velocity.y;
                targetRotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, targetRotation.x));
            }
        }
        
        globe.rotation.x += (targetRotation.x - globe.rotation.x) * 0.1;
        globe.rotation.y += (targetRotation.y - globe.rotation.y) * 0.1;
        
        clouds.rotation.y += 0.0003;
        starField.rotation.y += 0.0001;
        
        globeRenderer.render(globeScene, globeCamera);
    }
    
    animateGlobe();
    console.log('🌍 Globo 3D inicializado correctamente');
}

function stopGlobeAnimation() {
    if (globeAnimationId) {
        cancelAnimationFrame(globeAnimationId);
        globeAnimationId = null;
    }
}

function resetGlobeView() {
    if (globeCamera && globe) {
        targetZoom = 3;
        targetRotation = { 
            x: 0, 
            y: -Math.PI / 2
        };
        autoRotate = false;
        document.getElementById('rotateText').textContent = 'Auto-rotar';
    }
}

function toggleGlobeRotation() {
    autoRotate = !autoRotate;
    document.getElementById('rotateText').textContent = autoRotate ? 'Detener' : 'Auto-rotar';
}
