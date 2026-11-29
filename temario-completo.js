/* ===== TEMARIO: contenidos del módulo «Diseño de prótesis dental» (1.er trimestre), escritos cortos y sin relleno,
   con redacción propia, esquemas propios, imágenes libres y vídeos. No es una copia del material original. ===== */
const fig = (src, cap) => `<figure class="fig"><img src="img/${src}" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption></figure>`;
const figs = (...f) => `<div class="figs">${f.join('')}</div>`;
const flow = (...s) => `<ol class="flow">${s.map(x => `<li>${x}</li>`).join('')}</ol>`;
const CCF = '<p class="credit">Imágenes 3D: Anatomography (BodyParts3D), Wikimedia Commons, CC BY-SA 2.1 JP.</p>';

const FULL = {

'1.1': `
<h4>Planos y orientación</h4>
${figs(fig('plano_sagital.svg', 'Sagital (medial): derecha / izquierda'), fig('plano_transversal.svg', 'Transversal (horizontal): superior / inferior'), fig('plano_frontal.svg', 'Frontal: anterior / posterior'))}
<p><b>Frontal</b> = delante · <b>dorsal</b> = detrás · <b>craneal</b> = arriba · <b>caudal</b> = abajo.</p>

<h4>Por qué anatomía</h4>
<p><b>Prótesis dental</b>: sustituye dientes ausentes para mantener la salud y las arcadas y mejorar estética y autoestima. El protésico debe saber cómo funciona y cómo afecta a la salud oral y general.</p>
<p><b>Aparato estomatognático</b> = huesos + ATM + músculos + paquete vasculonervioso + glándulas salivales + dientes. Trabajan a la vez para <b>masticar, deglutir, hablar, respirar y gesticular</b>.</p>

<h4>Macizo craneofacial</h4>
<p><b>29 huesos</b> (con el hioides), unidos por <b>suturas</b> (sinartrosis) → funcionan como una sola pieza. <b>Articulación</b> = contacto entre dos huesos.</p>
<table>
  <thead><tr><th>Tipo</th><th>Movimiento</th><th>Unión</th><th>Ejemplo</th></tr></thead>
  <tbody>
    <tr><td>Sinartrosis</td><td>Ninguno</td><td>Fibrosa</td><td>Suturas del cráneo (planas, dentadas, escamosas)</td></tr>
    <tr><td>Anfiartrosis</td><td>Poco</td><td>Cartilaginosa</td><td>—</td></tr>
    <tr><td>Diartrosis</td><td>Amplio</td><td>Sinovial</td><td>ATM</td></tr>
  </tbody>
</table>
<table>
  <thead><tr><th>Región</th><th>Qué hace</th><th>Huesos</th></tr></thead>
  <tbody>
    <tr><td><b>Neurocráneo</b> (posterosuperior)</td><td>Protege el encéfalo. Bóveda craneal (arriba) y base del cráneo (abajo). La parte más voluminosa.</td><td><b>8</b>: pares <b>parietales y temporales</b>; impares <b>frontal, etmoides, esfenoides, occipital</b></td></tr>
    <tr><td><b>Esplacnocráneo</b> o macizo facial (anteroinferior)</td><td>Armazón de los sentidos, músculos de la mímica y masticación, y ligamentos.</td><td><b>14</b>: 6 pares (<b>maxilares, palatinos, lagrimales, malares, nasales, cornetes inferiores</b>) + 2 impares (<b>mandíbula, vómer</b>)</td></tr>
    <tr><td><b>Hioides</b></td><td>Impar, en <b>U</b>, bajo la mandíbula. <b>No se articula</b>: lo sujetan músculos. Sostiene el suelo de la boca; ayuda a tragar y respirar.</td><td>—</td></tr>
  </tbody>
</table>

<h4>Suturas</h4>
<table>
  <tbody>
    <tr><td>Anterior</td><td>Frontonasal, frontocigomática, cigomaticomaxilar.</td></tr>
    <tr><td>Posterior</td><td><b>Lambdoidea</b>: occipital–parietales.</td></tr>
    <tr><td>Superior</td><td><b>Coronal</b>: frontal–parietales. <b>Sagital</b>: entre parietales. <b>Bregma</b>: cruce de coronal y sagital.</td></tr>
    <tr><td>Lateral</td><td>Escamosa (parietal–escama del temporal), esfenofrontal, esfenoparietal, occipitomastoidea, temporocigomática.</td></tr>
    <tr><td>Inferior</td><td><b>Palatina media</b> (maxilares), <b>palatina transversa</b> (maxilar–palatino), petrooccipital.</td></tr>
  </tbody>
</table>

<h4>Huesos del neurocráneo</h4>
<table>
  <tbody>
    <tr><td><b>Frontal</b> (impar)</td><td>La frente. Con parietales, etmoides, esfenoides, maxilar, cigomático, lagrimal y nasales.</td></tr>
    <tr><td><b>Parietal</b> (par)</td><td>Laterales y techo; se unen por la sutura sagital. <b>Líneas temporales</b> (se fija el músculo temporal) y protuberancias. Con frontal, el otro parietal, temporal, occipital y esfenoides.</td></tr>
    <tr><td><b>Temporal</b> (par)</td><td>A los lados. <b>Escama, mastoides, apófisis cigomática, cavidad glenoidea (ATM), conducto auditivo externo, apófisis estiloides</b>. Con parietal, occipital, esfenoides, cigomático y mandíbula.</td></tr>
    <tr><td><b>Occipital</b> (impar)</td><td>Atrás y abajo. <b>Foramen magno</b>: une SNC y conducto raquídeo.</td></tr>
    <tr><td><b>Etmoides</b> (impar)</td><td>Bajo el frontal, delante del esfenoides. <b>Lámina perpendicular</b> (sigue el tabique nasal) y <b>lámina cribosa</b> (fibras olfativas). Pieza de ensamblaje: con frontal, maxilar, palatino, lagrimal, esfenoides, vómer y cornete inferior.</td></tr>
    <tr><td><b>Esfenoides</b> (impar)</td><td>Base del cráneo, forma de <b>mariposa</b>. <b>Silla turca</b> (hipófisis). Cuerpo + 2 alas mayores + 2 menores + 2 apófisis. En el ala mayor, el <b>agujero oval</b>: sale el <b>nervio maxilar inferior (V par)</b>, sensibilidad de la parte baja de la cara y la boca.</td></tr>
  </tbody>
</table>

<h4>Huesos del esplacnocráneo</h4>
<table>
  <tbody>
    <tr><td><b>Nasales</b> (pares)</td><td>Puente de la nariz: arriba frontal, abajo cartílago, lados maxilar.</td></tr>
    <tr><td><b>Lagrimales</b> o unguis (pares)</td><td>Láminas cuadradas en la pared interna de la órbita, detrás de la rama ascendente del maxilar. Con frontal, cornete inferior, etmoides y maxilar.</td></tr>
    <tr><td><b>Malar o cigomático</b> (par)</td><td>Bajo el frontal, delante del temporal y del ala del esfenoides. Con temporal, maxilar y frontal.</td></tr>
    <tr><td><b>Maxilar superior</b> (par)</td><td>Unidos por la <b>sutura palatina media</b>. Paladar, parte baja del pómulo, suelo de la órbita y paredes de la cavidad nasal. Alvéolos de los dientes superiores (tabiques interalveolares) y <b>seno maxilar</b>. Zonas: cuerpo, <b>foramen infraorbitario</b>, <b>espina nasal anterior</b>, proceso alveolar, <b>eminencia canina</b>, apófisis cigomática. Sus <b>apófisis palatinas</b> + palatinos (sutura palatina transversa) = <b>paladar duro</b>. En la línea media, <b>conducto incisivo</b>; atrás, <b>tuberosidad</b> (detrás del 3.er molar). Con frontal, etmoides, el otro maxilar, cigomático, lagrimal, nasal, vómer y cornete inferior.</td></tr>
    <tr><td><b>Palatino</b> (par)</td><td>Detrás del maxilar: parte trasera del suelo nasal y del paladar duro. Agujeros palatinos mayores y menores, espina nasal posterior, apófisis pterigoideas.</td></tr>
    <tr><td><b>Vómer</b> (impar)</td><td>Tabique y suelo nasal. Con esfenoides, maxilar, etmoides y palatino.</td></tr>
    <tr><td><b>Cornetes</b></td><td>Láminas curvas en las paredes laterales de las fosas nasales; normalmente 3.</td></tr>
    <tr><td><b>Mandíbula</b> (impar)</td><td>El <b>único hueso móvil</b>: cuerpo + 2 ramas.
      <br><b>Cuerpo</b>: sínfisis mentoniana, agujeros mentonianos, hueso alveolar, líneas oblicuas externas.
      <br><b>Cara interna</b>: apófisis geni (sup. e inf.), fosa digástrica; la <b>línea milohioidea</b> separa fosa sublingual (arriba) y submaxilar (abajo).
      <br><b>Ramas</b>: <b>apófisis coronoides</b> (delante) y <b>cóndilo</b> (detrás), separados por la escotadura sigmoidea; cara externa rugosa (músculos). Por dentro, entrada del <b>conducto dentario inferior</b> con la <b>espina de Spix</b> y el canal milohioideo; en el borde anterior, el <b>trígono retromolar</b>.</td></tr>
  </tbody>
</table>
${figs(fig('maxilar.jpg', 'Maxilar superior'), fig('cigomatico.jpg', 'Cigomático (malar)'), fig('esfenoides.jpg', 'Esfenoides'))}
${CCF}
`,

'1.2': `
<h4>La ATM</h4>
<div class="split">
  <div>
  <ul>
    <li>Mandíbula + temporal. Interviene en masticar, hablar, tragar, respirar y en el gusto.</li>
    <li><b>Diartrosis bicondílea</b>, sinovial. <b>Dos ATM</b> simétricas que funcionan <b>a la vez</b>.</li>
    <li>Partes: <b>cóndilo, fosa glenoidea, disco, cápsula y ligamentos</b>.</li>
  </ul>
  </div>
  ${fig('atm_partes.svg', '1 fosa glenoidea · 2 eminencia · 3 disco · 4 cóndilo')}
</div>
<table>
  <tbody>
    <tr><td><b>Cóndilo</b></td><td>Arriba y atrás de la rama; ovalado, hacia atrás y adentro; unido por el <b>cuello</b>. Delante, la fosita pterigoidea.</td></tr>
    <tr><td><b>Temporal</b></td><td>Delante del conducto auditivo y bajo la apófisis cigomática: <b>cavidad glenoidea</b> (cóncava, detrás) + <b>eminencia o tubérculo</b> (convexa, delante). Cubiertas de <b>fibrocartílago</b>.</td></tr>
    <tr><td><b>Disco</b> (menisco)</td><td>Fibrocartílago en forma de <b>lente bicóncava</b> (fino en el centro). <b>Amortigua</b>. Divide en espacio <b>supradiscal → traslación</b> e <b>infradiscal → rotación</b>. Sujeto a los polos del cóndilo y a la cápsula. Detrás, la <b>zona bilaminar</b> (retrodiscal): muy vascularizada e inervada por el <b>nervio auriculotemporal (V)</b> → muy sensible, se inflama fácil.</td></tr>
    <tr><td><b>Cápsula</b></td><td>Lámina fibrosa e inervada que une temporal, mandíbula y disco. Por dentro, <b>membrana sinovial → líquido sinovial</b> (viscoso, reduce el roce).</td></tr>
    <tr><td><b>Ligamentos laterales</b></td><td>Limitan los movimientos.</td></tr>
  </tbody>
</table>

<h4>Movimientos</h4>
${fig('movimientos-atm.svg', 'Movimientos mandibulares y sus medidas')}
<table>
  <tbody>
    <tr><td>Rotación (bisagra)</td><td>Abre sin que el cóndilo salga de la cavidad</td><td>≈ 25 mm</td></tr>
    <tr><td>Traslación</td><td>El cóndilo sale: apertura amplia</td><td>Máx. ≈ 40–50 mm</td></tr>
    <tr><td>Cierre</td><td>Eleva la mandíbula</td><td>—</td></tr>
    <tr><td>Lateralidad</td><td>A derecha o izquierda</td><td>Mín. 8 mm</td></tr>
    <tr><td>Protrusión / retrusión</td><td>Avanza / retrocede respecto al maxilar</td><td>Protrusión hasta 1,5 mm</td></tr>
  </tbody>
</table>
<p class="callout"><b>Apertura real</b> = apertura medida + <b>sobremordida</b>.</p>
`,

'1.3': `
<p>Músculos pequeños, en dos grupos: los que mueven la mandíbula y los de la mímica.</p>
<h4>Masticadores</h4>
${figs(fig('masetero.jpg', 'Masetero'), fig('temporal.jpg', 'Temporal'))}
${CCF}
<table>
  <thead><tr><th>Músculo</th><th>Origen → inserción</th><th>Función</th></tr></thead>
  <tbody>
    <tr><td><b>Masetero</b> (el más potente)</td><td>Arco cigomático → superficial: cara externa del <b>ángulo</b>; profundo: cara externa de la <b>rama</b></td><td><b>Eleva</b></td></tr>
    <tr><td><b>Temporal</b> (abanico en la fosa temporal, con aponeurosis)</td><td>Línea temporal inferior → <b>apófisis coronoides</b></td><td><b>Eleva</b>; en horizontal, <b>retrusión</b></td></tr>
    <tr><td><b>Pterigoideo interno</b> o medial (profundo)</td><td>Mayor: lámina pterigoidea lateral, fosa pterigoidea, apófisis piramidal del palatino; menor: tuberosidad del maxilar → cara interna del <b>ángulo</b></td><td>Eleva, lateraliza y protruye</td></tr>
    <tr><td><b>Pterigoideo externo</b> o lateral (profundo, 2 fascículos)</td><td>Superior: ala mayor del esfenoides; inferior: ala lateral de la pterigoides y tuberosidad → <b>cuello del cóndilo</b>, cápsula y disco</td><td>Protrusión y lateralidad</td></tr>
  </tbody>
</table>
<ul>
  <li><b>Un</b> pterigoideo externo (p. ej. el derecho) → mandíbula hacia delante, abajo y al <b>lado contrario</b>; el disco va hacia delante.</li>
  <li><b>Los dos</b> fascículos inferiores → avanza y baja un poco (protrusión + depresión).</li>
</ul>

<h4>Músculos hioideos</h4>
<p>Coordinan la función mandibular. <b>Suprahioideos</b> (suelo de la boca): digástrico, milohioideo, geniohioideo, estilohioideo. <b>Infrahioideos</b>: omohioideo, esternohioideo, esternotiroideo, tirohioideo.</p>
<table>
  <tbody>
    <tr><td><b>Digástrico</b></td><td>Vientre posterior (ranura digástrica de la mastoides) + anterior (fosita digástrica de la mandíbula), tendón al hioides</td><td>Abre la boca, ayuda a tragar; con boca cerrada sube hioides y laringe</td></tr>
    <tr><td><b>Milohioideo</b></td><td>Líneas milohioideas → rafe medio e hioides. Parte principal del suelo de la boca</td><td>Eleva hioides y suelo; ayuda a tragar</td></tr>
    <tr><td><b>Geniohioideo</b></td><td>El más profundo: apófisis geni inferiores → hioides</td><td>Eleva y baja la mandíbula; adelanta el hioides</td></tr>
    <tr><td><b>Estilohioideo</b></td><td>Apófisis estiloides → hioides</td><td>Hioides atrás y arriba</td></tr>
    <tr><td><b>Omohioideo</b></td><td>Omóplato e hioides, tendón intermedio</td><td>Fija y baja el hioides</td></tr>
    <tr><td><b>Esternohioideo</b></td><td>Hioides → esternón</td><td>Baja el hioides al tragar</td></tr>
    <tr><td><b>Tirohioideo</b></td><td>Cartílago tiroides → hioides</td><td>Con hioides fijo, eleva la laringe</td></tr>
  </tbody>
</table>

<h4>Mímica</h4>
${figs(fig('buccinador.jpg', 'Buccinador'))}
<table>
  <tbody>
    <tr><td><b>Orbicular de los labios</b> (impar)</td><td>Rodea los labios; comisuras, eminencias caninas, mucosa</td><td>Cierra la boca, adelanta labios, silbar, soplar, succionar</td></tr>
    <tr><td><b>Cigomático mayor</b></td><td>Cigomático → comisura</td><td>Eleva la comisura</td></tr>
    <tr><td><b>Buccinador</b></td><td>Mejilla: zona molar de ambos maxilares, trígono retromolar, rafe pterigopalatino → comisura y mentón</td><td>Soplar y succionar</td></tr>
    <tr><td><b>Risorio de Santorini</b></td><td>Aponeurosis del masetero → comisura</td><td>Sonrisa</td></tr>
    <tr><td><b>Triangular de los labios</b></td><td>Línea oblicua externa → comisura</td><td>Baja la comisura (tristeza)</td></tr>
    <tr><td><b>Canino</b></td><td>Fosa canina → comisura</td><td>Surco nasolabial; enseña el canino</td></tr>
  </tbody>
</table>

<h4>Lengua</h4>
<p>Órgano móvil (boca y orofaringe): haces musculares + mucosa con papilas gustativas. <b>Extrínsecos</b> (salen de la lengua): geniogloso, hiogloso, estilogloso, palatogloso. <b>Intrínsecos</b>: longitudinal superior e inferior, vertical, transverso.</p>
`,

'2.1': `
<p><b>Cavidad oral</b>: entrada del aparato digestivo, de la cara interna de los labios al <b>istmo de las fauces</b>. Funciones: masticación, deglución, fonación y respiración.</p>
${fig('cavidad-oral.svg', 'Cavidad oral vista de frente (esquema)')}
<table>
  <tbody>
    <tr><td><b>Labios</b></td><td>Pliegues musculomembranosos (sup. e inf.) con inserción de músculos de la mímica. Siempre: <b>bermellón, arco de Cupido, comisuras, surco del filtrum</b>.</td></tr>
    <tr><td><b>Mejillas</b></td><td>Paredes laterales con <b>mucosa yugal</b> (epitelio escamoso estratificado) y glándulas salivales menores. A la altura del <b>1.er–2.º molar superior</b> sale el <b>conducto de Stenon</b> (parótida). <b>Línea alba</b>: línea blanca a la altura del plano oclusal, normal; más marcada con tensión psíquica (hiperqueratosis, mordiscos).</td></tr>
    <tr><td><b>Paladar duro</b></td><td>Techo cóncavo con mucosa masticatoria y glándulas palatinas. <b>2/3 anteriores</b>: apófisis palatinas (unión = <b>rafe palatino</b>); <b>1/3 posterior</b>: hueso palatino.
      <br>• <b>Papila incisiva</b>: cubre el agujero incisivo tras los centrales → <b>referencia de la línea media</b> para montar los anteriores.
      <br>• <b>Rugosidades palatinas</b>: crestas en el tercio anterior.
      <br>• <b>Línea de vibración</b>: flexión entre paladar duro y blando, entre las muescas pterigomaxilares, cerca de las fóveas.
      <br>• <b>Fóveas palatinas</b>: dos hoyitos junto a la línea media (glándulas menores).</td></tr>
    <tr><td><b>Paladar blando</b> (velo)</td><td>Fibromucoso, <b>móvil</b>, sin hueso. Digestión, fonación y presión del oído medio. <b>Úvula</b> en el centro, <b>pilares amigdalinos</b> a los lados → forman el <b>istmo de las fauces</b>.</td></tr>
    <tr><td><b>Lengua</b></td><td>Dorso con papilas gustativas (5 sabores). <b>4 papilas</b>: filiformes, fungiformes, foliadas, caliciformes. Debajo: <b>frenillo lingual</b>, <b>carúnculas</b> (salida del <b>conducto de Wharton</b>), orificios sublinguales, <b>venas raninas</b> (varices), glándulas sublingual y submandibular.</td></tr>
    <tr><td><b>Dientes y vestíbulo</b></td><td>Los dientes (arcos sup. e inf.) se alojan en el <b>alvéolo</b>. <b>Vestíbulo</b>: espacio entre labios/mejillas y dientes, con los <b>frenillos labiales</b> (centrales y laterales).</td></tr>
  </tbody>
</table>
<p class="callout">Borde posterior de la dentadura superior (si el dentista no dice otra cosa): <b>muescas pterigomaxilares + fóveas palatinas</b>.</p>
`,

'2.2': `
<h4>Arcadas y denticiones</h4>
<ul>
  <li>2 arcadas; media arcada = <b>hemiarcada o cuadrante</b> → <b>4</b>.</li>
  <li>Somos <b>difiodontos</b>: <b>temporal</b> (decidua) <b>20</b> dientes (incisivos, caninos, molares) y <b>definitiva 32</b> (+ premolares). En el <b>recambio</b> los temporales se exfolian.</li>
</ul>
${fig('erupcion.svg', 'Cronología de la erupción')}
<table>
  <tbody>
    <tr><td>6–7 meses</td><td>Empieza la temporal: incisivos inferiores</td></tr>
    <tr><td>24 meses</td><td>Acaba: segundos molares temporales</td></tr>
    <tr><td>6 años</td><td><b>Dentición mixta</b>: salen los 1.os molares definitivos y se cambian incisivos centrales y laterales</td></tr>
    <tr><td>7–9 años</td><td>Sin recambio</td></tr>
    <tr><td>9–12 años</td><td>Se cambian caninos y molares temporales; a los 12, caninos y 2.os molares</td></tr>
    <tr><td>18+ años</td><td>Terceros molares (cordales)</td></tr>
  </tbody>
</table>

<h4>Caras y tercios</h4>
<div class="split">
  <div>
  <ul>
    <li><b>Vestibular</b>: hacia labios o mejillas.</li>
    <li><b>Lingual / palatina</b>: hacia dentro.</li>
    <li><b>Mesial</b>: lateral más cercana a la línea media.</li>
    <li><b>Distal</b>: la más alejada. Mesial + distal = <b>interproximales</b>.</li>
    <li><b>Oclusal / incisal</b>: corta o tritura.</li>
  </ul>
  <p><b>Tercios</b>: vestibular de lado a lado → mesial, medio, distal · de arriba abajo → oclusal/incisal, medio, cervical · desde proximal → vestibular, medio, lingual.</p>
  </div>
  ${fig('caras_diente.svg', 'A mesial · B distal · C vestibular · D lingual')}
</div>

<h4>Nomenclaturas</h4>
<table>
  <thead><tr><th>Sistema</th><th>Cómo</th><th>Permanentes</th><th>Temporales</th></tr></thead>
  <tbody>
    <tr><td><b>FDI</b></td><td>2 dígitos: cuadrante + posición desde el central</td><td>Cuadrantes 1–4; dientes 1–8</td><td>Cuadrantes 5–8; dientes 1–5</td></tr>
    <tr><td><b>ADA</b></td><td>Seguidos, en sentido horario, del 3.er molar sup. dcho. al inf. dcho.</td><td>1–32</td><td>Letras A (2.º molar sup. dcho.) a T</td></tr>
    <tr><td><b>Palmer</b></td><td>Símbolo de ángulo (cuadrante) + carácter</td><td>1 (central) a 8</td><td>A (central) a E</td></tr>
  </tbody>
</table>
${figs(fig('fdi_16.svg', '16: 1.er molar sup. derecho'), fig('fdi_37.svg', '37: 2.º molar inf. izquierdo'), fig('fdi_55.svg', '55: 2.º molar temporal sup. dcho.'), fig('fdi_73.svg', '73: canino temporal inf. izq.'))}

<h4>Arcos dentales</h4>
<p><b>3 segmentos</b>: anterior (canino a canino) y 2 posteriores (1.er premolar a 3.er molar).</p>
${fig('arcos.svg', 'Formas de arco')}
<ul class="tight">
  <li><b>Ovalada</b>: posteriores convergentes; típica del <b>maxilar</b>.</li>
  <li><b>Parabólica</b>: en V, posteriores divergentes; frecuente en la <b>mandíbula</b>.</li>
  <li><b>Elíptica</b> (rara): como la oval con curva anterior exagerada.</li>
  <li><b>En U</b> (rara): anterior casi recta, posteriores paralelos.</li>
</ul>
<p>El arco superior es <b>≈ 5 mm más ancho</b> (anteriores más anchos e inclinados a vestibular). Longitud del arco = suma de anchuras de los dientes.</p>
`,

'2.3': `
<h4>Partes y tejidos</h4>
<div class="split">
  <div>
  <p>Los órganos más resistentes del cuerpo. <b>Corona</b> (visible) · <b>raíz</b> (en el alvéolo) · <b>ápice</b> (punta de la raíz) · <b>cuello</b> (transición, bajo la encía).</p>
  <table>
    <tbody>
      <tr><td><b>Esmalte</b></td><td>Solo corona. <b>Ameloblastos</b>. El más <b>duro</b> del cuerpo: hidroxiapatita en <b>prismas</b> → superficie con cráteres.</td></tr>
      <tr><td><b>Dentina</b></td><td>Corona y raíz. <b>Odontoblastos</b>. Menos dura, la más <b>voluminosa</b>; <b>túbulos dentinarios</b>. Se forma toda la vida.</td></tr>
      <tr><td><b>Pulpa</b></td><td>Cámara pulpar + conducto radicular. Único tejido <b>blando</b>: vasos y nervios.</td></tr>
      <tr><td><b>Cemento</b></td><td>Solo raíz. <b>Cementoblastos</b>. Se forma toda la vida. Celular, acelular, intermedio.</td></tr>
    </tbody>
  </table>
  </div>
  ${fig('diente_partes.svg', '1 esmalte · 2 dentina · 3 pulpa · 4 cemento · 5 ligamento · 6 hueso alveolar · 7 encía')}
</div>
<p><b>Dentina</b>: <b>primaria</b> (antes de erupcionar) · <b>secundaria</b> (defensa) · <b>terciaria</b> (reparación ante irritación intensa) · <b>esclerótica</b> (en la pared de los túbulos, con la edad).</p>

<h4>Periodonto</h4>
<p>Tejidos que <b>protegen y anclan</b> el diente. <b>Protección</b>: encía. <b>Anclaje</b>: ligamento, cemento y hueso alveolar (el cemento es dentario y periodontal).</p>
<table>
  <tbody>
    <tr><td><b>Encía</b></td><td>Fibromucosa resistente alrededor del cuello y sobre el paladar; sana es <b>rosa</b>. <b>Libre, adherida, interdental</b>.</td></tr>
    <tr><td><b>Ligamento</b></td><td>Fibras cemento–alvéolo (fibroblastos, cementoblastos, odontoblastos…). <b>Anclar, amortiguar, nutrir y regenerar, percibir dolor y presión</b>.</td></tr>
    <tr><td><b>Hueso alveolar</b></td><td>Copia la raíz; entre raíces, <b>tabique óseo</b>. <b>Solo existe si hay dientes</b>. Cortical fuera, esponjoso dentro. Reparte fuerzas y ancla.</td></tr>
  </tbody>
</table>

<h4>Dientes temporales</h4>
${fig('temporal-permanente.svg', 'Temporal frente a permanente')}
<p>Mastican, <b>guardan el espacio</b> de los permanentes, estimulan el crecimiento de los maxilares y establecen las relaciones intermaxilares y neuromusculares.</p>
<ul class="tight">
  <li>Coronas más pequeñas; <b>más anchas que altas</b>.</li>
  <li>Esmalte <b>≈ 1 mm</b>, menos compacto → se desgastan más.</li>
  <li>Molares con caras convergentes a oclusal → cara oclusal pequeña.</li>
  <li>Contactan en <b>zonas amplias</b>, no puntos (diastemas frecuentes en anteriores).</li>
  <li>Límite del esmalte marcado, color <b>blanquecino</b>; cámaras pulpares grandes con cuernos bajo las cúspides.</li>
  <li>Raíces largas y finas: en anteriores, el tercio apical se desvía a vestibular y distal (germen del permanente por lingual y mesial); en molares, muy divergentes (germen entre ellas).</li>
</ul>
`,

'2.4': `
<h4>Clasificación de los dientes</h4>
<p>Por raíces: <b>uni-</b> (1), <b>bi-</b> (2) y <b>multirradiculares</b> (3+). Por función: <b>incisivos, caninos, premolares, molares</b>.</p>

<h4>Elementos de la corona</h4>
${fig('corona-elementos.svg', 'Elementos de la cara oclusal de un molar')}
<table>
  <tbody>
    <tr><td><b>Lóbulos</b></td><td>Grandes divisiones separadas por surcos de desarrollo: <b>4</b> (incisivos, caninos, premolares, 2.os molares) o <b>5</b> (1.os molares).</td></tr>
    <tr><td><b>Mamelones</b></td><td>Bultos de esmalte en el borde incisal de anteriores jóvenes; se desgastan.</td></tr>
    <tr><td><b>Cúspides</b></td><td>Pirámides cuadrangulares en oclusal de premolares y molares.</td></tr>
    <tr><td><b>Tubérculos</b></td><td>Prominencias pequeñas en cualquier zona.</td></tr>
    <tr><td><b>Surcos</b></td><td>Depresiones entre elevaciones (cada cúspide mineraliza por separado). Principales y secundarios.</td></tr>
    <tr><td><b>Fosas</b></td><td>Excavaciones más hondas. <b>Lingual</b> (incisivos; a los lados de la cresta lingual del canino) · <b>triangular</b> (junto a las crestas marginales de posteriores, mesial y distal) · <b>central</b> (molares y 2.º premolar inferior de 2 cúspides linguales).</td></tr>
    <tr><td><b>Crestas</b></td><td>Elevaciones donde hay mucha fuerza. <b>Marginal</b> · <b>lingual</b> (caninos, del cíngulo a la punta) · <b>cuspídeas</b> (4 por cúspide) · <b>triangular</b> (de la cúspide al centro) · <b>transversal</b> (triangular vestibular + lingual) · <b>oblicua</b> (solo <b>1.er molar superior</b>: distovestibular con mesiolingual).</td></tr>
    <tr><td><b>Fisura</b></td><td>Surco cuyas paredes no se unen.</td></tr>
    <tr><td><b>Canal radicular</b></td><td>Depresión en las caras proximales de la raíz.</td></tr>
    <tr><td><b>Foramen apical</b></td><td>Orificio apical; si hay varios, el mayor es foramen y el resto foráminas.</td></tr>
    <tr><td><b>Cuello anatómico</b></td><td>Línea amelocementaria.</td></tr>
  </tbody>
</table>

<h4>Estética facial</h4>
${fig('rostros.svg', 'Tipos de rostro')}
<table>
  <tbody>
    <tr><td><b>Mesofacial</b></td><td>Proporciones equilibradas</td><td>Musculatura normal</td></tr>
    <tr><td><b>Braquifacial</b></td><td>Baja y ancha</td><td>Potente · perfil recto o cóncavo</td></tr>
    <tr><td><b>Dolicofacial</b></td><td>Alta y estrecha</td><td>Débil · perfil convexo</td></tr>
  </tbody>
</table>
<ul>
  <li>Pequeñas <b>asimetrías</b> son normales.</li>
  <li>Exposición de incisivos: depende de largo y grosor del labio, tamaño dental, torque, intrusión/extrusión y posición vertical del maxilar.</li>
  <li><b>Reposo</b>: se ven <b>1–2 mm</b> de incisivos superiores. <b>Sonrisa</b> estética: coronas completas de los centrales y <b>hasta 1 mm de encía</b>.</li>
  <li>El largo de las coronas anteriores es clave; premolares y molares también influyen.</li>
</ul>
`,

'3.1': `
<p><b>Aparato estomatognático</b>: órganos distintos que trabajan en <b>sinergia</b> para <b>masticación, deglución, respiración, fonación y postura</b> (mandíbula, lengua, hioides).</p>

<h4>Masticación</h4>
<p>Fragmentar el alimento y mezclarlo con saliva. Intervienen ATM, músculos, ligamentos, saliva, dientes y periodonto.</p>
<ul>
  <li><b>Biomecánica</b>: adaptar tamaño y consistencia → <b>incisión</b> (bordes incisales), <b>desgarro</b> (caninos), <b>trituración</b> (premolares y molares).</li>
  <li><b>Bioquímica</b>: formar el <b>bolo</b> con saliva e iniciar la digestión enzimática.</li>
</ul>
<div class="split">
  <div>
  <ul>
    <li>El ciclo dibuja una <b>lágrima</b>: <b>apertura</b> y <b>cierre</b> (aplastamiento + trituración).</li>
    <li>Pocos contactos al principio; justo antes de tragar, contacto en cada ciclo.</li>
    <li>Contactos <b>deslizantes</b> (vertientes que resbalan; todos tenemos algunos) y <b>simples</b> (máxima intercuspidación).</li>
    <li>Cúspides altas → masticación <b>vertical</b>; dientes planos → más <b>amplia</b>; contactos posteriores en lateralidad → <b>irregular</b>.</li>
  </ul>
  </div>
  ${fig('ciclo-masticatorio.svg', 'Ciclo masticatorio (vista frontal)')}
</div>
<h5>Fuerza de mordida</h5>
<ul class="tight">
  <li>Mayor en <b>hombres</b>; en un molar, varias veces más que en un incisivo.</li>
  <li>Aumenta hasta la adolescencia y con dietas duras. Menor con maxilares muy divergentes.</li>
  <li>Máxima en el <b>1.er molar</b>; lo duro se mastica entre <b>1.er molar y 2.º premolar</b>.</li>
  <li>Con <b>dentadura postiza</b>: ≈ <b>¼</b> de la fuerza natural.</li>
</ul>

<h4>Saliva</h4>
${fig('glandulas-salivales.svg', 'Glándulas salivales mayores y sus conductos')}
<p>Lubrica, ayuda a hablar, saborear y tragar, cicatriza, es antibacteriana, neutraliza ácidos, sirve para diagnóstico e inicia la digestión.</p>
<dl class="kv">
  <dt>pH</dt><dd><b>6,5–7</b>; con el bolo, 5–8.</dd>
  <dt>Composición</dt><dd><b>99 % agua</b> + 1 %: electrolitos (Na, K, Ca, Mg, Cl, F, bicarbonato, fosfato) y orgánicos (lisozima, amilasa, peroxidasa, mucinas, proteasas, inmunoglobulinas).</dd>
  <dt>Control</dt><dd>SN <b>autónomo</b>. Reflejos <b>incondicionados</b> (fase bucal: el alimento estimula quimiorreceptores) y <b>condicionados</b> (fase cefálica: olor, vista, sonido, recuerdo).</dd>
</dl>
<table>
  <thead><tr><th></th><th>Hiposalivación</th><th>Sialorrea (hipersalivación, ptialismo)</th></tr></thead>
  <tbody>
    <tr><td>Signos</td><td>Mucosas secas y frágiles; lengua fisurada sin papilas; labios agrietados; más caries, ausencias y obturaciones, candidiasis, queilitis angular, estomatitis protésica; no sale saliva al presionar la glándula; glándulas mayores aumentadas</td><td>Tragar continuamente; babeo que macera labios y cara</td></tr>
    <tr><td>Síntomas</td><td>Boca seca, sed, quemazón y ardor crónico, <b>glosodinia</b>, <b>disartria</b>, <b>disfagia</b> de alimentos secos, <b>disgeusia</b>, halitosis, <b>problemas con prótesis mucosoportadas</b></td><td>—</td></tr>
    <tr><td>Causas fisiológicas</td><td>Hidratación, nº de dientes, sexo, edad, postura, luz, tamaño glandular</td><td>Erupción, 1.ª mitad del embarazo, menstruación, estímulos olfativos, mecánicos y gustativos; niños</td></tr>
    <tr><td>Causas patológicas</td><td>Fármacos y drogas, <b>Sjögren</b>, radioterapia de cabeza y cuello</td><td>Inflamación oral, dolor dental, <b>prótesis nueva</b> (primeras semanas), Parkinson, epilepsia, tumores, metales (plomo, bismuto, mercurio, plata, oro, arsénico), uremia, hiperparatiroidismo, fármacos</td></tr>
  </tbody>
</table>
`,

'3.2': `
<h4>Deglución</h4>
<p>Paso del alimento de la boca al esófago. Se adquiere desde la <b>8.ª semana de gestación</b>. Mezcla actividad <b>voluntaria, involuntaria y refleja</b>. Al hablar y masticar se traga más (más saliva).</p>
<ul class="tight">
  <li>Tragamos según lo fino, sabroso y lubricado que esté el bolo.</li>
  <li>Al tragar: <b>labios cerrados</b> y dientes en <b>máxima intercuspidación</b> → mandíbula fija para que los hioideos muevan el hioides.</li>
</ul>
${flow('<b>Oral preparatoria</b> (voluntaria)<br>masticar hasta formar el bolo; labios sellados', '<b>Oral propulsiva</b> (voluntaria)<br>la lengua empuja el bolo contra el paladar; al tocar los pilares se dispara el reflejo', '<b>Faríngea</b> (refleja)<br>se para la respiración; la <b>epiglotis cierra la glotis</b>; 3 esfínteres: epiglotis, repliegues aritenoepiglóticos, bandas ventriculares', '<b>Esofágica</b> (refleja)<br>esfínter esofágico superior → esófago → esfínter inferior → estómago')}
${fig('deglucion-fases.svg', 'Recorrido del bolo en las 4 fases')}
<p class="callout">≈ <b>590 degluciones al día</b>, ≈ <b>50 durmiendo</b>.</p>

<h5>Adulta e infantil</h5>
<table>
  <tbody>
    <tr><td><b>Somática</b> (adulta)</td><td>Mandíbula fija por contactos dentarios, cuando hay posteriores</td></tr>
    <tr><td><b>Visceral</b> (infantil)</td><td>Lengua hacia delante entre las encías, hasta que salen los posteriores</td></tr>
  </tbody>
</table>
<p>Si persiste (falta de apoyo dentario o dolor al contactar), la lengua puede empujar los anteriores → <b>mordida abierta anterior</b> (no siempre).</p>

<h5>Paladar y velo</h5>
<ul class="tight">
  <li>El paladar es techo de la boca y suelo nasal: duro (óseo) y blando (velo).</li>
  <li>El <b>velo</b> separa nasofaringe y orofaringe; al tragar se tensa y sube. Úvula detrás; a los lados, arco <b>palatogloso</b> (pilar anterior) y <b>palatofaríngeo</b> (posterior).</li>
  <li>Entre ellos, el <b>istmo de las fauces</b>: se cierra al tragar para que el bolo no vuelva.</li>
  <li>Velo paralizado → <b>voz nasal</b> y <b>regurgitación nasal</b>.</li>
</ul>
`,

'3.3': `
<h4>Fonación</h4>
${fig('aparato-fonador.svg', 'Aparato fonador: fuelle, vibrador y resonadores')}
<p>Producción de la voz; el aparato fonador funciona como un todo.</p>
${flow('<b>Fuelle</b><br>músculos respiratorios: presión del aire', '<b>Vibrador</b><br>pliegues vocales de la laringe: grosor y tensión → frecuencia', '<b>Resonadores</b><br>boca (principal) y nariz: amplifican')}
<ul>
  <li><b>Articulación</b>: el cerebro coloca mandíbula, lengua, labios, velo y dientes para formar palabras.</li>
  <li><b>Velo</b> relajado → sonidos <b>nasales</b>; elevado → <b>orales</b> (y para toser, silbar, soplar).</li>
  <li>Volumen ∝ apertura; dejar caer la mandíbula relajada. <b>Graves → abrir menos</b> que agudos.</li>
  <li><b>Labios</b> en horizontal → timbre <b>claro</b>; en círculo → <b>oscuro</b>.</li>
  <li><b>Lengua</b> plana sin forzar; aplanada con fuerza → voz engolada; demasiado baja invade la faringe.</li>
  <li>Postura ideal: la del <b>bostezo</b>. Los dientes condicionan el timbre.</li>
</ul>

<h4>Respiración</h4>
<p>Intercambio de gases, <b>involuntario</b>: <b>ventilación</b>, <b>intercambio</b> en pulmones y <b>uso del O<sub>2</sub></b> en las células. Participan SNC (centro respiratorio) y autónomo, aparato cardiovascular y hematopoyético.</p>
<p><b>Inspiración</b>: se contraen músculos torácicos y <b>diafragma</b> (el más potente) → presión negativa. <b>Espiración</b>: se relajan.</p>
<p><b>Conducción</b>: boca, nariz, faringe, laringe, tráquea, bronquios, bronquiolos terminales. <b>Respiratoria</b>: bronquiolos respiratorios.</p>
<table>
  <tbody>
    <tr><td><b>Nariz</b></td><td>2 fosas, 3 cornetes con meatos. Mucosa respiratoria y olfativa (pituitaria amarilla). <b>Filtra, humedece y calienta</b>.</td></tr>
    <tr><td><b>Boca</b></td><td>Vía alternativa: <b>no filtra ni calienta</b>.</td></tr>
    <tr><td><b>Faringe</b></td><td>Común con la digestión: <b>nasofaringe</b> (trompa de Eustaquio, amígdalas faríngeas), <b>orofaringe</b>, <b>laringofaringe</b>.</td></tr>
    <tr><td><b>Laringe</b></td><td>Mantiene la vía, dirige el aire, produce sonido. Cartílagos: <b>epiglotis</b>, <b>tiroides</b> (el más prominente), <b>cricoides</b> (fin de faringe/laringe, inicio de esófago/tráquea).</td></tr>
    <tr><td><b>Tráquea → alvéolos</b></td><td>Bronquios, bronquiolos y sacos alveolares: el O<sub>2</sub> pasa a la sangre.</td></tr>
    <tr><td><b>Pulmones</b></td><td>2, con <b>pleura</b>; el <b>derecho es mayor</b>.</td></tr>
  </tbody>
</table>
<p>En el alvéolo, por <b>difusión</b>: CO<sub>2</sub> sangre → alvéolo, O<sub>2</sub> alvéolo → capilar; viajan en la <b>hemoglobina</b>.</p>
`,

'4.1': `
<p><b>Edentulismo</b>: falta de dientes, <b>congénita</b> o <b>adquirida</b> (traumatismo, caries, periodontitis). <b>Total</b>: ninguno en las dos arcadas. <b>Parcial</b>: falta alguno (sin contar terceros molares). Afecta a ATM, autoestima, habla y masticación → hay que rehabilitar.</p>

<h4>Paciente totalmente edéntulo</h4>
${fig('reabsorcion.svg', 'Reabsorción: maxilar centrípeta, mandíbula centrífuga')}
  <ul>
    <li><b>Reabsorción</b>: sin dientes, el hueso pierde densidad, anchura y altura. 1.er año: <b>−25 % de anchura</b> y <b>−4 mm</b> de altura; mandíbula posterior hasta <b>−80 %</b>. Con removible, más lenta.</li>
    <li><b>Centrípeta en el maxilar</b> (arcada más pequeña) y <b>centrífuga en la mandíbula</b> (más ancha).</li>
    <li>Cambia la ATM (dimensión vertical y trayectoria condilar).</li>
    <li>Desaparece la encía; mucosa y frenillos suben hacia la cresta.</li>
    <li>Perfil <b>cóncavo</b> con <b>falsa clase III</b>; arrugas peribucales; baja el tercio inferior.</li>
    <li><b>Lengua más grande</b>; inserciones de geniogloso y geniohioideo más altas (inestabilidad de la prótesis); hipofunción muscular.</li>
  </ul>
<p><b>Funcional</b>: no puede masticar (solo blando), falla la fonación, deglución sin sellado (compensa la lengua), respiración oral, músculos flácidos. <b>Psicológico</b>: baja autoestima, ansiedad, depresión, menos vida social.</p>

<h4>Paciente parcialmente edéntulo</h4>
<p>El hueco es una <b>brecha</b>.</p>
<ul>
  <li><b>Funcional</b>: según qué falte. Sin centrales superiores falla la «T»; sin 1.er molar superior no cambia el habla. Sin anteriores, <b>deglución atípica</b>. Hipofunción por pérdida de dimensión vertical.</li>
  <li><b>Morfológico</b>: <b>migración</b> de vecinos (sobre todo mesial) y <b>extrusión de antagonistas</b> → inestabilidad, menos eficacia, cambio del plano oclusal, <b>trauma oclusal</b>. Más tiempo sin reponer = más reabsorción. Sin anteriores se hunde el labio; sin posteriores, la mejilla.</li>
  <li><b>Psicológico</b>: autoestima, depresión, ansiedad.</li>
</ul>

<h4>Clasificación de Kennedy</h4>
<p>Si hay varias brechas, la <b>más posterior</b> da la clase y el resto son <b>subdivisiones</b>.</p>
${figs(fig('kennedy_1.svg', 'Clase I: posterior bilateral'), fig('kennedy_2.svg', 'Clase II: posterior unilateral'), fig('kennedy_3.svg', 'Clase III: intercalada'), fig('kennedy_4.svg', 'Clase IV: anterior'))}
<table>
  <tbody>
    <tr><td><b>I</b></td><td>Brechas posteriores <b>bilaterales</b> (extremo libre)</td></tr>
    <tr><td><b>II</b></td><td>Brecha posterior <b>unilateral</b> (extremo libre)</td></tr>
    <tr><td><b>III</b></td><td>Brecha con diente por detrás: <b>intercalada</b></td></tr>
    <tr><td><b>IV</b></td><td><b>Anterior</b> única que cruza la línea media; <b>sin subdivisiones</b></td></tr>
    <tr><td>V / VI (añadidas)</td><td>Edentulismo muy extenso unilateral (solo queda posterior) / bilateral</td></tr>
  </tbody>
</table>
`,

'4.2': `
<p>La prótesis es un <b>producto sanitario a medida</b>: según la <b>prescripción</b> (el odontólogo responde del diseño), para <b>un solo paciente</b>; <b>clase I o IIa</b>. Son prótesis: <b>fija</b> (no se quita; sobre diente o implante), <b>removible</b> (sí se quita), <b>ortodoncia</b> y <b>férula</b> (legalmente también).</p>

<h4>Removibles</h4>
<table>
  <tbody>
    <tr><td><b>Completa</b></td><td>Sin dientes → <b>mucosoportada</b></td></tr>
    <tr><td><b>Parcial</b></td><td>Con dientes → <b>dentomucosoportada</b>. De <b>resina</b> o <b>metal-resina</b> (<b>PPR o esquelético</b>: estructura metálica con dientes y encía de resina)</td></tr>
    <tr><td><b>Sobredentadura</b></td><td>Completa con retención en implantes. <b>Barra microfresada → implantosoportada</b>; <b>barra Dolder o Locator → implantomucosoportada</b>. Ideal <b>4 + 4</b> implantes; en mandíbula bastan 2</td></tr>
  </tbody>
</table>

<h4>Fijas sobre diente</h4>
${fig('restauraciones.svg', 'Inlay, onlay, overlay, corona y carilla')}
<table>
  <tbody>
    <tr><td><b>Corona</b></td><td>Total extracoronaria: cubre todo el diente tallado</td></tr>
    <tr><td><b>Puente</b></td><td>Coronas unidas sobre 2+ <b>pilares</b>; los dientes repuestos son <b>pónticos</b></td></tr>
    <tr><td><b>Inlay</b></td><td>Intracoronaria: parte de oclusal <b>sin cúspides</b></td></tr>
    <tr><td><b>Onlay</b></td><td>Oclusal con <b>1–2 cúspides</b></td></tr>
    <tr><td><b>Overlay</b></td><td><b>Toda la cara oclusal</b></td></tr>
    <tr><td><b>Carilla</b></td><td>Parcial extracoronaria: vestibular + borde incisal (hasta el tercio incisal palatino)</td></tr>
    <tr><td><b>Perno-muñón</b></td><td>Intrarradicular, <b>en desuso</b>: metal o fibra de vidrio a medida del conducto para dientes muy destruidos</td></tr>
  </tbody>
</table>

<h4>Fijas sobre implantes</h4>
<div class="split">
  <div>
  <p>Unitarias, puentes o arcada completa; mesoestructura metálica con porcelana.</p>
  <ul>
    <li><b>Cementada</b>: pilar atornillado al implante + corona cementada.</li>
    <li><b>Atornillada</b>: el tornillo entra por un orificio de la corona, la <b>chimenea</b>.</li>
  </ul>
  <p><b>Según reabsorción</b>: <b>I</b> solo corona (parece natural) · <b>II</b> corona + parte de raíz (implante más profundo) · <b>III</b> corona + encía.</p>
  </div>
  ${fig('implante.svg', 'Cementada frente a atornillada')}
</div>
<table>
  <thead><tr><th></th><th>Ceramometálica</th><th>Híbrida (metal-resina)</th></tr></thead>
  <tbody>
    <tr><td>Fijación</td><td>Atornillada o cementada</td><td>Atornillada</td></tr>
    <tr><td>Implantes</td><td><b>6 abajo, 8 arriba</b> (6 arriba, menos predecible, hasta 1.os molares)</td><td><b>6</b></td></tr>
    <tr><td>Material</td><td>Metal + cerámica, con o sin encía rosa</td><td>Metal + resina</td></tr>
    <tr><td>Notas</td><td>Más estética y duradera</td><td>Más barata y voluminosa (repone tejido duro y blando); menos estética; mala con mala higiene; se cambia cada <b>5–7 años</b></td></tr>
  </tbody>
</table>

<h4>Prótesis mixta</h4>
<p>Parte <b>fija</b> + <b>removible metálica</b> unidas por <b>ataches</b>. <b>Dentosoportada</b> (intercalar) o <b>dentomucosoportada</b> (extremo libre). Indicada si conserva anteriores, faltan posteriores, quiere estética y no quiere/puede implantes. Componentes: coronas fijas, esquelético (sin retenedor directo anterior; base, retenedores indirectos, conector mayor, apoyos) y ataches.</p>
<ul>
  <li><b>Atache</b>: sustituye al gancho. <b>Macho</b> (saliente metálico en distal de la corona) + <b>hembra</b> (en el esquelético, teflón o plástico, se desgasta). Retiene por <b>fricción</b>. Debe ser rígido, poco visible, reemplazable, activable, retentivo y estable.</li>
  <li><b>Intracoronarios</b>: rígidos, fuerza a lo largo del eje → <b>Kennedy III, IV y VI</b>. Activables (McCollum, Biloc) o no.</li>
  <li><b>Extracoronarios</b>: <b>resilientes</b> → <b>Kennedy I y II</b>.</li>
</ul>
`,

'4.3': `
<h4>Férulas</h4>
<p><b>Oclusal</b>: superficie oclusal artificial removible que cambia la relación maxilar–mandíbula de forma <b>reversible</b>. Diagnostica, estabiliza, trata la ATM, evita desgaste, desprograma músculos y lleva a <b>relación céntrica</b>. <b>Acrílico duro termopolimerizable</b>. Introducida por <b>Karolyi (1901)</b> para el <b>bruxismo</b>.</p>
<table>
  <tbody>
    <tr><td>Blanqueamiento</td><td>Acrílico fino y flexible</td></tr>
    <tr><td>Post-ortodoncia</td><td>Fina, más resistente; evita recidivas</td></tr>
    <tr><td>Quirúrgica</td><td>Guía para colocar implantes</td></tr>
    <tr><td>Protector bucal</td><td>Deporte</td></tr>
  </tbody>
</table>

<h4>Ortodoncia</h4>
<table>
  <thead><tr><th>Tipo</th><th>Cuándo</th><th>Para qué</th></tr></thead>
  <tbody>
    <tr><td><b>Interceptiva</b></td><td>Dentición temporal o mixta</td><td>Frenar alteraciones incipientes (mantenedores de espacio, mordidas cruzadas, trastornos musculares) y hábitos; no excluye corregir después</td></tr>
    <tr><td><b>Funcional</b> (ortopedia)</td><td>Edades tempranas</td><td>Cambiar el patrón esquelético modificando las fuerzas musculares</td></tr>
    <tr><td><b>Correctiva</b></td><td>Si no hubo interceptiva o no bastó. Mejor a los <b>10–12 años</b>; dura <b>1,5–3 años</b>; posible en adultos (cambian objetivos)</td><td>Corregir una maloclusión establecida</td></tr>
  </tbody>
</table>
<table>
  <thead><tr><th>Problema</th><th>Aparato</th></tr></thead>
  <tbody>
    <tr><td>Maxilar crece poco</td><td>Tracción extraoral (máscara de Delaire)</td></tr>
    <tr><td>Mandíbula crece poco</td><td>Bionator, Quirós-Crespo, Frankel, Bimler, Simoes Network</td></tr>
    <tr><td>Maxilar crece mucho</td><td>Extraorales, Face Bow, tracción occipital</td></tr>
    <tr><td>Mandíbula crece mucho</td><td>Mentonera</td></tr>
    <tr><td>Hipo/hipertonía</td><td>Terapia miofuncional</td></tr>
  </tbody>
</table>
<table>
  <thead><tr><th></th><th>Removibles</th><th>Fijos</th></tr></thead>
  <tbody>
    <tr><td>Quitar</td><td>Sí</td><td>No (cementados o con microimplantes)</td></tr>
    <tr><td>Fuerza</td><td>Intermitente → más lento; diseñados para cada caso</td><td>Continua → más rápido; cualquier movimiento (desrotar, torsión, enderezar); combinables con extraorales</td></tr>
    <tr><td>Elementos</td><td colspan="2"><b>Activos</b> (generan fuerza: resortes, arcos, tornillos) y <b>pasivos</b> (la transmiten)</td></tr>
  </tbody>
</table>
${fig('ortodoncia-aparatos.svg', 'Aparatos de ortodoncia y férula')}
<p><b>Extraorales</b> (horas indicadas): <b>mentonera</b> frena la mandíbula · <b>arco extraoral</b> adelanta el maxilar · <b>máscara facial</b> frena el maxilar.</p>
<p><b>Alineadores</b> (p. ej. Invisalign): férulas transparentes que se cambian <b>cada ≈ 2 semanas</b>, con <b>ataches</b> de composite (y botones, microimplantes o elásticos). Cómodos e higiénicos; hay que llevarlos casi todo el día y son caros.</p>

<h4>Normativa</h4>
<p><b>RD 1591/2009</b> (productos sanitarios):</p>
<ul>
  <li>Prótesis = <b>producto a medida</b> con <b>prescripción escrita</b>; <b>clase I o IIa</b> (anexo IX).</li>
  <li>Cumple el <b>anexo I</b> pero <b>sin marcado CE</b>: el fabricante hace la <b>declaración de conformidad</b> (anexo VIII).</li>
  <li>La copia <b>acompaña</b> al producto si es IIa, IIb o III; el paciente puede pedirla.</li>
  <li>Contiene: fabricante, identificación del producto, que es para un único paciente (nombre, acrónimo o código), prescriptor y centro, características prescritas y si cumple el anexo I (o qué no y por qué).</li>
  <li>Se guarda <b>5 años</b> (<b>15</b> si es <b>implantable</b>), junto con la documentación de diseño y fabricación.</li>
</ul>
<p><b>Ley 10/1986</b> y <b>RD 1594/1994</b>: regulan la profesión, sus competencias y la <b>separación clínica–laboratorio</b>. El protésico es <b>fabricante de productos sanitarios a medida</b>.</p>
`
};

