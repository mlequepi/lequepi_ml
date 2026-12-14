/* =====================================================
   CONFIGURACIÓN: edita solo este bloque
   ===================================================== */
const CONFIG = {
  // Servidor WMS de IDESinde
  geoserver: 'https://geoserver.idesinde.com:8443/geoserver',
  wms: 'https://geoserver.idesinde.com:8443/geoserver/wms',

  // Tus 3 capas (nombre exacto en GeoServer: workspace:capa)
  capas: [
    { titulo: 'Polígonos', nombre: 'lequepi:municipio_tarija', opacidad: 0.6 },
    { titulo: 'Líneas',    nombre: 'lequepi:vias_tarija',    opacidad: 0.9 },
    { titulo: 'Puntos',    nombre: 'lequepi:presas_tarija',    opacidad: 1.0 }
  ],

  // Vista inicial en EPSG:4326 [lon, lat]
  centro: [-64.73, -21.53],
  zoom: 10,

  cv: {
    nombre: 'Maday Lequepi Limachi',
    titulo: 'Ingeniera Geógrafa',
    ubicacion: 'Tarija, Bolivia',
    correo: 'madyleli2@gmail.com',
    foto: 'foto.jpg',
    resumen: 'Ingeniera Geógrafa egresada de la EMI en 2023, con experiencia en cartografía y control de calidad en el Instituto Geográfico Militar y trabajo en el Distrito Geográfico Tarija. Formación avanzada en sistemas de información geográfica e infraestructuras de datos espaciales, con interés en la automatización de procesos geoespaciales.',
    hitos: [
      { t: 'Jefe de la Sección Cartografía', d: 'Instituto Geográfico Militar · feb. 2025 – actualidad' },
      { t: 'Jefe de la Sección Control de Calidad', d: 'Instituto Geográfico Militar · ene. 2024 – feb. 2025' },
      { t: 'Trabajo en el Distrito Geográfico Tarija', d: 'Instituto Geográfico Militar' },
      { t: 'Atlas de Bolivia, 3.ª edición', d: 'IGM · 2025 · contribución en edición cartográfica' },
      { t: 'Texto Toponimia Oficial del Estado Plurinacional de Bolivia, 1.ª edición', d: '2024 · contribución en contenido y revisión' }
    ],
    formacion: [
      { t: 'Ingeniera Geógrafa', d: 'EMI · 2019 – 2023 (egresada 2023)' },
      { t: 'Diplomado en Sistema de Información Geográfica', d: 'UMSA · 2022' },
      { t: 'Diplomado en Educación Superior', d: 'EMI · 2021' },
      { t: 'Licenciada en Ciencias y Artes Militares del Ejército', d: 'COLMIL · 2011 – 2015' }
    ],
    cursos: [
      { t: 'Curso Técnico: Indicadores del ODS 11, cálculo y aplicación del grado de urbanización', d: 'ONU, La Paz · sep. 2025' },
      { t: 'Curso de Infraestructura de Datos Espaciales y Datos Abiertos', d: 'IGN España · oct.–nov. 2025' },
      { t: 'Curso de Capacitación y Actualización de Técnicas Geomáticas', d: 'IGM Bolivia · feb.–mar. 2025' },
      { t: 'Curso Avanzado de Sistema de Información Geográfica', d: 'IGN Bolivia y CNIG España · oct.–nov. 2024' },
      { t: 'Capacitación de Nombres Geográficos e Información Geoespacial', d: 'Instituto Nacional Geográfico, Corea · sep. 2024' }
    ],
    intereses: ['Automatización de procesos', 'Sistemas de Información Geográfica', 'Cartografía', 'Infraestructura de Datos Espaciales']
  },

  // Un registro por estudiante del curso
  estudiantes: [
    {
      apellido: 'Anamuro',
      capas: ['anamuro:Centro_poblado', 'anamuro:limite_juliaca', 'anamuro:rios']
    },
    {
      apellido: 'Arias',
      capas: ['arias:ejes_vias', 'arias:lotes', 'arias:manzanas', 'arias:nodos_vias']
    },
    {
      apellido: 'Bogoya',
      capas: ['bogoya:dano_bien_civil_narino', 'bogoya:narino_departamento', 'bogoya:vias_narino']
    },
    {
      apellido: 'Cabana',
      capas: ['cabana:Nomenclatura_vial', 'cabana:manzanas_prediales', 'cabana:nomenclatura_domiciliaria']
    },
    {
      apellido: 'Cassia',
      capas: ['cassia:Baricentro', 'cassia:Predio', 'cassia:vias']
    },
    {
      apellido: 'Castaneta',
      capas: ['castaneta:Poligonos', 'castaneta:Puntos', 'castaneta:lineal']
    },
    {
      apellido: 'Choque',
      capas: ['choque:RVD_MAY_2022', 'choque:provincia_guarayos', 'choque:vertice_de_toponimia']
    },
    {
      apellido: 'ChuLao',
      capas: ['ChuLao:aoi_parcelas', 'ChuLao:linderos_parcelas', 'ChuLao:puntos_parcelas', 'ChuLao:grupo_parcelas']
    },
    {
      apellido: 'Cogollo',
      capas: ['cogollo:Inundacion', 'cogollo:infraestructura', 'cogollo:instituciones_educativas']
    },
    {
      apellido: 'Condarco',
      capas: ['condarco:Ejes_Muestreo_LaPatrona', 'condarco:Limite_Predial_La_Patrona', 'condarco:Vertices_La_Patrona']
    },
    {
      apellido: 'Cotrina',
      capas: ['cotrina:caminos_p', 'cotrina:comunidades_robore', 'cotrina:limite_municipal_robore']
    },
    {
      apellido: 'Davila',
      capas: ['davila_tarea:Cantones_Pichincha', 'davila_tarea:Poblados_Pichincha', 'davila_tarea:Vias_Pichincha', 'davila:alcantarillas', 'davila:manzanas', 'davila:vias']
    },
    {
      apellido: 'Guerrero',
      capas: ['guerrero:puntos', 'guerrero:lineas', 'guerrero:poligonos']
    },
    {
      apellido: 'Guevara',
      capas: ['guevara:puntos', 'guevara:caminos', 'guevara:iglesia', 'guevara:Cuenca', 'guevara:Morfometria', 'guevara:reddrenajecuenca', 'guevara:OIII-A2d-A1']
    },
    {
      apellido: 'Huanca',
      capas: ['huanca:Puntos_villa', 'huanca:Linia_caminos_villa', 'huanca:Poligono_villa', 'huanca:mdtsigtierras']
    },
    {
      apellido: 'Lequepi',
      capas: ['lequepi:presas_tarija', 'lequepi:vias_tarija', 'lequepi:municipio_tarija'],
      qgis: 'https://qgiscloud.com/MADYL2/mapa_presas/'
    },
    {
      apellido: 'Mamani',
      capas: ['mamani:centro_poblados', 'mamani:rios_tacna', 'mamani:tacna']
    },
    {
      apellido: 'Mita',
      capas: ['mita:Ayllus', 'mita:Centros Poblados', 'mita:Lauca']
    },
    {
      apellido: 'Navarro',
      capas: ['navarro:eventos_de_riesgo', 'navarro:red_de_drenaje', 'navarro:subcuenca_rio_salado', 'navarro:zonificacion_climatica']
    },
    {
      apellido: 'Payares',
      capas: ['Payares:Dpto_Bolivar_UTM', 'Payares:Municipios', 'Payares:Peajes_Bolivar_UTM', 'Payares:Precipitacion', 'Payares:Rios_Bolivar_UTM', 'Payares:Vias']
    },
    {
      apellido: 'Perez',
      capas: ['perez:delictivos', 'perez:manzana', 'perez:vias']
    },
    {
      apellido: 'Pinto',
      capas: ['pinto_tarea_1:canton_ibarra', 'pinto_tarea_1:red_vial', 'pinto_tarea_1:servicios_esenciales', 'pinto_tarea_1:zonas_residenciales', 'pinto:canton_ibarra', 'pinto:poblados_ibarra', 'pinto:rios_ibarra']
    },
    {
      apellido: 'Ramirez',
      capas: ['ramirez:CASAS_AZOGUES', 'ramirez:LOJA', 'ramirez:LOJA_RIOS', 'ramirez:POBLADO_LOJA', 'ramirez:canton_azogues', 'ramirez:cv_azogues']
    },
    {
      apellido: 'Ramos',
      capas: ['ramos:ccpp_p', 'ramos:lagos_a', 'ramos:rios_l']
    },
    {
      apellido: 'Retamoso',
      capas: ['retamoso:punto_aeropuerto', 'retamoso:vias_fundamentales', 'retamoso:municipio_santacruz']
    },
    {
      apellido: 'Salas',
      capas: ['salas:PobladosCRPB', 'salas:rioscrpb', 'salas:AreasPCRPB']
    },
    {
      apellido: 'Sandoval',
      capas: ['sandoval:puntos', 'sandoval:vias', 'sandoval:lotes']
    },
    {
      apellido: 'Valenti',
      capas: ['valenti:punto_area_verde', 'valenti:linea_ejes_via', 'valenti:poligon_manzanos', 'valenti:mdt_profesor_color']
    }
  ]
};

