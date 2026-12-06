import type { VocabItem } from '../types';

export interface UnitDialogueLine {
  speaker: string;
  cz: string;
  en: string;
}

export interface UnitMiniDialogue {
  unitId: string;
  title: string;
  setting: string;
  lines: UnitDialogueLine[];
}

function makeSentenceCard(
  id: string,
  unitId: string,
  czech: string,
  english: string,
  phonetic: string,
  tip?: string
): VocabItem {
  const words = czech.replace(/[.,!?]/g, '').split(/\s+/).filter(Boolean);
  return {
    id,
    czech,
    english,
    syllables: words.slice(0, 6),
    phonetic,
    ipa: '',
    gender: 'none',
    unitId,
    tip,
    tags: ['sentence', unitId],
  };
}

/**
 * At least 5 practical sentence cards per unit (u0..u18), stored in VOCAB_LIST
 * so the SM-2 SRS picks them up seamlessly.
 */
export const UNIT_SENTENCE_CARDS: VocabItem[] = [
  // u0
  makeSentenceCard('s-u0-1', 'u0', 'Dobrý den, jak se máte?', 'Hello, how are you?', 'DOB-ree den yak se MAA-te'),
  makeSentenceCard('s-u0-2', 'u0', 'Ahoj, děkuji moc!', 'Hi, thank you very much!', 'AH-hoy DYE-ku-yi mots'),
  makeSentenceCard('s-u0-3', 'u0', 'Ne, děkuji, to je v pohodě.', 'No thank you, it’s fine.', 'ne DYE-ku-yi to ye f PO-ho-dye'),
  makeSentenceCard('s-u0-4', 'u0', 'Ano, prosím, jednu kávu.', 'Yes please, one coffee.', 'AH-no PRO-seem YED-nu KAA-vu'),
  makeSentenceCard('s-u0-5', 'u0', 'Prosím, můžete to zopakovat?', 'Excuse me, could you repeat that?', 'PRO-seem MOO-zhe-te to ZO-pa-ko-vat'),

  // u1
  makeSentenceCard('s-u1-1', 'u1', 'Dobré ráno! Jak se dnes máte?', 'Good morning! How are you today?', 'DOB-reh RAA-no yak se dnes MAA-te'),
  makeSentenceCard('s-u1-2', 'u1', 'Mám se moc dobře, děkuji.', 'I am doing very well, thank you.', 'MAAM se mots DOB-rzhe DYE-ku-yi'),
  makeSentenceCard('s-u1-3', 'u1', 'Promiňte, ale nerozumím.', 'Excuse me, but I don’t understand.', 'PRO-miny-te a-le NE-ro-zu-meem'),
  makeSentenceCard('s-u1-4', 'u1', 'Díky za pomoc, ahoj!', 'Thanks for the help, bye!', 'DYEE-ki za PO-mots AH-hoy'),
  makeSentenceCard('s-u1-5', 'u1', 'Dobrý večer a na shledanou.', 'Good evening and goodbye.', 'DOB-ree VE-cher a NA-skhle-da-now'),

  // u2
  makeSentenceCard('s-u2-1', 'u2', 'Dobrý den, jmenuji se Jana.', 'Hello, my name is Jana.', 'DOB-ree den YME-nu-yi se YA-na'),
  makeSentenceCard('s-u2-2', 'u2', 'Odkud jste? Já jsem z Prahy.', 'Where are you from? I am from Prague.', 'OT-kut ste yaa sem s PRA-hi'),
  makeSentenceCard('s-u2-3', 'u2', 'Mluvíte anglicky nebo německy?', 'Do you speak English or German?', 'MLU-vee-te AN-glits-ki ne-bo NYE-mets-ki'),
  makeSentenceCard('s-u2-4', 'u2', 'Mluvím jen trochu česky, ale učím se.', 'I speak only a little Czech, but I’m learning.', 'MLU-veem yen TRO-khu CHES-ki a-le U-cheem se'),
  makeSentenceCard('s-u2-5', 'u2', 'Těší mě, jsem tady nový.', 'Nice to meet you, I am new here.', 'TYE-shee MNYE sem TA-di NO-vee'),

  // u3
  makeSentenceCard('s-u3-1', 'u3', 'Kolik stojí tato kniha?', 'How much does this book cost?', 'KO-lik STO-yee TA-to KNYI-ha'),
  makeSentenceCard('s-u3-2', 'u3', 'Stojí to padesát korun.', 'It costs fifty crowns.', 'STO-yee to PA-de-saat KO-run'),
  makeSentenceCard('s-u3-3', 'u3', 'Platím kartou, děkuji.', 'I am paying by card, thank you.', 'PLA-tyeem KAR-tow DYE-ku-yi'),
  makeSentenceCard('s-u3-4', 'u3', 'Mám jen sto korun v hotovosti.', 'I only have 100 crowns in cash.', 'MAAM yen sto KO-run f HO-to-vos-tyi'),
  makeSentenceCard('s-u3-5', 'u3', 'Prosím tři jízdenky na tramvaj.', 'Three tram tickets, please.', 'PRO-seem trshi YEEZ-den-ki na TRAM-vay'),

  // u4
  makeSentenceCard('s-u4-1', 'u4', 'Co je to? To je náš nový byt.', 'What is this? That is our new apartment.', 'tso ye to to ye naash NO-vee bit'),
  makeSentenceCard('s-u4-2', 'u4', 'Ten stůl je velký a pěkný.', 'That table is big and nice.', 'ten stool ye VEL-kee a PYEK-nee'),
  makeSentenceCard('s-u4-3', 'u4', 'Ta káva je ještě teplá.', 'That coffee is still warm.', 'ta KAA-va ye YESH-tye TEP-laa'),
  makeSentenceCard('s-u4-4', 'u4', 'To město má krásné domy.', 'That city has beautiful houses.', 'to MNYES-to maa KRAAS-neh DO-mi'),
  makeSentenceCard('s-u4-5', 'u4', 'Můj kamarád má dnes hodně práce.', 'My friend has a lot of work today.', 'mooy KA-ma-raat maa dnes HOD-nye PRAA-tse'),

  // u5
  makeSentenceCard('s-u5-1', 'u5', 'Dám si jednu kávu s mlékem, prosím.', 'I’ll have one coffee with milk, please.', 'DAAM si YED-nu KAA-vu s MLEE-kem PRO-seem'),
  makeSentenceCard('s-u5-2', 'u5', 'Chtěl bych polévku a čerstvý chléb.', 'I would like soup and fresh bread.', 'KHTYEL bikh PO-leef-ku a CHERST-vee khleep'),
  makeSentenceCard('s-u5-3', 'u5', 'Jedno velké pivo a sklenici vody.', 'One large beer and a glass of water.', 'YED-no VEL-keh PI-vo a SKLE-nyi-tsi VO-di'),
  makeSentenceCard('s-u5-4', 'u5', 'Dobrou chuť a na zdraví!', 'Enjoy your meal and cheers!', 'DOB-row khuty a NA zdra-vee'),
  makeSentenceCard('s-u5-5', 'u5', 'Promiňte, můžeme dostat účet?', 'Excuse me, could we get the bill?', 'PRO-miny-te MOO-zhe-me DOS-tat OO-chet'),

  // u6
  makeSentenceCard('s-u6-1', 'u6', 'Promiňte, kde je nejbližší metro?', 'Excuse me, where is the nearest metro?', 'PRO-miny-te gde ye NEY-blizh-shee ME-tro'),
  makeSentenceCard('s-u6-2', 'u6', 'Jděte rovně a pak zahněte doleva.', 'Go straight ahead and then turn left.', 'DYE-te ROV-nye a pak ZAH-nye-te DO-le-va'),
  makeSentenceCard('s-u6-3', 'u6', 'Hlavní nádraží je blízko odtud.', 'The main train station is close to here.', 'HLAV-nyee NAA-dra-zhee ye BLEEZ-ko OT-tut'),
  makeSentenceCard('s-u6-4', 'u6', 'Kde si můžu koupit jízdenku?', 'Where can I buy a ticket?', 'gde si MOO-zhu KOW-pit YEEZ-den-ku'),
  makeSentenceCard('s-u6-5', 'u6', 'Východ z metra je tamhle doprava.', 'The metro exit is over there to the right.', 'VEE-khot z ME-tra ye TAM-hle DOP-ra-va'),

  // u7
  makeSentenceCard('s-u7-1', 'u7', 'Mám velký hlad a žízeň.', 'I am very hungry and thirsty.', 'MAAM VEL-kee hlat a ZHEE-zeny'),
  makeSentenceCard('s-u7-2', 'u7', 'Promiňte, potřebuji pomoc s mapou.', 'Excuse me, I need help with the map.', 'PRO-miny-te POT-rzhe-bu-yi PO-mots s MA-pow'),
  makeSentenceCard('s-u7-3', 'u7', 'Nevím, kdy jede další vlak.', 'I don’t know when the next train leaves.', 'NE-veem gdi YE-de DAL-shee vlak'),
  makeSentenceCard('s-u7-4', 'u7', 'Musím jít domů, protože je pozdě.', 'I have to go home because it is late.', 'MU-seem yeet DO-moo PRO-to-zhe ye POZ-dye'),
  makeSentenceCard('s-u7-5', 'u7', 'Moc se mi líbí české jídlo.', 'I really like Czech food.', 'MOTS se mi LEE-bee CHES-keh YEED-lo'),

  // u8
  makeSentenceCard('s-u8-1', 'u8', 'Dnes je pondělí a jdu do práce.', 'Today is Monday and I’m going to work.', 'dnes ye PON-dye-lee a du do PRAA-tse'),
  makeSentenceCard('s-u8-2', 'u8', 'Zítra ve středu máme volno.', 'Tomorrow on Wednesday we are off.', 'ZEE-tra ve STRZHE-du MAA-me VOL-no'),
  makeSentenceCard('s-u8-3', 'u8', 'V pátek večer jdeme na večeři.', 'On Friday evening we’re going for dinner.', 'f PAA-tek VE-cher DE-me na VE-che-rzhi'),
  makeSentenceCard('s-u8-4', 'u8', 'Včera jsem přišel domů pozdě.', 'Yesterday I came home late.', 'FCHE-ra sem PRZHI-shel DO-moo POZ-dye'),
  makeSentenceCard('s-u8-5', 'u8', 'O víkendu chci jen odpočívat.', 'On the weekend I just want to relax.', 'o VEE-ken-du khtsi yen OT-po-chee-vat'),

  // u9
  makeSentenceCard('s-u9-1', 'u9', 'To nevadí, všechno je v pohodě.', 'It doesn’t matter, everything is cool.', 'to NE-va-dyee FSHEKH-no ye f PO-ho-dye'),
  makeSentenceCard('s-u9-2', 'u9', 'Jasně, určitě ti s tím pomůžu.', 'Sure, I’ll definitely help you with that.', 'YAS-nye UR-chi-tye tyi s tyeem PO-moo-zhu'),
  makeSentenceCard('s-u9-3', 'u9', 'Fakt? To jsem vůbec nevěděl!', 'Really? I didn’t know that at all!', 'fakt to sem VOO-bets NE-vye-dyel'),
  makeSentenceCard('s-u9-4', 'u9', 'Bohužel dnes prší, ale naštěstí máme deštník.', 'Unfortunately it’s raining today, but luckily we have an umbrella.', 'BO-hu-zhel dnes PR-shee a-le NASH-tyes-tyee MAA-me DESHT-nyeek'),
  makeSentenceCard('s-u9-5', 'u9', 'Takže se uvidíme v sobotu, dobře?', 'So we’ll see each other on Saturday, okay?', 'TAG-zhe se U-vi-dyee-me f SO-bo-tu DOB-rzhe'),

  // u10
  makeSentenceCard('s-u10-1', 'u10', 'Dobré ráno, lásko, jak ses vyspala?', 'Good morning, love, how did you sleep?', 'DOB-reh RAA-no LAAS-ko yak ses VIS-pa-la'),
  makeSentenceCard('s-u10-2', 'u10', 'Moc ti to dnes sluší, miláčku.', 'You look really great today, darling.', 'MOTS tyi to dnes SLU-shee MI-laach-ku'),
  makeSentenceCard('s-u10-3', 'u10', 'Chybíš mi a pořád na tebe myslím.', 'I miss you and I’m always thinking of you.', 'KHI-beesh mi a PO-rzaat na TE-be MIS-leem'),
  makeSentenceCard('s-u10-4', 'u10', 'Pojďme na večeři nebo na skleničku vína.', 'Let’s go for dinner or a glass of wine.', 'POYD-me na VE-che-rzhi ne-bo na SKLE-nyich-ku VEE-na'),
  makeSentenceCard('s-u10-5', 'u10', 'Mám tě moc rád a jsem s tebou šťastný.', 'I care for you so much and I’m happy with you.', 'MAAM tye mots raat a sem s TE-bow SHTYAST-nee'),

  // u11
  makeSentenceCard('s-u11-1', 'u11', 'Včera jsem byl celý den v Praze.', 'Yesterday I was in Prague all day.', 'FCHE-ra sem bil TSE-lee den f PRA-ze'),
  makeSentenceCard('s-u11-2', 'u11', 'Měla jsem velkou chuť na kávu.', 'I (fem.) really felt like having coffee.', 'MNYE-la sem VEL-kow khuty na KAA-vu'),
  makeSentenceCard('s-u11-3', 'u11', 'Chtěl jsem ti koupit malý dárek.', 'I (masc.) wanted to buy you a small gift.', 'KHTYEL sem tyi KOW-pit MA-lee DAA-rek'),
  makeSentenceCard('s-u11-4', 'u11', 'Viděl jsem tam starého kamaráda.', 'I saw an old friend there.', 'VI-dyel sem tam STA-reh-ho KA-ma-raa-da'),
  makeSentenceCard('s-u11-5', 'u11', 'Celý večer byl opravdu skvělý!', 'The whole evening was really awesome!', 'TSE-lee VE-cher bil OP-rav-du SKVYE-lee'),

  // u12
  makeSentenceCard('s-u12-1', 'u12', 'Sedím v kavárně a čtu knihu.', 'I am sitting in a café and reading a book.', 'SE-dyeem f KA-vaar-nye a chtu KNYI-hu'),
  makeSentenceCard('s-u12-2', 'u12', 'Klíče a mapa jsou na stole.', 'The keys and map are on the table.', 'KLEE-che a MA-pa sow na STO-le'),
  makeSentenceCard('s-u12-3', 'u12', 'O víkendu rádi večeříme v restauraci.', 'On the weekend we like having dinner in a restaurant.', 'o VEE-ken-du RAA-dyi VE-che-rzhee-me v RES-tow-ra-tsi'),
  makeSentenceCard('s-u12-4', 'u12', 'Kupuji jízdenku a hledám kamaráda.', 'I’m buying a ticket and looking for a friend.', 'KU-pu-yi YEEZ-den-ku a HLE-daam KA-ma-raa-da'),
  makeSentenceCard('s-u12-5', 'u12', 'Moje sestra pracuje ve škole v Praze.', 'My sister works at a school in Prague.', 'MO-ye SES-tra PRA-tsu-ye ve SHKO-le f PRA-ze'),

  // u13
  makeSentenceCard('s-u13-1', 'u13', 'My jsme tady a máme čas.', 'We are here and we have time.', 'mi sme TA-di a MAA-me chas'),
  makeSentenceCard('s-u13-2', 'u13', 'Kam teď jdete? Jdeme do obchodu.', 'Where are you going now? We’re going to the shop.', 'kam tety DE-te DE-me do OB-kho-du'),
  makeSentenceCard('s-u13-3', 'u13', 'Co dělají tvoji rodiče o víkendu?', 'What are your parents doing on the weekend?', 'tso DYE-la-yee TVO-yi RO-dyi-che o VEE-ken-du'),
  makeSentenceCard('s-u13-4', 'u13', 'Oni chtějí pít čaj, ne kávu.', 'They want to drink tea, not coffee.', 'O-nyi KHTYE-yee peet chay ne KAA-vu'),
  makeSentenceCard('s-u13-5', 'u13', 'Co děláš dnes odpoledne?', 'What are you doing this afternoon?', 'tso DYE-laash dnes OT-po-led-ne'),

  // u14
  makeSentenceCard('s-u14-1', 'u14', 'Moje maminka je moc milá a hodná.', 'My mom is very kind and sweet.', 'MO-ye MA-min-ka ye mots MI-laa a HOD-naa'),
  makeSentenceCard('s-u14-2', 'u14', 'Můj bratr bydlí v Brně s manželkou.', 'My brother lives in Brno with his wife.', 'mooy BRATR BID-lee v BR-nye s MAN-zhel-kow'),
  makeSentenceCard('s-u14-3', 'u14', 'Děti si hrají na zahradě.', 'The children are playing in the garden.', 'DYE-tyi si HRA-yee na ZAH-ra-dye'),
  makeSentenceCard('s-u14-4', 'u14', 'Mám starší sestru a mladšího bratra.', 'I have an older sister and a younger brother.', 'maam STAR-shee SES-tru a MLAD-shee-ho BRA-tra'),
  makeSentenceCard('s-u14-5', 'u14', 'V neděli navštívíme tatínka.', 'On Sunday we will visit dad.', 'v NE-dye-li NAF-shtee-vee-me TA-tyeen-ka'),

  // u15
  makeSentenceCard('s-u15-1', 'u15', 'Venku svítí slunce a je teplo.', 'Outside the sun is shining and it’s warm.', 'VEN-ku SVEE-tyee SLUN-tse a ye TEP-lo'),
  makeSentenceCard('s-u15-2', 'u15', 'Dnes prší a fouká silný vítr.', 'Today it’s raining and a strong wind is blowing.', 'dnes PR-shee a FOW-kaa SIL-nee VEE-tr'),
  makeSentenceCard('s-u15-3', 'u15', 'V zimě na horách hodně sněží.', 'In winter it snows a lot in the mountains.', 'v ZI-mye na HO-raakh HOD-nye SNYE-zhee'),
  makeSentenceCard('s-u15-4', 'u15', 'Jaké je dnes počasí v Praze?', 'How is the weather in Prague today?', 'YA-keh ye dnes PO-cha-see f PRA-ze'),
  makeSentenceCard('s-u15-5', 'u15', 'Večer je už docela chladno.', 'In the evening it is already quite chilly.', 'VE-cher ye uzh DO-tse-la KHLAD-no'),

  // u16
  makeSentenceCard('s-u16-1', 'u16', 'Tato bunda je hezká, ale moc drahá.', 'This jacket is nice, but too expensive.', 'TA-to BUN-da ye HEZ-kaa a-le mots DRA-haa'),
  makeSentenceCard('s-u16-2', 'u16', 'Máte jinou velikost, prosím?', 'Do you have another size, please?', 'MAA-te YI-now VE-li-kost PRO-seem'),
  makeSentenceCard('s-u16-3', 'u16', 'V tomto obchodě mají velkou slevu.', 'In this shop they have a big discount.', 'f TOM-to OB-kho-dye MA-yee VEL-kow SLE-vu'),
  makeSentenceCard('s-u16-4', 'u16', 'Můžu si vzít tašku a účtenku?', 'Can I take a bag and a receipt?', 'MOO-zhu si vzeet TASH-ku a OOCH-ten-ku'),
  makeSentenceCard('s-u16-5', 'u16', 'Tyhle boty jsou levné a pohodlné.', 'These shoes are cheap and comfortable.', 'TIH-le BO-ti sow LEV-neh a PO-hodl-neh'),

  // u17
  makeSentenceCard('s-u17-1', 'u17', 'Promiňte, kde je nejbližší lékárna?', 'Excuse me, where is the nearest pharmacy?', 'PRO-miny-te gde ye NEY-blizh-shee LEH-kaar-na'),
  makeSentenceCard('s-u17-2', 'u17', 'Dnes se necítím dobře, bolí mě hlava.', 'I don’t feel well today, my head hurts.', 'dnes se NE-tsee-tyeem DOB-rzhe BO-lee mnye HLA-va'),
  makeSentenceCard('s-u17-3', 'u17', 'Musím jít k lékaři na kontrolu.', 'I have to go to the doctor for a checkup.', 'MU-seem yeet k LEH-ka-rzhi na KON-tro-lu'),
  makeSentenceCard('s-u17-4', 'u17', 'Potřebuji lék proti bolesti hlavy.', 'I need medicine for a headache.', 'POT-rzhe-bu-yi lehk PRO-tyi BO-les-tyi HLA-vi'),
  makeSentenceCard('s-u17-5', 'u17', 'Přeji vám hodně zdraví!', 'I wish you lots of health!', 'PRZHE-yi vaam HOD-nye ZDRA-vee'),

  // u18
  makeSentenceCard('s-u18-1', 'u18', 'Ráno mám v kanceláři schůzku.', 'In the morning I have a meeting in the office.', 'RAA-no maam f KAN-tse-laa-rzhi SKHOOZ-ku'),
  makeSentenceCard('s-u18-2', 'u18', 'Můj kolega mi pomáhá s úkolem.', 'My colleague is helping me with the task.', 'mooy KO-le-ga mi PO-maa-haa s OO-ko-lem'),
  makeSentenceCard('s-u18-3', 'u18', 'Můj počítač dnes pracuje pomalu.', 'My computer is working slowly today.', 'mooy PO-chee-tach dnes PRA-tsu-ye PO-ma-lu'),
  makeSentenceCard('s-u18-4', 'u18', 'Příští týden jedu na dovolenou.', 'Next week I’m going on vacation.', 'PRZHEESH-tyee TEE-den YE-du na DO-vo-le-now'),
  makeSentenceCard('s-u18-5', 'u18', 'Po práci se sejdeme v kavárně.', 'After work we’ll meet at the café.', 'po PRAA-tsi se SEY-de-me f KA-vaar-nye'),
];

