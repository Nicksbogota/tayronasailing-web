// Texto sobre el destino de cada tour (el lugar, no el paseo), para que Google y los asistentes de IA
// encuentren respuestas a "Bahía Concha", "cómo llegar a Bahía Concha", etc. Revisado por Nick el 14 dic 2026:
// la entrada al Parque Tayrona va incluida en la pasadía. Se muestra en src/views/Tour.astro debajo de la descripción.
export const LUGARES = {
  'pasadia-velero-bahia-concha': {
    es: {
      h: 'Bahía Concha, la playa del Tayrona más cerca de Santa Marta',
      p: [
        'Bahía Concha es una bahía amplia dentro del Parque Nacional Natural Tayrona, a pocos kilómetros de Santa Marta. Tiene arena dorada, agua tranquila y una playa larga con sombra de árboles a lo largo de la orilla. Está rodeada de cerros de bosque seco, y en sus puntas hay arrecifes donde se hace snorkel entre peces de colores.',
      ],
      h3: '¿Cómo se llega?',
      li: [
        ['Por tierra:', 'unos 30 minutos en carro desde Santa Marta, el último tramo por camino destapado. Hay que pagar la entrada al Parque, y en temporada alta y fines de semana hay límite de visitantes, así que toca madrugar.'],
        ['En velero, con nosotros:', 'salimos de la Marina de Santa Marta y navegamos cerca de una hora y cuarto por la costa del Tayrona. Fondeamos frente a la playa, bajas nadando o en el bote auxiliar, y almuerzas en la playa o a bordo. La entrada al Parque ya va incluida: no pagas nada aparte ni haces fila en la portería.'],
      ],
      h4: 'Bueno saber',
      tips: [
        'El Parque cierra a la navegación del 1 al 15 de febrero, del 1 al 15 de junio y del 19 de octubre al 1 de noviembre. En esas fechas vamos a otras bahías habilitadas, como Taganga o Inca Inca.',
        'Es un parque natural protegido: usa protector solar biodegradable y no te lleves conchas, corales ni arena.',
      ],
      more: ['/blog/como-llegar-a-bahia-concha/', 'Guía completa: cómo llegar a Bahía Concha'],
    },
    en: {
      h: 'Bahía Concha, the Tayrona beach closest to Santa Marta',
      p: [
        'Bahía Concha is a wide bay inside Tayrona National Park, just a few kilometres from Santa Marta. It has golden sand, calm water and a long beach shaded by trees along the shore. Dry-forest hills surround it, and the reefs at each end of the bay are great for snorkelling among colourful fish.',
      ],
      h3: 'How to get there',
      li: [
        ['By land:', 'about 30 minutes by car from Santa Marta, the last stretch on a dirt road. You pay the park entrance fee at the gate, and in high season and on weekends there is a daily visitor limit, so go early.'],
        ['By sailboat, with us:', 'we leave from Santa Marta Marina and sail for about an hour and a quarter along the Tayrona coast. We anchor in front of the beach, you go ashore swimming or in the dinghy, and lunch is served on the beach or on board. The park entrance is already included: nothing extra to pay and no queue at the gate.'],
      ],
      h4: 'Good to know',
      tips: [
        'The park is closed to boats from 1 to 15 February, 1 to 15 June and 19 October to 1 November. On those dates we sail to other open bays, such as Taganga or Inca Inca.',
        'It is a protected natural park: use reef-safe sunscreen and do not take shells, coral or sand.',
      ],
    },
    fr: {
      h: 'Bahía Concha, la plage du Tayrona la plus proche de Santa Marta',
      p: [
        'Bahía Concha est une large baie du Parc national naturel Tayrona, à quelques kilomètres de Santa Marta. Sable doré, eau calme et une longue plage ombragée par des arbres le long du rivage. Elle est entourée de collines de forêt sèche, et ses récifs, aux deux extrémités de la baie, sont parfaits pour le snorkeling parmi les poissons colorés.',
      ],
      h3: 'Comment y aller',
      li: [
        ['Par la route :', 'environ 30 minutes en voiture depuis Santa Marta, la fin du trajet sur une piste. L’entrée du parc se paie sur place, et en haute saison comme le week-end le nombre de visiteurs est limité : mieux vaut partir tôt.'],
        ['En voilier, avec nous :', 'départ de la Marina de Santa Marta et environ une heure et quart de navigation le long de la côte du Tayrona. Nous mouillons face à la plage, vous rejoignez la rive à la nage ou en annexe, et le déjeuner est servi sur la plage ou à bord. L’entrée du parc est déjà incluse : rien à payer en plus, pas de file au portail.'],
      ],
      h4: 'Bon à savoir',
      tips: [
        'Le parc est fermé à la navigation du 1er au 15 février, du 1er au 15 juin et du 19 octobre au 1er novembre. À ces dates, nous naviguons vers d’autres baies ouvertes, comme Taganga ou Inca Inca.',
        'C’est un parc naturel protégé : utilisez une crème solaire biodégradable et ne prenez ni coquillages, ni corail, ni sable.',
      ],
    },
    de: {
      h: 'Bahía Concha, der Tayrona-Strand am nächsten an Santa Marta',
      p: [
        'Bahía Concha ist eine weite Bucht im Tayrona-Nationalpark, nur wenige Kilometer von Santa Marta entfernt. Goldener Sand, ruhiges Wasser und ein langer Strand mit schattigen Bäumen am Ufer. Rundherum liegen Hügel mit Trockenwald, und an beiden Enden der Bucht gibt es Riffe, an denen man zwischen bunten Fischen schnorcheln kann.',
      ],
      h3: 'Anreise',
      li: [
        ['Über Land:', 'etwa 30 Minuten mit dem Auto ab Santa Marta, das letzte Stück auf einer Schotterpiste. Der Parkeintritt wird am Tor bezahlt, und in der Hochsaison und am Wochenende ist die Besucherzahl begrenzt – also früh losfahren.'],
        ['Mit dem Segelboot, mit uns:', 'Abfahrt in der Marina von Santa Marta, dann rund eine Stunde und fünfzehn Minuten Segeln entlang der Tayrona-Küste. Wir ankern vor dem Strand, Sie schwimmen an Land oder fahren mit dem Beiboot, und das Mittagessen gibt es am Strand oder an Bord. Der Parkeintritt ist schon inbegriffen: nichts extra zu zahlen, keine Schlange am Tor.'],
      ],
      h4: 'Gut zu wissen',
      tips: [
        'Der Park ist vom 1. bis 15. Februar, vom 1. bis 15. Juni und vom 19. Oktober bis 1. November für Boote geschlossen. An diesen Tagen segeln wir zu anderen geöffneten Buchten, etwa Taganga oder Inca Inca.',
        'Es ist ein geschützter Naturpark: Bitte riffschonende Sonnencreme verwenden und keine Muscheln, Korallen oder Sand mitnehmen.',
      ],
    },
  },
};