window.onload = init;

function init() {
  cargarCV();
  cargarDescargas();
  cargarQGIS();

  if (typeof ol === 'undefined') {
    document.getElementById('estado-wms').textContent =
      'No se pudo cargar la librería OpenLayers. Revisa tu conexión a internet.';
    return;
  }

  /* ---------- VISOR OPENLAYERS ---------- */
  const mapaBase = new ol.layer.Tile({
    source: new ol.source.OSM()
  });
  mapaBase.set('titulo', 'Mapa base (OpenStreetMap)');

  const capasWMS = CONFIG.capas.map(function (c) {
    const capa = new ol.layer.Tile({
      source: new ol.source.TileWMS({
        url: CONFIG.wms,
        params: { 'LAYERS': c.nombre, 'TILED': true, 'FORMAT': 'image/png', 'TRANSPARENT': true },
        serverType: 'geoserver'
      }),
      opacity: c.opacidad
    });
    capa.set('titulo', c.titulo);
    capa.getSource().on('tileloaderror', function (e) {
      const url = e.tile && (e.tile.src_ || e.tile.getKey());
      document.getElementById('estado-wms').innerHTML =
        'No se pudo cargar la capa <b>' + c.nombre + '</b>. ' +
        (url ? '<a href="' + url + '" target="_blank" rel="noopener">Ver la solicitud al servidor</a>. ' : '') +
        'Si pide un certificado, <a href="' + CONFIG.geoserver + '/web/" target="_blank" rel="noopener">abre el servidor</a>, acéptalo y recarga.';
    });
    return capa;
  });

  const map = new ol.Map({
    view: new ol.View({
      center: ol.proj.transform(CONFIG.centro, 'EPSG:4326', 'EPSG:3857'),
      zoom: CONFIG.zoom
    }),
    layers: [mapaBase].concat(capasWMS),
    target: 'js-map'
  });

  // Controles: sliders de transparencia (arriba = capa superior)
  const panel = document.getElementById('controles');
  capasWMS.slice().reverse().concat([mapaBase]).forEach(function (capa, i) {
    const pct = Math.round(capa.getOpacity() * 100);
    const div = document.createElement('div');
    div.className = 'ctl';
    div.innerHTML =
      '<label for="op' + i + '"><span>' + capa.get('titulo') + '</span><span id="v' + i + '">' + pct + '%</span></label>' +
      '<input id="op' + i + '" type="range" min="0" max="100" value="' + pct + '">' +
      '<label class="vis"><input type="checkbox" checked> Visible</label>';
    div.querySelector('input[type=range]').addEventListener('input', function (e) {
      capa.setOpacity(e.target.value / 100);
      div.querySelector('#v' + i).textContent = e.target.value + '%';
    });
    div.querySelector('input[type=checkbox]').addEventListener('change', function (e) {
      capa.setVisible(e.target.checked);
    });
    panel.appendChild(div);
  });
}

