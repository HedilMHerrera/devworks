"use client";
//import Image from "next/image";
//import SvgIcon from "@mui/material";
import { Paper, Container, Typography, Box, useMediaQuery } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import BoltIcon from "@mui/icons-material/Bolt";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import ButtonCustom from "./components/Button";
import SnakeIcon from "./snakeicon/SnakeIcon";
import LazyLoad from "./components/LazyLoad";
export default function Home() {
  const carouselItems = [
    "Introducción a Python",
    "Variables y Tipos de Datos",
    "Operadores",
    "Condicionales",
    "Bucles",
    "Listas y Diccionarios",
    "Funciones",
    "Manejo de Errores",
    "Archivos",
    "Módulos Básicos",
  ];

  const StepsInteractive = () => {
    const [activeStep, setActiveStep] = useState(null);
    const containerRef = useRef(null);
    const circleRefs = useRef([]);
    const [lines, setLines] = useState([]);
    const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
    const isMobile = useMediaQuery("(max-width:900px)");

    useEffect(() => {
      function compute() {
        const container = containerRef.current;
        if (!container) { return; }
        const crect = container.getBoundingClientRect();
        const newLines = [];
        for (let i = 0; i < (circleRefs.current?.length || 0) - 1; i++) {
          const a = circleRefs.current[i];
          const b = circleRefs.current[i + 1];
          if (!a || !b) { continue; }
          const ra = a.getBoundingClientRect();
          const rb = b.getBoundingClientRect();
          const cx1 = ra.left + ra.width / 2 - crect.left;
          const cy1 = ra.top + ra.height / 2 - crect.top;
          const cx2 = rb.left + rb.width / 2 - crect.left;
          const cy2 = rb.top + rb.height / 2 - crect.top;

          const vx = cx2 - cx1;
          const vy = cy2 - cy1;
          const dist = Math.sqrt(vx * vx + vy * vy) || 1;
          const ux = vx / dist;
          const uy = vy / dist;

          const r1 = Math.min(ra.width, ra.height) / 2;
          const r2 = Math.min(rb.width, rb.height) / 2;

          const x1 = cx1 + ux * r1;
          const y1 = cy1 + uy * r1;
          const x2 = cx2 - ux * r2;
          const y2 = cy2 - uy * r2;

          newLines.push({ x1, y1, x2, y2 });
        }
        setLines(newLines);
        setContainerSize({ width: Math.round(crect.width), height: Math.round(crect.height) });
      }

      compute();
      window.addEventListener("resize", compute);
      const ro = new ResizeObserver(compute);
      if (containerRef.current) { ro.observe(containerRef.current); }
      return () => {
        window.removeEventListener("resize", compute);
        ro.disconnect();
      };
    }, [circleRefs]);

    const Step = ({ idx, title, desc, Icon, refNode }) => (
      <Box
        onMouseEnter={() => setActiveStep(idx)}
        onMouseLeave={() => setActiveStep(null)}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          flex: { xs: "0 0 auto", md: "0 0 220px" },
          width: { xs: "100%", md: "auto" },
          px: { xs: 2, md: 0 },
        }}
      >
        <Box
          ref={refNode}
          sx={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", width: 96, zIndex: 3, mx: { xs: "auto", md: 0 }, my: { xs: 1, md: 0 } }}
        >
          <Box
            sx={{
              width: 84,
              height: 84,
              borderRadius: "50%",
              border: `2px solid ${activeStep === idx ? "#9cff00" : "rgba(255,255,255,0.08)"}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: activeStep === idx ? "0 0 40px rgba(156,255,0,0.15)" : "none",
              transition: "all 180ms ease",
              bgcolor: "transparent",
            }}
          >
            <Box sx={{ width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", color: activeStep === idx ? "#9cff00" : "rgba(255,255,255,0.7)" }}>
              <Icon />
            </Box>
          </Box>

          <Box sx={{ position: "absolute", right: -6, top: -6, width: 28, height: 28, borderRadius: "50%", bgcolor: activeStep === idx ? "#9cff00" : "rgba(255,255,255,0.06)", color: activeStep === idx ? "#071026" : "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, zIndex: 4 }}>
            {idx}
          </Box>
        </Box>

        <Typography sx={{ mt: 2, fontWeight: 800, color: activeStep === idx ? "#9cff00" : "common.white" }}>{title}</Typography>
        <Typography sx={{ mt: 1, color: "rgba(255,255,255,0.65)", textAlign: "center", maxWidth: 320 }}>{desc}</Typography>
      </Box>
    );

    const items = [
      { idx: 1, title: "Crea tu Cuenta", desc: "Regístrate gratis y selecciona tu perfil: Estudiante o Profesor.", Icon: PersonAddIcon },
      { idx: 2, title: "Elige tu Rol", desc: "Accede a cursos interactivos o crea aulas virtuales para gestionar a tus alumnos.", Icon: BoltIcon },
      { idx: 3, title: "Alcanza tus Metas", desc: "Domina el código con práctica y obtén métricas detalladas del éxito de tu clase.", Icon: RocketLaunchIcon },
    ];

    return (
      <Box sx={{ position: "relative" }}>
        <Box
          ref={containerRef}
          sx={{
            position: "relative",
            display: "flex",
            alignItems: { xs: "center", md: "center" },
            gap: { xs: 4, md: 2 },
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            px: { xs: 2, md: 0 },
          }}
        >
          {items.map((it, i) => (
            <Step key={it.idx} idx={it.idx} title={it.title} desc={it.desc} Icon={it.Icon} refNode={(el) => (circleRefs.current[i] = el)} />
          ))}

          <Box sx={{ position: "absolute", left: 0, top: 0, right: 0, bottom: 0, pointerEvents: "none", zIndex: 1 }}>
            {!isMobile && containerSize.width > 0 && containerSize.height > 0 && (
              <svg
                width="100%"
                height="100%"
                viewBox={`0 0 ${containerSize.width} ${containerSize.height}`}
                preserveAspectRatio="none"
                style={{ display: "block" }}
              >
                {lines.map((ln, i) => (
                  <line
                    key={i}
                    x1={ln.x1}
                    y1={ln.y1}
                    x2={ln.x2}
                    y2={ln.y2}
                    stroke={activeStep === i + 1 ? "#9cff00" : "rgba(255,255,255,0.06)"}
                    strokeWidth={activeStep === i + 1 ? 3 : 2}
                    strokeLinecap="round"
                    strokeDasharray={ln.len}
                    strokeDashoffset={activeStep === i + 1 ? 0 : ln.len}
                    style={{ transition: "stroke 820ms ease, stroke-width 800ms ease, stroke-dashoffset 1000ms ease" }}
                  />
                ))}
              </svg>
            )}
          </Box>
        </Box>
      </Box>
    );
  };
  const router = useRouter();
  return (
    <div>
      <style>{"body{overflow-x:hidden;}"}</style>
      <Paper
        square
        sx={{
          position: "relative",
          width: "100vw",
          marginLeft: "calc(50% - 50vw)",
          marginRight: "calc(50% - 50vw)",
          boxSizing: "border-box",
          bgcolor: "#071026",
          color: "common.white",
          py: { xs: 15, md: 20 },
          boxShadow: "none",
          border: "none",
        }}
      >

        <Box
          component="div"
          sx={{
            position: "absolute",
            left: "50%",
            top: 0,
            transform: "translateX(-50%)",
            width: "100vw",
            height: "100%",
            zIndex: 0,
            overflow: "hidden",
          }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            style={{ width: "100vw", height: "100%", objectFit: "cover", display: "block" }}
          >
            <source src="/hero.mp4" type="video/mp4" />
          </video>

          <Box
            component="div"
            sx={{ position: "absolute", inset: 0, bgcolor: "rgba(7,16,38,0.45)", zIndex: 1 }}
          />

          <Box
            component="div"
            sx={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: { xs: "45%", md: "35%" },
              background: "linear-gradient(to top, #040d24ff 0%, rgba(3, 13, 39, 0) 100%)",
              zIndex: 1,
              pointerEvents: "none",
            }}
          />
        </Box>
        <LazyLoad>
          <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                position: "relative",
              }}
            >

              <Box sx={{ width: { xs: "100%", md: "85%" }, ml: { md: 0 }, mr: { md: 0 } }}>
                <Typography
                  component="h1"
                  variant="h2"
                  sx={{
                    fontWeight: 600,
                    fontSize: { xs: "2.2rem", sm: "3rem", md: "4rem" },
                    lineHeight: 1.03,
                    mb: 4,
                  }}
                >
                PyCraft: La plataforma ideal para aprender y enseñar de forma interactiva.
                </Typography>

                <Typography
                  variant="body1"
                  sx={{ color: "background.contrastText", maxWidth: 680, mb: 4 }}
                >
                Crea cursos, asigna ejercicios, monitorea el progreso de tus
                estudiantes y lleva tus clases al siguiente nivel. Si eres
                estudiante, únte a un curso y demuestra tus habilidades.
                </Typography>

                <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                  <ButtonCustom
                    type="primary"
                    onClick={() => router.push("/login")}
                    sx={{
                      textTransform: "none",
                      px: 2,
                      py: 1,
                      borderRadius: 1,
                      fontWeight: 700,
                      minWidth: "auto",
                      width: "fit-content",
                      "&:hover": { backgroundColor: "#9cff00", transform: "translateY(-2px)" },
                    }}
                  >
                  Empieza Ahora
                  </ButtonCustom>

                  <ButtonCustom
                    type="secondary"
                    href="#"
                    sx={{
                      textTransform: "none",
                      px: 2,
                      py: 1,
                      borderRadius: 1,
                      fontWeight: 700,
                      minWidth: "auto",
                      width: "fit-content",
                      border: "1px solid rgba(255,255,255,0.06)",
                      backgroundColor: "transparent",
                      "&:hover": { backgroundColor: "rgba(255,255,255,0.04)", transform: "translateY(-2px)" },
                    }}
                  >
                  Leer más
                  </ButtonCustom>
                </Box>
              </Box>

              <Box
                aria-hidden
                sx={{
                  display: { xs: "none", md: "block" },
                  width: 420,
                  height: 420,
                  borderRadius: "50%",
                  background: "radial-gradient(circle at 30% 20%, rgba(21,142,86,0.12), rgba(6,16,30,0.0) 60%)",
                  position: "fixed",
                  right: -120,
                  top: -40,
                  filter: "blur(24px)",
                  zIndex: 0,
                  pointerEvents: "none",
                }}
              />
            </Box>
          </Container>
        </LazyLoad>
      </Paper>

      <LazyLoad>
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2, mb: 3 }}>
          <Box sx={{ position: "relative", overflow: "hidden", py: { xs: 1, md: 2 }, minHeight: 48 }}>
            <style>{"@keyframes scrollLeft { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }"}</style>

            <Box
              sx={{
                position: "absolute",
                left: 0,
                top: "50%",
                transform: "translateY(-50%)",
                display: "flex",
                gap: 4,
                alignItems: "center",
                whiteSpace: "nowrap",
                animation: "scrollLeft 60s linear infinite",
                width: "max-content",
                willChange: "transform",
              }}
            >
              {[...carouselItems, ...carouselItems].map((t, i) => (
                <Box key={"citem-" + i} sx={{ flex: "0 0 auto", px: 2, py: 0 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      color: "common.white",
                      fontWeight: 700,
                      fontSize: { xs: "1.2rem", md: "1.2rem" },
                      px: 2,
                      py: 0.5,
                      display: "inline-block",
                    }}
                  >
                    {t}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Box sx={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 72, pointerEvents: "none", background: "linear-gradient(to right, #071026 0%, rgba(7,16,38,0) 100%)" }} />
            <Box sx={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 72, pointerEvents: "none", background: "linear-gradient(to left, #071026 0%, rgba(7,16,38,0) 100%)" }} />
          </Box>
        </Container>
      </LazyLoad>
      <LazyLoad>
        <Container maxWidth="lg" sx={{ pb: 3 }}>
          <Box
            sx={{
              bgcolor: "#23340a",
              borderRadius: 3,
              p: { xs: 3, sm: 4, md: 5 },
              color: "common.white",
              border: "1px solid rgba(0,0,0,0.12)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                display: "flex",
                gap: 3,
                flexDirection: { xs: "column", md: "row" },
                alignItems: "flex-start",
                justifyContent: "space-between",
              }}
            >
              <Box sx={{ flex: 1, textAlign: { xs: "left", sm: "left" }, order: { xs: 1, md: 1 } }}>
                <Box
                  sx={{
                    display: "inline-block",
                    bgcolor: "rgba(143,243,0,0.08)",
                    px: 2,
                    py: 0.5,
                    borderRadius: 3,
                    mb: 2,
                  }}
                >
                  <Typography sx={{ color: "#9cff00", fontWeight: 800, fontSize: 12 }}>
                  ÚLTIMAS NOTICIAS
                  </Typography>
                </Box>

                <Typography
                  variant="h4"
                  sx={{
                    color: "#9cff00",
                    fontWeight: 800,
                    mt: 0.5,
                    mb: { xs: 1.5, sm: 1, md: 0 },
                    lineHeight: 1.08,
                    fontSize: { xs: "1.35rem", sm: "1.6rem", md: "2rem" },
                  }}
                >
                Nueva Función:
                  <br />Editor de código
                  <br />interactivo integrado
                </Typography>
              </Box>

              <Box
                sx={{
                  flex: 1,
                  display: "block",
                  px: { xs: 0, md: 4 },
                  mt: { xs: 2, md: 0 },
                  order: { xs: 3, md: 2 },
                }}
              >
                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.85)",
                    lineHeight: 1.6,
                    fontSize: { xs: 13, sm: 14, md: 16 },
                  }}
                >
                Escribe, ejecuta y prueba código Python directamente en la plataforma,
                sin necesidad de instalar nada. Disfruta de un entorno completo con ejemplos,
                guías y ejercicios interactivos para mejorar tus habilidades de programación
                de manera rápida y sencilla.
                </Typography>
              </Box>

              <Box
                sx={{
                  width: { xs: 96, md: 140 },
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  order: { xs: 2, md: 3 },
                  position: { xs: "absolute", md: "static" },
                  right: { xs: 16, md: "auto" },
                  top: { xs: 16, md: "auto" },
                  pointerEvents: "none",
                }}
              >
                <Box
                  component="img"
                  src="/image.png"
                  alt="Megáfono"
                  sx={{
                    width: { xs: 72, md: 120, lg: 120 },
                    height: { xs: 72, md: 120, lg: 120 },
                    objectFit: "contain",
                    display: "block",
                  }}
                />
              </Box>
            </Box>
          </Box>
        </Container>
      </LazyLoad>

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2, py: { xs: 6, md: 5 } }}>
        <LazyLoad delay={0} stagger={0}>
          <Box sx={{ textAlign: "left", mb: 6 }}>
            <Typography component="h2" variant="h4" sx={{ fontWeight: 800 }}>
              Para Estudiantes
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.65)", mt: 2 }}>
            Accede a materiales organizados, practica con actividades diseñadas y visualiza tu progreso para aprender con confianza.
            </Typography>
          </Box>
        </LazyLoad>

        <LazyLoad delay={300} stagger={120}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              gap: 4,
              width: "100%",
              mx: "auto",
              justifyItems: "stretch",
            }}
          >
            {[
              {
                title: "Cursos\nInteractivos",
                desc: "Accede a materiales, módulos y contenido del curso de forma organizada.",
              },
              {
                title: "Ejercicios\nPrácticos",
                desc: "Pon a prueba tus conocimientos con ejercicios diseñados para reforzar tu aprendizaje.",
              },
              {
                title: "Sigue\ntu Progreso",
                desc: "Visualiza tus calificaciones y avance en tiempo real para mantenerte motivado.",
              },
            ].map((item, idx) => (
              <Box
                key={idx}
                sx={{
                  p: 4,
                  borderRadius: 2,
                  bgcolor: "#141d2b",
                  color: "background.contrastText",
                  border: "1px solid rgba(255,255,255,0.03)",
                  minHeight: 200,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  position: "relative",
                  transition: "background-color 180ms ease, border-color 180ms ease, transform 180ms ease",
                  "&:hover": {
                    borderColor: "#9cff00",
                    backgroundColor: "#1b2430",
                    transform: "translateY(-6px) scale(1.02)",
                  },
                  "&:hover .cardTitle": {
                    transform: "scale(1.05)",
                  },
                  "&:hover .cardDesc": {
                    transform: "scale(1.02)",
                  },
                }}
              >
                {(item.title === "Cursos\nInteractivos" || item.title === "Ejercicios\nPrácticos" || item.title === "Sigue\ntu Progreso") && (
                  <Box
                    component="img"
                    src={
                      item.title === "Cursos\nInteractivos"
                        ? "/cursosI.png"
                        : item.title === "Ejercicios\nPrácticos"
                          ? "/ejersiciosP.png"
                          : "/sigueP.png"
                    }
                    alt={item.title}
                    sx={{
                      position: "absolute",
                      top: 5,
                      right: -5,
                      width: { xs: 170, sm: 170, md: 170 },
                      height: { xs: 130, sm: 130, md: 130 },
                      objectFit: "contain",
                      pointerEvents: "none",
                      display: { xs: "block", sm: "block" },
                      zIndex: 0,
                      opacity: 0.7,
                    }}
                  />
                )}

                <Box sx={{ position: "relative", zIndex: 1, mt:6 }}>
                  <Typography className="cardTitle" variant="h6" sx={{ fontWeight: 700, mb: 1, whiteSpace: "pre-line", color: "common.white", transition: "transform 180ms ease", transformOrigin: "left top" }}>
                    {item.title}
                  </Typography>

                  <Typography className="cardDesc" variant="body2" sx={{ color: "background.contrastText", mb: 2, transition: "transform 180ms ease", transformOrigin: "left top" }}>
                    {item.desc}
                  </Typography>
                </Box>

              </Box>
            ))}
          </Box>
        </LazyLoad>
      </Container>

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2, py: { xs: 6, md: 5 } }}>
        <LazyLoad delay={0} stagger={0}>
          <Box sx={{ textAlign: "left", mb: 6 }}>
            <Typography component="h2" variant="h4" sx={{ fontWeight: 800 }}>
              Para Profesores
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.65)", mt: 2 }}>
              Herramientas para gestionar aulas, seguir el rendimiento y potenciar la enseñanza.
            </Typography>
          </Box>
        </LazyLoad>

        <LazyLoad delay={300} stagger={120}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              gap: 4,
              width: "100%",
              mx: "auto",
              justifyItems: "stretch",
            }}
          >
            {[
              {
                title: "Gestión\nde Cursos",
                desc: "Crea y administra tus cursos, asigna estudiantes y organiza el contenido fácilmente.",
              },
              {
                title: "Evaluaciones\nPersonalizadas",
                desc: "Diseña, asigna y califica evaluaciones para medir el conocimiento de tus estudiantes.",
              },
              {
                title: "Reportes\nde Desempeño",
                desc: "Genera reportes detallados del progreso de tus grupos y estudiantes.",
              },
            ].map((item, idx) => (
              <Box
                key={idx}
                sx={{
                  p: 4,
                  borderRadius: 2,
                  bgcolor: "#141d2b",
                  color: "background.contrastText",
                  border: "1px solid rgba(255,255,255,0.03)",
                  minHeight: 200,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  position: "relative",
                  transition: "background-color 180ms ease, border-color 180ms ease, transform 180ms ease",
                  "&:hover": {
                    borderColor: "#c0f768ff",
                    backgroundColor: "#1b2430",
                    transform: "translateY(-6px) scale(1.02)",
                  },
                  "&:hover .cardTitle": {
                    transform: "scale(1.05)",
                  },
                  "&:hover .cardDesc": {
                    transform: "scale(1.02)",
                  },
                }}
              >

                {(item.title === "Gestión\nde Cursos" || item.title === "Evaluaciones\nPersonalizadas" || item.title === "Reportes\nde Desempeño") && (
                  <Box
                    component="img"
                    src={
                      item.title === "Gestión\nde Cursos"
                        ? "/gestionC.png"
                        : item.title === "Evaluaciones\nPersonalizadas"
                          ? "/evaluacionP.png"
                          : "/reportesD.png"
                    }
                    alt={item.title}
                    sx={{
                      position: "absolute",
                      top: 5,
                      right: -5,
                      width: { xs: 170, sm: 170, md: 170 },
                      height: { xs: 130, sm: 130, md: 130 },
                      objectFit: "contain",
                      pointerEvents: "none",
                      display: { xs: "block", sm: "block" },
                      zIndex: 0,
                      opacity: 0.7,
                    }}
                  />
                )}

                <Box sx={{ position: "relative", zIndex: 1, mt:6 }}>
                  <Typography className="cardTitle" variant="h6" sx={{ fontWeight: 700, mb: 1, whiteSpace: "pre-line", color: "common.white", transition: "transform 180ms ease", transformOrigin: "left top" }}>
                    {item.title}
                  </Typography>

                  <Typography className="cardDesc" variant="body2" sx={{ color: "background.contrastText", mb: 2, transition: "transform 180ms ease", transformOrigin: "left top" }}>
                    {item.desc}
                  </Typography>
                </Box>

              </Box>
            ))}
          </Box>
        </LazyLoad>
      </Container>

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2, py: { xs: 6, md: 8 } }}>
        <LazyLoad delay={0} stagger={0}>
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography component="h2" variant="h4" sx={{ fontWeight: 800 }}>
              ¿Cómo funciona?
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.65)", mt: 2, maxWidth: 680, mx: "auto" }}>
              Una plataforma unificada diseñada para conectar el aprendizaje con la enseñanza efectiva en 3 pasos.
            </Typography>
          </Box>
        </LazyLoad>

        <LazyLoad delay={300} stagger={120}>
          <StepsInteractive />
        </LazyLoad>
      </Container>

      <Box
        sx={{
          width: "100vw",
          marginLeft: "calc(50% - 50vw)",
          marginRight: "calc(50% - 50vw)",
          boxSizing: "border-box",
          bgcolor: "#071026",
          py: { xs: 4, md: 6 },
        }}
      >
        <LazyLoad>
          <Container maxWidth="lg">
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
                gap: 4,
                alignItems: "center",
                textAlign: "center",
              }}
            >
              {[
                { value: "2.4M+", label: "MIEMBROS" },
                { value: "180+", label: "LABORATORIOS" },
                { value: "300+", label: "PROYECTOS" },
                { value: "100+", label: "UNIVERSIDADES" },
              ].map((s, i) => (
                <Box key={i}>
                  <Typography
                    variant="h3"
                    sx={{
                      color: "#8ff300",
                      fontWeight: 800,
                      fontSize: { xs: "1.6rem", md: "2.4rem" },
                      lineHeight: 1,
                    }}
                  >
                    {s.value}
                  </Typography>

                  <Typography sx={{ color: "rgba(255,255,255,0.65)", mt: 0.5, fontSize: 12, letterSpacing: 1 }}>
                    {s.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Container>
        </LazyLoad>
      </Box>

      <LazyLoad>
        <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
          <Box sx={{ textAlign: "center" }}>
            <Typography component="h2" variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
              ¿Listo para empezar?
            </Typography>

            <Typography sx={{ color: "rgba(255,255,255,0.65)", mb: 4 }}>
            Forma parte de una comunidad global donde puedes aprender, codificar y hacer
            crecer tus habilidades.
            </Typography>

            <ButtonCustom
              type="primary"
              onClick={() => router.push("/login")}
              sx={{
                backgroundColor: "#8ff300",
                color: "rgba(0,18,23,0.95)",
                fontWeight: 700,
                width: "fit-content",
                minWidth: "auto",
                px: 3,
                py: 1,
                mx: "auto",
                display: "inline-flex",
                borderRadius: 1,
                boxShadow: "0 16px 32px rgba(143,243,0,0.12)",
                transition: "transform 200ms ease, box-shadow 200ms ease",
                "&:hover": { backgroundColor: "#9cff00", transform: "translateY(-2px)" },
              }}
            >
            Crear mi Cuenta Ahora
            </ButtonCustom>
          </Box>
        </Container>
      </LazyLoad>

      <Box>
        <LazyLoad>
          <Container maxWidth="lg" sx={{ pb: 4 }}>
            <Box sx={{ bgcolor: "#141d2b", color: "background.contrastText", border: "1px solid rgba(255,255,255,0.03)", borderRadius: 2, p: { xs: 3, md: 5 } }}>
              <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "2fr repeat(2, 1fr)" }, gap: 4 }}>
                <Box>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>

                    <SnakeIcon width={32} height={24} />
                    <Typography sx={{ fontWeight: 800 }}>Pycraft</Typography>
                  </Box>

                  <Typography sx={{ color: "rgba(255,255,255,0.6)", maxWidth: 420, mb: 2 }}>
                  La experiencia completa para enseñar y aprender python.
                  </Typography>
                </Box>

                <Box>
                  <Typography sx={{ fontWeight: 800, fontSize: 13, mb: 1 }}>Recursos</Typography>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                    {["Blog","Laboratorios"].map((t)=> (
                      <Typography
                        key={t}
                        component="a"
                        href="#"
                        sx={{
                          color: "rgba(255,255,255,0.6)",
                          fontSize: 14,
                          textDecoration: "none",
                          transition: "color 180ms ease, transform 180ms ease",
                          "&:hover": { color: "#9cff00", transform: "translateY(-2px)" },
                        }}
                      >
                        {t}
                      </Typography>
                    ))}
                  </Box>
                </Box>

                <Box>
                  <Typography sx={{ fontWeight: 800, fontSize: 13, mb: 1 }}>Plataforma</Typography>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                    {["Sobre nosotros","Contactanos"].map((t)=> (
                      <Typography
                        key={t}
                        component="a"
                        href="#"
                        sx={{
                          color: "rgba(255,255,255,0.6)",
                          fontSize: 14,
                          textDecoration: "none",
                          transition: "color 180ms ease, transform 180ms ease",
                          "&:hover": { color: "#9cff00", transform: "translateY(-2px)" },
                        }}
                      >
                        {t}
                      </Typography>
                    ))}
                  </Box>
                </Box>
              </Box>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mt: 2, gap: 2, flexWrap: "wrap" }}>
              <Box sx={{ display: "flex", gap: 3 }}>
                {[
                  { Icon: FacebookIcon, label: "Facebook", href: "#" },
                  { Icon: InstagramIcon, label: "Instagram", href: "#" },
                  { Icon: TwitterIcon, label: "X", href: "#" },
                  { Icon: LinkedInIcon, label: "LinkedIn", href: "#" },
                ].map((s, idx) => (
                  <Box
                    key={idx}
                    component="a"
                    href={s.href}
                    aria-label={s.label}
                    sx={{
                      color: "rgba(255,255,255,0.65)",
                      textDecoration: "none",
                      fontSize: 18,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      p: 0.5,
                      transition: "color 180ms ease, transform 180ms ease",
                      "&:hover": { color: "#9cff00", transform: "translateY(-2px)" },
                    }}
                  >
                    <s.Icon sx={{ fontSize: 18 }} />
                  </Box>
                ))}
              </Box>

              <Box sx={{ flexGrow: 1 }} />

              <Box sx={{ display: "flex", gap: 2, alignItems: "center", justifyContent: "center" }}>
                <Typography
                  component="a"
                  href="#"
                  sx={{
                    color: "rgba(255,255,255,0.55)",
                    fontSize: 13,
                    textDecoration: "none",
                    transition: "color 180ms ease, transform 180ms ease",
                    "&:hover": { color: "#9cff00", transform: "translateY(-2px)" },
                  }}
                >
                Política de Privacidad
                </Typography>
                <Typography
                  component="a"
                  href="#"
                  sx={{
                    color: "rgba(255,255,255,0.55)",
                    fontSize: 13,
                    textDecoration: "none",
                    transition: "color 180ms ease, transform 180ms ease",
                    "&:hover": { color: "#9cff00", transform: "translateY(-2px)" },
                  }}
                >
                Acuerdo de Usuario
                </Typography>
              </Box>

              <Typography sx={{ fontSize: 13, color: "rgba(255,255,255,0.6)" }}>© 2025 Pycraft</Typography>
            </Box>
          </Container>
        </LazyLoad>
      </Box>

    </div>
  );
}