export const UNIT_DIALOGUES: Record<string, UnitMiniDialogue> = {
  u0: {
    unitId: 'u0',
    title: 'First Encounter at a Bakery',
    setting: 'V pekárně',
    lines: [
      { speaker: 'Prodavačka', cz: 'Dobrý den!', en: 'Hello!' },
      { speaker: 'Vy', cz: 'Dobrý den. Prosím, jedno pečivo.', en: 'Hello. One pastry, please.' },
      { speaker: 'Prodavačka', cz: 'Tady prosím. Děkuji!', en: 'Here you go. Thank you!' },
      { speaker: 'Vy', cz: 'Děkuji, na shledanou!', en: 'Thank you, goodbye!' },
    ],
  },
  u1: {
    unitId: 'u1',
    title: 'Morning Greeting on the Street',
    setting: 'Ráno na ulici',
    lines: [
      { speaker: 'Soused', cz: 'Dobré ráno! Jak se máte?', en: 'Good morning! How are you?' },
      { speaker: 'Vy', cz: 'Mám se dobře, děkuji. A vy?', en: 'I’m doing well, thank you. And you?' },
      { speaker: 'Soused', cz: 'Taky dobře. Pěkný den!', en: 'Also well. Have a nice day!' },
      { speaker: 'Vy', cz: 'Díky, na shledanou!', en: 'Thanks, goodbye!' },
    ],
  },
  u2: {
    unitId: 'u2',
    title: 'Meeting Someone New',
    setting: 'Seznámení',
    lines: [
      { speaker: 'Lukáš', cz: 'Dobrý den, jmenuji se Lukáš. Odkud jste?', en: 'Hello, my name is Lukáš. Where are you from?' },
      { speaker: 'Vy', cz: 'Těší mě! Mluvím jen trochu česky.', en: 'Nice to meet you! I speak only a little Czech.' },
      { speaker: 'Lukáš', cz: 'Mluvíte moc dobře! Mluvíte anglicky?', en: 'You speak very well! Do you speak English?' },
      { speaker: 'Vy', cz: 'Ano, mluvím anglicky.', en: 'Yes, I speak English.' },
    ],
  },
  u3: {
    unitId: 'u3',
    title: 'Buying a Souvenir',
    setting: 'V obchodě se suvenýry',
    lines: [
      { speaker: 'Vy', cz: 'Promiňte, kolik to stojí?', en: 'Excuse me, how much does this cost?' },
      { speaker: 'Pokladní', cz: 'Stojí to padesát korun.', en: 'It costs fifty crowns.' },
      { speaker: 'Pokladní', cz: 'Kartou nebo hotově?', en: 'By card or in cash?' },
      { speaker: 'Vy', cz: 'Kartou, prosím. Děkuji!', en: 'By card, please. Thank you!' },
    ],
  },
  u4: {
    unitId: 'u4',
    title: 'Visiting a Friend’s New Flat',
    setting: 'V novém bytě',
    lines: [
      { speaker: 'Vy', cz: 'Co je to? To je pěkný stůl!', en: 'What is this? That is a nice table!' },
      { speaker: 'Kamarád', cz: 'Díky! A tady je náš nový byt.', en: 'Thanks! And here is our new apartment.' },
      { speaker: 'Vy', cz: 'To město se mi moc líbí.', en: 'I really like this city.' },
      { speaker: 'Kamarád', cz: 'Dáš si čaj nebo kávu?', en: 'Will you have tea or coffee?' },
    ],
  },
  u5: {
    unitId: 'u5',
    title: 'Ordering at a Prague Café',
    setting: 'V pražské kavárně',
    lines: [
      { speaker: 'Číšník', cz: 'Dobrý den, co si dáte?', en: 'Hello, what will you have?' },
      { speaker: 'Vy', cz: 'Dám si jednu kávu a polévku, prosím.', en: 'I’ll have one coffee and soup, please.' },
      { speaker: 'Číšník', cz: 'Ještě něco? Třeba čerstvý chléb?', en: 'Anything else? Maybe fresh bread?' },
      { speaker: 'Vy', cz: 'Ano, chléb a jedno pivo. Pak účet, prosím.', en: 'Yes, bread and one beer. Then the bill, please.' },
      { speaker: 'Číšník', cz: 'Dobrou chuť!', en: 'Enjoy your meal!' },
    ],
  },
  u6: {
    unitId: 'u6',
    title: 'Finding the Metro in Prague',
    setting: 'U stanice metra',
    lines: [
      { speaker: 'Vy', cz: 'Promiňte, kde je metro?', en: 'Excuse me, where is the metro?' },
      { speaker: 'Místní', cz: 'Jděte rovně a pak doleva. Je to blízko.', en: 'Go straight ahead and then left. It’s close.' },
      { speaker: 'Vy', cz: 'A kde koupím jízdenku?', en: 'And where do I buy a ticket?' },
      { speaker: 'Místní', cz: 'Hned u vchodu vpravo je automat.', en: 'Right by the entrance on the right is a machine.' },
      { speaker: 'Vy', cz: 'Děkuji mockrát!', en: 'Thank you very much!' },
    ],
  },
  u7: {
    unitId: 'u7',
    title: 'Hungry After Sightseeing',
    setting: 'Odpoledne ve městě',
    lines: [
      { speaker: 'Kamarád', cz: 'Máš hlad nebo žízeň?', en: 'Are you hungry or thirsty?' },
      { speaker: 'Vy', cz: 'Mám žízeň. Chci studenou vodu.', en: 'I’m thirsty. I want cold water.' },
      { speaker: 'Kamarád', cz: 'Nevím, kde je tady dobrá kavárna.', en: 'I don’t know where a good café is around here.' },
      { speaker: 'Vy', cz: 'Tamhle je jedna! Můžeme jít tam.', en: 'Over there is one! We can go there.' },
    ],
  },
  u8: {
    unitId: 'u8',
    title: 'Making Plans for the Week',
    setting: 'Plány na týden',
    lines: [
      { speaker: 'Eva', cz: 'Máš čas dnes odpoledne?', en: 'Do you have time this afternoon?' },
      { speaker: 'Vy', cz: 'Dnes ne, ale zítra v úterý můžu.', en: 'Not today, but tomorrow on Tuesday I can.' },
      { speaker: 'Eva', cz: 'Skvěle! A co děláš v pátek večer?', en: 'Great! And what are you doing Friday evening?' },
      { speaker: 'Vy', cz: 'V pátek jdu s přáteli na večeři.', en: 'On Friday I’m going for dinner with friends.' },
    ],
  },
  u9: {
    unitId: 'u9',
    title: 'Quick Chat with a Friend',
    setting: 'Všední rozhovor',
    lines: [
      { speaker: 'Tomáš', cz: 'Promiň, jdu o pět minut pozdě!', en: 'Sorry, I’m five minutes late!' },
      { speaker: 'Vy', cz: 'To vůbec nevadí, všechno je v pohodě.', en: 'That doesn’t matter at all, everything’s fine.' },
      { speaker: 'Tomáš', cz: 'Fakt? Takže jdeme na kávu?', en: 'Really? So shall we go for coffee?' },
      { speaker: 'Vy', cz: 'Jasně, určitě!', en: 'Sure, definitely!' },
    ],
  },
  u10: {
    unitId: 'u10',
    title: 'Prague Evening Date',
    setting: 'Večer na Vltavě',
    lines: [
      { speaker: 'Partner', cz: 'Ahoj lásko, moc ti to dnes sluší.', en: 'Hi love, you look really great today.' },
      { speaker: 'Vy', cz: 'Díky, miláčku! Pojďme na večeři nebo na víno.', en: 'Thanks, darling! Let’s go for dinner or wine.' },
      { speaker: 'Partner', cz: 'Včera jsi mi chyběl.', en: 'I missed you yesterday.' },
      { speaker: 'Vy', cz: 'Ty mně taky. Mám tě moc rád!', en: 'Me too. I care for you so much!' },
    ],
  },
  u11: {
    unitId: 'u11',
    title: 'Talking About Yesterday',
    setting: 'Co bylo včera',
    lines: [
      { speaker: 'Klára', cz: 'Kde jsi byl včera odpoledne?', en: 'Where were you yesterday afternoon?' },
      { speaker: 'Vy', cz: 'Byl jsem v centru a viděl jsem starého kamaráda.', en: 'I was downtown and saw an old friend.' },
      { speaker: 'Klára', cz: 'Jaké to bylo?', en: 'How was it?' },
      { speaker: 'Vy', cz: 'To bylo skvělé! Dali jsme si kávu.', en: 'It was great! We had coffee.' },
    ],
  },
  u12: {
    unitId: 'u12',
    title: 'Locating Everything in Prague',
    setting: 'Kde co je',
    lines: [
      { speaker: 'Anna', cz: 'Kde jsi teď? Hledám tě.', en: 'Where are you now? I’m looking for you.' },
      { speaker: 'Vy', cz: 'Jsem v kavárně v centru a piju kávu.', en: 'I’m in a café downtown and drinking coffee.' },
      { speaker: 'Anna', cz: 'Dobře, za chvíli jsem tam. Nech mapu na stole!', en: 'Okay, I’ll be there in a moment. Leave the map on the table!' },
      { speaker: 'Vy', cz: 'Jasně, čekám tady.', en: 'Sure, I’m waiting here.' },
    ],
  },
  u13: {
    unitId: 'u13',
    title: 'Weekend Plans with Friends',
    setting: 'Co děláme dnes',
    lines: [
      { speaker: 'Petr', cz: 'Kam jdete vy dva?', en: 'Where are you two going?' },
      { speaker: 'Vy', cz: 'Jdeme do restaurace. Chcete jít s námi?', en: 'We’re going to a restaurant. Do you want to come with us?' },
      { speaker: 'Petr', cz: 'Rádi! Co tam děláte?', en: 'Gladly! What are you doing there?' },
      { speaker: 'Vy', cz: 'Máme tam hlad a dáváme si oběd.', en: 'We’re hungry there and having lunch.' },
    ],
  },
  u14: {
    unitId: 'u14',
    title: 'Showing Family Photos',
    setting: 'Rodinné fotky',
    lines: [
      { speaker: 'Kamarádka', cz: 'To je tvoje rodina? Máš bratra?', en: 'Is that your family? Do you have a brother?' },
      { speaker: 'Vy', cz: 'Ano, mám jednoho bratra a jednu sestru.', en: 'Yes, I have one brother and one sister.' },
      { speaker: 'Kamarádka', cz: 'A kde bydlí maminka a tatínek?', en: 'And where do mom and dad live?' },
      { speaker: 'Vy', cz: 'Bydlí v malém domě blízko Prahy.', en: 'They live in a small house near Prague.' },
    ],
  },
  u15: {
    unitId: 'u15',
    title: 'Checking the Morning Forecast',
    setting: 'Ranní počasí',
    lines: [
      { speaker: 'Kolega', cz: 'Jaké je dnes venku počasí?', en: 'How is the weather outside today?' },
      { speaker: 'Vy', cz: 'Bohužel prší a fouká vítr.', en: 'Unfortunately it’s raining and windy.' },
      { speaker: 'Kolega', cz: 'Škoda! A jak bude zítra?', en: 'Too bad! And how will it be tomorrow?' },
      { speaker: 'Vy', cz: 'Zítra má svítit slunce a bude teplo.', en: 'Tomorrow the sun should shine and it’ll be warm.' },
    ],
  },
  u16: {
    unitId: 'u16',
    title: 'Trying On Clothes',
    setting: 'V obchodě s oblečením',
    lines: [
      { speaker: 'Vy', cz: 'Promiňte, máte tuto bundu ve větší velikosti?', en: 'Excuse me, do you have this jacket in a bigger size?' },
      { speaker: 'Prodavač', cz: 'Ano, tady prosím. Dnes máme dvacet procent slevu.', en: 'Yes, here you go. Today we have a 20% discount.' },
      { speaker: 'Vy', cz: 'Skvěle, beru si ji! Nepotřebuji tašku.', en: 'Great, I’ll take it! I don’t need a bag.' },
      { speaker: 'Prodavač', cz: 'Tady je vaše účtenka. Pěkný den!', en: 'Here is your receipt. Have a nice day!' },
    ],
  },
  u17: {
    unitId: 'u17',
    title: 'At the Pharmacy',
    setting: 'V lékárně',
    lines: [
      { speaker: 'Lékárnice', cz: 'Dobrý den, jak vám můžu pomoci?', en: 'Hello, how can I help you?' },
      { speaker: 'Vy', cz: 'Dobrý den, bolí mě hlava a cítím se nemocný.', en: 'Hello, my head hurts and I feel sick.' },
      { speaker: 'Lékárnice', cz: 'Doporučuji tento lék a hodně čaje.', en: 'I recommend this medicine and lots of tea.' },
      { speaker: 'Vy', cz: 'Děkuji, vezmu si ho. Na shledanou.', en: 'Thank you, I’ll take it. Goodbye.' },
    ],
  },
  u18: {
    unitId: 'u18',
    title: 'Monday Morning at Work',
    setting: 'V kanceláři',
    lines: [
      { speaker: 'Kolega', cz: 'Dobré ráno! Kdy máme dnes schůzku?', en: 'Good morning! When do we have the meeting today?' },
      { speaker: 'Vy', cz: 'V deset hodin v naší kanceláři.', en: 'At ten o’clock in our office.' },
      { speaker: 'Kolega', cz: 'Super, pošlu ti ten úkol na počítač.', en: 'Great, I’ll send you the task to your computer.' },
      { speaker: 'Vy', cz: 'Díky! Pak už jen počkám na dovolenou.', en: 'Thanks! Then I’ll just wait for vacation.' },
    ],
  },
};
