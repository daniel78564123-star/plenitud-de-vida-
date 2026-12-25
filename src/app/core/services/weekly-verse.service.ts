import { Injectable, signal, computed } from '@angular/core';

export interface BibleVerse {
  text: string;
  reference: string;
  book: string;
  imageUrl: string;
}

@Injectable({ providedIn: 'root' })
export class WeeklyVerseService {

  /** 52 versículos curados — uno por semana del año.
   *  Usamos un proxy global (images.weserv.nl) para evitar cualquier bloqueo de antivirus
   *  y garantizar que las imágenes originales siempre carguen sin problemas. */
  private readonly verses: BibleVerse[] = [
    // Semana 1-13 (Enero - Marzo) - Montañas y Comienzos
    { text: 'Porque yo sé los planes que tengo para ustedes, planes de bienestar y no de calamidad, para darles un futuro y una esperanza.', reference: 'Jeremías 29:11', book: 'Jeremías', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1506744038136-46273834b3fb&w=1600&q=80' },
    { text: 'Todo lo puedo en Cristo que me fortalece.', reference: 'Filipenses 4:13', book: 'Filipenses', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1464822759023-fed622ff2c3b&w=1600&q=80' },
    { text: 'Encomienda tus caminos al Señor; confía en él, y él actuará.', reference: 'Salmos 37:5', book: 'Salmos', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1501785888041-af3ef285b470&w=1600&q=80' },
    { text: 'El Señor es mi pastor; nada me falta.', reference: 'Salmos 23:1', book: 'Salmos', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1441974231531-c6227db76b6e&w=1600&q=80' },
    { text: 'No se angustien. Confíen en Dios, y confíen también en mí.', reference: 'Juan 14:1', book: 'Juan', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1470071459604-3b5ec3a7fe05&w=1600&q=80' },
    { text: 'Mas buscad primeramente el reino de Dios y su justicia, y todas estas cosas os serán añadidas.', reference: 'Mateo 6:33', book: 'Mateo', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1502082553048-f009c37129b9&w=1600&q=80' },
    { text: 'El amor es sufrido, es benigno; el amor no tiene envidia, el amor no es jactancioso, no se envanece.', reference: '1 Corintios 13:4', book: '1 Corintios', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1469474968028-56623f02e42e&w=1600&q=80' },
    { text: 'Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.', reference: 'Juan 3:16', book: 'Juan', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1447752875215-b2761acb3c5d&w=1600&q=80' },
    { text: 'Esfuérzate y sé valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas.', reference: 'Josué 1:9', book: 'Josué', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1433086966358-54859d0ed716&w=1600&q=80' },
    { text: 'La paz os dejo, mi paz os doy; yo no os la doy como el mundo la da. No se turbe vuestro corazón, ni tenga miedo.', reference: 'Juan 14:27', book: 'Juan', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1542224566-6e85f2e6772f&w=1600&q=80' },
    { text: 'Confía en Jehová con todo tu corazón, y no te apoyes en tu propia prudencia.', reference: 'Proverbios 3:5', book: 'Proverbios', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1472214103451-9374bd1c798e&w=1600&q=80' },
    { text: 'Lámpara es a mis pies tu palabra, y lumbrera a mi camino.', reference: 'Salmos 119:105', book: 'Salmos', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1500673922987-e212871fec22&w=1600&q=80' },
    { text: 'El Señor tu Dios está en medio de ti, guerrero poderoso que salva; se gozará en ti con alegría.', reference: 'Sofonías 3:17', book: 'Sofonías', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1518495973542-4542c06a5843&w=1600&q=80' },
    // Semana 14-26 (Abril - Junio) - Florecimiento y Naturaleza
    { text: 'Clama a mí y te responderé, y te enseñaré cosas grandes y ocultas que tú no conoces.', reference: 'Jeremías 33:3', book: 'Jeremías', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1490730141103-6ca27d924712&w=1600&q=80' },
    { text: 'Bienaventurados los de limpio corazón, porque ellos verán a Dios.', reference: 'Mateo 5:8', book: 'Mateo', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1455218873509-8097305ee378&w=1600&q=80' },
    { text: 'No os ha sobrevenido ninguna tentación que no sea humana; pero fiel es Dios, que no os dejará ser tentados más de lo que podéis resistir.', reference: '1 Corintios 10:13', book: '1 Corintios', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1473448912268-2022ce9509d8&w=1600&q=80' },
    { text: 'Jehová es mi luz y mi salvación; ¿de quién temeré? Jehová es la fortaleza de mi vida; ¿de quién me amedrenaré?', reference: 'Salmos 27:1', book: 'Salmos', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1511497584788-876760111969&w=1600&q=80' },
    { text: 'Mi gracia es suficiente para ti, porque mi poder se perfecciona en la debilidad.', reference: '2 Corintios 12:9', book: '2 Corintios', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1505144808419-1957a94ca61e&w=1600&q=80' },
    { text: 'Bendito el Señor; cada día nos colma de beneficios. El Dios de nuestra salvación lleva nuestras cargas.', reference: 'Salmos 68:19', book: 'Salmos', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1444464666168-49d633b867ad&w=1600&q=80' },
    { text: 'Humillaos bajo la poderosa mano de Dios, para que él os exalte cuando fuere tiempo.', reference: '1 Pedro 5:6', book: '1 Pedro', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1502790671504-542ad42d5189&w=1600&q=80' },
    { text: 'El Señor guardará tu salida y tu entrada desde ahora y para siempre.', reference: 'Salmos 121:8', book: 'Salmos', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1547036967-23d11aacaee0&w=1600&q=80' },
    { text: 'No temas, porque yo estoy contigo; no te desmayes, porque yo soy tu Dios que te esfuerzo.', reference: 'Isaías 41:10', book: 'Isaías', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1533240332313-0db49b459ad6&w=1600&q=80' },
    { text: 'Mas los que esperan en Jehová tendrán nuevas fuerzas; levantarán alas como las águilas.', reference: 'Isaías 40:31', book: 'Isaías', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1465056836041-7f43ac27dcb3&w=1600&q=80' },
    { text: 'Sobre toda cosa guardada, guarda tu corazón; porque de él mana la vida.', reference: 'Proverbios 4:23', book: 'Proverbios', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1513836279014-a89f7a76ae86&w=1600&q=80' },
    { text: 'Por nada estéis afanosos; sino sean conocidas vuestras peticiones a Dios en toda oración.', reference: 'Filipenses 4:6', book: 'Filipenses', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1473116763249-2faaef81ccda&w=1600&q=80' },
    { text: 'Porque para Dios no hay nada imposible.', reference: 'Lucas 1:37', book: 'Lucas', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1510784722466-f2aa9c520635&w=1600&q=80' },
    // Semana 27-39 (Julio - Septiembre) - Luz y Espacios Abiertos
    { text: 'El que habita al abrigo del Altísimo morará bajo la sombra del Omnipotente.', reference: 'Salmos 91:1', book: 'Salmos', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1500382017468-9049fed747ef&w=1600&q=80' },
    { text: 'Y sabemos que a los que aman a Dios, todas las cosas les ayudan a bien.', reference: 'Romanos 8:28', book: 'Romanos', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1504198453319-5ce911baf2ef&w=1600&q=80' },
    { text: 'Respondió Jesús y le dijo: El que bebiere de esta agua, volverá a tener sed; mas el que bebiere del agua que yo le daré, no tendrá sed jamás.', reference: 'Juan 4:13-14', book: 'Juan', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1500964757637-c85e8a162699&w=1600&q=80' },
    { text: 'Jehová está cerca de los quebrantados de corazón; y salva a los contritos de espíritu.', reference: 'Salmos 34:18', book: 'Salmos', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1491466424936-e304919aada7&w=1600&q=80' },
    { text: 'Yo soy la vid verdadera, y mi Padre es el labrador.', reference: 'Juan 15:1', book: 'Juan', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1533467647142-6a7b83bb6065&w=1600&q=80' },
    { text: 'Porque el Señor disciplina a quien ama, y azota a todo el que recibe como hijo.', reference: 'Hebreos 12:6', book: 'Hebreos', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1478131143081-80f7f84ca84c&w=1600&q=80' },
    { text: 'Den gracias a Dios en todo, porque esta es su voluntad para ustedes en Cristo Jesús.', reference: '1 Tesalonicenses 5:18', book: '1 Tesalonicenses', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1506477331477-33d6d8b3dc85&w=1600&q=80' },
    { text: 'La bondad y el amor me seguirán todos los días de mi vida; y en la casa del Señor habitaré para siempre.', reference: 'Salmos 23:6', book: 'Salmos', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1454496522488-7a8e488e8606&w=1600&q=80' },
    { text: 'Dios es amor, y el que permanece en amor, permanece en Dios, y Dios en él.', reference: '1 Juan 4:16', book: '1 Juan', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1445206118330-d993e4840bf2&w=1600&q=80' },
    { text: 'Yo soy el camino, y la verdad, y la vida; nadie viene al Padre sino por mí.', reference: 'Juan 14:6', book: 'Juan', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1475924156734-496f6cac6ec1&w=1600&q=80' },
    { text: 'Sean fuertes y valientes. No teman ni se asusten, porque el Señor su Dios va con ustedes.', reference: 'Deuteronomio 31:6', book: 'Deuteronomio', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1470770841072-f978cf4d019e&w=1600&q=80' },
    { text: 'Guarda silencio ante Jehová, y espera en él. No te alteres con motivo del que prospera en su camino.', reference: 'Salmos 37:7', book: 'Salmos', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1433086966358-54859d0ed716&w=1600&q=80' },
    { text: 'El amor no se alegra de la injusticia, sino que se regocija con la verdad.', reference: '1 Corintios 13:6', book: '1 Corintios', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1490682143684-14369e18dca8&w=1600&q=80' },
    // Semana 40-52 (Octubre - Diciembre) - Colores de Otoño y Refugio
    { text: 'Sean bondadosos y misericordiosos los unos con los otros, perdonándose mutuamente, así como Dios los perdonó a ustedes en Cristo.', reference: 'Efesios 4:32', book: 'Efesios', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1476514525535-07fb3b4ae5f1&w=1600&q=80' },
    { text: 'El que comenzó en ustedes la buena obra, la perfeccionará hasta el día de Cristo Jesús.', reference: 'Filipenses 1:6', book: 'Filipenses', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1464822759023-fed622ff2c3b&w=1600&q=80' },
    { text: 'Enciende una lámpara, barre la casa y busca con cuidado hasta encontrarlo.', reference: 'Lucas 15:8', book: 'Lucas', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1508672019048-805c876b67e2&w=1600&q=80' },
    { text: 'Jesús le dijo: Yo soy la resurrección y la vida; el que cree en mí, aunque esté muerto, vivirá.', reference: 'Juan 11:25', book: 'Juan', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1501139083538-0139583c060f&w=1600&q=80' },
    { text: 'Pero el fruto del Espíritu es amor, gozo, paz, paciencia, benignidad, bondad, fe.', reference: 'Gálatas 5:22', book: 'Gálatas', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1426604966848-d7adac402bff&w=1600&q=80' },
    { text: 'Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar.', reference: 'Mateo 11:28', book: 'Mateo', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1473116763249-2faaef81ccda&w=1600&q=80' },
    { text: 'Todo lo puedes hacer si confías en el Señor tu Dios y le obedeces.', reference: 'Deuteronomio 5:32', book: 'Deuteronomio', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1447752875215-b2761acb3c5d&w=1600&q=80' },
    { text: 'Llamadme, y yo te responderé; te enseñaré cosas grandes y ocultas.', reference: 'Jeremías 33:3', book: 'Jeremías', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1542224566-6e85f2e6772f&w=1600&q=80' },
    { text: 'El Señor es mi refugio y mi fortaleza, el Dios en quien confío.', reference: 'Salmos 91:2', book: 'Salmos', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1510784722466-f2aa9c520635&w=1600&q=80' },
    { text: 'Gloria a Dios en las alturas, y en la tierra paz a los hombres en quienes él se complace.', reference: 'Lucas 2:14', book: 'Lucas', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1545439662-f23167c7a529&w=1600&q=80' },
    { text: 'Y el Verbo se hizo carne, y habitó entre nosotros, y vimos su gloria.', reference: 'Juan 1:14', book: 'Juan', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1512314889357-e157c22f938d&w=1600&q=80' },
    { text: 'Porque nos ha nacido un niño, se nos ha concedido un hijo; y el gobierno reposará sobre sus hombros.', reference: 'Isaías 9:6', book: 'Isaías', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1543833777-cf69da639ba3&w=1600&q=80' },
    { text: '¡Gracias a Dios por su don inefable!', reference: '2 Corintios 9:15', book: '2 Corintios', imageUrl: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1513297856983-4174620ca0bc&w=1600&q=80' },
  ];

  /** Calcula el número de semana ISO del año actual (1–52) */
  private getISOWeekNumber(): number {
    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 1);
    const pastDaysOfYear = (now.getTime() - startOfYear.getTime()) / 86400000;
    return Math.ceil((pastDaysOfYear + startOfYear.getDay() + 1) / 7);
  }

  /** Señal reactiva con el versículo de la semana actual */
  readonly currentVerse = signal<BibleVerse>(this.loadCurrentVerse());
  readonly weekNumber = signal<number>(this.getISOWeekNumber());

  private loadCurrentVerse(): BibleVerse {
    const week = this.getISOWeekNumber();
    const index = (week - 1) % this.verses.length;
    const verse = this.verses[index];

    return {
      ...verse,
      imageUrl: `https://picsum.photos/seed/iglesia${index}/1600/900`
    };
  }
}
