---
orden: 9
titulo: Control de asistencia
tipo: Sistema de asistencia con huella
categoria: sistema
estado: privado
icono: fingerprint
donde: Desarrollado en SGO-Peru
resumen: Control de asistencia para un hospital con lector de huella, turnos semanales, permisos y reportes en PDF.
tecnologias: React, Vite, TypeScript, ASP.NET Core 7, SQL Server
portada: ../../assets/asistencia-acceso.jpg
portadaAlt: Pantalla de acceso de AsistenciaSalud con usuario, contraseña y botón para el lector biométrico
funciones:
  - Marcación con lector biométrico de huella
  - Turnos de dos o cuatro marcaciones y horario semanal
  - Turnos nocturnos que cruzan la medianoche
  - Permisos y atenciones
  - Accesos por área y por rol
  - Reporte de asistencia exportable a PDF
  - Huellas guardadas con cifrado
---

El personal marca su entrada y su salida con el dedo. El sistema reconoce a la persona, muestra su foto y sus horas del día, y avisa si llegó tarde según su turno.

El administrador arma los horarios de cada empleado y saca reportes de hasta un año en PDF. Las huellas se guardan cifradas y nunca vuelven al navegador.