/* ---------- CV ---------- */
function cargarCV() {
  const c = CONFIG.cv;
  const $ = function (id) { return document.getElementById(id); };
  $('cv-nombre').textContent = c.nombre;
  $('cv-titulo').textContent = c.titulo;
  $('cv-ubicacion').textContent = c.ubicacion;
  $('cv-correo').textContent = c.correo;
  $('cv-correo').href = 'mailto:' + c.correo;
  $('cv-foto').src = c.foto;
  $('cv-foto').alt = 'Fotografía de ' + c.nombre;
  $('cv-resumen').textContent = c.resumen;
  $('marca').textContent = c.nombre;
  $('pie-nombre').textContent = c.nombre;
  const lista = function (id, arr) {
    $(id).innerHTML = arr.map(function (x) {
      return '<div class="hito"><b>' + x.t + '</b><span>' + x.d + '</span></div>';
    }).join('');
  };
  lista('cv-hitos', c.hitos);
  lista('cv-formacion', c.formacion);
  lista('cv-cursos', c.cursos);
  $('cv-intereses').innerHTML = c.intereses.map(function (i) { return '<li>' + i + '</li>'; }).join('');
}

/* ---------- DESCARGAS KML ---------- */
function urlKml(nombreCapa) {
  // Enlace KML que ofrece la vista previa de GeoServer
  return CONFIG.geoserver + '/wms/kml?layers=' + encodeURIComponent(nombreCapa);
}

function cargarDescargas() {
  document.getElementById('tabla-descargas').innerHTML = CONFIG.estudiantes.map(function (e) {
    const botones = e.capas.map(function (n) {
      const corto = n.indexOf(':') > -1 ? n.split(':')[1] : n;
      return '<a class="btn" href="' + urlKml(n) + '" download="' + corto + '.kml">' + corto + ' (KML)</a>';
    }).join('');
    return '<tr><td><strong>' + e.apellido + '</strong></td><td>' + botones + '</td></tr>';
  }).join('');
}

/* ---------- QGIS CLOUD ---------- */
function cargarQGIS() {
  const frame = document.getElementById('visor-qgis');
  const abrir = document.getElementById('qgis-abrir');
  const url = CONFIG.estudiantes.filter(function (e) { return e.qgis; })[0].qgis;
  frame.src = url;
  abrir.href = url;
}
