// Novedades del curso. Para publicar una noticia, añádela ARRIBA de la lista
// (la más reciente primero) y sube el número ?v= de index.html.
//   fecha:  'AAAA-MM-DD'
//   tipo:   'paquete' (ML4legos) · 'cuaderno' · 'material' · 'web'
//   titulo: frase corta
//   texto:  una o dos frases (admite <strong>, <em> y <a>)
//   enlace: opcional; dirección web o '#sec-b1' / '#it-b1-a-01' para ir a un bloque o cuaderno
//   enlaceTexto: opcional; texto del enlace
window.NOTICIAS = [
  {
    fecha: '2026-12-23', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno F-05: Guía completa de Dash',
    texto: 'Gráficos que se responden unos a otros. Explica para qué sirve cada pieza de Dash, cómo se conectan y cuánto viaja entre el navegador y el servidor, y cómo llevar a una página las tablas y los gráficos de ML4legos. Con sus modelos se construyen dos aplicaciones paso a paso: un explorador que enseña los casos que hay detrás de cada error de un clasificador, y un panel que decide a qué clientes de una compañía de teléfono conviene llamar para que no se vayan.',
    enlace: '#it-b6-f-05', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-23', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno F-04: Despliegue con Gradio',
    texto: 'Guía completa para convertir un modelo de ML4legos en una aplicación web: qué entrega y qué espera cada componente, cómo se conectan los eventos y cómo atender a varias personas a la vez. Se construyen dos aplicaciones: un lector de cifras dibujadas a mano, que falla casi siempre hasta que prepara los dibujos igual que los datos de entrenamiento, y un filtro de correo que marca las palabras que han pesado y pide ayuda en los casos dudosos.',
    enlace: '#it-b6-f-04', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-23', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno F-03: Despliegue con Streamlit, guía completa',
    texto: 'De un guion de Python a una aplicación publicada: qué campo elegir para cada pregunta, cómo enseñar en la página las tablas y los gráficos de ML4legos, cuándo se equivoca la caché y cómo recordar lo que hace cada persona. Se construyen, probándolas a cada paso, un clasificador automático que entrena y compara seis modelos con cualquier tabla y una consulta de tumores de tres páginas en la que una persona revisa los casos dudosos.',
    enlace: '#it-b6-f-03', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-23', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno F-02: Guía rápida para desplegar modelos',
    texto: 'Del cuaderno a una aplicación que cualquiera pueda usar. Con ML4legos se eligen cinco medidas y un umbral para clasificar tumores, se calculan a mano los motivos de una predicción y se guarda el modelo. Después, la misma aplicación se escribe tres veces, con Streamlit, Gradio y Dash, y se comprueba que las tres responden lo mismo. Incluye nueve aplicaciones listas para probar, entre ellas un laboratorio de modelos y el asistente de créditos del F-01, y explica cómo publicarlas.',
    enlace: '#it-b6-f-02', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-23', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno F-01: Ética e IA responsable',
    texto: 'Un modelo con un 92 % de aciertos puede fallar a cuatro de cada diez personas de un grupo. Con siete ejemplos resueltos a mano y el caso COMPAS enseña a medir y corregir la equidad, a proteger la privacidad y a explicar cada decisión. Con ML4legos se construye un asistente de concesión de créditos que tiene en cuenta el coste de cada error, da motivos y alternativas y nunca deniega sin que lo revise una persona.',
    enlace: '#it-b6-f-01', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-22', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno E-01: Bosques aleatorios',
    texto: 'Doscientos árboles que votan. Explica por qué conviene esconder predictoras a cada árbol, construye a mano un bosque de cinco árboles con los corredores de la maratón y cuenta sus votos, y estudia los Extra Trees, los hiperparámetros, la estimación fuera de la bolsa y las trampas de la importancia de las predictoras. Con ML4legos se aplica al cáncer de mama, a la potabilidad del agua, a los dígitos manuscritos y al sexo de los abulones.',
    enlace: '#it-b5-e-01', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-22', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno D-10: Ponderación de modelos, voto y bagging',
    texto: 'Cuándo acierta más un comité que sus miembros, y cuándo no. Con un jurado de tres personas y los diez corredores de la maratón se resuelven a mano el voto duro, el voto blando, una muestra bootstrap y un bagging de cinco árboles. Explica por qué promediar reduce la varianza y no el sesgo, y cómo validar gratis con los casos fuera de la bolsa. Con ML4legos se aplica al cáncer de mama, a la potabilidad del agua, a los vinos y a los abulones.',
    enlace: '#it-b4-d-10', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-22', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno E-03: Detección de anomalías con Isolation Forest',
    texto: 'Encontrar los casos raros sin etiquetas: ¿cuántos cortes al azar hacen falta para dejar sola a una compra de 90 €? Con ocho compras se calculan a mano los árboles de aislamiento y la puntuación de anomalía. Con ML4legos se compara con otros tres detectores, se explica por qué un vino es raro y se aplica a tumores malignos escondidos entre benignos, al fraude con tarjetas (donde raro no significa fraudulento) y a la quiebra de empresas.',
    enlace: '#it-b5-e-03', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-22', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno E-02: Algoritmos de boosting',
    texto: 'Muchos árboles pequeños en serie, cada uno corrigiendo lo que falta. Con lápiz y papel se resuelven el descenso de gradiente, tres rondas de AdaBoost, dos árboles de Gradient Boosting y las cuentas de XGBoost y CatBoost. Compara los seis algoritmos en tiempo y precisión y explica cómo elegir juntos la tasa, el número y el tamaño de los árboles. Con ML4legos se aplica al cáncer de mama, a la potabilidad del agua y al sexo de los abulones.',
    enlace: '#it-b5-e-02', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-22', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno D-09: Árboles de decisión',
    texto: 'Clasificar con preguntas encadenadas: ¿quién terminará la maratón? Con diez corredores se construye, se poda y se interpreta un árbol con lápiz y papel. Explica por qué un árbol sin límites memoriza la muestra, cómo se controla con la parada temprana y la poda, y qué limitaciones tiene. Con ML4legos se aplica al cáncer de mama, a los vinos y al sexo de los abulones, y cada modelo final se dibuja entero y se lee como una lista de reglas.',
    enlace: '#it-b4-d-09', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-22', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno D-08: Máquinas de vector soporte no lineales',
    texto: 'Fronteras curvas sin cambiar el algoritmo: el truco del núcleo, explicado con lápiz y papel con los nervios de siete estudiantes y la luz de una escalera. Compara los núcleos polinómico, RBF y sigmoide, enseña a elegir C y γ a la vez y lee cada predicción como una votación. Con ML4legos se aplica al cáncer de mama, a los vinos y al sexo de los abulones.',
    enlace: '#it-b4-d-08', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-22', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno D-07: Máquinas de vector soporte lineales',
    texto: 'El pasillo más ancho entre dos clases, calculado con lápiz y papel para el examen de seis estudiantes: margen, vectores soporte, holguras y el precio C. Compara la pérdida hinge con la de la regresión logística y convierte puntuaciones en probabilidades con el método de Platt. Con ML4legos se aplica al cáncer de mama, a los vinos y al sexo de los abulones, y cada puntuación se descompone de forma exacta.',
    enlace: '#it-b4-d-07', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-22', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno D-06: Algoritmo naïve Bayes',
    texto: 'El teorema de Bayes contando días, el supuesto ingenuo, el suavizado y las variantes gaussiana, categórica, multinomial y Bernoulli, con ejemplos resueltos paso a paso. Muestra el precio de las predictoras redundantes: probabilidades demasiado seguras. Con ML4legos se aplica al cáncer de mama, a un filtro de spam con bolsa de palabras y al sexo de los abulones, y cada predicción se descompone de forma exacta.',
    enlace: '#it-b4-d-06', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-22', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno D-05: Algoritmo de los k vecinos más cercanos (k-NN)',
    texto: 'Vecinos, votos, distancias y ponderaciones con ejemplos resueltos paso a paso, la maldición de la dimensión y la elección de k. Introduce los valores de Shapley (SHAP), calculados primero a mano, para explicar un modelo sin coeficientes. Con ML4legos se aplica a las dos lunas, al cáncer de mama (voto corregido, SMOTE, sobremuestreo, submuestreo y NearMiss) y al sexo de los abulones, y cada predicción se explica con sus vecinos.',
    enlace: '#it-b4-d-05', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-22', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno D-04: Análisis discriminante no lineal (QDA y RDA)',
    texto: 'Una covarianza para cada clase, las fronteras curvas, el compromiso entre sesgo y varianza y la regularización que conecta el QDA con el LDA, con ejemplos resueltos paso a paso. Es el primer cuaderno que usa ML4legos 0.1.6: el flujo de trabajo se aplica a dos ejemplos simulados, a la potabilidad del agua (previas iguales, umbral y equilibrado con SMOTE, sobremuestreo, submuestreo y NearMiss) y al sexo de los abulones, con importancia por permutación, selección de variables hacia delante y optimización.',
    enlace: '#it-b4-d-04', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-22', tipo: 'paquete',
    titulo: 'ML4legos 0.1.6: muchas menos funciones auxiliares en cada cuaderno',
    texto: 'La nueva versión incorpora el equilibrado de muestras (<code>balance="smote"</code>), la elección del umbral por validación cruzada, los gráficos de estrella, la importancia por permutación, las curvas de validación y calibración, las regiones de decisión, el análisis discriminante regularizado, el dibujo y las reglas de los árboles, las SVM con probabilidades, el <em>bagging</em> y la detección de anomalías.',
    enlace: 'https://jmsocuellamos.github.io/ML4legos/novedades/', enlaceTexto: 'Ver todos los cambios'
  },
  {
    fecha: '2026-12-21', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno D-03: Análisis discriminante lineal (LDA)',
    texto: 'La regla de Bayes, la distancia de Mahalanobis, la frontera lineal, las variables canónicas de Fisher y la contracción de la covarianza, con ejemplos resueltos paso a paso. El flujo de ML4legos se aplica a los vinos, a dos ejemplos simulados, a la potabilidad del agua (previas iguales, umbral y equilibrado con SMOTE, sobremuestreo, submuestreo y NearMiss) y al sexo de los abulones, con gráficos de estrella para caracterizar las clases y el peso de cada predictora en las funciones discriminantes.',
    enlace: '#it-b4-d-03', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-21', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno D-02: Modelo de regresión logística multinomial',
    texto: 'La regresión logística con más de dos clases: uno contra el resto y la función <em>softmax</em>, odds ratios entre clases, entropía cruzada y métricas <em>macro</em>, <em>weighted</em> y <em>micro</em>, con ejemplos resueltos paso a paso. El flujo de ML4legos se aplica a los cultivares de vino, a la edad de los abulones (pesos de clase, regla de decisión y equilibrado con SMOTE, sobremuestreo, submuestreo y NearMiss) y a los dígitos manuscritos, con gráficos de estrella para caracterizar cada clase y el peso de cada predictora.',
    enlace: '#it-b4-d-02', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-21', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno D-01: Modelo de regresión logística binaria',
    texto: 'Empieza el aprendizaje supervisado: la función logística, los odds ratios, la máxima verosimilitud y la regularización, con ejemplos resueltos paso a paso. El flujo completo de ML4legos (<code>model_train</code>, <code>evaluate_predict</code>, <code>cv_models</code>, <code>variable_selection</code>, <code>optimize_model</code>, <code>predict_model</code>) se aplica al diagnóstico del cáncer de mama y al riesgo de ictus, con elección del umbral, pesos de clase, equilibrado de muestras (SMOTE, sobremuestreo y submuestreo aleatorios, NearMiss) y gráficos de estrella para caracterizar las clases y el peso de cada predictora.',
    enlace: '#it-b4-d-01', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-15', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno C-08: Otros modelos de cluster (GMM, DBSCAN, OPTICS y HDBSCAN)',
    texto: 'Mezclas gaussianas con el algoritmo EM paso a paso, BIC y AIC, y agrupación por densidad con DBSCAN, OPTICS y HDBSCAN. Los métodos se comparan con <em>compare_clusterings</em> de ML4legos y los grupos de los vinos se validan y caracterizan con <em>validate_clusters</em> y sus gráficos de estrella.',
    enlace: '#it-b3-c-08', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-15', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno C-07: Cluster jerárquico',
    texto: 'Distancias, métodos de enlace, dendrogramas y elección del número de grupos con las funciones de ML4legos (plot_dendrogram, hclust_selected_k, validate_clusters), con restricciones de conectividad, agrupación de variables y aplicaciones a vinos y opiniones de Google.',
    enlace: '#it-b3-c-07', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-15', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno C-06: K-medias y sus variantes',
    texto: 'El algoritmo de Lloyd paso a paso, k-means++, la elección del número de grupos y la validación de los grupos con las funciones de ML4legos (<code>Kmeans_selected_k</code>, <code>silhouette_plot</code>, <code>validate_clusters</code>), con gráficos de estrella por grupo y aplicaciones a vinos, lirios, dígitos y colores de una fotografía.',
    enlace: '#it-b3-c-06', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-15', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno C-05: Métodos avanzados de escalado multidimensional',
    texto: 'Isomap, LLE y sus variantes, t-SNE y spectral embedding con <code>ml.dimred</code> y <code>ml.plot_projections</code>: de la espiral y el rollo suizo a los dígitos, las caras de Olivetti y el cáncer de mama.',
    enlace: '#it-b3-c-05', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-15', tipo: 'paquete',
    titulo: 'ML4legos 0.1.5',
    texto: 'En <code>dimred</code>, el nuevo argumento <code>model_params</code> permite elegir el número de vecinos de Isomap, LLE, spectral embedding y UMAP y la variante de LLE; además guarda el tiempo de ajuste. <code>plot_projections</code> compara un mismo método con distintos ajustes.',
    enlace: 'https://github.com/jmsocuellamos/ML4legos/releases/tag/v0.1.5', enlaceTexto: 'Ver la release'
  },
  {
    fecha: '2026-12-14', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno C-04: Escalado multidimensional (MDS)',
    texto: 'Del mapa de España reconstruido a partir de los kilómetros entre ciudades al MDS clásico, métrico y no métrico con ML4legos, con aplicaciones a vinos, ventas semanales y caras.',
    enlace: '#it-b3-c-04', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-14', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno C-03: Otros métodos de componentes principales',
    texto: 'PCA aleatorizado, PCA incremental, Kernel PCA y FastICA con las funciones de ML4legos, explicados con gráficos y aplicados a dígitos con ruido, caras y expresión génica.',
    enlace: '#it-b3-c-03', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-14', tipo: 'paquete',
    titulo: 'ML4legos 0.1.4',
    texto: 'Toda la documentación de la librería pasa a inglés: web de documentación, README, ayuda de cada función (docstrings) y cuadernos de ejemplo.',
    enlace: 'https://github.com/jmsocuellamos/ML4legos/releases/tag/v0.1.4', enlaceTexto: 'Ver la release'
  },
  {
    fecha: '2026-12-14', tipo: 'paquete',
    titulo: 'ML4legos 0.1.3',
    texto: 'Todos los mensajes que muestra la librería al ejecutarse (avisos, tablas y gráficos) pasan a estar en inglés.',
    enlace: 'https://github.com/jmsocuellamos/ML4legos/releases/tag/v0.1.3', enlaceTexto: 'Ver la release'
  },
  {
    fecha: '2026-12-14', tipo: 'paquete',
    titulo: 'ML4legos 0.1.2',
    texto: 'Mejoras en la reducción de dimensión (<code>dimred</code>): el número de componentes por defecto es min(n, p) y la fiabilidad (trustworthiness) se calcula sobre una submuestra de 5 000 individuos, mucho más rápido.',
    enlace: 'https://pypi.org/project/ML4legos/0.1.2/', enlaceTexto: 'Ver en PyPI'
  },
  {
    fecha: '2026-12-14', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno C-01: Componentes principales (PCA)',
    texto: 'El PCA con las funciones de ML4legos, del fundamento geométrico a las aplicaciones con dígitos, caras, vinos, viviendas y expresión génica. Incluye los estudios de caso del antiguo C-02.',
    enlace: '#it-b3-c-01', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-13', tipo: 'cuaderno',
    titulo: 'Renovado el Bloque 02: Introducción a ML4legos',
    texto: 'Tres cuadernos nuevos: los bloques de ML4legos y el análisis exploratorio (B-01), modelos de clasificación y equilibrado de muestras (B-02) y un catálogo de 27 estudios de caso (B-03).',
    enlace: '#sec-b2', enlaceTexto: 'Ver el bloque'
  },
  {
    fecha: '2026-12-13', tipo: 'paquete',
    titulo: 'Disponible el paquete ML4legos',
    texto: 'La librería del curso ya está en PyPI (versión 0.1.1). Instálala en Colab con <code>!pip install ML4legos</code>.',
    enlace: 'https://jmsocuellamos.github.io/ML4legos/', enlaceTexto: 'Documentación'
  },
  {
    fecha: '2026-12-13', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno A-02: Introducción al aprendizaje automático',
    texto: 'Nuevo estilo, ejemplos gráficos y un miniproyecto final con las métricas de ML4legos.',
    enlace: '#it-b1-a-02', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-13', tipo: 'cuaderno',
    titulo: 'Renovado el cuaderno A-01: Fundamentos de matemáticas',
    texto: 'Vectores, matrices y transformaciones con ejemplos sencillos, gráficos y glosario.',
    enlace: '#it-b1-a-01', enlaceTexto: 'Ver el cuaderno'
  },
  {
    fecha: '2026-12-13', tipo: 'web',
    titulo: 'Requisitos previos y resultados del curso',
    texto: 'Qué conviene saber antes de empezar y qué sabrás hacer al terminar.',
    enlace: '#requisitos', enlaceTexto: 'Ver requisitos'
  },
  {
    fecha: '2026-12-11', tipo: 'paquete',
    titulo: 'Primera versión de ML4legos (0.1.0)',
    texto: 'Publicada la librería con la que construiremos los modelos por piezas sobre scikit-learn.',
    enlace: 'https://jmsocuellamos.github.io/ML4legos/', enlaceTexto: 'Documentación'
  },
  {
    fecha: '2026-12-11', tipo: 'web',
    titulo: 'Estrenamos la web del curso',
    texto: 'Todos los cuadernos, laboratorios y el proyecto final en un solo sitio, con el seguimiento de tu progreso brick a brick.'
  }
];