/* ===== VÍDEOS RELACIONADOS (YouTube) ===== */
const VIDEOS = {
  '1.1': [['eWgl6Vdmy9A', 'Huesos del cráneo y de la cara'], ['Tw_NSbKe2Kg', 'Anatomía del cráneo: huesos y suturas (Kenhub)']],
  '1.2': [['cv4WO4tWlMY', 'ATM y desplazamiento discal (animación)'], ['R2IyNV6Rl78', 'Articulación temporomandibular']],
  '1.3': [['xXA8zXqaW6M', 'Músculos de la masticación: origen e inserción'], ['oMYFXt_21to', 'Temporal, masetero y pterigoideos']],
  '2.1': [['F2CaIsSP_T0', 'La cavidad oral (UPV)']],
  '2.2': [['SklQb-63qUA', 'La clasificación FDI en 5 minutos'], ['umB8pK2hBp8', 'Nomenclatura FDI, Universal y Palmer'], ['hBMjH-1pkdQ', '¿Cuándo salen los dientes temporales y permanentes?']],
  '2.3': [['jleKojL2T4E', 'Partes del diente'], ['RJYZXkvxCdM', 'Anatomía y generalidades del diente (Kenhub)']],
  '2.4': [['EGQI14ZAEdA', 'Anatomía del primer molar superior']],
  '3.1': [['pARZhWPQto8', 'El proceso de masticación']],
  '3.2': [['N17xvi4_nTY', 'Reflejo de la deglución (animación)'], ['3Gsn-RBVw68', 'Deglución (Odontología UNAM)']],
  '3.3': [['B-zk8VPbvfs', '¿Cómo se produce la voz?']],
  '4.1': [['zmf34ppm5t0', 'Reabsorción del hueso tras perder un diente'], ['Kv1Rm9oM1qc', 'Clasificación de Kennedy']],
  '4.2': [['Y8z3kKe87Z0', 'Prótesis removibles o fijas'], ['PimFpAqhTVM', 'Prótesis híbridas sobre implantes']],
  '4.3': [['b3nwTBcREzI', 'Férulas oclusales y de descarga'], ['k3oOTPEIvx8', 'Confección de férulas'], ['kTMjqjBjAwQ', 'Aparatología removible interceptiva']]
};
