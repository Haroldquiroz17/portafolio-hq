
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Database,
  Download,
  ExternalLink,
  GraduationCap,
  Lightbulb,
  ListChecks,
  LockKeyhole,
  MessageSquareText,
  Smartphone,
  Sparkles,
  Target,
  Trophy,
  UserRound,
  ChartNoAxesColumnIncreasing,
  Building2,
  BriefcaseBusiness,
} from "lucide-react";

import { Link } from "react-router-dom";
import "./SCTM.css";

// ========================================
// CONFIGURACIÓN DEL PROYECTO
// ========================================

const URL_SCTM_APK =
  "https://www.mediafire.com/file/e892hy2zcyq9a2d/Simulador_Contable_Tributario_Movil";

// ========================================
// MÓDULOS PRINCIPALES
// ========================================

const modulos = [
  {
    numero: "01",
    icono: BookOpen,
    titulo: "Casos contables y tributarios",
    descripcion:
      "Presenta 30 casos prácticos relacionados con situaciones contables y tributarias. El usuario selecciona sus respuestas y recibe una evaluación según sus resultados.",
    etiqueta: "30 casos prácticos",
  },
  {
    numero: "02",
    icono: ClipboardCheck,
    titulo: "Auditoría preventiva",
    descripcion:
      "Incluye 15 escenarios de auditoría en los que se deben identificar situaciones observadas y seleccionar las correcciones correspondientes.",
    etiqueta: "15 escenarios",
  },
  {
    numero: "03",
    icono: MessageSquareText,
    titulo: "Retroalimentación",
    descripcion:
      "Permite revisar las respuestas registradas, consultar explicaciones y reforzar el aprendizaje mediante la revisión de los casos y escenarios.",
    etiqueta: "Revisión de respuestas",
  },
  {
    numero: "04",
    icono: ChartNoAxesColumnIncreasing,
    titulo: "Resultados y progreso",
    descripcion:
      "Presenta los puntos acumulados, el avance de los módulos, la precisión de las respuestas y el nivel alcanzado por el usuario.",
    etiqueta: "Panel de resultados",
  },
];

// ========================================
// CARACTERÍSTICAS
// ========================================

const caracteristicas = [
  {
    icono: UserRound,
    titulo: "Acceso de usuario",
    descripcion:
      "Pantalla de inicio de sesión para ingresar a la aplicación y consultar el progreso asociado al usuario.",
  },
  {
    icono: Database,
    titulo: "Almacenamiento local",
    descripcion:
      "Conserva los resultados y el avance mediante AsyncStorage en el dispositivo.",
  },
  {
    icono: Target,
    titulo: "Evaluación por módulos",
    descripcion:
      "Organiza las actividades y calcula los resultados de acuerdo con las respuestas registradas.",
  },
  {
    icono: Trophy,
    titulo: "Puntos y niveles",
    descripcion:
      "Incorpora un sistema de puntuación para visualizar el desempeño y el avance conseguido.",
  },
  {
    icono: Lightbulb,
    titulo: "Aprendizaje mediante práctica",
    descripcion:
      "Combina ejercicios, identificación de situaciones y explicaciones para reforzar los conocimientos.",
  },
  {
    icono: Smartphone,
    titulo: "Experiencia móvil",
    descripcion:
      "Interfaz diseñada para utilizarse desde dispositivos Android, con navegación entre pantallas y módulos.",
  },
];

// ========================================
// TECNOLOGÍAS
// ========================================

const tecnologias = [
  {
    simbolo: "RN",
    nombre: "React Native",
    descripcion:
      "Desarrollo de la interfaz y las pantallas de la aplicación móvil.",
  },
  {
    simbolo: "EX",
    nombre: "Expo",
    descripcion:
      "Entorno y herramientas utilizadas durante el desarrollo y la compilación.",
  },
  {
    simbolo: "TS",
    nombre: "TypeScript",
    descripcion:
      "Tipado y organización de componentes, datos y lógica de la aplicación.",
  },
  {
    simbolo: "AS",
    nombre: "AsyncStorage",
    descripcion:
      "Persistencia local de información, resultados y progreso del usuario.",
  },
];

