// ===================================================================
//  UNIVERSO MELISSA - 60 Days of Love
//  Database of messages, game assignments, and configurations
// ===================================================================

const DailyContent = (function() {
    // Configuration
    const START_DATE = '2026-06-25'; // YYYY-MM-DD
    const TOTAL_DAYS = 60;

    // The project paused in real life after Día 31. Instead of showing a big
    // gap (jumping straight to whatever day the raw date math would give),
    // we freeze at Día 31 through the pause, then resume the sequence at
    // Día 32 starting from SEGMENT2_START_DATE (today), so it feels continuous.
    const SEGMENT1_LAST_DAY = 31;
    const SEGMENT2_START_DATE = '2026-11-27'; // YYYY-MM-DD - the day we resume (Phase 2: pure love)
    const SEGMENT2_START_DAY = 32;

    // Helper to calculate current day
    function calculateCurrentDay() {
        // --- MODO DE PRUEBA (SOLO PARA TI) ---
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.has('dia')) {
            const testDay = parseInt(urlParams.get('dia'));
            if (!isNaN(testDay) && testDay >= 1 && testDay <= TOTAL_DAYS) {
                return testDay;
            }
        }
        // -------------------------------------

        const today = new Date();
        const start = new Date(START_DATE + 'T00:00:00'); // Force local midnight
        
        // Use a simple day difference based on local date
        const todayStr = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
        
        const d1 = new Date(START_DATE + 'T00:00:00');
        const d2 = new Date(todayStr + 'T00:00:00');
        
        const diffTime = d2.getTime() - d1.getTime();
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
        
        // If before start date, return 0 (coming soon)
        if (diffDays < 1) return 0;

        // Within the first segment (Día 1-31), use normal date math
        if (diffDays <= SEGMENT1_LAST_DAY) {
            return diffDays;
        }

        // Past Día 31's real date: check against the segment 2 resume date
        const seg2Start = new Date(SEGMENT2_START_DATE + 'T00:00:00');
        if (d2.getTime() < seg2Start.getTime()) {
            // Still within the real-world pause: stay frozen at Día 31
            return SEGMENT1_LAST_DAY;
        }

        const diffSeg2 = Math.floor((d2.getTime() - seg2Start.getTime()) / (1000 * 60 * 60 * 24));
        let day = SEGMENT2_START_DAY + diffSeg2;

        // Cap at TOTAL_DAYS
        if (day > TOTAL_DAYS) day = TOTAL_DAYS;

        return day;
    }

    // Days Database
    const days = [
        {
            day: 1,
            title: "Día 1 - El inicio",
            emoji: "✨",
            letter: "¡Hola mi amor preciosa!\n\nHoy empieza oficialmente tu recuperación. Sé que no es fácil y que quisieras estar haciendo mil cosas, pero recuerda que este es el momento de que tu cuerpo sane. Estoy muy orgulloso de lo valiente que has sido.\n\nHe creado este rincón especial para ti, para acompañarte cada día aunque estemos en ciudades diferentes. Quiero que sepas que cada segundo pienso en ti y que te amo con toda mi alma.\n\n¡Descansa y disfruta los juegos que te preparé!",
            funPhrase: "¡La más guerrera de todas! 💪",
            recoveryQuote: "El primer paso de un hermoso camino de sanación.",
            gameType: 'memory',
            gameConfig: {
                pairs: 6,
                emojiFallback: ['💕','💗','💖','💝','💘','💞']
            }
        },
        {
            day: 2,
            title: "Día 2 - Pensando en ti",
            emoji: "💭",
            letter: "Mi princesa,\n\n¿Cómo amaneciste hoy? Espero que el dolor vaya disminuyendo poco a poco. Te extraño muchísimo y desearía estar ahí para consentirte, prepararte algo rico de comer y abrazarte con mucho cuidado.\n\nHoy te dejé una sopa de letras con palabras que significan mucho para nosotros. ¡A ver qué tan rápido las encuentras!\n\nTe amo infinitamente.",
            funPhrase: "Por eso las operan 😂",
            recoveryQuote: "Un día a la vez, mi amor. Un día a la vez.",
            gameType: 'wordsearch',
            gameConfig: {
                words: [
                    'Melissa', 'Carlos', 'octubre', 'julio', 'mar', 'Tarazá', 'Medellín', 'Montería', 'colegio', 'sena', 'cumpleaños', 'Luffy', 'Mario galaxi', 'pizza', 'Santelmo', 'parque', 'rumba aerobica', 'la perra', 'la cauchera', 'hamburguesa', 'Michael Jackson', 'Home Center', 'Lupin', 'Bridgerton', 'Canadadry', 'Cola y Pola', 'Navidad', 'helado', 'chocoram', 'piedra', 'limonada', 'alcaldía', 'flores amarilla', 'girasoles', 'claveles', 'bus', 'viajes', 'rosas', 'velitas', 'alumbrados', 'masajes', 'desayunos', 'almuerzos', 'arroz chino', 'fresas con crema', 'arroz con leche', 'trabajo', 'rojo cine', 'éxito', 'moto', 'besos',
                    'amor', 'cariño', 'abrazos', 'sonrisas', 'caricias', 'confianza', 'paciencia', 'lealtad', 'destino', 'magia', 'promesa', 'juntos', 'siempre', 'te amo', 'mi vida', 'mi reina', 'ternura', 'pasion', 'detalles', 'felicidad'
                ],
                gridSize: 16
            }
        },
        {
            day: 3,
            title: "Día 3 - Conociéndonos",
            emoji: "🤔",
            letter: "¡Hola hermosa!\n\nYa vamos en el tercer día. Eres una campeona. Hoy estaba recordando algunos de nuestros momentos más especiales y quise poner a prueba tu memoria con una pequeña trivia.\n\nRecuerda tomar todos tus medicamentos a tiempo y descansar mucho. Eres mi prioridad número uno.\n\nTe adoro.",
            funPhrase: "Dolor temporal, amor eterno 💕",
            recoveryQuote: "Tu cuerpo es sabio y sabe cómo sanar.",
            gameType: 'trivia',
            gameConfig: {
                questions: [
                    { q: '¿Qué mes empezamos a hablar?', options: ['enero', 'febrero', 'marzo', 'abril'], correct: 1, explanation: 'Exacto, empezamos en febrero.' },
                    { q: '¿Qué día nos dimos nuestro primer beso?', options: ['5 de junio', '10 de mayo', '15 de julio', '20 de agosto'], correct: 0, explanation: 'Inolvidable 5 de junio.' },
                    { q: '¿A dónde fuimos en nuestra primera cita?', options: ['cine', 'restaurante', 'parque', 'heladería'], correct: 0, explanation: '¡Al cine!' },
                    { q: '¿A dónde fuimos en nuestro primer viaje?', options: ['montaña', 'río', 'mar', 'nevado'], correct: 2, explanation: 'Fuimos al mar.' },
                    { q: '¿Cuántos viajes hemos hecho juntos?', options: ['1', '3', 'más de 5', '2'], correct: 2, explanation: '¡Han sido más de 5!' },
                    { q: '¿Qué tomábamos con más frecuencia en la etapa de conocernos?', options: ['café', 'cerveza', 'gaseosa', 'limonada'], correct: 3, explanation: 'Limonada, ¡clásico!' },
                    { q: '¿Qué comimos cuando fuimos a 911?', options: ['pizza', 'hamburguesa', 'jugos y empanada', 'salchipapa'], correct: 2, explanation: 'Ricos jugos y empanada.' },
                    { q: '¿Nombre de la hamburguesa que nos gusta a ambos?', options: ['clásica', 'septiembre', 'tocineta', 'corral'], correct: 1, explanation: 'La septiembre, nuestra favorita.' },
                    { q: '¿Cuál de estas películas nos hemos visto?', options: ['Elvis', 'Bohemian Rhapsody', 'Rocketman', 'Michael Jackson'], correct: 3, explanation: '¡La de Michael Jackson!' },
                    { q: '¿Cuál de estas películas nos hemos visto?', options: ['El diablo viste la moda 2', 'Chicas Pesadas', 'Barbie', 'Crepúsculo'], correct: 0, explanation: 'El diablo viste la moda 2.' },
                    { q: '¿Cuál de estas películas nos hemos visto?', options: ['Fórmula 1', 'Rápidos y Furiosos', 'Need for Speed', 'Rush'], correct: 0, explanation: 'Fórmula 1.' },
                    { q: '¿Cuál de estas películas nos hemos visto?', options: ['El teléfono negro 2', 'El conjuro', 'Annabelle', 'La monja'], correct: 0, explanation: 'El teléfono negro 2.' },
                    { q: '¿Cuál de estas películas nos hemos visto?', options: ['¿Qué pasó ayer? 1', 'Son como niños', 'Proyecto X', 'Supercool'], correct: 0, explanation: '¿Qué pasó ayer? 1.' },
                    { q: '¿Cuál de estas películas nos hemos visto?', options: ['¿Qué pasó ayer? 2', 'Ted', 'American Pie', 'Scary Movie'], correct: 0, explanation: '¿Qué pasó ayer? 2.' },
                    { q: '¿Cuál de estas películas nos hemos visto?', options: ['¿Qué pasó ayer? 3', 'Guerra de papás', 'Nosotros los Nobles', '¿Qué culpa tiene el niño?'], correct: 0, explanation: '¿Qué pasó ayer? 3.' },
                    { q: '¿Cuál de estas películas nos hemos visto?', options: ['Mario Galaxy', 'Sonic', 'Zelda', 'Minecraft'], correct: 0, explanation: 'Mario Galaxy.' },
                    { q: '¿Cuál es mi jugo favorito?', options: ['Fresa', 'Mora', 'Milo', 'Lulo'], correct: 2, explanation: 'El Milo, ¡obvio!' },
                    { q: 'Canción que te dediqué junto con el ramo de rosas:', options: ['Flores Amarillas', '25 rosas', 'Perfecta', 'Mi Universo'], correct: 1, explanation: '25 rosas para ti.' },
                    { q: '¿Qué día nos hicimos novios?', options: ['5 de junio', '25 de diciembre', '14 de febrero', '19 de octubre'], correct: 3, explanation: 'El 19 de octubre.' },
                    { q: 'Yo siempre te he dicho que eres mi...', options: ['Reina', '2025', 'Princesa', 'Vida'], correct: 1, explanation: 'Eres mi 2025.' },
                    { q: '¿Qué serie nos hemos visto?', options: ['The Crown', 'Bridgerton', 'Elite', 'Stranger Things'], correct: 1, explanation: 'Bridgerton.' },
                    { q: '¿Qué serie nos hemos visto?', options: ['Lupin', 'La Casa de Papel', 'Dark', 'Peaky Blinders'], correct: 0, explanation: 'Lupin.' },
                    { q: '¿En dónde estaba escrita la nota que te dejé en tu oficina?', options: ['En un post-it', 'En una hoja de cuaderno', 'En tu mano', 'En una servilleta'], correct: 3, explanation: 'Fue en una servilleta.' },
                    { q: '¿A cuál de estos lugares hemos ido?', options: ['Santelmo', 'París', 'Roma', 'Miami'], correct: 0, explanation: '¡A Santelmo!' },
                    { q: '¿A cuál de estos lugares hemos ido?', options: ['Tarazá', 'Bogotá', 'Cartagena', 'San Andrés'], correct: 0, explanation: '¡A Tarazá!' },
                    { q: '¿A cuál de estos lugares hemos ido?', options: ['Cali', 'Medellín', 'Barranquilla', 'Santa Marta'], correct: 1, explanation: '¡A Medellín!' },
                    { q: '¿A cuál de estos lugares hemos ido?', options: ['Bucaramanga', 'Cúcuta', 'Montería', 'Pereira'], correct: 2, explanation: '¡A Montería!' },
                    { q: '¿A cuál de estos lugares hemos ido?', options: ['La Perra', 'El Gato', 'El Pájaro', 'El Perro'], correct: 0, explanation: 'A La Perra.' },
                    { q: '¿A cuál de estos lugares hemos ido?', options: ['Montaña', 'Piedra', 'Roca', 'Colina'], correct: 1, explanation: 'A Piedra.' },
                    { q: '¿A cuál de estos lugares hemos ido?', options: ['La Cauchera', 'La Resortera', 'La Honda', 'El Tirachinas'], correct: 0, explanation: 'A La Cauchera.' },
                    { q: 'Yo tomé la iniciativa del primer beso.', options: ['Verdadero', 'Falso'], correct: 0, explanation: '¡Totalmente cierto!' },
                    { q: 'Tus jugos favoritos son los cítricos.', options: ['Falso', 'Verdadero'], correct: 1, explanation: '¡Así es!' },
                    { q: 'Yo dije primero te amo.', options: ['Verdadero', 'Falso'], correct: 0, explanation: 'Fui yo el primero.' },
                    { q: 'Me puedo dar el lujo de decir que te llevé a playa.', options: ['Falso', 'Verdadero'], correct: 1, explanation: 'Y fue un viaje hermoso.' },
                    { q: 'Son más de 3 cm.', options: ['Verdadero', 'Falso'], correct: 0, explanation: 'Es la verdad.' },
                    { q: 'La primera cita no demoró mucho.', options: ['Falso', 'Verdadero'], correct: 1, explanation: 'Así fue.' },
                    { q: 'El arroz con leche del día de la mujer no tenía quéreme.', options: ['Falso', 'Verdadero'], correct: 1, explanation: '¡Cierto!' },
                    { q: 'Eres una niña consentida y mimosa.', options: ['Verdadero', 'Falso'], correct: 0, explanation: 'Y me encanta que lo seas.' },
                    { q: 'Yo soy tu macho.', options: ['Verdadero', 'Falso'], correct: 0, explanation: '¡Claro que sí!' },
                    { q: 'A veces cuando nos vamos a ver eres muy puntual.', options: ['Verdadero', 'Falso'], correct: 1, explanation: 'Sueles llegar tarde a veces jeje.' },
                    { q: 'La manillita que me diste me la diste en el éxito.', options: ['Verdadero', 'Falso'], correct: 1, explanation: 'Falso, no fue ahí.' },
                    { q: 'Alquilé una sala de cine solo para los dos.', options: ['Falso', 'Verdadero'], correct: 1, explanation: '¡Lo hice por ti!' },
                    { q: 'Por eso las operan.', options: ['Verdadero', 'Falso'], correct: 0, explanation: 'Nuestra frase.' },
                    { q: 'Morat es de nuestros cantantes favoritos.', options: ['Verdadero', 'Falso'], correct: 0, explanation: 'Nos encantan.' },
                    { q: 'El primer ramo de flores que te di eran rojas.', options: ['Verdadero', 'Falso'], correct: 1, explanation: 'Fueron amarillas.' },
                    { q: '¿En qué parque nos tomamos las fotos de los alumbrados navideños?', options: ['Parque Bolívar', 'El Palmar', 'Parque de la Vida', 'Parque Central'], correct: 1, explanation: '¡En El Palmar!' },
                    { q: 'Mi lady me estaba enseñando a bailar.', options: ['Falso', 'Verdadero'], correct: 1, explanation: 'Así es jaja.' },
                    { q: 'Hemos desayunado juntos.', options: ['Verdadero', 'Falso'], correct: 0, explanation: 'Sí, deliciosos desayunos.' },
                    { q: 'Nos hemos bañado juntos.', options: ['Falso', 'Verdadero'], correct: 1, explanation: 'Sí lo hemos hecho.' },
                    { q: 'Hemos dormido juntos.', options: ['Verdadero', 'Falso'], correct: 0, explanation: 'De los mejores momentos.' },
                    { q: 'Ambos tenemos pasaporte.', options: ['Falso', 'Verdadero'], correct: 1, explanation: 'Listos para viajar.' },
                    { q: 'Lugar donde te entregué tu manillita.', options: ['En el parque', 'En tu casa', 'Heladería', 'Restaurante'], correct: 2, explanation: 'Fue en la heladería.' },
                    { q: 'Lugar donde nos comimos una ensalada de frutas.', options: ['Yireth', 'Cosechas', 'Frutera del Centro', 'Plaza'], correct: 0, explanation: 'En Yireth.' },
                    { q: '¿A cuál de mis hermanas conociste primero?', options: ['Ana', 'María', 'Isabel', 'Laura'], correct: 2, explanation: 'Fue a Isabel.' }
                ]
            }
        },
        {
            day: 4,
            title: "Día 4 - Nuestro rompecabezas",
            emoji: "🧩",
            letter: "Mi vida,\n\nMe haces mucha falta. Hoy te preparé un rompecabezas. Eres la pieza que faltaba en mi vida y juntos formamos algo hermoso.\n\nEspero que hoy te sientas un poquito mejor que ayer. Te mando mil besitos (con mucho cuidado).",
            funPhrase: "¡Tú puedes con todo! 🌟",
            recoveryQuote: "La paciencia es la mejor medicina.",
            gameType: 'puzzle',
            gameConfig: {
                images: [
                    'fotos/foto (7).jpeg', 'fotos/foto (31).jpeg', 'fotos/foto (32).jpeg',
                    'fotos/foto (33).jpeg', 'fotos/foto (34).jpeg', 'fotos/foto (35).jpeg',
                    'fotos/foto (36).jpeg', 'fotos/foto (49).jpeg', 'fotos/foto (76).jpeg',
                    'fotos/foto (129).jpeg', 'fotos/foto (130).jpeg', 'fotos/foto (131).jpeg',
                    'fotos/foto (132).jpeg', 'fotos/foto (27).jpeg', 'fotos/foto (162).jpeg',
                    'fotos/foto (72).jpeg', 'fotos/foto (2).jpeg', 'fotos/foto (143).jpeg',
                    'fotos/foto (61).jpeg', 'fotos/foto (145).jpeg', 'fotos/foto (98).jpeg',
                    'fotos/foto (79).jpeg', 'fotos/foto (118).jpeg', 'fotos/foto (71).jpeg',
                    'fotos/foto (128).jpeg', 'fotos/foto (53).jpeg', 'fotos/foto (122).jpeg',
                    'fotos/foto (63).jpeg', 'fotos/foto (58).jpeg', 'fotos/foto (110).jpeg',
                    'fotos/foto (91).jpeg', 'fotos/foto (46).jpeg', 'fotos/foto (65).jpeg',
                    'fotos/foto (51).jpeg', 'fotos/foto (109).jpeg', 'fotos/foto (112).jpeg',
                    'fotos/foto (125).jpeg', 'fotos/foto (59).jpeg', 'fotos/foto (78).jpeg',
                    'fotos/foto (184).jpeg', 'fotos/foto (195).jpeg', 'fotos/foto (183).jpeg',
                    'fotos/foto (174).jpeg', 'fotos/foto (19).jpeg', 'fotos/foto (85).jpeg',
                    'fotos/foto (156).jpeg', 'fotos/foto (185).jpeg', 'fotos/foto (30).jpeg',
                    'fotos/foto (89).jpeg', 'fotos/foto (138).jpeg', 'fotos/foto (191).jpeg',
                    'fotos/foto (24).jpeg', 'fotos/foto (116).jpeg', 'fotos/foto (38).jpeg',
                    'fotos/foto (55).jpeg', 'fotos/foto (41).jpeg', 'fotos/foto (166).jpeg',
                    'fotos/foto (179).jpeg', 'fotos/foto (165).jpeg', 'fotos/foto (103).jpeg',
                    'fotos/foto (67).jpeg'
                ],
                gridSize: 3,
                fallbackEmoji: '💕'
            }
        },
        {
            day: 5,
            title: "Día 5 - Festival de Juegos 🎪",
            emoji: "🎠",
            song: "musica/cancion1.mp3",
            letter: "Mi amor,\n\nHoy es una fecha especial, 5 de junio, el día en que nos dimos nuestro primer beso en la oficina, que fue un jueves y nos comimos un helado. Para celebrar esta fecha, he preparado un festival de juegos solo para ti.\n\nDisfruta de todos tus juegos favoritos y recuerda todos nuestros hermosos momentos.",
            funPhrase: "¡Gira la ruleta y prueba tu suerte! 🎡",
            recoveryQuote: "Cada día es una nueva oportunidad para sonreír.",
            games: [
                {
                    name: 'Memoria de Aniversario',
                    type: 'memory',
                    config: {
                        pairs: 8,
                        emojiFallback: ['💋', '💕', '🥰', '🌻', '🎬', '🍦', '🎡', '💌']
                    }
                },
                {
                    name: 'Sopa de Letras Especial',
                    type: 'wordsearch',
                    config: {
                        words: ['OFICINA', 'JUNIO', 'JUEVES', 'HELADO', 'BESO', 'CRISPETAS', 'DIEZDIECINUEVE', 'MARGARITAS', 'AMOR'],
                        gridSize: 12
                    }
                },
                {
                    name: 'Trivia del Primer Beso',
                    type: 'trivia',
                    config: {
                        questions: [
                            { q: '¿Cuál es mi jugo favorito?', options: ['Fresa', 'Mora', 'Milo', 'Lulo'], correct: 2, explanation: 'El Milo, ¡obvio!' },
                            { q: 'Canción que te dediqué junto con el ramo de rosas:', options: ['Flores Amarillas', '25 rosas', 'Perfecta', 'Mi Universo'], correct: 1, explanation: '25 rosas para ti.' },
                            { q: '¿Qué día nos hicimos novios?', options: ['5 de junio', '25 de diciembre', '14 de febrero', '19 de octubre'], correct: 3, explanation: 'El 19 de octubre.' },
                            { q: 'Yo siempre te he dicho que eres mi...', options: ['Reina', '2025', 'Princesa', 'Vida'], correct: 1, explanation: 'Eres mi 2025.' },
                            { q: '¿Qué serie nos hemos visto?', options: ['The Crown', 'Bridgerton', 'Elite', 'Stranger Things'], correct: 1, explanation: 'Bridgerton.' },
                            { q: '¿Qué serie nos hemos visto?', options: ['Lupin', 'La Casa de Papel', 'Dark', 'Peaky Blinders'], correct: 0, explanation: 'Lupin.' },
                            { q: '¿En dónde estaba escrita la nota que te dejé en tu oficina?', options: ['En un post-it', 'En una hoja de cuaderno', 'En tu mano', 'En una servilleta'], correct: 3, explanation: 'Fue en una servilleta.' },
                            { q: '¿A cuál de estos lugares hemos ido?', options: ['Santelmo', 'París', 'Roma', 'Miami'], correct: 0, explanation: '¡A Santelmo!' },
                            { q: '¿A cuál de estos lugares hemos ido?', options: ['Tarazá', 'Bogotá', 'Cartagena', 'San Andrés'], correct: 0, explanation: '¡A Tarazá!' },
                            { q: '¿A cuál de estos lugares hemos ido?', options: ['Cali', 'Medellín', 'Barranquilla', 'Santa Marta'], correct: 1, explanation: '¡A Medellín!' },
                            { q: '¿A cuál de estos lugares hemos ido?', options: ['Bucaramanga', 'Cúcuta', 'Montería', 'Pereira'], correct: 2, explanation: '¡A Montería!' },
                            { q: '¿A cuál de estos lugares hemos ido?', options: ['La Perra', 'El Gato', 'El Pájaro', 'El Perro'], correct: 0, explanation: 'A La Perra.' },
                            { q: '¿A cuál de estos lugares hemos ido?', options: ['Montaña', 'Piedra', 'Roca', 'Colina'], correct: 1, explanation: 'A Piedra.' },
                            { q: '¿A cuál de estos lugares hemos ido?', options: ['La Cauchera', 'La Resortera', 'La Honda', 'El Tirachinas'], correct: 0, explanation: 'A La Cauchera.' },
                            { q: 'Yo tomé la iniciativa del primer beso.', options: ['Verdadero', 'Falso'], correct: 0, explanation: '¡Totalmente cierto!' },
                            { q: 'Tus jugos favoritos son los cítricos.', options: ['Falso', 'Verdadero'], correct: 1, explanation: '¡Así es!' },
                            { q: 'Yo dije primero te amo.', options: ['Verdadero', 'Falso'], correct: 0, explanation: 'Fui yo el primero.' },
                            { q: 'Me puedo dar el lujo de decir que te llevé a playa.', options: ['Falso', 'Verdadero'], correct: 1, explanation: 'Y fue un viaje hermoso.' },
                            { q: 'Son más de 3 cm.', options: ['Verdadero', 'Falso'], correct: 0, explanation: 'Es la verdad.' },
                            { q: 'La primera cita no demoró mucho.', options: ['Falso', 'Verdadero'], correct: 1, explanation: 'Así fue.' },
                            { q: 'El arroz con leche del día de la mujer no tenía quéreme.', options: ['Falso', 'Verdadero'], correct: 1, explanation: '¡Cierto!' },
                            { q: 'Eres una niña consentida y mimosa.', options: ['Verdadero', 'Falso'], correct: 0, explanation: 'Y me encanta que lo seas.' },
                            { q: 'Yo soy tu macho.', options: ['Verdadero', 'Falso'], correct: 0, explanation: '¡Claro que sí!' },
                            { q: 'A veces cuando nos vamos a ver eres muy puntual.', options: ['Verdadero', 'Falso'], correct: 1, explanation: 'Sueles llegar tarde a veces jeje.' },
                            { q: 'La manillita que me diste me la diste en el éxito.', options: ['Verdadero', 'Falso'], correct: 1, explanation: 'Falso, no fue ahí.' },
                            { q: 'Alquilé una sala de cine solo para los dos.', options: ['Falso', 'Verdadero'], correct: 1, explanation: '¡Lo hice por ti!' },
                            { q: 'Por eso las operan.', options: ['Verdadero', 'Falso'], correct: 0, explanation: 'Nuestra frase.' },
                            { q: 'Morat es de nuestros cantantes favoritos.', options: ['Verdadero', 'Falso'], correct: 0, explanation: 'Nos encantan.' },
                            { q: 'El primer ramo de flores que te di eran rojas.', options: ['Verdadero', 'Falso'], correct: 1, explanation: 'Fueron amarillas.' },
                            { q: '¿En qué parque nos tomamos las fotos de los alumbrados navideños?', options: ['Parque Bolívar', 'El Palmar', 'Parque de la Vida', 'Parque Central'], correct: 1, explanation: '¡En El Palmar!' },
                            { q: 'Mi lady me estaba enseñando a bailar.', options: ['Falso', 'Verdadero'], correct: 1, explanation: 'Así es jaja.' },
                            { q: 'Hemos desayunado juntos.', options: ['Verdadero', 'Falso'], correct: 0, explanation: 'Sí, deliciosos desayunos.' },
                            { q: 'Nos hemos bañado juntos.', options: ['Falso', 'Verdadero'], correct: 1, explanation: 'Sí lo hemos hecho.' },
                            { q: 'Hemos dormido juntos.', options: ['Verdadero', 'Falso'], correct: 0, explanation: 'De los mejores momentos.' },
                            { q: 'Ambos tenemos pasaporte.', options: ['Falso', 'Verdadero'], correct: 1, explanation: 'Listos para viajar.' },
                            { q: 'Lugar donde te entregué tu manillita.', options: ['En el parque', 'En tu casa', 'Heladería', 'Restaurante'], correct: 2, explanation: 'Fue en la heladería.' },
                            { q: 'Lugar donde nos comimos una ensalada de frutas.', options: ['Yireth', 'Cosechas', 'Frutera del Centro', 'Plaza'], correct: 0, explanation: 'En Yireth.' },
                            { q: '¿A cuál de mis hermanas conociste primero?', options: ['Ana', 'María', 'Isabel', 'Laura'], correct: 2, explanation: 'Fue a Isabel.' },
                            { q: '¿En qué mes empezamos a hablar?', options: ['Enero', 'Febrero', 'Marzo', 'Abril'], correct: 1, explanation: 'En febrero comenzó todo.' },
                            { q: '¿Dónde fue nuestro primer beso?', options: ['Cine', 'Parque', 'Tu oficina', 'Mi casa'], correct: 2, explanation: 'Fue en tu oficina.' },
                            { q: '¿En qué mes fue nuestro primer beso?', options: ['Mayo', 'Junio', 'Julio', 'Agosto'], correct: 1, explanation: 'En junio.' },
                            { q: '¿Dónde fue nuestro segundo beso?', options: ['Cine', 'Tu oficina', 'Restaurante', 'Carro'], correct: 1, explanation: 'También fue en tu oficina.' },
                            { q: '¿Qué día de la semana fue nuestro primer beso?', options: ['Lunes', 'Miércoles', 'Jueves', 'Viernes'], correct: 2, explanation: 'Fue un hermoso jueves.' },
                            { q: '¿Con qué fue nuestro primer beso?', options: ['Crispetas', 'Helado', 'Jugo', 'Chocolate'], correct: 1, explanation: 'Con un rico helado.' }
                        ]
                    }
                },
                {
                    name: 'Rompecabezas del Recuerdo',
                    type: 'puzzle',
                    config: {
                        images: [
                            'fotos/foto (6).jpeg', 'fotos/foto (7).jpeg', 'fotos/foto (37).jpeg',
                            'fotos/foto (44).jpeg', 'fotos/foto (47).jpeg', 'fotos/foto (51).jpeg',
                            'fotos/foto (52).jpeg', 'fotos/foto (53).jpeg', 'fotos/foto (71).jpeg',
                            'fotos/foto (72).jpeg', 'fotos/foto (146).jpeg', 'fotos/foto_139.jpeg'
                        ],
                        gridSize: 3,
                        fallbackEmoji: '💕'
                    }
                },
                {
                    name: 'Descubre la Frase',
                    type: 'hangman',
                    config: {
                        phrases: [
                            'NUESTRO PRIMER BESO CINCO DE JUNIO',
                            'VIAJANDO EN MOTO A TARAZA UN FIN DE SEMANA JUNTOS',
                            'NUESTRA PRIMERA NAVIDAD JUNTOS',
                            'MARATON DE LA SERIE LUPIN',
                            'VIENDO ONE PIECE PERO DICES QUE SON MUCHOS CAPITULOS',
                            'VISTE YO TE DIJE POR ESO LAS OPERAN',
                            'CARLOS Y MELISSA VEINTE VEINTICINCO',
                            'VIAJANDO A MEDELLIN POR LA VIA VIEJA',
                            'VIAJANDO A MEDELLIN POR LA VIA NUEVA',
                            'VIAJANDO A PLAYA HASTA QUE TE CONQUISTE',
                            'VIENDO LA SAGA DE QUE PASO AYER',
                            'COCINANDO JUNTOS O BUENO YO COCINANDOTE A TI',
                            'ERES MUY BUENA ENFERMERA ME RECUPERE RAPIDO',
                            'PROMETEME TU Y YO POR UN LARGO RATO'
                        ]
                    }
                },
                {
                    name: 'Ruleta Sorpresa',
                    type: 'roulette',
                    config: {}
                }
            ]
        },
        {
            day: 6,
            title: "Día 6 - Conexión de Corazones 💖",
            emoji: "✨",
            song: "musica/cancion1.mp3",
            letter: "Mi amor,\n\n📢 **AVISO OFICIAL (Desde las 5:30 PM):**\n¡Hola hermosa! Los premios que habías ganado jugando anteriormente eran solamente de prueba para calentar motores 😉.\n\n¡Pero desde hoy a las 5:30 PM empiezan los **VERDADEROS PREMIOS SORPRESA**! 🎁\n\nEl nivel de dificultad ha aumentado: ahora sumas puntos de **2 en 2** y si te equivocas pierdes **1 punto**.\n\nPara ganar tu premio real y desbloquear el regalo, debes lograr una de dos cosas (lo que suceda primero):\n1️⃣ Llegar a la meta de **1000 puntos**.\n2️⃣ Demostrar tu perseverancia jugando al menos **15 veces**.\n\n¡Esfuérzate mucho mi reina, tú puedes ganar los verdaderos regalos! Te amo muchísimo 💖",
            funPhrase: "🚨 ¡Desde las 5:30 PM valen los premios reales! Juega 15 veces o llega a 1000 puntos 👑",
            recoveryQuote: "La constancia y el esfuerzo tienen su gran recompensa. ¡A jugar mi amor!",
            games: [
                {
                    name: 'Atrapa mi Corazón',
                    type: 'catchhearts',
                    config: {}
                },
                {
                    name: 'Simón Dice del Amor',
                    type: 'simonsays',
                    config: {}
                }
            ]
        },
        {
            day: 7,
            title: "Día 7 - Las Cajitas Mágicas de Carlos 🎁",
            emoji: "🗝️",
            song: "musica/cancion1.mp3",
            letter: "Mi hermosa princesa,\n\n¡Hemos llegado al Día 7 de nuestro Universo Melissa! 🎉 Siete días acompañándote en tu recuperación, viéndote ser cada día más fuerte y valiente.\n\nHoy te he preparado un minijuego nuevo y exclusivo: **Las Cajitas Mágicas de Carlos**. En cada cajita de regalo hay un mensaje escrito con todo mi amor.\n\nAbre cada una para descubrir lo mucho que te adoro, ¡y encuentra la **Llave Dorada del Amor** al final para desbloquear tu Premio Real del Día 7!\n\n¡Te amo infinito, mi reina hermosa! 💖",
            funPhrase: "¡Una semana de recuperación superada como una verdadera campeona! 👑",
            recoveryQuote: "Siete días menos de espera y siete días más de amor incondicional.",
            gameType: 'magicboxes',
            gameConfig: {}
        },
        {
            day: 8,
            title: "Día 8 - El Tragamonedas del Amor 🎰",
            emoji: "🎰",
            song: "musica/cancion1.mp3",
            letter: "¡Buenos días, mi reina hermosa!\n\n¡Bienvenida al Día 8! Hoy empezamos formalmente tu segunda semana de recuperación. Has demostrado ser una mujer extraordinaria, fuerte y perseverante.\n\nPara celebrar este día tan especial, te diseñé tu propio **Tragamonedas del Amor**. ¡Presiona el botón para girar los rodillos y descubrir todas las combinaciones románticas, piropos y hermosas dedicatorias que guardé para ti en cada giro!\n\n¡Hoy se juega por puro amor y celebración, porque tú ya te ganaste el premio mayor de mi corazón para toda la vida! 💖",
            funPhrase: "¡En el casino de la vida, ganarte a ti fue mi mayor Jackpot! 🎰👑",
            recoveryQuote: "Día 8: Segunda semana de amor, paciencia y consentimientos infinitos.",
            gameType: 'slots',
            gameConfig: {}
        },
        {
            day: 9,
            title: "Día 9 - ¡Festival Mundialista del Amor! 🏆⚽",
            emoji: "🏆",
            song: "musica/cancion1.mp3",
            letter: "¡Hola, campeona indiscutible de mi vida!\n\n¡Bienvenida al Día 9! Hoy tu recuperación se viste de gala y entra al **Mundial de Fútbol del Amor**. Has jugado cada día con una garra y una dulzura impresionantes.\n\nPara hoy te preparé no uno, sino **TRES MINIJUEGOS MUNDIALISTAS INFINITOS**:\n1️⃣ **Tanda de Penales del Amor:** ¡Métele golazos románticos al portero!\n2️⃣ **Álbum Panini de Carlos y Melissa:** ¡Abre sobres dorados infinitos y visualiza tu álbum con nuestras fotos reales!\n3️⃣ **Selecciones del Mundial 2026:** ¡Demuestra cuánto sabes de fútbol y escribe los nombres de los países clasificados!\n\n¡Juega todo lo que quieras hoy, mi estrella número 10! Te amo con toda mi alma 💖🇨🇴",
            funPhrase: "⚽ ¡En la selección de mi corazón, tú llevas la 10 y eres la capitana eterna! 🏆👑",
            recoveryQuote: "Día 9: Goleando a la recuperación como toda una campeona mundial.",
            games: [
                {
                    name: 'Tanda de Penales del Amor ⚽',
                    emoji: '⚽',
                    type: 'penalties',
                    config: {}
                },
                {
                    name: 'Álbum Panini de Carlos y Melissa 📖',
                    emoji: '📖',
                    type: 'album',
                    config: {}
                },
                {
                    name: 'Selecciones del Mundial 2026 🌍',
                    emoji: '🌍',
                    type: 'worldcupteams',
                    config: {}
                }
            ]
        },
        {
            day: 10,
            title: "Día 10 - ¡Festival Musical del Amor! 🎶🎤",
            emoji: "🎧",
            song: "musica/cancion10.mp3",
            letter: "¡Mi amor hermosa, mi reina y mi canción favorita!\n\n¡Llegamos al Día 10! Diez días de una valentía increíble, diez días donde me has demostrado la fuerza tan maravillosa que tienes en tu corazón y en tu espíritu.\n\nHoy quiero que celebremos al ritmo de nuestro amor. Porque si el universo fuera una sinfonía, tú serías la melodía perfecta que le da sentido a toda mi existencia. Cada latido de mi pecho canta tu nombre, y cada segundo que pasa es una nota más cerca de volver a tenerte entre mis brazos, bailando y sonriendo como tanto nos gusta.\n\nDiviértete con este festival musical que preparé para ti: canta nuestras canciones, toca el piano mágico y sintoniza las frecuencias de mi corazón.\n\n¡Te amo con toda mi alma hoy, mañana y siempre!",
            funPhrase: "¡Tú eres mi hit número 1 para toda la vida! 🎼🥰",
            recoveryQuote: "Diez días demostrando tu fuerza. ¡El ritmo de tu recuperación es imparable!",
            gameType: 'musicfestival',
            gameConfig: {}
        },
        {
            day: 11,
            title: "Día 11 - ¡Arcade Retro: Las Maquinitas del Amor! 🕹️👾",
            emoji: "🕹️",
            song: "musica/cancion1.mp3",
            letter: "¡INSERT COIN, MI AMOR! 🪙💖\n\nMi princesa Melissa, hoy cumplimos 11 días en este universo y 11 días de tu maravillosa recuperación. En el gran videojuego de mi vida, tú eres y serás por siempre mi Jugadora Número 1 (Player 1).\n\nAdmiro tanto la garra, la valentía y la energía con la que estás superando cada nivel de esta recuperación. No hay jefe final, ni tormenta, ni obstáculo que pueda con nosotros, porque juntos formamos el equipo más invencible de todo el cosmos.\n\nPara el día de hoy te preparé un salón de maquinitas retro especial, lleno de nostalgia, luces de neón y mucha diversión. Aquí no hay vidas limitadas: mi amor por ti tiene vidas infinitas y códigos secretos de felicidad eterna.\n\n¡Juega en las maquinitas, acumula Tickets Arcade y canjéalos por premios reales que te daré a besos y abrazos en cuanto te recuperes!\n\nTe amo infinito, tu rey y compañero de partida para toda la eternidad. 👑🎮",
            funPhrase: "¡Tú y yo: El equipo invencible con vidas infinitas! 🎮❤️",
            recoveryQuote: "¡Nivel 11 superado con éxito! Tu barra de energía se recarga al 100% cada día.",
            gameType: 'arcade',
            gameConfig: {}
        },
        {
            day: 12,
            title: "Día 12 - ¡Volando Juntos! 🕊️💖",
            emoji: "🕊️",
            song: "musica/cancion12.mp3",
            letter: "¡Mi reina hermosa, mi pajarita linda!\n\nYa llegamos al Día 12 de esta recuperación que has llevado con tanta fuerza y valentía. Quiero que sepas que cada día que pasa me siento más orgulloso de la mujer increíble que tengo a mi lado.\n\nSé que hay momentos donde todo parece un obstáculo o una enredadera difícil de pasar, pero quiero recordarte que nuestro amor nos da alas. No importa cuántas veces sintamos que caemos, siempre tomaremos impulso para volar más alto, superando cualquier rosa con espinas que se cruce en nuestro camino.\n\nHoy quiero que te relajes y juegues a 'Flappy Love'. Cada vez que toques la pantalla, recuerda que así de ligero se siente mi corazón cada vez que te veo sonreír. Eres el aire bajo mis alas y la razón por la que quiero volar siempre a tu lado.\n\n¡Te amo con todo mi ser, hoy y siempre! A volar mi amor. 💖✨",
            funPhrase: "¡Ni la gravedad puede con nuestro amor! 🌌🥰",
            recoveryQuote: "Con cada aleteo, más cerca de abrazarnos y no soltarnos nunca.",
            gameType: 'flappylove',
            gameConfig: {}
        },
        {
            day: 13,
            title: "Día 13 - ¡El Gran Repaso del Amor! 🎪✨",
            emoji: "🎪",
            song: "musica/cancion12.mp3",
            letter: "¡Mi amor, mi reina, mi vida entera!\n\n¡Llegamos al Día 13! Y qué mejor manera de celebrarlo que haciendo un repaso de todos los momentos mágicos que hemos vivido en estos días.\n\nEste universo que construí para ti es un reflejo de todo lo que eres para mí: la persona que ilumina cada rincón de mi corazón. Cada juego que hemos jugado juntos (aunque estemos separados por la distancia de tu recuperación) ha sido un recordatorio de lo mucho que te amo.\n\nHoy te abro las puertas del Gran Festival del Repaso: todos los juegos de nuestros días anteriores, reunidos en un solo lugar para que juegues lo que más te guste, las veces que quieras, sin límites.\n\nEres la aventura más hermosa de mi vida. ¡Te amo infinito! 💖🌟",
            funPhrase: "¡13 días de amor, risas y recuperación juntos! 🎉👑",
            recoveryQuote: "Cada día que pasa eres más fuerte. ¡13 días lo demuestran!",
            games: [
                {
                    name: 'Memoria del Amor 🧠',
                    emoji: '🧠',
                    type: 'memory',
                    config: {
                        pairs: 8,
                        emojiFallback: ['💋', '💕', '🥰', '🌻', '🎬', '🍦', '🎡', '💌']
                    }
                },
                {
                    name: 'Sopa de Letras 🔤',
                    emoji: '🔤',
                    type: 'wordsearch',
                    config: {
                        words: ['OFICINA', 'JUNIO', 'JUEVES', 'HELADO', 'BESO', 'CRISPETAS', 'MARGARITAS', 'AMOR', 'MELISSA', 'CARLOS'],
                        gridSize: 12
                    }
                },
                {
                    name: 'Trivia de los Dos ❓',
                    emoji: '❓',
                    type: 'trivia',
                    config: {
                        questions: [
                            { q: '¿Cuál es mi jugo favorito?', options: ['Fresa', 'Mora', 'Milo', 'Lulo'], correct: 2, explanation: 'El Milo, ¡obvio!' },
                            { q: 'Canción que te dediqué junto con el ramo de rosas:', options: ['Flores Amarillas', '25 rosas', 'Perfecta', 'Mi Universo'], correct: 1, explanation: '25 rosas para ti.' },
                            { q: '¿Qué día nos hicimos novios?', options: ['5 de junio', '25 de diciembre', '14 de febrero', '19 de octubre'], correct: 3, explanation: 'El 19 de octubre.' },
                            { q: 'Yo siempre te he dicho que eres mi...', options: ['Reina', '2025', 'Princesa', 'Vida'], correct: 1, explanation: 'Eres mi 2025.' },
                            { q: '¿Dónde fue nuestro primer beso?', options: ['Cine', 'Parque', 'Tu oficina', 'Mi casa'], correct: 2, explanation: 'Fue en tu oficina.' },
                            { q: '¿En qué mes fue nuestro primer beso?', options: ['Mayo', 'Junio', 'Julio', 'Agosto'], correct: 1, explanation: 'En junio.' },
                            { q: '¿Qué día de la semana fue nuestro primer beso?', options: ['Lunes', 'Miércoles', 'Jueves', 'Viernes'], correct: 2, explanation: 'Fue un hermoso jueves.' },
                            { q: 'El primer ramo de flores que te di eran rojas.', options: ['Verdadero', 'Falso'], correct: 1, explanation: 'Fueron amarillas.' },
                            { q: 'Yo dije primero te amo.', options: ['Verdadero', 'Falso'], correct: 0, explanation: 'Fui yo el primero.' },
                            { q: 'Alquilé una sala de cine solo para los dos.', options: ['Falso', 'Verdadero'], correct: 1, explanation: '¡Lo hice por ti!' },
                            { q: '¿A cuál de estos lugares hemos ido?', options: ['Tarazá', 'Bogotá', 'Cartagena', 'San Andrés'], correct: 0, explanation: '¡A Tarazá!' },
                            { q: '¿A cuál de estos lugares hemos ido?', options: ['Cali', 'Medellín', 'Barranquilla', 'Santa Marta'], correct: 1, explanation: '¡A Medellín!' },
                            { q: 'Morat es de nuestros cantantes favoritos.', options: ['Verdadero', 'Falso'], correct: 0, explanation: 'Nos encantan.' },
                            { q: 'Hemos dormido juntos.', options: ['Verdadero', 'Falso'], correct: 0, explanation: 'De los mejores momentos.' },
                            { q: 'Ambos tenemos pasaporte.', options: ['Falso', 'Verdadero'], correct: 1, explanation: 'Listos para viajar.' }
                        ]
                    }
                },
                {
                    name: 'Rompecabezas de Foto 🧩',
                    emoji: '🧩',
                    type: 'puzzle',
                    config: {
                        images: [
                            'fotos/foto (7).jpeg', 'fotos/foto (31).jpeg', 'fotos/foto (32).jpeg',
                            'fotos/foto (72).jpeg', 'fotos/foto (146).jpeg', 'fotos/foto_139.jpeg',
                            'fotos/foto (129).jpeg', 'fotos/foto (130).jpeg', 'fotos/foto (76).jpeg'
                        ],
                        gridSize: 3,
                        fallbackEmoji: '💕'
                    }
                },
                {
                    name: 'Descubre la Frase 🔡',
                    emoji: '🔡',
                    type: 'hangman',
                    config: {
                        phrases: [
                            'NUESTRO PRIMER BESO CINCO DE JUNIO',
                            'VIAJANDO EN MOTO A TARAZA UN FIN DE SEMANA JUNTOS',
                            'NUESTRA PRIMERA NAVIDAD JUNTOS',
                            'MARATON DE LA SERIE LUPIN',
                            'CARLOS Y MELISSA VEINTE VEINTICINCO',
                            'VIAJANDO A MEDELLIN POR LA VIA VIEJA',
                            'VIAJANDO A PLAYA HASTA QUE TE CONQUISTE',
                            'COCINANDO JUNTOS O BUENO YO COCINANDOTE A TI',
                            'PROMETEME TU Y YO POR UN LARGO RATO'
                        ]
                    }
                },
                {
                    name: 'Atrapa mi Corazón ❤️',
                    emoji: '❤️',
                    type: 'catchhearts',
                    config: {}
                },
                {
                    name: 'Simón Dice del Amor 🎵',
                    emoji: '🎵',
                    type: 'simonsays',
                    config: {}
                },
                {
                    name: 'Cajitas Mágicas de Carlos 🎁',
                    emoji: '🎁',
                    type: 'magicboxes',
                    config: {}
                },
                {
                    name: 'Tragamonedas del Amor 🎰',
                    emoji: '🎰',
                    type: 'slots',
                    config: {}
                },
                {
                    name: 'Penales del Amor ⚽',
                    emoji: '⚽',
                    type: 'penalties',
                    config: {}
                },
                {
                    name: 'Álbum Panini de Nosotros 📖',
                    emoji: '📖',
                    type: 'album',
                    config: {}
                },
                {
                    name: 'Selecciones del Mundial 🌍',
                    emoji: '🌍',
                    type: 'worldcupteams',
                    config: {}
                },
                {
                    name: 'Festival Musical 🎶',
                    emoji: '🎶',
                    type: 'musicfestival',
                    config: {}
                },
                {
                    name: 'Arcade Retro 🕹️',
                    emoji: '🕹️',
                    type: 'arcade',
                    config: {}
                },
                {
                    name: 'Flappy Love 🕊️',
                    emoji: '🕊️',
                    type: 'flappylove',
                    config: {}
                }
            ]
        },
        {
            day: 14,
            title: "Día 14 - El Buzón de tu Corazón 💌",
            emoji: "💌",
            song: "musica/cancio14.mp3",
            letter: "¡Mi amor, mi reina hermosa!\n\nLlegamos al Día 14, ¡ya vas por la mitad del camino! Hoy quiero que imagines que tienes un buzón justo en el centro de tu corazón, y que cada día yo dejo ahí una cartita nueva para ti.\n\nHoy la carta dice esto: no importa la distancia, ni los días que faltan, mis mensajes de amor siempre van a encontrar el camino hasta ti, como si tu corazón tuviera su propio buzón esperando por mis palabras.\n\nQuise que disfrutaras de nuevo todos tus juegos favoritos, los mismos que tanto te han gustado, para que juegues las veces que quieras sin afán. Cada juego es un pedacito de nuestra historia, y quiero que hoy solo te relajes y disfrutes.\n\nRevisa tu buzón todos los días, mi amor, porque ahí siempre vas a encontrar una carta mía esperándote. Te amo infinito, mi cómplice de vida. 💖",
            funPhrase: "¡Tu corazón tiene buzón y yo tengo cartas de sobra! 💌👑",
            recoveryQuote: "Día 14: la mitad del camino recorrida con toda tu fuerza.",
            games: [
                {
                    name: 'Memoria del Amor 🧠',
                    emoji: '🧠',
                    type: 'memory',
                    config: {
                        pairs: 8,
                        emojiFallback: ['💋', '💕', '🥰', '🌻', '🎬', '🍦', '🎡', '💌']
                    }
                },
                {
                    name: 'Sopa de Letras 🔤',
                    emoji: '🔤',
                    type: 'wordsearch',
                    config: {
                        words: ['OFICINA', 'JUNIO', 'JUEVES', 'HELADO', 'BESO', 'CRISPETAS', 'MARGARITAS', 'AMOR', 'MELISSA', 'CARLOS'],
                        gridSize: 12
                    }
                },
                {
                    name: 'Trivia de los Dos ❓',
                    emoji: '❓',
                    type: 'trivia',
                    config: {
                        questions: [
                            { q: '¿Cuál es mi jugo favorito?', options: ['Fresa', 'Mora', 'Milo', 'Lulo'], correct: 2, explanation: 'El Milo, ¡obvio!' },
                            { q: 'Canción que te dediqué junto con el ramo de rosas:', options: ['Flores Amarillas', '25 rosas', 'Perfecta', 'Mi Universo'], correct: 1, explanation: '25 rosas para ti.' },
                            { q: '¿Qué día nos hicimos novios?', options: ['5 de junio', '25 de diciembre', '14 de febrero', '19 de octubre'], correct: 3, explanation: 'El 19 de octubre.' },
                            { q: 'Yo siempre te he dicho que eres mi...', options: ['Reina', '2025', 'Princesa', 'Vida'], correct: 1, explanation: 'Eres mi 2025.' },
                            { q: '¿Dónde fue nuestro primer beso?', options: ['Cine', 'Parque', 'Tu oficina', 'Mi casa'], correct: 2, explanation: 'Fue en tu oficina.' },
                            { q: '¿En qué mes fue nuestro primer beso?', options: ['Mayo', 'Junio', 'Julio', 'Agosto'], correct: 1, explanation: 'En junio.' },
                            { q: '¿Qué día de la semana fue nuestro primer beso?', options: ['Lunes', 'Miércoles', 'Jueves', 'Viernes'], correct: 2, explanation: 'Fue un hermoso jueves.' },
                            { q: 'El primer ramo de flores que te di eran rojas.', options: ['Verdadero', 'Falso'], correct: 1, explanation: 'Fueron amarillas.' },
                            { q: 'Yo dije primero te amo.', options: ['Verdadero', 'Falso'], correct: 0, explanation: 'Fui yo el primero.' },
                            { q: 'Alquilé una sala de cine solo para los dos.', options: ['Falso', 'Verdadero'], correct: 1, explanation: '¡Lo hice por ti!' },
                            { q: '¿A cuál de estos lugares hemos ido?', options: ['Tarazá', 'Bogotá', 'Cartagena', 'San Andrés'], correct: 0, explanation: '¡A Tarazá!' },
                            { q: '¿A cuál de estos lugares hemos ido?', options: ['Cali', 'Medellín', 'Barranquilla', 'Santa Marta'], correct: 1, explanation: '¡A Medellín!' },
                            { q: 'Morat es de nuestros cantantes favoritos.', options: ['Verdadero', 'Falso'], correct: 0, explanation: 'Nos encantan.' },
                            { q: 'Hemos dormido juntos.', options: ['Verdadero', 'Falso'], correct: 0, explanation: 'De los mejores momentos.' },
                            { q: 'Ambos tenemos pasaporte.', options: ['Falso', 'Verdadero'], correct: 1, explanation: 'Listos para viajar.' }
                        ]
                    }
                },
                {
                    name: 'Rompecabezas de Foto 🧩',
                    emoji: '🧩',
                    type: 'puzzle',
                    config: {
                        images: [
                            'fotos/foto (7).jpeg', 'fotos/foto (31).jpeg', 'fotos/foto (32).jpeg',
                            'fotos/foto (72).jpeg', 'fotos/foto (146).jpeg', 'fotos/foto_139.jpeg',
                            'fotos/foto (129).jpeg', 'fotos/foto (130).jpeg', 'fotos/foto (76).jpeg'
                        ],
                        gridSize: 3,
                        fallbackEmoji: '💕'
                    }
                },
                {
                    name: 'Descubre la Frase 🔡',
                    emoji: '🔡',
                    type: 'hangman',
                    config: {
                        phrases: [
                            'NUESTRO PRIMER BESO CINCO DE JUNIO',
                            'VIAJANDO EN MOTO A TARAZA UN FIN DE SEMANA JUNTOS',
                            'NUESTRA PRIMERA NAVIDAD JUNTOS',
                            'MARATON DE LA SERIE LUPIN',
                            'CARLOS Y MELISSA VEINTE VEINTICINCO',
                            'VIAJANDO A MEDELLIN POR LA VIA VIEJA',
                            'VIAJANDO A PLAYA HASTA QUE TE CONQUISTE',
                            'COCINANDO JUNTOS O BUENO YO COCINANDOTE A TI',
                            'PROMETEME TU Y YO POR UN LARGO RATO'
                        ]
                    }
                },
                {
                    name: 'Atrapa mi Corazón ❤️',
                    emoji: '❤️',
                    type: 'catchhearts',
                    config: {}
                },
                {
                    name: 'Simón Dice del Amor 🎵',
                    emoji: '🎵',
                    type: 'simonsays',
                    config: {}
                },
                {
                    name: 'Cajitas Mágicas de Carlos 🎁',
                    emoji: '🎁',
                    type: 'magicboxes',
                    config: {}
                },
                {
                    name: 'Tragamonedas del Amor 🎰',
                    emoji: '🎰',
                    type: 'slots',
                    config: {}
                },
                {
                    name: 'Penales del Amor ⚽',
                    emoji: '⚽',
                    type: 'penalties',
                    config: {}
                },
                {
                    name: 'Álbum Panini de Nosotros 📖',
                    emoji: '📖',
                    type: 'album',
                    config: {}
                },
                {
                    name: 'Selecciones del Mundial 🌍',
                    emoji: '🌍',
                    type: 'worldcupteams',
                    config: {}
                },
                {
                    name: 'Festival Musical 🎶',
                    emoji: '🎶',
                    type: 'musicfestival',
                    config: {}
                },
                {
                    name: 'Arcade Retro 🕹️',
                    emoji: '🕹️',
                    type: 'arcade',
                    config: {}
                },
                {
                    name: 'Flappy Love 🕊️',
                    emoji: '🕊️',
                    type: 'flappylove',
                    config: {}
                }
            ]
        },
        {
            day: 15,
            title: "Día 15 - Caza Corazones 💘",
            emoji: "💘",
            song: "musica/cancion15.mp3",
            letter: "¡Mi amor, mi reina hermosa!\n\n¿Quién te espera cada día con un juego nuevo? Yo.\n¿Quién te escribe cartitas mientras te recuperas? Yo.\n¿Quién te manda flores amarillas antes de siquiera ser tu novio? Yo.\n¿Quién te sube fotos y recuerdos para que sonrías en tus días de descanso? Yo.\n¿Quién respeta tu espacio y tus tiempos, y aun así piensa en ti a cada rato? Yo.\n¿Quién entiende tus días difíciles y sigue ahí, sin irse a ningún lado? Yo.\n\nYa vamos por el Día 15, más de la mitad del camino, y hoy te traigo un juego nuevo: corazones que aparecen y se esconden, y tú tienes que atraparlos antes de que se vayan. Entre más rápido reacciones, más puntos ganas, y puedes jugarlo las veces que quieras tratando de superar tu propio récord.\n\nPor favor no lo olvides, mi amor: nadie te va a querer, cuidar y consentir como yo. Te amo infinito, mi cómplice de vida. 💖",
            funPhrase: "¡A cazar corazones, mi campeona! 💘🏆",
            recoveryQuote: "Día 15: más de la mitad recorrida, ¡qué orgulloso estoy de ti!",
            gameType: 'whackhearts',
            gameConfig: {
                duration: 45,
                holeCount: 9,
                emojis: ['💖', '💗', '💕']
            }
        },
        {
            day: 16,
            title: "Día 16 - Serpiente del Amor 🐍💗",
            emoji: "🐍",
            song: "musica/cancion16.mp3",
            letter: "¡Mi amor, mi reina hermosa!\n\nDía 16, y hoy te traigo otro juego completamente nuevo: una serpiente que va comiendo corazones y creciendo cada vez más, igual que este amor que sentimos el uno por el otro, que entre más pasa el tiempo más grande se vuelve.\n\nGuíala con las flechas o los botones, come todos los corazones que puedas, y ten cuidado de no chocar contigo misma ni con el borde. Juega las veces que quieras, ¡a ver hasta dónde puedes hacerla crecer!\n\nTe amo infinito, mi cómplice de vida. 💖",
            funPhrase: "¡Que nuestro amor crezca como esta serpiente, sin parar! 🐍💕",
            recoveryQuote: "Día 16: cada día que pasa, este amor se hace más grande.",
            gameType: 'snakelove',
            gameConfig: {
                gridSize: 15,
                tickMs: 160
            }
        },
        {
            day: 17,
            title: "Día 17 - Sabrás 🧩💛",
            emoji: "🧩",
            song: "musica/cancion17.mp3",
            letter: "¡Mi amor, mi reina hermosa!\n\nHoy quiero que sepas algo: pase lo que pase, en cualquier situación, este corazón siempre te va a querer. No importa si un día amanezco cansado, triste, o hasta viejo, mi forma de amarte no va a cambiar. Vas a saber siempre, sin ninguna duda, que nadie te va a querer como yo.\n\nPor eso hoy te dejo un rompecabezas deslizante: una foto nuestra hecha pedacitos que tienes que ir acomodando, ficha por ficha, hasta que la imagen vuelva a estar completa. Así como esta foto, nuestro amor también se va armando poquito a poco, con paciencia y con ganas.\n\nJuega las veces que quieras, a ver en cuántos movimientos logras armarla. Te amo infinito, mi cómplice de vida. 💖",
            funPhrase: "Sabrás que, como sea, siempre te voy a amar 💛🧩",
            recoveryQuote: "Día 17: pieza a pieza, este amor se sigue armando.",
            gameType: 'slidepuzzle',
            gameConfig: {
                gridSize: 3,
                images: [
                    'fotos/foto (7).jpeg', 'fotos/foto (31).jpeg', 'fotos/foto (32).jpeg',
                    'fotos/foto (72).jpeg', 'fotos/foto (146).jpeg', 'fotos/foto_139.jpeg'
                ]
            }
        },
        {
            day: 18,
            title: "Día 18 - Qué Bendición 🙏💗",
            emoji: "🙏",
            song: "musica/cancion18.mp3",
            letter: "¡Mi amor, mi reina hermosa!\n\nHoy quiero darle gracias a Dios por la oportunidad de tenerte a mi lado, mi ángel. Qué bendición más grande es poder amarte, cuidarte y compartir mi vida contigo. No hay palabras suficientes para agradecer todo lo que eres para mí.\n\nEres un regalo del cielo, y aunque estés lejos recuperándote, mi forma de amarte y cuidarte no cambia ni un poquito. Verte cada mañana, aunque sea en una foto o una videollamada, es el premio más valioso que tengo.\n\nHoy te traigo un juego para encestar corazones: toca la pantalla para lanzarlos hacia la canasta, que se mueve de un lado a otro. Entre más rápido apuntes, más corazones puedes encestar. Juega las veces que quieras.\n\nTe amo infinito, mi bendición, mi cómplice de vida. 💖",
            funPhrase: "Qué bendición más grande es tenerte, mi ángel 🙏💕",
            recoveryQuote: "Día 18: agradeciendo a Dios por tenerte en mi vida.",
            gameType: 'basketlove',
            gameConfig: {
                attempts: 10
            }
        },
        {
            day: 19,
            title: "Día 19 - Bendita Mujercita 🙏💗",
            emoji: "🙏",
            song: "musica/cancion19.mp3",
            letter: "¡Mi amor, mi reina hermosa!\n\nBendita seas tú, bendita tu sonrisa. Eres un regalo del cielo, y cuando el día se acaba, siempre terminas en mis pensamientos. Quisiera darte mi vida entera, un día a la vez, y ser tu refugio cuando el mundo pese demasiado.\n\nLe pido a Dios que nos cuide y nos acompañe, que nunca falte la ternura entre nosotros, pase lo que pase. Y aunque a veces la vida se ponga difícil, sé que vamos a volver a mirarnos, a abrazarnos fuerte, cuantas veces haga falta.\n\nHoy te dejo un juego distinto: detrás de estos ladrillos hay una foto nuestra escondida. Mueve la paleta, rebota la pelotita y rómpelos todos para descubrirla completa.\n\nTe amo infinito, mi bendita mujercita, mi cómplice de vida. 💖",
            funPhrase: "Bendita tú, bendita tu sonrisa, bendito este amor 🙏💕",
            recoveryQuote: "Día 19: pidiendo al cielo que cuide siempre este amor.",
            gameType: 'brickreveal',
            gameConfig: {
                rows: 5,
                cols: 6,
                lives: 3,
                images: ['fotos/foto (76).jpeg', 'fotos/foto (129).jpeg', 'fotos/foto (130).jpeg']
            }
        },
        {
            day: 20,
            title: "Día 20 - Esa Muchachita 🌹💗",
            emoji: "🌹",
            song: "musica/cancion20.mp3",
            letter: "¡Mi amor, mi reina hermosa!\n\nEsa muchachita linda que me ama, con la frescura de una rosa recién abierta y un ángel que se refleja en su mirada, esa eres tú. La que siempre me acompaña, la que me llena de calma, la que llevo en el alma sin importar la distancia.\n\nMe encanta cuando bailas, cuando cantas, cuando me regalas un abrazo y te vas caminando, para después volver con esa sonrisita que me deja sin palabras. Eres el amor que a mí me llama, hoy y siempre.\n\nHoy te dejo un juego de observación: dos fotos nuestras que parecen iguales, pero una esconde corazones invisibles. Encuéntralos todos antes de que se acabe el tiempo, ¡y trata de superar tu propio récord!\n\nTe amo infinito, esa muchachita mía, mi cómplice de vida. 💖",
            funPhrase: "Esa muchachita, como nadie, es la que llevo en el alma 🌹💕",
            recoveryQuote: "Día 20: dos tercios del camino, ¡vas increíble, mi amor!",
            gameType: 'finddifferences',
            gameConfig: {
                differenceCount: 5,
                images: ['fotos/foto (31).jpeg', 'fotos/foto (32).jpeg', 'fotos/foto (72).jpeg']
            }
        },
        {
            day: 21,
            title: "Día 21 - La Maravilla 💛🎶",
            emoji: "💛",
            song: "musica/cancion21.mp3",
            letter: "¡Mi amor, mi reina hermosa!\n\nEn esta canción, el que canta describe a una mujer sencilla, trabajadora, que valora a la gente por encima del dinero, y que es igual de amable con cualquiera. Y pensé en ti, porque así eres tú: mi orientadora escolar, la que cuida y guía a tantos estudiantes con el mismo cariño con el que me cuidas a mí, sin importarte nada más que hacer el bien.\n\nEres la dueña de mis amores, la reina de corazones que todos quieren, y para mí, sin duda, eres la maravilla. No importa que ahora mismo estés lejos, en Medellín, recuperándote de la cirugía. Lo único que de verdad cuenta es que seas tú, mi persona favorita en este mundo, y que pronto vamos a estar juntos otra vez.\n\nCada día que pasa te extraño un poquito más y cuento las horas para volver a verte, para que sigas recuperándote tranquila sabiendo que aquí sigo, esperándote con todo mi corazón.\n\nHoy te dejo un juego distinto, uno de pura lógica: hay un código secreto hecho de corazones de colores, y tienes que ir descifrándolo con pistas después de cada intento. A ver cuántos intentos necesitas para descubrirlo.\n\nTe amo infinito, mi maravilla, mi profesora favorita, mi cómplice de vida. 💖",
            funPhrase: "Para mí, sin duda, tú eres la maravilla 💛🎶",
            recoveryQuote: "Día 21: cada día pienso más en volver a verte.",
            gameType: 'mastermind',
            gameConfig: {
                codeLength: 4,
                maxAttempts: 8,
                colors: ['💗', '💛', '💙', '💚', '🧡']
            }
        },
        {
            day: 22,
            title: "Día 22 - Matilde 🌾💛",
            emoji: "🌾",
            song: "musica/cancion22.mp3",
            letter: "¡Mi amor, mi reina hermosa!\n\nUn mediodía estuve pensando en ti, en la mujer que me hace soñar despierto. Cuando tú caminas, hasta el lugar más gris se llena de luz, así como en esta canción hasta la sabana sonríe cuando Matilde pasa. Eres elegante, admirada, y para mí, la más popular de todas, mi Matilde.\n\nEste sentimiento se hace cada día más grande, palpita fuerte mi corazón solo de pensarte. No importa la distancia ni que estés en Medellín recuperándote; mi cariño y mis ganas de cuidarte no cambian ni un poquito.\n\nHoy te dejo un juego nuevo para armar palabras de nuestra historia: te van a aparecer las letras revueltas, y tienes que tocarlas en el orden correcto para formar la palabra completa. Arma cuantas puedas antes de que se acabe el tiempo, ¡y trata de superar tu propio récord!\n\nTe amo infinito, mi Matilde, mi cómplice de vida. 💖",
            funPhrase: "Cuando tú caminas, hasta mi mundo entero sonríe 🌾💕",
            recoveryQuote: "Día 22: cada día este sentimiento se hace más grande.",
            gameType: 'letterorder',
            gameConfig: {
                duration: 60,
                words: ['AMOR', 'BESO', 'MOTO', 'MILO', 'FLORES', 'TARAZA', 'MEDELLIN', 'MELISSA', 'CARLOS', 'REINA']
            }
        },
        // Days 23-24 are placeholders for Carlos to customize
        ...Array.from({length: 2}, (_, i) => ({
            day: i + 23,
            title: `Día ${i + 23} - Sorpresa`,
            emoji: "💖",
            letter: "Mi amor,\n\nSigue recuperándote y descansando. Te extraño mucho y te amo con todo mi corazón.\n\n¡Disfruta el juego de hoy!",
            funPhrase: "¡Pronto estaremos juntos! 🥰",
            recoveryQuote: "Un día menos para abrazarnos.",
            gameType: ['memory', 'wordsearch', 'trivia', 'puzzle', 'riddle'][Math.floor(Math.random() * 5)],
            gameConfig: {} // Default configs will be handled by games.js
        })),
        {
            day: 25,
            title: "Día 25 - 25 Rosas 🌹💐",
            emoji: "🌹",
            song: "musica/cancion25.mp3",
            letter: "¡Mi amor, mi reina hermosa!\n\nSoy el último de todos tus amores, el que nunca te olvidó. Hoy te mando, aunque sea en este universo digital, veinticinco rosas, una por cada día que hemos compartido este camino juntos. Recíbelas, mi amor, no digas que no.\n\nSi algún día sientes frío en el corazón, recuerda que alguien te ama, que aquí sigo pensando en ti a cada hora del día. Este ramo es apenas una forma pequeña de decirte todo lo que siento.\n\nHoy te dejo un juego distinto: entre un jardín lleno de flores hay 25 rosas escondidas, y tienes que encontrarlas todas antes de que se acabe el tiempo, sin distraerte con las demás flores.\n\nTe amo infinito, mi amor, mi cómplice de vida. 💖",
            funPhrase: "Veinticinco rosas, veinticinco días, un solo amor 🌹💕",
            recoveryQuote: "Día 25: cinco días para el reencuentro, ¡ya casi!",
            gameType: 'rosehunt',
            gameConfig: {
                cols: 8,
                rows: 8,
                targetCount: 25,
                duration: 45
            }
        },
        {
            day: 26,
            title: "Día 26 - Andas en Mi Cabeza 🌀💗",
            emoji: "🌀",
            song: "musica/cancion26.mp3",
            letter: "¡Mi amor, mi reina hermosa!\n\nAndas en mi cabeza a todas horas, cada segundo, cada minuto. El mundo me da vueltas, tú me descontrolas, y aunque intente hacerme el fuerte, no puedo fingir que no pienso en ti todo el tiempo.\n\nMe la paso imaginando que ya estamos juntos, que nos casamos y que te amé para siempre. Si un día te fueras, quedaría como arena en el viento, sin rumbo. Por eso te cuido, te espero y te amo con todo lo que tengo.\n\nHoy te dejo un juego de puntería y de tiempo: una cañita que se mueve sola de un lado a otro, y tienes que presionar justo en el momento en que esté sobre el corazón para atraparlo. Entre más rápidos sean tus reflejos, más corazones pescas.\n\nTe amo infinito, mi amor, mi cómplice de vida. 💖",
            funPhrase: "Andas en mi cabeza, nena, a todas horas 🌀💕",
            recoveryQuote: "Día 26: cada minuto pensando en volver a verte.",
            gameType: 'fishing',
            gameConfig: {
                columns: 6,
                duration: 45
            }
        },
        {
            day: 27,
            title: "Día 27 - Vivo Pensando en Ti 💭💗",
            emoji: "💭",
            song: "musica/cancion27.mp3",
            letter: "¡Mi amor, mi reina hermosa!\n\nVivo pensando en ti, y sé que no es normal pensar tanto en una sola persona, pero no lo puedo controlar. Ya te sueño, ya te extraño, y todo lo que siento por ti no cabe en palabras.\n\nEres mi princesa, mi locura, mi refugio, lo que anhelo, mi mundo entero. Me gustas tú, te gusto yo, y solo falta que sigamos construyendo esto juntos, por siempre.\n\nHoy te dejo un juego de saltos: un corazón que corre solo y tiene que esquivar obstáculos saltando en el momento justo. Entre más lejos llegues, más rápido se pone, así que afina esos reflejos.\n\nTe amo infinito, mi amor, mi cómplice de vida. 💖",
            funPhrase: "Vivo pensando en ti, y no me importa que no sea normal 💭💕",
            recoveryQuote: "Día 27: tres días para el reencuentro, ¡ya casi, mi amor!",
            gameType: 'runnerjump',
            gameConfig: {}
        },
        {
            day: 29,
            title: "Día 29 - Vida de Rico 🏖️💝",
            emoji: "🏖️",
            song: "musica/cancion29.mp3",
            letter: "¡Mi amor, mi reina hermosa!\n\nNo te puedo ofrecer una vida llena de lujos, ni discotecas, ni carros del año, ni viajes a Europa. Pero lo que sí te puedo dar es un amor real, del bueno, del que no se acaba. No será vida de rico, pero contigo se pasa bien rico.\n\nSi en la casa no alcanza para el aire, ahí te pongo un abanico. No tengo para darte ni un peso, pero sí puedo darte mis besos. No tengo para abrirte champaña, pero sí una cervecita en la playa. Y aunque es poco lo que te ofrezco, con orgullo, todo lo que tengo es tuyo.\n\nHoy te dejo un juego rápido: van a aparecer parejas de opciones, una de lujo y otra sencilla, y tienes que tocar siempre la sencilla, la del amor de verdad, lo más rápido que puedas.\n\nTe amo infinito, mi amor, mi cómplice de vida. 💖",
            funPhrase: "No es vida de rico, pero se pasa bien rico 🏖️💕",
            recoveryQuote: "Día 29: un día más para volver a abrazarte, ¡ya casi!",
            gameType: 'simplerico',
            gameConfig: {
                duration: 30
            }
        },
        {
            day: 28,
            title: "Día 28 - Balas Perdidas 💘",
            emoji: "💘",
            song: "musica/cancion28.mp3",
            letter: "¡Mi amor, mi reina hermosa!\n\nDicen que uno nunca ve venir una bala perdida, que llega sin avisar y ya no hay cómo escapar de ella. Así me pasó contigo: no la vi venir, y desde entonces no hay forma de sacarte de mi cuerpo, de mi mente, de mi vida entera.\n\nY qué bueno que así fue, porque prefiero mil veces quedar herido de este amor que nunca haberte conocido. Que sigan llegando esas balas perdidas, mi amor, que yo no pienso esquivarlas.\n\nHoy te dejo un juego de esquivar: un corazón que tienes que mover para sobrevivir el mayor tiempo posible entre las balas que van cayendo. Entre más tiempo aguantes, más rápido se ponen.\n\nTe amo infinito, mi amor, mi cómplice de vida. 💖",
            funPhrase: "No pienso esquivar esta bala perdida llamada amor 💘",
            recoveryQuote: "Día 28: Seguimos en este camino mi amor,pero mas cerca a la meta, ¡ya casi!",
            gameType: 'dodgebullets',
            gameConfig: {}
        },
        {
            day: 30,
            title: "Día 30 - ¡Un Mes Juntos en Esto! 🎖️",
            emoji: "🎉",
            song: "musica/cancion30.mp3",
            letter: "¡MI AMOR HERMOSA!\n\nAntes de ti, mi mundo era como una foto en blanco y negro. Y llegaste tú, y le pintaste color a todo, borraste mis decepciones, y hasta me sacaste del abismo con solo una mirada. Hoy se cumple un mes exacto desde que empezamos este camino de recuperación. Un mes que no ha sido nada fácil, mi guerrera, pero que demostró lo fuerte y valiente que eres.\n\nYa pasamos lo más difícil: salir de la cirugía, los primeros días de dolor e incertidumbre, esos momentos donde todo pesaba más. Y aun así, aquí estás, cada día un poco mejor, cada día más cerca de volver a estar bien del todo.\n\nTodavía seguimos en recuperación, lo sé, pero ya podemos decir con el corazón tranquilo que estamos cerca de llegar a la meta. Este primer mes se cierra, pero esto apenas está comenzando: faltan muchos más capítulos que vamos a escribir juntos, a todo color.\n\nHoy quise dejarte algo distinto: un certificado especial para ti, y un reto para que armes tu propio Top 10 con las frases que más te gustaron de todo este universo.\n\nTe amo hoy, mañana y siempre. Eres mi todo, mi guerrera, mi cómplice de vida. 💖",
            funPhrase: "¡Un mes completo, mi guerrera! 🎖️",
            recoveryQuote: "Lo más difícil ya pasó. Ahora solo falta llegar a la meta, juntos.",
            games: [
                {
                    name: 'Certificado de Guerrera 🎖️',
                    emoji: '🎖️',
                    type: 'monthcelebration',
                    config: {
                        name: 'Melissa',
                        message: 'Un mes completo de fuerza, paciencia y amor. Superaste la cirugía, los días más duros ya pasaron, y cada día que pasa estamos más cerca de volver a abrazarnos.'
                    }
                },
                {
                    name: 'Mi Top 10 del Universo 🏆',
                    emoji: '🏆',
                    type: 'top10phrases',
                    config: {}
                }
            ]
        },
        {
            day: 31,
            title: "Día 31 - Andar Conmigo 🚶‍♀️💕",
            emoji: "🚶‍♀️",
            song: "musica/cancion31.mp3",
            letter: "¡Mi amor, mi reina hermosa!\n\nArrancamos el segundo mes de este camino, y quiero preguntarte algo: ¿tú quisieras seguir andando conmigo? Sé que ya llevamos un buen tramo recorrido, pero esta es apenas una historia sin final, y tengo tantas ganas de seguir descubriendo cosas nuevas contigo, de contarte todo lo que aún no te he contado, y de escuchar todo lo tuyo también.\n\nHay tantos caminos por andar todavía, mi amor: viajes, risas, noches de películas, y por supuesto, más días como estos, llenos de cartas y juegos. Lo más difícil ya quedó atrás, y ahora lo que viene es simplemente seguir construyendo esto, un paso a la vez, juntos.\n\nHoy te dejo un juego de ritmo: corazones que caen por carriles y tienes que tocar el botón justo a tiempo para atraparlos. Entre mejor sea tu ritmo, más alto el puntaje.\n\nTe amo infinito, mi amor, mi cómplice de vida, mi compañera de camino. 💖",
            funPhrase: "Dime si tú quisieras seguir andando conmigo 🚶‍♀️💕",
            recoveryQuote: "Día 31: empezamos el segundo mes de este hermoso camino juntos.",
            gameType: 'rhythmlove',
            gameConfig: {
                duration: 45
            }
        },
        {
            day: 32,
            title: "¡La Feria del Amor! 🎪",
            emoji: "🎪",
            song: "musica/cancion55.mp3",
            letter: "¡Mi amor, mi reina hermosa!\n\nHace un tiempo te había avisado que íbamos a tomar un pequeño receso en nuestro universo, ¿te acuerdas? Ese descanso que no habíamos tenido desde que empezamos este camino. Pues bien, hoy volvemos, y lo hacemos con una metodología diferente.\n\nMe alegra tanto ver que para esta fecha tu recuperación ha avanzado bastante bien y sin interrupciones. Cada día te veo más fuerte, más tú, más cerca de estar completamente recuperada. Eso merece una celebración distinta.\n\nPor eso hoy no te dejo una carta con un solo juego, sino una feria completa: aquí están todos los juegos que has jugado hasta ahora, reunidos en un solo lugar, para que juegues el que quieras, las veces que quieras. Porque al final, como dice la canción, el plan perfecto nunca fue un lugar ni una actividad específica, siempre fuiste tú, estar contigo, sin necesitar nada más que eso.\n\nBienvenida de vuelta a nuestro universo, mi amor. Que sigan muchos días más como estos.\n\nTe amo infinito, mi cómplice de vida. 💖",
            funPhrase: "El plan perfecto nunca fue un lugar, siempre fuiste tú 🎪💕",
            // No recoveryQuote needed; romantic message displayed via letter.
            games: [
                      {
                                "name": "Juego de Memoria 🧠",
                                "emoji": "🧠",
                                "type": "memory",
                                "config": {
                                          "pairs": 6,
                                          "emojiFallback": [
                                                    "💕",
                                                    "💗",
                                                    "💖",
                                                    "💝",
                                                    "💘",
                                                    "💞"
                                          ]
                                }
                      },
                      {
                                "name": "Sopa de Letras 🔤",
                                "emoji": "🔤",
                                "type": "wordsearch",
                                "config": {
                                          "words": [
                                                    "Melissa",
                                                    "Carlos",
                                                    "octubre",
                                                    "julio",
                                                    "mar",
                                                    "Tarazá",
                                                    "Medellín",
                                                    "Montería",
                                                    "colegio",
                                                    "sena",
                                                    "cumpleaños",
                                                    "Luffy",
                                                    "Mario galaxi",
                                                    "pizza",
                                                    "Santelmo",
                                                    "parque",
                                                    "rumba aerobica",
                                                    "la perra",
                                                    "la cauchera",
                                                    "hamburguesa",
                                                    "Michael Jackson",
                                                    "Home Center",
                                                    "Lupin",
                                                    "Bridgerton",
                                                    "Canadadry",
                                                    "Cola y Pola",
                                                    "Navidad",
                                                    "helado",
                                                    "chocoram",
                                                    "piedra",
                                                    "limonada",
                                                    "alcaldía",
                                                    "flores amarilla",
                                                    "girasoles",
                                                    "claveles",
                                                    "bus",
                                                    "viajes",
                                                    "rosas",
                                                    "velitas",
                                                    "alumbrados",
                                                    "masajes",
                                                    "desayunos",
                                                    "almuerzos",
                                                    "arroz chino",
                                                    "fresas con crema",
                                                    "arroz con leche",
                                                    "trabajo",
                                                    "rojo cine",
                                                    "éxito",
                                                    "moto",
                                                    "besos",
                                                    "amor",
                                                    "cariño",
                                                    "abrazos",
                                                    "sonrisas",
                                                    "caricias",
                                                    "confianza",
                                                    "paciencia",
                                                    "lealtad",
                                                    "destino",
                                                    "magia",
                                                    "promesa",
                                                    "juntos",
                                                    "siempre",
                                                    "te amo",
                                                    "mi vida",
                                                    "mi reina",
                                                    "ternura",
                                                    "pasion",
                                                    "detalles",
                                                    "felicidad"
                                          ],
                                          "gridSize": 16
                                }
                      },
                      {
                                "name": "Trivia del Amor ❓",
                                "emoji": "❓",
                                "type": "trivia",
                                "config": {
                                          "questions": [
                                                    {
                                                              "q": "¿Qué mes empezamos a hablar?",
                                                              "options": [
                                                                        "enero",
                                                                        "febrero",
                                                                        "marzo",
                                                                        "abril"
                                                              ],
                                                              "correct": 1,
                                                              "explanation": "Exacto, empezamos en febrero."
                                                    },
                                                    {
                                                              "q": "¿Qué día nos dimos nuestro primer beso?",
                                                              "options": [
                                                                        "5 de junio",
                                                                        "10 de mayo",
                                                                        "15 de julio",
                                                                        "20 de agosto"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "Inolvidable 5 de junio."
                                                    },
                                                    {
                                                              "q": "¿A dónde fuimos en nuestra primera cita?",
                                                              "options": [
                                                                        "cine",
                                                                        "restaurante",
                                                                        "parque",
                                                                        "heladería"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "¡Al cine!"
                                                    },
                                                    {
                                                              "q": "¿A dónde fuimos en nuestro primer viaje?",
                                                              "options": [
                                                                        "montaña",
                                                                        "río",
                                                                        "mar",
                                                                        "nevado"
                                                              ],
                                                              "correct": 2,
                                                              "explanation": "Fuimos al mar."
                                                    },
                                                    {
                                                              "q": "¿Cuántos viajes hemos hecho juntos?",
                                                              "options": [
                                                                        "1",
                                                                        "3",
                                                                        "más de 5",
                                                                        "2"
                                                              ],
                                                              "correct": 2,
                                                              "explanation": "¡Han sido más de 5!"
                                                    },
                                                    {
                                                              "q": "¿Qué tomábamos con más frecuencia en la etapa de conocernos?",
                                                              "options": [
                                                                        "café",
                                                                        "cerveza",
                                                                        "gaseosa",
                                                                        "limonada"
                                                              ],
                                                              "correct": 3,
                                                              "explanation": "Limonada, ¡clásico!"
                                                    },
                                                    {
                                                              "q": "¿Qué comimos cuando fuimos a 911?",
                                                              "options": [
                                                                        "pizza",
                                                                        "hamburguesa",
                                                                        "jugos y empanada",
                                                                        "salchipapa"
                                                              ],
                                                              "correct": 2,
                                                              "explanation": "Ricos jugos y empanada."
                                                    },
                                                    {
                                                              "q": "¿Nombre de la hamburguesa que nos gusta a ambos?",
                                                              "options": [
                                                                        "clásica",
                                                                        "septiembre",
                                                                        "tocineta",
                                                                        "corral"
                                                              ],
                                                              "correct": 1,
                                                              "explanation": "La septiembre, nuestra favorita."
                                                    },
                                                    {
                                                              "q": "¿Cuál de estas películas nos hemos visto?",
                                                              "options": [
                                                                        "Elvis",
                                                                        "Bohemian Rhapsody",
                                                                        "Rocketman",
                                                                        "Michael Jackson"
                                                              ],
                                                              "correct": 3,
                                                              "explanation": "¡La de Michael Jackson!"
                                                    },
                                                    {
                                                              "q": "¿Cuál de estas películas nos hemos visto?",
                                                              "options": [
                                                                        "El diablo viste la moda 2",
                                                                        "Chicas Pesadas",
                                                                        "Barbie",
                                                                        "Crepúsculo"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "El diablo viste la moda 2."
                                                    },
                                                    {
                                                              "q": "¿Cuál de estas películas nos hemos visto?",
                                                              "options": [
                                                                        "Fórmula 1",
                                                                        "Rápidos y Furiosos",
                                                                        "Need for Speed",
                                                                        "Rush"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "Fórmula 1."
                                                    },
                                                    {
                                                              "q": "¿Cuál de estas películas nos hemos visto?",
                                                              "options": [
                                                                        "El teléfono negro 2",
                                                                        "El conjuro",
                                                                        "Annabelle",
                                                                        "La monja"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "El teléfono negro 2."
                                                    },
                                                    {
                                                              "q": "¿Cuál de estas películas nos hemos visto?",
                                                              "options": [
                                                                        "¿Qué pasó ayer? 1",
                                                                        "Son como niños",
                                                                        "Proyecto X",
                                                                        "Supercool"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "¿Qué pasó ayer? 1."
                                                    },
                                                    {
                                                              "q": "¿Cuál de estas películas nos hemos visto?",
                                                              "options": [
                                                                        "¿Qué pasó ayer? 2",
                                                                        "Ted",
                                                                        "American Pie",
                                                                        "Scary Movie"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "¿Qué pasó ayer? 2."
                                                    },
                                                    {
                                                              "q": "¿Cuál de estas películas nos hemos visto?",
                                                              "options": [
                                                                        "¿Qué pasó ayer? 3",
                                                                        "Guerra de papás",
                                                                        "Nosotros los Nobles",
                                                                        "¿Qué culpa tiene el niño?"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "¿Qué pasó ayer? 3."
                                                    },
                                                    {
                                                              "q": "¿Cuál de estas películas nos hemos visto?",
                                                              "options": [
                                                                        "Mario Galaxy",
                                                                        "Sonic",
                                                                        "Zelda",
                                                                        "Minecraft"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "Mario Galaxy."
                                                    },
                                                    {
                                                              "q": "¿Cuál es mi jugo favorito?",
                                                              "options": [
                                                                        "Fresa",
                                                                        "Mora",
                                                                        "Milo",
                                                                        "Lulo"
                                                              ],
                                                              "correct": 2,
                                                              "explanation": "El Milo, ¡obvio!"
                                                    },
                                                    {
                                                              "q": "Canción que te dediqué junto con el ramo de rosas:",
                                                              "options": [
                                                                        "Flores Amarillas",
                                                                        "25 rosas",
                                                                        "Perfecta",
                                                                        "Mi Universo"
                                                              ],
                                                              "correct": 1,
                                                              "explanation": "25 rosas para ti."
                                                    },
                                                    {
                                                              "q": "¿Qué día nos hicimos novios?",
                                                              "options": [
                                                                        "5 de junio",
                                                                        "25 de diciembre",
                                                                        "14 de febrero",
                                                                        "19 de octubre"
                                                              ],
                                                              "correct": 3,
                                                              "explanation": "El 19 de octubre."
                                                    },
                                                    {
                                                              "q": "Yo siempre te he dicho que eres mi...",
                                                              "options": [
                                                                        "Reina",
                                                                        "2025",
                                                                        "Princesa",
                                                                        "Vida"
                                                              ],
                                                              "correct": 1,
                                                              "explanation": "Eres mi 2025."
                                                    },
                                                    {
                                                              "q": "¿Qué serie nos hemos visto?",
                                                              "options": [
                                                                        "The Crown",
                                                                        "Bridgerton",
                                                                        "Elite",
                                                                        "Stranger Things"
                                                              ],
                                                              "correct": 1,
                                                              "explanation": "Bridgerton."
                                                    },
                                                    {
                                                              "q": "¿Qué serie nos hemos visto?",
                                                              "options": [
                                                                        "Lupin",
                                                                        "La Casa de Papel",
                                                                        "Dark",
                                                                        "Peaky Blinders"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "Lupin."
                                                    },
                                                    {
                                                              "q": "¿En dónde estaba escrita la nota que te dejé en tu oficina?",
                                                              "options": [
                                                                        "En un post-it",
                                                                        "En una hoja de cuaderno",
                                                                        "En tu mano",
                                                                        "En una servilleta"
                                                              ],
                                                              "correct": 3,
                                                              "explanation": "Fue en una servilleta."
                                                    },
                                                    {
                                                              "q": "¿A cuál de estos lugares hemos ido?",
                                                              "options": [
                                                                        "Santelmo",
                                                                        "París",
                                                                        "Roma",
                                                                        "Miami"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "¡A Santelmo!"
                                                    },
                                                    {
                                                              "q": "¿A cuál de estos lugares hemos ido?",
                                                              "options": [
                                                                        "Tarazá",
                                                                        "Bogotá",
                                                                        "Cartagena",
                                                                        "San Andrés"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "¡A Tarazá!"
                                                    },
                                                    {
                                                              "q": "¿A cuál de estos lugares hemos ido?",
                                                              "options": [
                                                                        "Cali",
                                                                        "Medellín",
                                                                        "Barranquilla",
                                                                        "Santa Marta"
                                                              ],
                                                              "correct": 1,
                                                              "explanation": "¡A Medellín!"
                                                    },
                                                    {
                                                              "q": "¿A cuál de estos lugares hemos ido?",
                                                              "options": [
                                                                        "Bucaramanga",
                                                                        "Cúcuta",
                                                                        "Montería",
                                                                        "Pereira"
                                                              ],
                                                              "correct": 2,
                                                              "explanation": "¡A Montería!"
                                                    },
                                                    {
                                                              "q": "¿A cuál de estos lugares hemos ido?",
                                                              "options": [
                                                                        "La Perra",
                                                                        "El Gato",
                                                                        "El Pájaro",
                                                                        "El Perro"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "A La Perra."
                                                    },
                                                    {
                                                              "q": "¿A cuál de estos lugares hemos ido?",
                                                              "options": [
                                                                        "Montaña",
                                                                        "Piedra",
                                                                        "Roca",
                                                                        "Colina"
                                                              ],
                                                              "correct": 1,
                                                              "explanation": "A Piedra."
                                                    },
                                                    {
                                                              "q": "¿A cuál de estos lugares hemos ido?",
                                                              "options": [
                                                                        "La Cauchera",
                                                                        "La Resortera",
                                                                        "La Honda",
                                                                        "El Tirachinas"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "A La Cauchera."
                                                    },
                                                    {
                                                              "q": "Yo tomé la iniciativa del primer beso.",
                                                              "options": [
                                                                        "Verdadero",
                                                                        "Falso"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "¡Totalmente cierto!"
                                                    },
                                                    {
                                                              "q": "Tus jugos favoritos son los cítricos.",
                                                              "options": [
                                                                        "Falso",
                                                                        "Verdadero"
                                                              ],
                                                              "correct": 1,
                                                              "explanation": "¡Así es!"
                                                    },
                                                    {
                                                              "q": "Yo dije primero te amo.",
                                                              "options": [
                                                                        "Verdadero",
                                                                        "Falso"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "Fui yo el primero."
                                                    },
                                                    {
                                                              "q": "Me puedo dar el lujo de decir que te llevé a playa.",
                                                              "options": [
                                                                        "Falso",
                                                                        "Verdadero"
                                                              ],
                                                              "correct": 1,
                                                              "explanation": "Y fue un viaje hermoso."
                                                    },
                                                    {
                                                              "q": "Son más de 3 cm.",
                                                              "options": [
                                                                        "Verdadero",
                                                                        "Falso"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "Es la verdad."
                                                    },
                                                    {
                                                              "q": "La primera cita no demoró mucho.",
                                                              "options": [
                                                                        "Falso",
                                                                        "Verdadero"
                                                              ],
                                                              "correct": 1,
                                                              "explanation": "Así fue."
                                                    },
                                                    {
                                                              "q": "El arroz con leche del día de la mujer no tenía quéreme.",
                                                              "options": [
                                                                        "Falso",
                                                                        "Verdadero"
                                                              ],
                                                              "correct": 1,
                                                              "explanation": "¡Cierto!"
                                                    },
                                                    {
                                                              "q": "Eres una niña consentida y mimosa.",
                                                              "options": [
                                                                        "Verdadero",
                                                                        "Falso"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "Y me encanta que lo seas."
                                                    },
                                                    {
                                                              "q": "Yo soy tu macho.",
                                                              "options": [
                                                                        "Verdadero",
                                                                        "Falso"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "¡Claro que sí!"
                                                    },
                                                    {
                                                              "q": "A veces cuando nos vamos a ver eres muy puntual.",
                                                              "options": [
                                                                        "Verdadero",
                                                                        "Falso"
                                                              ],
                                                              "correct": 1,
                                                              "explanation": "Sueles llegar tarde a veces jeje."
                                                    },
                                                    {
                                                              "q": "La manillita que me diste me la diste en el éxito.",
                                                              "options": [
                                                                        "Verdadero",
                                                                        "Falso"
                                                              ],
                                                              "correct": 1,
                                                              "explanation": "Falso, no fue ahí."
                                                    },
                                                    {
                                                              "q": "Alquilé una sala de cine solo para los dos.",
                                                              "options": [
                                                                        "Falso",
                                                                        "Verdadero"
                                                              ],
                                                              "correct": 1,
                                                              "explanation": "¡Lo hice por ti!"
                                                    },
                                                    {
                                                              "q": "Por eso las operan.",
                                                              "options": [
                                                                        "Verdadero",
                                                                        "Falso"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "Nuestra frase."
                                                    },
                                                    {
                                                              "q": "Morat es de nuestros cantantes favoritos.",
                                                              "options": [
                                                                        "Verdadero",
                                                                        "Falso"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "Nos encantan."
                                                    },
                                                    {
                                                              "q": "El primer ramo de flores que te di eran rojas.",
                                                              "options": [
                                                                        "Verdadero",
                                                                        "Falso"
                                                              ],
                                                              "correct": 1,
                                                              "explanation": "Fueron amarillas."
                                                    },
                                                    {
                                                              "q": "¿En qué parque nos tomamos las fotos de los alumbrados navideños?",
                                                              "options": [
                                                                        "Parque Bolívar",
                                                                        "El Palmar",
                                                                        "Parque de la Vida",
                                                                        "Parque Central"
                                                              ],
                                                              "correct": 1,
                                                              "explanation": "¡En El Palmar!"
                                                    },
                                                    {
                                                              "q": "Mi lady me estaba enseñando a bailar.",
                                                              "options": [
                                                                        "Falso",
                                                                        "Verdadero"
                                                              ],
                                                              "correct": 1,
                                                              "explanation": "Así es jaja."
                                                    },
                                                    {
                                                              "q": "Hemos desayunado juntos.",
                                                              "options": [
                                                                        "Verdadero",
                                                                        "Falso"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "Sí, deliciosos desayunos."
                                                    },
                                                    {
                                                              "q": "Nos hemos bañado juntos.",
                                                              "options": [
                                                                        "Falso",
                                                                        "Verdadero"
                                                              ],
                                                              "correct": 1,
                                                              "explanation": "Sí lo hemos hecho."
                                                    },
                                                    {
                                                              "q": "Hemos dormido juntos.",
                                                              "options": [
                                                                        "Verdadero",
                                                                        "Falso"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "De los mejores momentos."
                                                    },
                                                    {
                                                              "q": "Ambos tenemos pasaporte.",
                                                              "options": [
                                                                        "Falso",
                                                                        "Verdadero"
                                                              ],
                                                              "correct": 1,
                                                              "explanation": "Listos para viajar."
                                                    },
                                                    {
                                                              "q": "Lugar donde te entregué tu manillita.",
                                                              "options": [
                                                                        "En el parque",
                                                                        "En tu casa",
                                                                        "Heladería",
                                                                        "Restaurante"
                                                              ],
                                                              "correct": 2,
                                                              "explanation": "Fue en la heladería."
                                                    },
                                                    {
                                                              "q": "Lugar donde nos comimos una ensalada de frutas.",
                                                              "options": [
                                                                        "Yireth",
                                                                        "Cosechas",
                                                                        "Frutera del Centro",
                                                                        "Plaza"
                                                              ],
                                                              "correct": 0,
                                                              "explanation": "En Yireth."
                                                    },
                                                    {
                                                              "q": "¿A cuál de mis hermanas conociste primero?",
                                                              "options": [
                                                                        "Ana",
                                                                        "María",
                                                                        "Isabel",
                                                                        "Laura"
                                                              ],
                                                              "correct": 2,
                                                              "explanation": "Fue a Isabel."
                                                    }
                                          ]
                                }
                      },
                      {
                                "name": "Rompecabezas 🧩",
                                "emoji": "🧩",
                                "type": "puzzle",
                                "config": {
                                          "images": [
                                                    "fotos/foto (7).jpeg",
                                                    "fotos/foto (31).jpeg",
                                                    "fotos/foto (32).jpeg",
                                                    "fotos/foto (33).jpeg",
                                                    "fotos/foto (34).jpeg",
                                                    "fotos/foto (35).jpeg",
                                                    "fotos/foto (36).jpeg",
                                                    "fotos/foto (49).jpeg",
                                                    "fotos/foto (76).jpeg",
                                                    "fotos/foto (129).jpeg",
                                                    "fotos/foto (130).jpeg",
                                                    "fotos/foto (131).jpeg",
                                                    "fotos/foto (132).jpeg",
                                                    "fotos/foto (27).jpeg",
                                                    "fotos/foto (162).jpeg",
                                                    "fotos/foto (72).jpeg",
                                                    "fotos/foto (2).jpeg",
                                                    "fotos/foto (143).jpeg",
                                                    "fotos/foto (61).jpeg",
                                                    "fotos/foto (145).jpeg",
                                                    "fotos/foto (98).jpeg",
                                                    "fotos/foto (79).jpeg",
                                                    "fotos/foto (118).jpeg",
                                                    "fotos/foto (71).jpeg",
                                                    "fotos/foto (128).jpeg",
                                                    "fotos/foto (53).jpeg",
                                                    "fotos/foto (122).jpeg",
                                                    "fotos/foto (63).jpeg",
                                                    "fotos/foto (58).jpeg",
                                                    "fotos/foto (110).jpeg",
                                                    "fotos/foto (91).jpeg",
                                                    "fotos/foto (46).jpeg",
                                                    "fotos/foto (65).jpeg",
                                                    "fotos/foto (51).jpeg",
                                                    "fotos/foto (109).jpeg",
                                                    "fotos/foto (112).jpeg",
                                                    "fotos/foto (125).jpeg",
                                                    "fotos/foto (59).jpeg",
                                                    "fotos/foto (78).jpeg",
                                                    "fotos/foto (184).jpeg",
                                                    "fotos/foto (195).jpeg",
                                                    "fotos/foto (183).jpeg",
                                                    "fotos/foto (174).jpeg",
                                                    "fotos/foto (19).jpeg",
                                                    "fotos/foto (85).jpeg",
                                                    "fotos/foto (156).jpeg",
                                                    "fotos/foto (185).jpeg",
                                                    "fotos/foto (30).jpeg",
                                                    "fotos/foto (89).jpeg",
                                                    "fotos/foto (138).jpeg",
                                                    "fotos/foto (191).jpeg",
                                                    "fotos/foto (24).jpeg",
                                                    "fotos/foto (116).jpeg",
                                                    "fotos/foto (38).jpeg",
                                                    "fotos/foto (55).jpeg",
                                                    "fotos/foto (41).jpeg",
                                                    "fotos/foto (166).jpeg",
                                                    "fotos/foto (179).jpeg",
                                                    "fotos/foto (165).jpeg",
                                                    "fotos/foto (103).jpeg",
                                                    "fotos/foto (67).jpeg"
                                          ],
                                          "gridSize": 3,
                                          "fallbackEmoji": "💕"
                                }
                      },
                      {
                                "name": "Descubre la Frase 🌸",
                                "emoji": "🌸",
                                "type": "hangman",
                                "config": {
                                          "phrases": [
                                                    "NUESTRO PRIMER BESO CINCO DE JUNIO",
                                                    "VIAJANDO EN MOTO A TARAZA UN FIN DE SEMANA JUNTOS",
                                                    "NUESTRA PRIMERA NAVIDAD JUNTOS",
                                                    "MARATON DE LA SERIE LUPIN",
                                                    "VIENDO ONE PIECE PERO DICES QUE SON MUCHOS CAPITULOS",
                                                    "VISTE YO TE DIJE POR ESO LAS OPERAN",
                                                    "CARLOS Y MELISSA VEINTE VEINTICINCO",
                                                    "VIAJANDO A MEDELLIN POR LA VIA VIEJA",
                                                    "VIAJANDO A MEDELLIN POR LA VIA NUEVA",
                                                    "VIAJANDO A PLAYA HASTA QUE TE CONQUISTE",
                                                    "VIENDO LA SAGA DE QUE PASO AYER",
                                                    "COCINANDO JUNTOS O BUENO YO COCINANDOTE A TI",
                                                    "ERES MUY BUENA ENFERMERA ME RECUPERE RAPIDO",
                                                    "PROMETEME TU Y YO POR UN LARGO RATO"
                                          ]
                                }
                      },
                      {
                                "name": "Ruleta de Premios 🎡",
                                "emoji": "🎡",
                                "type": "roulette",
                                "config": {}
                      },
                      {
                                "name": "Atrapa mi Corazón 💖",
                                "emoji": "💖",
                                "type": "catchhearts",
                                "config": {}
                      },
                      {
                                "name": "Simón Dice del Amor 🧠",
                                "emoji": "🧠",
                                "type": "simonsays",
                                "config": {}
                      },
                      {
                                "name": "Cajitas Mágicas de Carlos 🎁",
                                "emoji": "🎁",
                                "type": "magicboxes",
                                "config": {}
                      },
                      {
                                "name": "Tragamonedas del Amor 🎰",
                                "emoji": "🎰",
                                "type": "slots",
                                "config": {}
                      },
                      {
                                "name": "Tanda de Penales del Amor ⚽",
                                "emoji": "⚽",
                                "type": "penalties",
                                "config": {}
                      },
                      {
                                "name": "Álbum Panini del Amor 📖",
                                "emoji": "📖",
                                "type": "album",
                                "config": {}
                      },
                      {
                                "name": "Selecciones del Mundial 2026 🌍",
                                "emoji": "🌍",
                                "type": "worldcupteams",
                                "config": {}
                      },
                      {
                                "name": "Festival Musical del Amor 🎶",
                                "emoji": "🎶",
                                "type": "musicfestival",
                                "config": {}
                      },
                      {
                                "name": "Arcade Retro: Maquinitas del Amor 🕹️",
                                "emoji": "🕹️",
                                "type": "arcade",
                                "config": {}
                      },
                      {
                                "name": "Flappy Love 🕊️",
                                "emoji": "🕊️",
                                "type": "flappylove",
                                "config": {}
                      },
                      {
                                "name": "Caza Corazones 💘",
                                "emoji": "💘",
                                "type": "whackhearts",
                                "config": {
                                          "duration": 45,
                                          "holeCount": 9,
                                          "emojis": [
                                                    "💖",
                                                    "💗",
                                                    "💕"
                                          ]
                                }
                      },
                      {
                                "name": "Serpiente del Amor 🐍",
                                "emoji": "🐍",
                                "type": "snakelove",
                                "config": {
                                          "gridSize": 15,
                                          "tickMs": 160
                                }
                      },
                      {
                                "name": "Rompecabezas Deslizante 🧩",
                                "emoji": "🧩",
                                "type": "slidepuzzle",
                                "config": {
                                          "gridSize": 3,
                                          "images": [
                                                    "fotos/foto (7).jpeg",
                                                    "fotos/foto (31).jpeg",
                                                    "fotos/foto (32).jpeg",
                                                    "fotos/foto (72).jpeg",
                                                    "fotos/foto (146).jpeg",
                                                    "fotos/foto_139.jpeg"
                                          ]
                                }
                      },
                      {
                                "name": "Encesta el Amor 🏀",
                                "emoji": "🏀",
                                "type": "basketlove",
                                "config": {
                                          "attempts": 10
                                }
                      },
                      {
                                "name": "Descubre Detrás del Muro 🧱",
                                "emoji": "🧱",
                                "type": "brickreveal",
                                "config": {
                                          "rows": 5,
                                          "cols": 6,
                                          "lives": 3,
                                          "images": [
                                                    "fotos/foto (76).jpeg",
                                                    "fotos/foto (129).jpeg",
                                                    "fotos/foto (130).jpeg"
                                          ]
                                }
                      },
                      {
                                "name": "Encuentra las Diferencias 🔍",
                                "emoji": "🔍",
                                "type": "finddifferences",
                                "config": {
                                          "differenceCount": 5,
                                          "images": [
                                                    "fotos/foto (31).jpeg",
                                                    "fotos/foto (32).jpeg",
                                                    "fotos/foto (72).jpeg"
                                          ]
                                }
                      },
                      {
                                "name": "Descifra el Código del Amor 🔐",
                                "emoji": "🔐",
                                "type": "mastermind",
                                "config": {
                                          "codeLength": 4,
                                          "maxAttempts": 8,
                                          "colors": [
                                                    "💗",
                                                    "💛",
                                                    "💙",
                                                    "💚",
                                                    "🧡"
                                          ]
                                }
                      },
                      {
                                "name": "Ordena las Letras 🔤",
                                "emoji": "🔤",
                                "type": "letterorder",
                                "config": {
                                          "duration": 60,
                                          "words": [
                                                    "AMOR",
                                                    "BESO",
                                                    "MOTO",
                                                    "MILO",
                                                    "FLORES",
                                                    "TARAZA",
                                                    "MEDELLIN",
                                                    "MELISSA",
                                                    "CARLOS",
                                                    "REINA"
                                          ]
                                }
                      },
                      {
                                "name": "Encuentra las Rosas 🌹",
                                "emoji": "🌹",
                                "type": "rosehunt",
                                "config": {
                                          "cols": 8,
                                          "rows": 8,
                                          "targetCount": 25,
                                          "duration": 45
                                }
                      },
                      {
                                "name": "Pesca de Corazones 🎣",
                                "emoji": "🎣",
                                "type": "fishing",
                                "config": {
                                          "columns": 6,
                                          "duration": 45
                                }
                      },
                      {
                                "name": "Salto del Amor 🏃",
                                "emoji": "🏃",
                                "type": "runnerjump",
                                "config": {}
                      },
                      {
                                "name": "Esquiva las Balas del Amor 💘",
                                "emoji": "💘",
                                "type": "dodgebullets",
                                "config": {}
                      },
                      {
                                "name": "Simple pero Rico 💝",
                                "emoji": "💝",
                                "type": "simplerico",
                                "config": {
                                          "duration": 30
                                }
                      },
                      {
                                "name": "Ritmo del Amor 🎵",
                                "emoji": "🎵",
                                "type": "rhythmlove",
                                "config": {
                                          "duration": 45
                                }
                      }
            ]
        },
        {
            day: 33,
            title: "Día 33 - Serenata de Amor 🌹💕",
            emoji: "🌹",
            song: "musica/cancion33.mp3",
            letter: "¡Hola, cómo estás mi bella rosa! Cada día luces más hermosa.\n\nHay tantas cosas que quiero decirte, mi amor, pero empiezo por esta: siento que floto cuando te veo sonreír. Eres tan original, tan especial, que a veces pienso que Dios pensaba en mí cuando te hizo a ti.\n\nGracias por aguantarme con mis manías, por quererme cada día un poquito más de lo que ya me querías, por felicitarme cuando hago las cosas bien y corregirme cuando las hago mal. Yo te amo, y hoy te traigo esta pequeña serenata de amor.\n\nHoy te dejo un juego distinto: un laberinto que tienes que recorrer guiando un corazón desde la entrada hasta la salida, contra el reloj. A ver en cuánto tiempo logras llegar.\n\nTe amo infinito, mi bella rosa, mi cómplice de vida. 💖",
            funPhrase: "Hoy le traigo a mi estrella, serenata de amor 🌹💕",
            recoveryQuote: "Cada día que pasa, más hermosa te veo 🌹",
            gameType: 'lovemaze',
            gameConfig: {
                gridSize: 8
            }
        },
        {
            day: 34,
            title: "El día que todo cambió 💫",
            emoji: "💫",
            song: "musica/cancion34.mp3",
            letter: "Mi amor,\n\nHay un día que siempre voy a recordar: el día en que te vi y supe, con una certeza que nunca antes había sentido, que tú eras diferente. No sé si fue tu risa, o la forma en que me miraste, o simplemente la magia que desprendes sin darte cuenta.\n\nEse día cambió todo para mí. Desde entonces, el mundo tiene más color, los días tienen más sentido y yo tengo una razón más poderosa para ser mejor persona cada día.\n\nGracias por existir, mi amor. Gracias por cruzarte en mi camino.\n\nTe amo infinitamente. Carlos 💕",
            funPhrase: "Desde ese día, todo tiene más sentido ✨",
            recoveryQuote: "Contigo, cada día es el mejor día 💕",
            gameType: 'memory',
            gameConfig: {
                pairs: 8,
                photos: [
                    'fotos/foto_1.jpeg', 'fotos/foto_2.jpeg', 'fotos/foto_3.jpeg',
                    'fotos/foto_4.jpeg', 'fotos/foto_5.jpeg', 'fotos/foto_6.jpeg',
                    'fotos/foto_7.jpeg', 'fotos/foto_8.jpeg'
                ],
                emojiFallback: ['💕','💗','💖','💝','💘','💞','🌹','⭐','🦋','🌙','💫','✨']
            }
        },
        {
            day: 35,
            title: "Mis partes favoritas de ti 🌸",
            emoji: "🌸",
            song: "musica/cancion35.mp3",
            letter: "Mi vida,\n\nHoy quiero contarte mis partes favoritas de ti. No de tu cuerpo (aunque eres preciosa 😍), sino de ti como persona:\n\nMe encanta **cómo ríes** cuando algo te parece muy gracioso, sin poder controlarte. Es la risa más bonita del mundo.\n\nMe encanta **tu forma de querer** — cuando decides amar, lo haces con todo, sin medias tintas.\n\nMe encanta **tu fuerza**, esa determinación que tienes para enfrentar las cosas difíciles.\n\nMe encanta **tu ternura**, esos momentos en que eres suavecita y me dejas ver tu lado más íntimo.\n\nSon solo cuatro de las mil razones por las que te amo. 💕\n\nTuyo siempre, Carlos",
            funPhrase: "Tu risa es mi canción favorita 🎵",
            recoveryQuote: "Eres perfecta tal y como eres 🌸",
            gameType: 'trivia',
            gameConfig: {
                questions: [
                    { q: '¿Cuál es mi canción favorita de Morat?', options: ['Cuando el amor se va', 'No me llames', 'Yo contigo tú conmigo', 'Cómo te atreves'], correct: 2, explanation: 'Yo contigo tú conmigo.' },
                    { q: '¿En qué ciudad vivo yo?', options: ['Montería', 'Medellín', 'Bogotá', 'Cali'], correct: 0, explanation: '¡En Montería!' },
                    { q: '¿Cuál es nuestro helado favorito?', options: ['Chocolate', 'Vainilla', 'Fresa', 'Mango'], correct: 2, explanation: 'De fresa, ¡obvio!' },
                    { q: '¿Qué película me gusta más de las que hemos visto juntos?', options: ['Fórmula 1', 'Michael Jackson', 'El diablo viste la moda 2', 'El teléfono negro 2'], correct: 0, explanation: 'Fórmula 1 me encantó.' },
                    { q: '¿Cómo me llamo yo?', options: ['Carlos Andrés', 'Carlos Eduardo', 'Carlos Alberto', 'Carlos Mario'], correct: 0, explanation: 'Carlos Andrés, tu Carlos.' },
                    { q: '¿Cuál es mi deporte favorito?', options: ['Béisbol', 'Fútbol', 'Baloncesto', 'Tenis'], correct: 1, explanation: 'El fútbol, siempre.' },
                    { q: '¿Qué equipo de fútbol me gusta?', options: ['Millonarios', 'América', 'Atlético Nacional', 'Junior'], correct: 2, explanation: 'Atlético Nacional.' },
                    { q: '¿En qué mes es mi cumpleaños?', options: ['Enero', 'Marzo', 'Agosto', 'Noviembre'], correct: 3, explanation: 'Noviembre.' }
                ]
            }
        },
        {
            day: 36,
            title: "Lo que sueño para nosotros 🌟",
            emoji: "🌟",
            song: "musica/cancion36.mp3",
            letter: "Mi amor,\n\nA veces me pongo a imaginar nuestro futuro y me lleno de una alegría que no cabe en el pecho.\n\nMe imagino despertándome contigo cada mañana, con el cabello revuelto y los ojos aún cerrados. Me imagino preparándonos desayuno juntos — tú quejándote de que hace frío y yo buscando la forma de hacerte reír antes de que abras los ojos del todo.\n\nMe imagino viajes. Muchos viajes. Caminando juntos por ciudades que todavía no conocemos, tomando fotos ridículas y comiendo lo que sea que encontremos por ahí.\n\nMe imagino una vida ordinaria pero extraordinaria, simplemente porque estás tú en ella.\n\nEso es todo lo que quiero. Una vida contigo. 💫\n\nTe amo, Carlos",
            funPhrase: "El futuro contigo es lo que más me emociona 🌟",
            recoveryQuote: "Nuestros mejores momentos aún están por venir 💫",
            gameType: 'hangman',
            gameConfig: {
                phrases: [
                    'TE AMO INFINITAMENTE',
                    'ERES MI PERSONA FAVORITA',
                    'CONTIGO TODO ES MEJOR',
                    'MI UNIVERSO TIENE TU NOMBRE',
                    'QUIERO ENVEJECER CONTIGO',
                    'ERES MI SUEÑO HECHO REALIDAD',
                    'CADA DIA TE AMO MAS',
                    'TU RISA ES MI MELODIA FAVORITA',
                    'OCTUBRE DIECINUEVE'
                ]
            }
        },
        {
            day: 37,
            title: "Lo que más extraño de ti 🌙",
            emoji: "🌙",
            song: "musica/cancion37.mp3",
            letter: "Amor,\n\nHoy quiero ser honesto contigo sobre lo que más extraño cuando no estás:\n\nExtraño tu presencia. Esa sensación de tenerte cerca, de saber que estás ahí.\n\nExtraño tus abrazos — esa forma en que te acomodas y es como si el mundo dejara de existir por un momento.\n\nExtraño nuestras conversaciones de madrugada, cuando ya deberíamos estar durmiendo pero seguimos hablando porque ninguno quiere cortar la llamada.\n\nExtraño verte comer y fingir que no te estoy mirando.\n\nExtraño absolutamente todo de ti. Y eso me dice que lo que siento es real, profundo y bonito.\n\nPronto. 💕\nCarlos",
            funPhrase: "Incluso tu forma de comer me parece adorable 😍",
            recoveryQuote: "La distancia solo hace más fuerte lo que sentimos 💕",
            gameType: 'wordsearch',
            gameConfig: {
                words: [
                    'amor', 'besos', 'abrazos', 'caricias', 'risas', 'miradas',
                    'suspiros', 'recuerdos', 'promesas', 'cariño', 'ternura',
                    'magia', 'destino', 'juntos', 'siempre', 'infinito',
                    'corazon', 'sonrisas', 'alegria', 'felicidad', 'Melissa',
                    'Carlos', 'octubre', 'navidad', 'viajes', 'helado'
                ],
                gridSize: 14
            }
        },
        {
            day: 38,
            title: "Nuestros lugares favoritos 🏞️",
            emoji: "🏞️",
            song: "musica/cancion38.mp3",
            letter: "Mi amor,\n\nCada lugar que hemos visitado juntos tiene ahora una magia especial para mí. No porque los lugares sean mágicos en sí mismos, sino porque estuviste tú ahí.\n\nSantelmo siempre va a recordarme aquella tarde contigo. Medellín me recuerda lo bien que nos reímos. El mar me recuerda la sensación de estar completamente feliz.\n\nIncluso los lugares de siempre, los de todos los días, tienen algo diferente cuando estás tú cerca. Un café se convierte en nuestra mesa favorita. Un parque se convierte en nuestro parque.\n\nQuiero seguir llenando el mapa de lugares que sean 'nuestros'. ¿Me acompañas?\n\nTe amo, Carlos 🌍",
            funPhrase: "Contigo, hasta la tienda de la esquina es un lugar especial 😊",
            recoveryQuote: "Cada lugar que visitamos juntos es un capítulo de nuestra historia 🗺️",
            gameType: 'puzzle',
            gameConfig: {
                images: [
                    'fotos/foto (7).jpeg', 'fotos/foto (31).jpeg', 'fotos/foto (49).jpeg',
                    'fotos/foto (76).jpeg', 'fotos/foto (129).jpeg', 'fotos/foto (130).jpeg',
                    'fotos/foto (131).jpeg', 'fotos/foto (132).jpeg', 'fotos/foto (27).jpeg',
                    'fotos/foto (162).jpeg', 'fotos/foto (72).jpeg', 'fotos/foto (2).jpeg',
                    'fotos/foto (143).jpeg', 'fotos/foto (61).jpeg', 'fotos/foto (145).jpeg'
                ],
                gridSize: 3,
                fallbackEmoji: '🏞️'
            }
        },
        {
            day: 39,
            title: "Por qué te elegí a ti 💝",
            emoji: "💝",
            song: "musica/cancion39.mp3",
            letter: "Amor mío,\n\nAlguien me preguntó una vez '¿por qué ella?' y me di cuenta de que la respuesta es sencilla y compleja al mismo tiempo.\n\nTe elegí porque eres auténtica. No finges, no aparentas, eres tú y ya con eso me sobra.\n\nTe elegí porque me haces mejor. Contigo quiero ser más paciente, más detallista, más atento.\n\nTe elegí porque tu compañía es mi lugar favorito en el mundo.\n\nTe elegí porque cuando te miro, todo lo demás desaparece y solo existes tú.\n\nY te sigo eligiendo cada día, con más certeza que el día anterior.\n\nSiempre tuyo, Carlos 💝",
            funPhrase: "Te elijo hoy, mañana y siempre 💝",
            recoveryQuote: "Elegirte es la mejor decisión que he tomado 💕",
            gameType: 'catchhearts',
            gameConfig: { duration: 45, heartSpeed: 2 }
        },
        {
            day: 40,
            title: "Cuarenta razones para amarte 💕",
            emoji: "💕",
            song: "musica/cancion40.mp3",
            letter: "Mi amor,\n\nHoy quiero darte 40 razones para amarte (una por cada día especial):\n\n1. Tu sonrisa 2. Tu risa 3. Tu ternura 4. Tu fuerza 5. Tu honestidad 6. Tu lealtad 7. Cómo me escuchas 8. Cómo me cuidas 9. Tu forma de querer 10. Tu energía 11. Tu pasión por lo que amas 12. Cómo te emocionas 13. Tu curiosidad 14. Tus ojitos 15. Tu cabello 16. Cómo hueles 17. Tu voz 18. Cuando te ríes sin poder parar 19. Tu carácter 20. Tu sensibilidad 21. Que eres real 22. Que eres única 23. Que me elegiste a mí 24. Que confías en mí 25. Que me dices la verdad 26. Que me haces crecer 27. Que eres mi cómplice 28. Que eres mi amiga 29. Que eres mi amor 30. Que me completas 31. Nuestros viajes 32. Nuestras noches hablando 33. Nuestras risas 34. Nuestros planes 35. Nuestros sueños 36. Nuestros momentos 37. El futuro que veo contigo 38. La persona que me inspiras a ser 39. El hogar que eres para mí 40. Simplemente tú.\n\nTe amo, Carlos 💕",
            funPhrase: "40 razones y me quedaron cortas 💫",
            recoveryQuote: "Cada razón para amarte es infinita 💕",
            gameType: 'simonsays',
            gameConfig: { rounds: 10 }
        },
        {
            day: 41,
            title: "Una carta para el futuro 📜",
            emoji: "📜",
            song: "musica/cancion41.mp3",
            letter: "Para Melissa, en el futuro:\n\nSi estás leyendo esto, significa que seguimos juntos, y eso solo me llena de alegría.\n\nQuiero que el tú del futuro sepa que el yo de hoy ya te amaba con toda certeza. Que ya sabía que eras la indicada. Que ya había decidido que quería construir algo hermoso contigo.\n\nEspero que para cuando leas esto, hayamos cumplido algunos de nuestros sueños. Que hayamos viajado a nuevos lugares, que nos hayamos reído mucho, que hayamos superado juntos las cosas difíciles que inevitablemente llegan.\n\nY espero que sigas siendo feliz. Eso es todo lo que quiero para ti: que seas feliz.\n\nCon amor desde el pasado, Carlos 📜",
            funPhrase: "El yo de hoy ya sabía que eras la indicada 💫",
            recoveryQuote: "Nuestro futuro juntos es lo más bonito que tengo 🌟",
            gameType: 'timeline',
            gameConfig: {
                events: [
                    { text: 'Empezamos a hablar', date: 'Febrero' },
                    { text: 'Primer beso', date: '5 de junio' },
                    { text: 'Primer viaje juntos (al mar)', date: 'Verano' },
                    { text: 'Nos hicimos novios', date: '19 de octubre' },
                    { text: 'Primera navidad juntos', date: 'Diciembre' },
                    { text: 'Viaje a Medellín', date: '2025' },
                    { text: 'Viaje a Montería', date: '2025' },
                    { text: 'Las 25 rosas', date: '2025' }
                ]
            }
        },
        {
            day: 42,
            title: "Mi película favorita: la nuestra 🎬",
            emoji: "🎬",
            song: "musica/cancion42.mp3",
            letter: "Amor,\n\nSi nuestra historia fuera una película, ¿cómo sería?\n\nEl primer acto: dos personas que se encuentran por casualidad (o quizás por destino) y empiezan a descubrir que tienen algo especial.\n\nEl segundo acto: momentos bonitos, risas, viajes, miradas que dicen más que las palabras. Y también momentos difíciles, porque así son las buenas películas — no todo es perfecto.\n\nEl tercer acto: todavía está escribiéndose. Y esa es mi parte favorita — saber que el final aún no existe y que lo estamos construyendo juntos, día a día.\n\nYo quiero ser tu coprotagonista para siempre. 🎬\n\nTe amo, Carlos",
            funPhrase: "El guion de nuestra vida es el mejor que he leído 🎬",
            recoveryQuote: "Nuestra historia es mi película favorita 💕",
            gameType: 'whackhearts',
            gameConfig: { duration: 45, speed: 1.5 }
        },
        {
            day: 43,
            title: "Lo que más me gusta de nosotros dos 🤝",
            emoji: "🤝",
            song: "musica/cancion43.mp3",
            letter: "Mi amor,\n\nHoy quiero hablar de nosotros como equipo, como esa combinación especial que solo existimos tú y yo juntos:\n\nMe gusta que nos reímos de lo mismo. Hay pocas cosas más bonitas que compartir el mismo sentido del humor.\n\nMe gusta que podemos hablar de todo — de cosas importantes y de cosas completamente tontas — con la misma comodidad.\n\nMe gusta que nos complementamos. Donde yo soy débil, tú eres fuerte, y viceversa.\n\nMe gusta que somos amigos además de novios. Que hay una amistad real debajo de todo lo demás.\n\nMe gusta que cuando estamos juntos, ya no necesito nada más.\n\nSomos un buen equipo, mi amor. El mejor equipo. 🤝\n\nTe amo, Carlos",
            funPhrase: "Somos el mejor equipo del mundo 🏆",
            recoveryQuote: "Juntos somos invencibles 💪",
            gameType: 'slots',
            gameConfig: {
                symbols: ['💕', '💗', '💖', '💝', '💘', '🌹', '⭐', '🦋'],
                reels: 3,
                prizes: ['¡Te amo infinito!', '¡Eres mi todo!', '¡Contigo todo es mejor!', '¡Mi persona favorita!']
            }
        },
        {
            day: 44,
            title: "Nuestros mejores momentos 📸",
            emoji: "📸",
            song: "musica/cancion44.mp3",
            letter: "Amor,\n\nCierro los ojos y aparecen imágenes de nosotros:\n\nNos veo en el mar, con la brisa en el pelo y las olas golpeando nuestros pies. Recuerdo exactamente cómo te reíste ese día.\n\nNos veo en el cine, con esa sala casi vacía que se sentía solo nuestra.\n\nNos veo en Medellín, caminando por calles desconocidas y sintiéndonos completamente en casa porque estábamos juntos.\n\nNos veo en momentos pequeños también: una videollamada larga, un mensaje de buenas noches, un 'te extraño' mandado a las 2am.\n\nCada uno de esos momentos es un tesoro para mí. 📸\n\nTe amo, Carlos",
            funPhrase: "Nuestros recuerdos son mi colección más valiosa 📸",
            recoveryQuote: "Los mejores momentos de mi vida tienen tu nombre 💕",
            gameType: 'puzzle',
            gameConfig: {
                images: [
                    'fotos/foto (98).jpeg', 'fotos/foto (79).jpeg', 'fotos/foto (118).jpeg',
                    'fotos/foto (71).jpeg', 'fotos/foto (128).jpeg', 'fotos/foto (53).jpeg',
                    'fotos/foto (122).jpeg', 'fotos/foto (63).jpeg', 'fotos/foto (58).jpeg',
                    'fotos/foto (110).jpeg', 'fotos/foto (91).jpeg', 'fotos/foto (46).jpeg'
                ],
                gridSize: 4,
                fallbackEmoji: '📸'
            }
        },
        {
            day: 45,
            title: "La canción que más me recuerda a ti 🎵",
            emoji: "🎵",
            song: "musica/cancion45.mp3",
            letter: "Amor,\n\nHay canciones que ya no puedo escuchar sin pensar en ti. Algunas porque las hemos escuchado juntos, otras porque sus letras dicen exactamente lo que yo siento y no sé cómo decirte.\n\nCada vez que escucho nuestra música, apareces tú. Y es de las mejores formas de recordarte.\n\nLa música tiene ese poder — de transportarte a un momento, a una sensación, a una persona.\n\nTú eres mi canción favorita. La que tengo en loop. La que nunca me cansa. La que siempre suena diferente pero siempre me llega igual de profundo.\n\nTe amo, Carlos 🎵",
            funPhrase: "Eres la canción que siempre quiero escuchar 🎵",
            recoveryQuote: "Contigo la vida tiene la mejor banda sonora 🎶",
            gameType: 'rhythmlove',
            gameConfig: { duration: 45 }
        },
        {
            day: 46,
            title: "Cuando no puedo dormir pienso en ti 🌙",
            emoji: "🌙",
            song: "musica/cancion46.mp3",
            letter: "Amor,\n\nHay noches en que no puedo dormir. Me quedo mirando el techo en la oscuridad y mis pensamientos viajan, inevitablemente, hasta ti.\n\nPienso en la última vez que te vi. En tu risa. En cómo me abrazaste.\n\nPienso en la próxima vez. En lo que vamos a hacer, en los lugares que quiero llevarte, en las cosas que tengo guardadas para decirte en persona.\n\nY de alguna forma, aunque me desvela, pensar en ti me tranquiliza también. Como saber que hay algo seguro y bonito esperándome.\n\nTú eres lo más bonito de lo que pienso cuando no puedo dormir. 🌙\n\nTe amo, Carlos",
            funPhrase: "Cuando no puedo dormir, pienso en ti y ya no importa 🌙",
            recoveryQuote: "Eres el sueño más bonito que tengo despierto 💫",
            gameType: 'snakelove',
            gameConfig: { gridSize: 15 }
        },
        {
            day: 47,
            title: "Una promesa para hoy y siempre 🤞",
            emoji: "🤞",
            song: "musica/cancion25.mp3",
            letter: "Mi amor,\n\nHoy quiero hacerte una promesa. No de esas promesas vacías que se dicen y se olvidan, sino una de verdad:\n\nTe prometo que siempre voy a esforzarme por hacerte feliz. No porque sea perfecta, sino porque tú te mereces el esfuerzo.\n\nTe prometo que siempre voy a escucharte. Cuando necesites hablar, cuando necesites llorar, cuando necesites reír.\n\nTe prometo que voy a estar cuando me necesites. No siempre perfecto, pero siempre presente.\n\nTe prometo que voy a seguir eligiéndote, cada día, con la misma certeza con la que te elegí el primer día.\n\nEsa es mi promesa. 🤞\n\nCon todo mi amor, Carlos",
            funPhrase: "Esta promesa viene del lugar más profundo de mi corazón 🤞",
            recoveryQuote: "Una promesa hecha con amor dura para siempre 💕",
            feriaGoal: 9,
            feriaRewardImage: 'fotos/premio_avengers_cine.jpg',
            feriaRewardTitle: '🎬 ¡PREMIO DESBLOQUEADO! 🍿',
            feriaRewardSubtitle: '¡Ganaste 9 juegos de la feria! Separa esta fecha, mi amor 💖',
            games: []
        },
        {
            day: 48,
            title: "Gracias por todo lo que me das 🙏",
            emoji: "🙏",
            song: "musica/cancion48.mp3",
            letter: "Amor mío,\n\nHoy quiero darte las gracias. Las gracias de verdad, de las que vienen del corazón:\n\nGracias por confiar en mí. Por dejarme conocerte de verdad.\n\nGracias por tu paciencia. Por aguantarme en mis días difíciles y seguir eligiéndome.\n\nGracias por tu amor. Por dármelo sin que yo siempre lo merezca, pero siempre con la intención de hacerme mejor.\n\nGracias por tu honestidad. Por decirme las cosas como son, aunque a veces no sean las que quiero escuchar.\n\nGracias por existir y por ser parte de mi vida. 🙏\n\nTuyo, Carlos",
            funPhrase: "Gracias por ser tú y por dejarme amarte 🙏",
            recoveryQuote: "Tenerte a ti es el regalo más grande 💝",
            gameType: 'magicboxes',
            gameConfig: {
                boxes: 9,
                prizes: [
                    '💌 "Gracias por existir, mi amor"',
                    '🌹 "Eres lo más bonito de mi vida"',
                    '💕 "Te amo más de lo que puedo expresar"',
                    '⭐ "Contigo todo tiene sentido"',
                    '🌟 "Eres mi lugar favorito en el mundo"',
                    '💝 "Gracias por elegirme cada día"',
                    '🎁 "El próximo encuentro será especial"',
                    '💫 "Mi vida contigo es exactamente lo que quería"',
                    '❤️ "Nada me separa de ti"'
                ]
            }
        },
        {
            day: 49,
            title: "Nuestro amor es de los que duran ♾️",
            emoji: "♾️",
            song: "musica/cancion49.mp3",
            letter: "Amor,\n\nEl amor verdadero no siempre es de telenovela. No siempre hay música de fondo ni escenas perfectas.\n\nA veces el amor verdadero es quedarse. Es elegir a la otra persona incluso cuando hay desacuerdos. Es apostar por el nosotros incluso cuando el yo quiere salir a correr.\n\nY yo creo profundamente que lo nuestro es de ese tipo de amor. Del que aguanta, del que crece, del que se fortalece con el tiempo.\n\nNo sé lo que nos depara el futuro, pero sé que lo que siento por ti no es pasajero. Es de los que se quedan.\n\nParasiempre tuyo, Carlos ♾️",
            funPhrase: "Lo nuestro es de los que duran ♾️",
            recoveryQuote: "El amor verdadero crece con el tiempo 💕",
            gameType: 'finddifferences',
            gameConfig: {
                differenceCount: 5,
                images: ['fotos/foto (112).jpeg', 'fotos/foto (125).jpeg', 'fotos/foto (59).jpeg']
            }
        },
        {
            day: 50,
            title: "Celebrando este momento 🎉",
            emoji: "🎉",
            song: "musica/cancion50.mp3",
            letter: "¡Mi amor!\n\n¡Hoy es un día especial! 🎉\n\nNo porque sea una fecha marcada en el calendario, sino porque hoy quiero celebrar simplemente que existes, que eres mía y que somos nosotros.\n\nCelebro cada sonrisa que me has dado. Cada momento que hemos compartido. Cada conversación, cada viaje, cada plan cumplido y cada plan que todavía está por venir.\n\nCelebro que nos encontramos. Que decidimos apostar por esto. Que seguimos aquí, eligiéndonos.\n\nSi la vida es un regalo, tú eres el mejor regalo que he recibido jamás. 🎁\n\n¡Celebremos juntos!\nCarlos 🎉",
            funPhrase: "¡Hoy celebro que existes y que eres mía! 🎉",
            recoveryQuote: "Cada día contigo es una celebración 🎊",
            games: [
                { name: 'Trivia del Amor 50 ❓', emoji: '❓', type: 'trivia', config: { questions: [
                    { q: '¿Cuántos meses llevamos juntos?', options: ['10', '12', 'Más de 12', '8'], correct: 2, explanation: '¡Y contando! 💕' },
                    { q: '¿Cuál fue nuestro primer viaje?', options: ['Medellín', 'El mar', 'Montería', 'Tarazá'], correct: 1, explanation: 'Al mar, inolvidable.' },
                    { q: 'Nuestra fecha de aniversario es...', options: ['5 de junio', '19 de octubre', '14 de febrero', '26 de septiembre'], correct: 1, explanation: '19 de octubre 💕' },
                    { q: 'El número de flores que te di es...', options: ['12', '25', '50', '100'], correct: 1, explanation: '25 rosas 🌹' }
                ]}},
                { name: 'Juego de Memoria 🧠', emoji: '🧠', type: 'memory', config: { pairs: 8, emojiFallback: ['💕','💗','💖','💝','💘','💞','🌹','⭐','🦋','🌙','💫','✨'] }},
                { name: 'Cajitas de Carlos 🎁', emoji: '🎁', type: 'magicboxes', config: { boxes: 9, prizes: [
                    '🎉 "¡Feliz 50 días de universo, mi amor!"',
                    '💕 "Te amo hoy más que ayer"',
                    '🌟 "Eres la mejor parte de mi vida"',
                    '🎊 "El futuro con nosotros es glorioso"',
                    '💝 "50 días, 50 razones para amarte"',
                    '🌹 "Mi amor por ti no tiene límite"',
                    '✨ "Gracias por existir"',
                    '💫 "El próximo encuentro será mágico"',
                    '❤️ "Para siempre tuyo, Carlos"'
                ]}}
            ]
        },
        {
            day: 51,
            title: "Carta para cuando estés triste 💙",
            emoji: "💙",
            song: "musica/cancion51.mp3",
            letter: "Mi amor,\n\nSi hoy estás triste, esta carta es especialmente para ti.\n\nSé que hay días difíciles. Días en que todo parece pesado, en que las cosas no salen como uno quiere, en que la cabeza no para de dar vueltas.\n\nEn esos días, quiero que recuerdes que no estás sola. Que yo estoy aquí, aunque sea a la distancia, pensando en ti y deseándote lo mejor.\n\nNo tienes que ser fuerte siempre. No tienes que tener todo bajo control. Puedes tener un día malo y mañana empezar de nuevo.\n\nLo que siento por ti no depende de tus días buenos. Te amo en todos tus días.\n\nPronto. 💙\nCarlos",
            funPhrase: "Incluso en tus días difíciles, eres extraordinaria 💙",
            recoveryQuote: "Siempre tendrás alguien que te quiere profundamente 💕",
            gameType: 'rosehunt',
            gameConfig: { cols: 8, rows: 8, targetCount: 25, duration: 45 }
        },
        {
            day: 52,
            title: "Las pequeñas cosas que me enamoran 🌼",
            emoji: "🌼",
            song: "musica/cancion52.mp3",
            letter: "Amor mío,\n\nEl amor grande está hecho de cosas pequeñas. Y hoy quiero contarte las pequeñas cosas de ti que me enamoran:\n\nCómo me escribes cuando ves algo que crees que me va a gustar.\nCómo te emocionas con las cosas que amas.\nCómo cuidas a las personas que quieres.\nCómo eres detallista sin que nadie te lo pida.\nCómo recuerdas cosas que yo ni sé que conté.\nCómo me haces sentir especial sin hacer nada extraordinario, solo por ser tú.\n\nEstas cosas pequeñas valen más que cualquier gesto grande. Y me hacen amarte más cada día.\n\nTuyo siempre, Carlos 🌼",
            funPhrase: "Las pequeñas cosas de ti son las que más me enamoran 🌼",
            recoveryQuote: "El amor está en los detalles 💕",
            gameType: 'fishing',
            gameConfig: { columns: 6, duration: 45 }
        },
        {
            day: 53,
            title: "Hoy solo quiero que sepas 💌",
            emoji: "💌",
            song: "musica/cancion53.mp3",
            letter: "Mi amor,\n\nHoy no tengo un tema específico. Hoy solo quiero que sepas algunas cosas:\n\nQue pienso en ti todos los días.\nQue tu felicidad importa muchísimo.\nQue me encanta que seas parte de mi vida.\nQue me haces muy bien.\nQue te extraño cuando no estás.\nQue me alegra cuando sé que estás bien.\nQue te admiro profundamente.\nQue te amo.\n\nEso es todo. No hace falta decir más.\n\nTe amo, Carlos 💌",
            funPhrase: "Solo quería que lo supieras 💌",
            recoveryQuote: "A veces las cosas más simples son las más poderosas 💕",
            gameType: 'mastermind',
            gameConfig: { codeLength: 4, maxAttempts: 8, colors: ['💗', '💛', '💙', '💚', '🧡', '💜'] }
        },
        {
            day: 54,
            title: "Lo que me inspiras a ser 🔥",
            emoji: "🔥",
            song: "musica/cancion54.mp3",
            letter: "Amor,\n\nNo sé si lo sabes, pero me inspiras.\n\nDesde que estás en mi vida, quiero ser más paciente. Más atento. Más presente. Más la persona que tú mereces a tu lado.\n\nMe inspiras a ser más valiente para lo que importa, y a soltar lo que no vale la pena.\n\nMe inspiras a disfrutar más los momentos pequeños, como tú los disfrutas.\n\nMe inspiras a amar mejor, a querer más profundo, a elegir con más consciencia.\n\nSi me preguntaran en qué me has cambiado, diría: en todo, para bien. 🔥\n\nTuyo, Carlos",
            funPhrase: "Me inspiras a ser la mejor versión de mí 🔥",
            recoveryQuote: "Tu presencia en mi vida me hace mejor persona 💕",
            gameType: 'letterorder',
            gameConfig: {
                duration: 60,
                words: ['AMOR', 'BESO', 'MILO', 'FLORES', 'TARAZA', 'MEDELLIN', 'MELISSA', 'CARLOS', 'REINA', 'OCTUBRE', 'CORAZON', 'PROMESA', 'DESTINO', 'MAGIA', 'JUNTOS', 'SIEMPRE']
            }
        },
        {
            day: 55,
            title: "Una carta de madrugada 🌙✨",
            emoji: "🌙",
            song: "musica/cancion55.mp3",
            letter: "Amor,\n\nSon las 2am y no puedo dormir. No sé por qué exactamente. Tal vez es el silencio, o tal vez es que en el silencio es cuando más te pienso.\n\nMe pregunto qué estarás haciendo ahora mismo. Si también estarás despierta, si estarás soñando algo bonito.\n\nQuiero que sepas que eres lo último en lo que pienso antes de dormir y lo primero cuando me despierto. Que llevas viviendo en mi cabeza desde que te conocí y no me quejo para nada.\n\nQue te amo a las 2am igual que a las 2pm. Sin importar la hora, sin importar el día.\n\nBuenas noches, mi amor. 🌙\nCarlos",
            funPhrase: "A las 2am y tú sigues siendo mi primer pensamiento 🌙",
            recoveryQuote: "Siempre estás conmigo, incluso en el silencio de la noche 💫",
            gameType: 'dodgebullets',
            gameConfig: {}
        },
        {
            day: 56,
            title: "Nuestros lugares en común 🗺️",
            emoji: "🗺️",
            song: "musica/cancion56.mp3",
            letter: "Mi amor,\n\nTenemos muchos lugares en común. No me refiero solo a los lugares físicos que hemos visitado juntos, sino a esos espacios que compartimos aunque estemos separados:\n\nEl mismo cielo (aunque desde distintos ángulos).\nLa misma canción favorita que suena en los dos cuando nos acordamos.\nEl mismo chat que nunca deja de tener mensajes nuevos.\nEl mismo amor que crece igual en los dos.\n\nY claro, los lugares de verdad también: los que ya conocemos juntos y los que aún nos faltan por descubrir.\n\nTenemos mucho camino por recorrer, mi amor. ¡Y vamos a recorrerlo! 🗺️\n\nTe amo, Carlos",
            funPhrase: "El mundo entero es nuestro 🗺️",
            recoveryQuote: "Muchos destinos nos faltan por explorar juntos 💕",
            gameType: 'lovemaze',
            gameConfig: { gridSize: 9 }
        },
        {
            day: 57,
            title: "Cuando estemos viejitos 👴👵",
            emoji: "👴",
            song: "musica/cancion57.mp3",
            letter: "Mi amor,\n\nA veces imagino que ya somos viejitos. Sentados en algún lugar tranquilo, recordando todo lo que vivimos juntos.\n\nNos reímos de las tonterías que hicimos cuando éramos jóvenes. Contamos las mismas historias mil veces como si fueran nuevas. Todavía nos tomamos de la mano.\n\nTodavía me amas. Todavía te amo.\n\nY yo me pregunto: ¿qué vas a pensar del Carlos joven, del que te escribió estas cartas, del que inventó este universo para ti?\n\nEspero que pienses que valió la pena. Porque tú has valido cada segundo.\n\nTuyo por siempre, Carlos 👴💕",
            funPhrase: "Quiero envejecer contigo y seguir tomándote de la mano 👴👵",
            recoveryQuote: "Contigo quiero vivir una larga y hermosa historia 💕",
            gameType: 'runnerjump',
            gameConfig: {}
        },
        {
            day: 58,
            title: "Todo lo que hemos construido 🏗️",
            emoji: "🏗️",
            song: "musica/cancion58.mp3",
            letter: "Amor mío,\n\nMirar atrás y ver todo lo que hemos construido me llena de orgullo y de amor.\n\nHemos construido confianza. Esa que no se da de un día para otro sino que se gana despacio, con honestidad y coherencia.\n\nHemos construido recuerdos. Muchos. Buenos y no tan buenos, pero todos nuestros.\n\nHemos construido un lenguaje propio — esas frases, esas referencias, esas bromas que solo nosotros entendemos.\n\nHemos construido un nosotros que es sólido, real y bonito.\n\nY esto es solo el principio. 🏗️\n\nTe amo, Carlos",
            funPhrase: "Lo que hemos construido juntos es invaluable 🏗️",
            recoveryQuote: "Todo lo que somos juntos es el resultado de cada día elegido 💕",
            gameType: 'brickreveal',
            gameConfig: { image: 'fotos/foto (139).jpeg', rows: 5, cols: 7, fallbackEmoji: '💕' }
        },
        {
            day: 59,
            title: "Carta para tu corazón 💓",
            emoji: "💓",
            song: "musica/cancion59.mp3",
            letter: "Para el corazón de Melissa:\n\nSé que a veces dudas. Que a veces la vida se siente pesada y el amor asusta porque implica vulnerabilidad.\n\nPero quiero que sepas que tu corazón está en buenas manos. Que lo cuido como el tesoro que es.\n\nQue no tiene que estar perfectamente blindado conmigo. Que puede ser suave, abierto, vulnerable, porque yo nunca voy a usarlo en su contra.\n\nQue puede confiar.\n\nTe amo con la fuerza suficiente para los dos cuando tú no puedas. Y cuando puedas, amemos juntos.\n\nPara siempre tuyo, Carlos 💓",
            funPhrase: "Tu corazón está a salvo conmigo 💓",
            recoveryQuote: "Contigo me siento segura y amada 💕",
            gameType: 'simonsays',
            gameConfig: { rounds: 15 }
        },
        {
            day: 60,
            title: "El universo siempre será tuyo 🌌",
            emoji: "🌌",
            song: "musica/cancion60.mp3",
            letter: "Mi amor,\n\nLlegamos al día 60 de este universo. Pero que quede claro: esto no termina aquí.\n\nEste universo es tuyo para siempre. Va a seguir girando, va a seguir llenándose de frases, de recuerdos, de amor.\n\nCuando lo abras, aquí voy a estar. En cada carta, en cada juego, en cada frase que flota por la pantalla.\n\nGracias por haber caminado este camino conmigo. Gracias por dejarte querer. Gracias por quererme.\n\nEl universo seguirá expandiéndose, igual que nuestro amor. No hay límite.\n\n**Infinitamente tuyo,\nCarlos 🌌💕**\n\n¿Lista para seguir?\nEste es el final del Día 60... pero el comienzo de lo que sigue. ✨",
            funPhrase: "Este universo siempre va a ser tuyo, mi amor 🌌",
            recoveryQuote: "60 días de amor, y esto es solo el comienzo ✨",
            gameType: 'monthcelebration',
            gameConfig: {
                name: 'Melissa',
                achievement: 'Exploradora del Universo del Amor',
                message: 'Has recorrido 60 días de amor, juegos y recuerdos. Este universo fue creado especialmente para ti y seguirá siendo tuyo para siempre. 💕',
                from: 'Carlos'
            }
        }
    ];

    // Share the Feria games catalog with December 12 (Day 47)
    const feriaSourceDay = days.find(d => d.day === 32);
    const dec12ChallengeDay = days.find(d => d.day === 47);
    if (feriaSourceDay && dec12ChallengeDay && Array.isArray(feriaSourceDay.games)) {
        dec12ChallengeDay.games = feriaSourceDay.games;
    }

    return {
        startDate: START_DATE,
        totalDays: TOTAL_DAYS,
        getDay: function(dayNumber) {
            return days.find(d => d.day === dayNumber);
        },
        getCurrentDay: calculateCurrentDay,
        days: days
    };
})();
