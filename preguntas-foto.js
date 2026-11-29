/* ===== MÁS PREGUNTAS CON IMAGEN (esquemas propios e imágenes libres del temario). La correcta es la opción 0; luego se reparte. ===== */
const CC2 = 'Imagen: Anatomography (BodyParts3D), Wikimedia Commons, CC BY-SA 2.1 JP';
const MORE_PHOTO_QS = {
'1.1': [
  { img: 'img/maxilar.jpg', credit: CC2, q: '¿Qué cavidad con aire tiene el hueso marcado en rojo?', o: ['El seno maxilar', 'La silla turca', 'El foramen magno', 'La fosa glenoidea'], a: 0, e: 'El maxilar superior aloja el seno maxilar y los dientes superiores.' },
  { img: 'img/maxilar.jpg', credit: CC2, q: 'Las apófisis palatinas del hueso marcado, junto con los palatinos, forman…', o: ['El paladar duro', 'El paladar blando', 'El tabique nasal', 'La órbita completa'], a: 0, e: 'Se unen por la sutura palatina media y la palatina transversa.' },
  { img: 'img/esfenoides.jpg', credit: CC2, q: '¿Qué nervio sale por el agujero oval del hueso marcado?', o: ['El nervio maxilar inferior (V par)', 'El nervio óptico', 'El nervio facial', 'El nervio olfativo'], a: 0, e: 'Recoge la sensibilidad de la parte inferior de la cara y la boca.' },
  { img: 'img/esfenoides.jpg', credit: CC2, q: '¿Qué estructura del hueso marcado aloja la hipófisis?', o: ['La silla turca', 'El foramen magno', 'La lámina cribosa', 'La apófisis mastoides'], a: 0, e: 'La silla turca o fosa pituitaria está en el esfenoides.' },
  { img: 'img/cigomatico.jpg', credit: CC2, q: '¿Con qué huesos se articula el hueso marcado?', o: ['Temporal, maxilar y frontal', 'Occipital y parietal', 'Mandíbula y vómer', 'Etmoides y hioides'], a: 0, e: 'El malar forma el pómulo.' },
  { img: 'img/plano_sagital.svg', q: '¿Qué separa el plano marcado?', o: ['Derecha e izquierda', 'Arriba y abajo', 'Delante y detrás', 'Dentro y fuera'], a: 0, e: 'El plano sagital o medial pasa en vertical de delante a atrás.' }
],
'1.2': [
  { img: 'img/atm_partes.svg', q: 'El elemento 3 divide la ATM en dos espacios. ¿Qué movimiento ocurre en el supradiscal?', o: ['Traslación', 'Rotación', 'Ninguno', 'Lateralidad pura'], a: 0, e: 'Supradiscal → traslación; infradiscal → rotación.' },
  { img: 'img/movimientos-atm.svg', q: 'Según el esquema, ¿cuánto abre la boca solo con rotación?', o: ['≈ 25 mm', '≈ 8 mm', '≈ 50 mm', '≈ 1,5 mm'], a: 0, e: 'Con traslación del cóndilo se llega a unos 40–50 mm.' },
  { img: 'img/movimientos-atm.svg', q: '¿Cómo se calcula la apertura oral real del paciente?', o: ['Apertura medida + sobremordida', 'Apertura medida − lateralidad', 'Solo la rotación', 'Protrusión × 2'], a: 0, e: 'Hay que sumar la sobremordida a la apertura medida.' }
],
'1.3': [
  { img: 'img/masetero.jpg', credit: CC2, q: '¿Dónde se origina el músculo marcado?', o: ['En el arco cigomático', 'En la apófisis coronoides', 'En el hioides', 'En la apófisis estiloides'], a: 0, e: 'El masetero va del arco cigomático al ángulo y la rama mandibular.' },
  { img: 'img/temporal.jpg', credit: CC2, q: '¿Dónde se inserta el músculo marcado?', o: ['En la apófisis coronoides', 'En el cuello del cóndilo', 'En el ángulo mandibular por dentro', 'En la comisura bucal'], a: 0, e: 'El temporal eleva la mandíbula y ayuda a la retrusión.' },
  { img: 'img/buccinador.jpg', credit: CC2, q: '¿Qué funciones tiene el músculo marcado?', o: ['Soplar y succionar', 'Elevar la mandíbula', 'Abrir la boca', 'Sonreír'], a: 0, e: 'El buccinador está en la mejilla.' }
],
'2.1': [
  { img: 'img/cavidad-oral.svg', q: '¿Qué estructura del esquema sirve de referencia de la línea media para montar los dientes anteriores?', o: ['La papila incisiva', 'La úvula', 'Los pilares', 'Las rugosidades palatinas'], a: 0, e: 'Cubre el agujero incisivo, justo detrás de los incisivos centrales.' },
  { img: 'img/cavidad-oral.svg', q: '¿Qué forman la úvula y los pilares del esquema?', o: ['El istmo de las fauces', 'El paladar duro', 'El vestíbulo', 'El frenillo lingual'], a: 0, e: 'Es la entrada a la orofaringe.' },
  { img: 'img/cavidad-oral.svg', q: '¿Qué parte del paladar es móvil y no tiene hueso?', o: ['El velo del paladar', 'El paladar duro', 'Las rugosidades', 'La papila incisiva'], a: 0, e: 'El paladar blando es fibromucoso y móvil.' }
],
'2.2': [
  { img: 'img/erupcion.svg', q: 'Según la línea de tiempo, ¿cuándo empieza la dentición mixta?', o: ['A los 6 años', 'A los 2 años', 'A los 12 años', 'A los 18 años'], a: 0, e: 'Salen los primeros molares definitivos y se cambian los incisivos.' },
  { img: 'img/erupcion.svg', q: '¿Qué dientes inician la dentición temporal a los 6–7 meses?', o: ['Los incisivos inferiores', 'Los caninos superiores', 'Los primeros molares', 'Los cordales'], a: 0, e: 'Termina hacia los 24 meses con los segundos molares temporales.' },
  { img: 'img/arcos.svg', q: '¿Qué forma de arco es típica del maxilar superior?', o: ['Ovalada', 'Parabólica', 'En U', 'Elíptica'], a: 0, e: 'La parabólica (en V) es frecuente en la mandíbula.' },
  { img: 'img/arcos.svg', q: '¿Cuántos milímetros más ancho es aproximadamente el arco superior?', o: ['≈ 5 mm', '≈ 1 mm', '≈ 15 mm', 'Son iguales'], a: 0, e: 'Los anteriores superiores son más anchos e inclinados a vestibular.' },
  { img: 'img/fdi_21.svg', q: '¿Qué tipo de diente es el marcado?', o: ['Incisivo central superior izquierdo', 'Incisivo lateral superior derecho', 'Canino superior izquierdo', 'Incisivo central inferior'], a: 0, e: 'Es el 21 en nomenclatura FDI.' }
],
'2.3': [
  { img: 'img/temporal-permanente.svg', q: '¿Qué grosor aproximado tiene el esmalte de un diente temporal?', o: ['≈ 1 mm', '≈ 5 mm', '≈ 0,01 mm', 'Igual que el permanente'], a: 0, e: 'Por eso se desgastan más.' },
  { img: 'img/temporal-permanente.svg', q: '¿Qué función tienen los dientes temporales además de masticar?', o: ['Guardar el espacio de los permanentes', 'Producir saliva', 'Proteger la ATM', 'Formar el paladar'], a: 0, e: 'También estimulan el crecimiento de los maxilares.' },
  { img: 'img/diente_partes.svg', q: '¿Qué células forman el tejido número 2?', o: ['Odontoblastos', 'Ameloblastos', 'Cementoblastos', 'Osteoclastos'], a: 0, e: 'El 2 es la dentina, con túbulos dentinarios.' }
],
'2.4': [
  { img: 'img/corona-elementos.svg', q: '¿En qué diente aparece la cresta oblicua?', o: ['Solo en el primer molar superior', 'En todos los premolares', 'En los incisivos', 'En los caninos inferiores'], a: 0, e: 'Une la triangular distovestibular con la cresta distal de la mesiolingual.' },
  { img: 'img/corona-elementos.svg', q: '¿De cuántos lóbulos se forman los primeros molares?', o: ['5', '4', '3', '2'], a: 0, e: 'Incisivos, caninos, premolares y segundos molares se forman de 4.' },
  { img: 'img/rostros.svg', q: '¿Qué perfil tiene un rostro dolicofacial?', o: ['Convexo', 'Cóncavo', 'Recto siempre', 'No tiene perfil'], a: 0, e: 'Rostro alto y estrecho, musculatura débil.' },
  { img: 'img/rostros.svg', q: '¿Cuántos mm de incisivos superiores deben verse en reposo?', o: ['1–2 mm', '5–6 mm', '0 mm', '10 mm'], a: 0, e: 'En la sonrisa, hasta 1 mm de encía.' }
],
'3.1': [
  { img: 'img/ciclo-masticatorio.svg', q: '¿Qué forma dibuja el ciclo masticatorio?', o: ['De lágrima', 'De círculo perfecto', 'De línea recta', 'De ocho'], a: 0, e: 'Fase de apertura y de cierre (aplastamiento y trituración).' },
  { img: 'img/ciclo-masticatorio.svg', q: '¿Cuánta fuerza de mordida hay con dentadura postiza respecto a los dientes naturales?', o: ['Aproximadamente ¼', 'El doble', 'La misma', 'La mitad exacta'], a: 0, e: 'La mayor fuerza natural se aplica en el primer molar.' },
  { img: 'img/glandulas-salivales.svg', q: '¿Dónde desemboca el conducto de Stenon?', o: ['En la mejilla, a la altura del 1.er–2.º molar superior', 'Bajo la lengua', 'En el paladar duro', 'En la úvula'], a: 0, e: 'Es el conducto de la parótida.' },
  { img: 'img/glandulas-salivales.svg', q: '¿Qué glándula vierte la saliva por el conducto de Wharton?', o: ['Submandibular', 'Parótida', 'Lagrimal', 'Palatina'], a: 0, e: 'Sale por las carúnculas, a los lados del frenillo lingual.' },
  { img: 'img/glandulas-salivales.svg', q: '¿Qué pH tiene normalmente la saliva?', o: ['6,5–7', '2–3', '9–10', '12'], a: 0, e: 'Al formarse el bolo oscila entre 5 y 8.' }
],
'3.2': [
  { img: 'img/deglucion-fases.svg', q: '¿Qué fases de la deglución son voluntarias?', o: ['Las dos fases orales (1 y 2)', 'Solo la faríngea', 'Solo la esofágica', 'Todas'], a: 0, e: 'Faríngea y esofágica son reflejas.' },
  { img: 'img/deglucion-fases.svg', q: 'En la fase 3, ¿qué estructura cierra la glotis?', o: ['La epiglotis', 'La úvula', 'La lengua', 'El cricoides'], a: 0, e: 'Además se detiene la respiración para proteger la vía aérea.' },
  { img: 'img/deglucion-fases.svg', q: '¿Cuántas veces tragamos aproximadamente al día?', o: ['≈ 590', '≈ 50', '≈ 5.000', '≈ 10'], a: 0, e: 'Unas 50 de ellas durante el sueño.' }
],
'3.3': [
  { img: 'img/aparato-fonador.svg', q: '¿Qué parte del aparato fonador actúa como vibrador?', o: ['Los pliegues vocales de la laringe', 'Los pulmones', 'La nariz', 'Los dientes'], a: 0, e: 'Sus músculos regulan grosor y tensión para cambiar la frecuencia.' },
  { img: 'img/aparato-fonador.svg', q: '¿Cuál es el resonador principal?', o: ['La boca', 'La tráquea', 'El diafragma', 'El esófago'], a: 0, e: 'Cambia de forma moviendo lengua, labios, velo y mandíbula.' },
  { img: 'img/aparato-fonador.svg', q: '¿Cuál es el músculo respiratorio más potente?', o: ['El diafragma', 'El masetero', 'El buccinador', 'El temporal'], a: 0, e: 'Con los intercostales expande los pulmones.' }
],
'4.1': [
  { img: 'img/reabsorcion.svg', q: '¿Cómo es la reabsorción del maxilar superior en el edéntulo?', o: ['Centrípeta: la arcada se hace más pequeña', 'Centrífuga: la arcada se ensancha', 'No se reabsorbe', 'Solo en altura'], a: 0, e: 'En la mandíbula es centrífuga.' },
  { img: 'img/reabsorcion.svg', q: '¿Cuánta anchura se pierde el primer año tras la extracción?', o: ['≈ 25 %', '≈ 80 %', '≈ 5 %', 'Nada'], a: 0, e: 'Y unos 4 mm de altura; en la mandíbula posterior, hasta un 80 %.' },
  { img: 'img/kennedy_2.svg', q: 'Si además de esta brecha hubiera otra anterior, ¿qué sería esa segunda brecha?', o: ['Una subdivisión (modificación)', 'Otra clase distinta', 'Una clase IV', 'No cuenta'], a: 0, e: 'La brecha más posterior define la clase; el resto son subdivisiones.' },
  { img: 'img/kennedy_4.svg', q: '¿Por qué la clase IV no tiene subdivisiones?', o: ['Porque es una única brecha anterior que cruza la línea media', 'Porque no tiene dientes', 'Porque es bilateral', 'Porque es posterior'], a: 0, e: 'Si hubiera otra brecha más posterior, esa definiría la clase.' }
],
'4.2': [
  { img: 'img/restauraciones.svg', q: '¿Qué restauración reconstruye la cara oclusal afectando una o dos cúspides?', o: ['Onlay', 'Inlay', 'Overlay', 'Carilla'], a: 0, e: 'El inlay no afecta cúspides; el overlay cubre toda la oclusal.' },
  { img: 'img/restauraciones.svg', q: '¿Qué cubre una carilla?', o: ['La cara vestibular y el borde incisal', 'Todo el diente tallado', 'Solo la raíz', 'La cara oclusal completa'], a: 0, e: 'Llega hasta el tercio incisal de la cara palatina o lingual.' },
  { img: 'img/implante.svg', q: '¿Cómo se llama el orificio de la corona atornillada por donde entra el tornillo?', o: ['Chimenea', 'Póntico', 'Atache', 'Muñón'], a: 0, e: 'En la cementada, la corona se cementa a un pilar atornillado.' },
  { img: 'img/implante.svg', q: '¿Cuántos implantes necesita una prótesis completa híbrida?', o: ['6', '2', '4', '10'], a: 0, e: 'La ceramometálica lleva 6 abajo y 8 arriba.' }
],
'4.3': [
  { img: 'img/ortodoncia-aparatos.svg', q: '¿Qué tipo de aparato ejerce fuerzas continuas y mueve más rápido?', o: ['El fijo', 'El removible', 'La férula oclusal', 'El protector bucal'], a: 0, e: 'El removible aplica fuerzas intermitentes.' },
  { img: 'img/ortodoncia-aparatos.svg', q: '¿Cada cuánto se cambian los alineadores invisibles?', o: ['Cada ≈ 2 semanas', 'Cada día', 'Cada 6 meses', 'Nunca'], a: 0, e: 'Usan ataches de composite donde enganchan.' },
  { img: 'img/ortodoncia-aparatos.svg', q: '¿Quién introdujo la férula oclusal para el bruxismo y cuándo?', o: ['Karolyi, en 1901', 'Kennedy, en 1925', 'Palmer, en 1870', 'Invisalign, en 1999'], a: 0, e: 'Se fabrica en acrílico duro termopolimerizable.' }
]
};