// ========================================
// COMPONENTE PRINCIPAL
// ========================================

export default function SCTM() {
  return (
    <div className="sctm-detalle">

      {/* =====================================
          PRESENTACIÓN PRINCIPAL
      ====================================== */}

      <section className="sctm-hero">
        <div className="sctm-fondo" aria-hidden="true">
          <span className="sctm-orbe sctm-orbe-uno" />
          <span className="sctm-orbe sctm-orbe-dos" />
          <span className="sctm-cuadricula" />
        </div>

        <div className="sctm-contenedor">
          <Link to="/proyectos" className="sctm-volver">
            <ArrowLeft size={17} />
            Volver a proyectos
          </Link>

          <div className="sctm-hero-grid">

            <div className="sctm-hero-texto">

              <div className="sctm-etiquetas">
                <span className="sctm-etiqueta">
                  <CheckCircle2 size={15} />
                  Prototipo funcional
                </span>

                <span className="sctm-etiqueta-secundaria">
                  Proyecto académico ficticio
                </span>
              </div>

              <p className="sctm-sobretitulo">
                PROYECTO MÓVIL · SCTM
              </p>

              <h1>
                SCTM <span>.</span>
              </h1>

              <h2 className="sctm-hero-subtitulo">
                Simulador Contable y Tributario Móvil
              </h2>

              <p className="sctm-resumen">
                Aplicación móvil propuesta en el marco de un
                proyecto de investigación académica, orientada
                a la práctica contable, tributaria y de auditoría
                preventiva. Desarrollada como solución tecnológica
                demostrativa para una empresa ficticia.
              </p>

              <div className="sctm-hero-acciones">
                <a
                  href={URL_SCTM_APK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sctm-boton sctm-boton-principal"
                >
                  <Download size={19} />
                  Descargar aplicación
                  <ExternalLink size={16} />
                </a>

                <a
                  href="#sctm-modulos"
                  className="sctm-boton sctm-boton-secundario"
                >
                  Explorar módulos
                  <ArrowRight size={18} />
                </a>
              </div>

              {/* =====================================
                  ACCESO DEMOSTRATIVO
              ====================================== */}

              <div className="sctm-acceso-demo">
                <div className="sctm-acceso-demo-icono">
                  <UserRound size={21} />
                </div>

                <div className="sctm-acceso-demo-contenido">
                  <strong>¿Quieres probar la aplicación?</strong>

                  <p>
                    Puedes ingresar utilizando la siguiente
                    cuenta de demostración:
                  </p>

                  <div className="sctm-acceso-demo-datos">
                    <div>
                      <span>Usuario</span>
                      <strong>Prueba</strong>
                    </div>

                    <div>
                      <span>Contraseña</span>
                      <strong>P1234567</strong>
                    </div>
                  </div>

                  <small>
                    Cuenta de acceso demostrativo para explorar
                    las funcionalidades del aplicativo.
                  </small>
                </div>
              </div>

              <div className="sctm-datos">
                <div>
                  <span className="sctm-dato-titulo">
                    Tipo de proyecto
                  </span>

                  <strong>
                    Prototipo móvil Android académico
                  </strong>
                </div>

                <div>
                  <span className="sctm-dato-titulo">
                    Tecnologías
                  </span>

                  <strong>
                    React Native · Expo · TypeScript
                  </strong>
                </div>
              </div>

            </div>

            <div className="sctm-hero-visual">
              <div className="sctm-dispositivo">
                <div className="sctm-dispositivo-marco">
                  <div className="sctm-dispositivo-camara" />

                  <img
                    src="/images/proyectos/sctm.png"
                    alt="Vista previa de la aplicación SCTM"
                    className="sctm-imagen-principal"
                  />

                  <div className="sctm-dispositivo-indicador" />
                </div>

                <div className="sctm-dispositivo-pie">
                  <Smartphone size={17} />
                  Aplicación móvil SCTM
                </div>
              </div>

              <div className="sctm-flotante sctm-flotante-modulos">
                <div className="sctm-flotante-icono">
                  <ClipboardList size={20} />
                </div>

                <div>
                  <strong>4 módulos</strong>
                  <span>Aprendizaje organizado</span>
                </div>
              </div>

              <div className="sctm-flotante sctm-flotante-progreso">
                <Sparkles size={20} />
                <span>Seguimiento del progreso</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =====================================
          CONTEXTO ACADÉMICO Y PARTICIPACIÓN
      ====================================== */}

      <section className="sctm-seccion sctm-contexto">
        <div className="sctm-contenedor">

          <div className="sctm-contexto-cabecera">
            <span className="sctm-numero-seccion">
              01 / CONTEXTO ACADÉMICO
            </span>

            <h2>
              Una propuesta académica convertida en
              <span> solución tecnológica.</span>
            </h2>

            <p>
              SCTM forma parte de un proyecto de investigación
              académica desarrollado por estudiantes del VI
              ciclo de la carrera de Contabilidad del I.E.S.
              República Federal de Alemania, en Chiclayo.
            </p>
          </div>

          <div className="sctm-contexto-grid">

            <article className="sctm-contexto-card">
              <div className="sctm-contexto-icono">
                <GraduationCap size={25} />
              </div>

              <span>01 / ORIGEN</span>

              <h3>Proyecto de investigación</h3>

              <p>
                La iniciativa surge como parte de una actividad
                académica en la que se plantea la creación de
                una empresa ficticia y una solución digital
                relacionada con el ámbito contable y tributario.
              </p>
            </article>

            <article className="sctm-contexto-card">
              <div className="sctm-contexto-icono">
                <Building2 size={25} />
              </div>

              <span>02 / INSTITUCIÓN</span>

              <h3>
                I.E.S. República Federal de Alemania
              </h3>

              <p>
                Institución educativa de educación superior
                vinculada al desarrollo de esta iniciativa
                académica en la ciudad de Chiclayo, Lambayeque.
              </p>
            </article>

            <article className="sctm-contexto-card sctm-contexto-card-destacado">
              <div className="sctm-contexto-icono">
                <BriefcaseBusiness size={25} />
              </div>

              <span>03 / MI PARTICIPACIÓN</span>

              <h3>Asesor tecnológico</h3>

              <p>
                En esta iniciativa asumo el rol de asesor
                tecnológico, brindando orientación y apoyo
                en el planteamiento y desarrollo de la
                aplicación móvil, aportando conocimientos
                técnicos para convertir la propuesta
                académica en un prototipo funcional.
              </p>

              <div className="sctm-contexto-rol">
                <CheckCircle2 size={16} />
                Participación como asesor tecnológico
              </div>
            </article>

          </div>

          <div className="sctm-contexto-aclaracion">
            <div className="sctm-contexto-aclaracion-icono">
              <Lightbulb size={21} />
            </div>

            <div>
              <strong>Sobre la naturaleza del proyecto</strong>

              <p>
                La empresa y la aplicación SCTM son ficticias
                y forman parte de una propuesta académica
                de investigación. La aplicación se presenta
                como un prototipo funcional demostrativo,
                desarrollado para representar la solución
                tecnológica planteada.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* =====================================
          DESCRIPCIÓN DEL PROYECTO
      ====================================== */}

      <section className="sctm-seccion">
        <div className="sctm-contenedor">

          <div className="sctm-descripcion-grid">

            <div className="sctm-titulo-seccion">
              <span className="sctm-numero-seccion">
                02 / SOBRE EL PROYECTO
              </span>

              <h2>
                Practicar, evaluar y reforzar conocimientos
                <span> desde el móvil.</span>
              </h2>
            </div>

            <div className="sctm-descripcion-texto">
              <p>
                SCTM es una aplicación móvil concebida como
                parte de una propuesta académica de investigación
                de estudiantes del sexto ciclo de Contabilidad
                del I.E.S. República Federal de Alemania,
                en Chiclayo. El proyecto contempla la creación
                de una empresa ficticia y el desarrollo de
                una solución tecnológica orientada al ámbito
                contable y tributario.
              </p>

              <p>
                Mi participación en esta iniciativa corresponde
                al rol de asesor tecnológico, aportando
                orientación y conocimientos técnicos para
                el planteamiento y desarrollo de la aplicación.
                La solución integra casos contables y tributarios,
                escenarios de auditoría, retroalimentación
                y un panel de resultados.
              </p>

              <p>
                El resultado es un prototipo funcional para
                dispositivos Android, que permite representar
                la propuesta tecnológica mediante módulos
                interactivos, almacenamiento local y
                seguimiento del progreso del usuario.
              </p>
            </div>

          </div>

          <div className="sctm-cifras">

            <article className="sctm-cifra">
              <div className="sctm-cifra-icono">
                <BookOpen size={22} />
              </div>

              <strong>30 casos prácticos</strong>

              <span>
                Actividades contables y tributarias
              </span>
            </article>

            <article className="sctm-cifra">
              <div className="sctm-cifra-icono">
                <ClipboardCheck size={22} />
              </div>

              <strong>15 escenarios</strong>

              <span>
                Ejercicios de auditoría preventiva
              </span>
            </article>

            <article className="sctm-cifra">
              <div className="sctm-cifra-icono">
                <ChartNoAxesColumnIncreasing size={22} />
              </div>

              <strong>4 módulos</strong>

              <span>
                Actividades, revisión y resultados
              </span>
            </article>

          </div>
        </div>
      </section>

      {/* =====================================
          MÓDULOS PRINCIPALES
      ====================================== */}

      <section
        className="sctm-seccion sctm-modulos"
        id="sctm-modulos"
      >
        <div className="sctm-contenedor">

          <div className="sctm-cabecera-seccion">
            <span className="sctm-numero-seccion">
              03 / ESTRUCTURA DE LA APLICACIÓN
            </span>

            <h2>
              Cuatro módulos para una experiencia
              <span> de aprendizaje integral.</span>
            </h2>

            <p>
              Cada módulo cumple una función dentro del recorrido:
              resolver actividades, identificar situaciones,
              revisar explicaciones y consultar el desempeño.
            </p>
          </div>

          <div className="sctm-modulos-grid">
            {modulos.map((modulo) => {
              const Icono = modulo.icono;

              return (
                <article
                  className="sctm-modulo-card"
                  key={modulo.numero}
                >
                  <div className="sctm-modulo-superior">
                    <div className="sctm-modulo-icono">
                      <Icono size={24} />
                    </div>

                    <span>{modulo.numero}</span>
                  </div>

                  <h3>{modulo.titulo}</h3>

                  <p>{modulo.descripcion}</p>

                  <div className="sctm-modulo-etiqueta">
                    <CheckCircle2 size={15} />
                    {modulo.etiqueta}
                  </div>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* =====================================
          FUNCIONAMIENTO Y EVALUACIÓN
      ====================================== */}

      <section className="sctm-seccion">
        <div className="sctm-contenedor">

          <div className="sctm-funcionamiento-grid">

            <div className="sctm-funcionamiento-texto">
              <span className="sctm-numero-seccion">
                04 / EXPERIENCIA DE APRENDIZAJE
              </span>

              <h2>
                Un recorrido que combina práctica y
                <span> evaluación.</span>
              </h2>

              <p>
                El usuario puede ingresar a los módulos disponibles,
                resolver las actividades y consultar los resultados
                registrados por la aplicación.
              </p>

              <p>
                En los ejercicios evaluados, la puntuación depende
                de los criterios de respuesta establecidos para
                cada actividad. La información se utiliza para
                alimentar el panel de resultados y la
                retroalimentación.
              </p>

              <div className="sctm-funcionamiento-nota">
                <Lightbulb size={21} />

                <span>
                  La retroalimentación permite revisar las
                  respuestas y consultar explicaciones para
                  reforzar la comprensión de los ejercicios.
                </span>
              </div>
            </div>

            <div className="sctm-recorrido-panel">
              <div className="sctm-recorrido-cabecera">
                <div className="sctm-recorrido-icono">
                  <GraduationCap size={22} />
                </div>

                <div>
                  <strong>Recorrido de aprendizaje</strong>
                  <span>Etapas de uso de SCTM</span>
                </div>
              </div>

              <div className="sctm-recorrido-lista">

                <div className="sctm-recorrido-item">
                  <span className="sctm-recorrido-numero">01</span>

                  <div className="sctm-recorrido-item-icono">
                    <LockKeyhole size={19} />
                  </div>

                  <div>
                    <strong>Ingresar</strong>
                    <span>
                      Acceder a la aplicación mediante el usuario.
                    </span>
                  </div>
                </div>

                <div className="sctm-recorrido-item">
                  <span className="sctm-recorrido-numero">02</span>

                  <div className="sctm-recorrido-item-icono">
                    <ListChecks size={19} />
                  </div>

                  <div>
                    <strong>Resolver actividades</strong>
                    <span>
                      Desarrollar casos y escenarios de los módulos.
                    </span>
                  </div>
                </div>

                <div className="sctm-recorrido-item">
                  <span className="sctm-recorrido-numero">03</span>

                  <div className="sctm-recorrido-item-icono">
                    <MessageSquareText size={19} />
                  </div>

                  <div>
                    <strong>Revisar respuestas</strong>
                    <span>
                      Consultar explicaciones y retroalimentación.
                    </span>
                  </div>
                </div>

                <div className="sctm-recorrido-item">
                  <span className="sctm-recorrido-numero">04</span>

                  <div className="sctm-recorrido-item-icono">
                    <Trophy size={19} />
                  </div>

                  <div>
                    <strong>Consultar resultados</strong>
                    <span>
                      Visualizar puntos, progreso y desempeño.
                    </span>
                  </div>
                </div>

              </div>

              <div className="sctm-recorrido-pie">
                <CheckCircle2 size={18} />
                Actividades y resultados organizados por módulos
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =====================================
          CARACTERÍSTICAS
      ====================================== */}

      <section className="sctm-seccion sctm-caracteristicas">
        <div className="sctm-contenedor">

          <div className="sctm-cabecera-seccion">
            <span className="sctm-numero-seccion">
              05 / CARACTERÍSTICAS PRINCIPALES
            </span>

            <h2>
              Funcionalidades que complementan la
              <span> experiencia móvil.</span>
            </h2>

            <p>
              La aplicación integra herramientas para gestionar
              el acceso, conservar información y presentar
              el avance del usuario.
            </p>
          </div>

          <div className="sctm-caracteristicas-grid">
            {caracteristicas.map((caracteristica, indice) => {
              const Icono = caracteristica.icono;

              return (
                <article
                  className="sctm-caracteristica-card"
                  key={caracteristica.titulo}
                >
                  <div className="sctm-caracteristica-superior">
                    <div className="sctm-caracteristica-icono">
                      <Icono size={23} />
                    </div>

                    <span>
                      {String(indice + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{caracteristica.titulo}</h3>

                  <p>{caracteristica.descripcion}</p>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* =====================================
          RESULTADOS Y PROGRESO
      ====================================== */}

      <section className="sctm-seccion">
        <div className="sctm-contenedor">

          <div className="sctm-resultados-grid">

            <div className="sctm-resultados-texto">
              <span className="sctm-numero-seccion">
                06 / SEGUIMIENTO DEL DESEMPEÑO
              </span>

              <h2>
                El progreso también forma parte del
                <span> aprendizaje.</span>
              </h2>

              <p>
                El cuarto módulo reúne la información generada
                durante las actividades y permite consultar
                indicadores relacionados con el desempeño
                del usuario.
              </p>

              <p>
                Entre los datos presentados se encuentran los
                puntos acumulados, el avance de los módulos,
                la precisión de las respuestas y el nivel
                alcanzado.
              </p>

              <div className="sctm-indicadores">
                <div>
                  <CheckCircle2 size={18} />
                  Puntos acumulados
                </div>

                <div>
                  <CheckCircle2 size={18} />
                  Avance por módulos
                </div>

                <div>
                  <CheckCircle2 size={18} />
                  Precisión de respuestas
                </div>

                <div>
                  <CheckCircle2 size={18} />
                  Nivel de desempeño
                </div>
              </div>
            </div>

            <div className="sctm-resultados-panel">
              <div className="sctm-resultados-cabecera">
                <div className="sctm-resultados-cabecera-icono">
                  <ChartNoAxesColumnIncreasing size={22} />
                </div>

                <div>
                  <strong>Panel de resultados</strong>
                  <span>Indicadores de progreso</span>
                </div>
              </div>

              <div className="sctm-resultados-elemento">
                <div className="sctm-resultados-elemento-icono">
                  <Trophy size={19} />
                </div>

                <div>
                  <strong>Puntos acumulados</strong>
                  <span>Registro de puntuación</span>
                </div>
              </div>

              <div className="sctm-resultados-elemento">
                <div className="sctm-resultados-elemento-icono">
                  <Target size={19} />
                </div>

                <div>
                  <strong>Precisión</strong>
                  <span>Desempeño en las actividades</span>
                </div>
              </div>

              <div className="sctm-resultados-elemento">
                <div className="sctm-resultados-elemento-icono">
                  <ChartNoAxesColumnIncreasing size={19} />
                </div>

                <div>
                  <strong>Progreso</strong>
                  <span>Avance de los módulos</span>
                </div>
              </div>

              <div className="sctm-resultados-elemento">
                <div className="sctm-resultados-elemento-icono">
                  <GraduationCap size={19} />
                </div>

                <div>
                  <strong>Nivel alcanzado</strong>
                  <span>Indicador del desempeño general</span>
                </div>
              </div>

              <div className="sctm-resultados-pie">
                <Database size={17} />
                Información conservada localmente
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =====================================
          TECNOLOGÍAS UTILIZADAS
      ====================================== */}

      <section className="sctm-seccion sctm-tecnologias">
        <div className="sctm-contenedor">

          <div className="sctm-tecnologias-grid">

            <div>
              <span className="sctm-numero-seccion">
                07 / DESARROLLO
              </span>

              <h2>
                Tecnologías utilizadas en el desarrollo
                <span> móvil.</span>
              </h2>

              <p>
                SCTM utiliza herramientas del ecosistema
                JavaScript y React Native para construir
                una aplicación organizada, con componentes
                tipados y almacenamiento local.
              </p>
            </div>

            <div className="sctm-tecnologias-lista">
              {tecnologias.map((tecnologia) => (
                <article
                  className="sctm-tecnologia"
                  key={tecnologia.nombre}
                >
                  <div className="sctm-tecnologia-simbolo">
                    <span>{tecnologia.simbolo}</span>
                  </div>

                  <div>
                    <strong>{tecnologia.nombre}</strong>

                    <p>{tecnologia.descripcion}</p>
                  </div>
                </article>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* =====================================
          DESCARGA DE LA APLICACIÓN
      ====================================== */}

      <section className="sctm-seccion sctm-descarga">
        <div className="sctm-contenedor">

          <div className="sctm-descarga-card">

            <div className="sctm-descarga-icono">
              <Smartphone size={27} />
            </div>

            <span className="sctm-numero-seccion">
              PROTOTIPO FUNCIONAL DISPONIBLE PARA ANDROID
            </span>

            <h2>
              Conoce SCTM desde tu
              <span> dispositivo móvil.</span>
            </h2>

            <p>
              Descarga el instalador APK y prueba la aplicación
              para explorar sus módulos, desarrollar actividades
              y conocer su sistema de resultados.
            </p>

            <div className="sctm-descarga-nota">
              <Download size={19} />

              <span>
                La instalación se realiza mediante el archivo APK.
                La descarga se encuentra alojada en MediaFire.
              </span>
            </div>

            <div className="sctm-descarga-acciones">
              <a
                href={URL_SCTM_APK}
                target="_blank"
                rel="noopener noreferrer"
                className="sctm-boton sctm-boton-principal"
              >
                Descargar APK
                <Download size={18} />
              </a>

              <Link
                to="/proyectos"
                className="sctm-boton sctm-boton-secundario"
              >
                <ArrowLeft size={17} />
                Volver a proyectos
              </Link>
            </div>

            <div className="sctm-descarga-aclaracion">
              <Smartphone size={17} />

              <span>
                Aplicación móvil Android. No es una página web
                ni requiere abrirse desde un navegador para
                utilizar sus módulos.
              </span>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
