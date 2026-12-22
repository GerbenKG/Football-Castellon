(() => {
  'use strict';
  const translations = {
    'Skip to content':'Saltar al contenido','Opening the clubhouse…':'Abriendo el club…','Your club':'Tu club','Clubhouse':'Club','Matches':'Partidos','Squad':'Equipo','Play a Game':'Jugar','My Club':'Mi club','Club Office':'Gestión del club','THE CLUBHOUSE':'EL CLUB','Good football.':'Buen fútbol.','Better company.':'Mejor compañía.','CASTELLÓN · SPAIN':'CASTELLÓN · ESPAÑA','Sign out':'Cerrar sesión',
    'Your membership':'Tu membresía','Your football, your season ticket and your payments.':'Tu fútbol, tu abono de temporada y tus pagos.','Language / Idioma':'Idioma','Preferred language':'Idioma preferido','Choose the language used across your club experience.':'Elige el idioma de toda tu experiencia en el club.','Display language':'Idioma de visualización','Edit my details':'Editar mis datos','FC Castellón member':'Miembro del FC Castellón','Your appearances':'Tus partidos','This season':'Esta temporada','Attendance streak':'Racha de asistencia','Consecutive recorded matches':'Partidos consecutivos registrados','Recorded goals':'Goles registrados','From board match reports':'Según los informes del club','Outstanding':'Pendiente','open items':'pagos pendientes','Your payments':'Tus pagos','Only you and authorised board members can see these details.':'Solo tú y los miembros autorizados de la directiva pueden ver estos datos.','Sending payment and confirming payment are separate steps. Use “I’ve sent payment” after making a transfer; the treasurer will check it before clearing your balance.':'Enviar un pago y confirmarlo son pasos distintos. Pulsa «He enviado el pago» después de hacer la transferencia; el tesorero la comprobará antes de actualizar tu saldo.','Your season ticket':'Tu abono de temporada','No current season':'No hay temporada activa','Confirmed':'Confirmado','Awaiting payment':'Pendiente de pago','Pay per game':'Pago por partido','Your ticket covers match fees for this season.':'Tu abono cubre las cuotas de los partidos de esta temporada.','Your match fees are tracked individually. Contact the treasurer if you’d like a season ticket.':'Las cuotas de tus partidos se registran individualmente. Contacta con el tesorero si quieres un abono de temporada.','Your upcoming football':'Tus próximos partidos','Your next match is waiting':'Tu próximo partido te espera','Put your name down in Matches.':'Apúntate en Partidos.','No payment items':'No hay pagos','Your season ticket and match fees will appear here.':'Aquí aparecerán tu abono y las cuotas de los partidos.','I’ve sent payment':'He enviado el pago','Written off · No follow-up':'Anulado · Sin seguimiento','Open':'Pendiente','Try again':'Intentar de nuevo','Loading your payments':'Cargando tus pagos','Please wait a moment.':'Espera un momento.',
    'Your next match. Your teammates. Your club.':'Tu próximo partido. Tus compañeros. Tu club.','Everything that brings us together, in one place.':'Todo lo que nos une, en un solo lugar.','For the football.':'Por el fútbol.','For the people.':'Por las personas.','Welcome to the clubhouse':'Te damos la bienvenida al club','Your place at the club.':'Tu sitio en el club.','Sign in to join the next game, catch up with the squad and keep your season on track.':'Inicia sesión para apuntarte al próximo partido, seguir al equipo y estar al día esta temporada.','Continue with Google':'Continuar con Google','For invited club members. Use the email address registered with the club.':'Solo para miembros invitados. Utiliza el correo electrónico registrado en el club.','Put your name down for the next match.':'Apúntate al próximo partido.','Follow the squad and your season stats.':'Sigue al equipo y tus estadísticas.','Stay on top of your payments.':'Mantén tus pagos al día.',
    'Upcoming':'Próximos','Past matches':'Partidos anteriores','Upcoming matches':'Próximos partidos','Past':'Anteriores','Today':'Hoy','Tomorrow':'Mañana','Yesterday':'Ayer','You’re playing':'Vas a jugar','You’re not playing':'No vas a jugar','Waiting list':'Lista de espera','Signed up':'Inscrito','Opted out':'No participas','Join match':'Apuntarme','I’m playing':'Voy a jugar','I’m not playing':'No voy a jugar','Confirm you’re not playing?':'¿Confirmas que no vas a jugar?','Yes, I’m out':'Sí, no juego','You’ll be marked as not playing for this match. If you’re currently signed up, your place will be released and may be offered to someone on the waiting list.':'Se indicará que no juegas este partido. Si ya estabas apuntado, liberarás tu plaza y podrá asignarse a alguien de la lista de espera.','You’re on the waiting list.':'Estás en la lista de espera.','You’re signed up to play.':'Te has apuntado al partido.','You’ve opted out of this match.':'Has indicado que no jugarás este partido.','Club data refreshed.':'Datos del club actualizados.','Language updated.':'Idioma actualizado.','Unable to save language preference.':'No se pudo guardar el idioma.',
    'Find a teammate…':'Buscar compañero…','Sort':'Ordenar','Appearances':'Partidos jugados','Name A–Z':'Nombre A–Z','No players found':'No se han encontrado jugadores','Try another name.':'Prueba con otro nombre.','Club player':'Jugador del club','You':'Tú','One club. All of us.':'Un club. Todos juntos.','The people who make the football happen.':'Las personas que hacen posible el fútbol.','Meet the club':'Conoce al equipo','Manage players':'Gestionar jugadores','Former player':'Exjugador','Guest':'Invitado','Player':'Jugador','Club member':'Miembro del club',
    'Your season ticket and match fees will appear here.':'Aquí aparecerán tu abono y las cuotas de los partidos.','Match fee':'Cuota del partido','Season ticket':'Abono de temporada','No current season':'No hay temporada activa','Your account isn’t linked to a player yet. Ask a board member to link your existing squad record before signing up.':'Tu cuenta aún no está vinculada a un jugador. Pide a un miembro de la directiva que vincule tu ficha antes de apuntarte.','Your football story starts here.':'Tu historia futbolística empieza aquí.','Recent appearances':'Últimos partidos','This page isn’t in your profile':'Esta sección no está incluida en tu perfil','A Club owner can update your page access. Your own membership and payments remain available.':'El propietario del club puede modificar tus permisos. Seguirás teniendo acceso a tu membresía y tus pagos.','Go to My Club':'Ir a Mi club',
    'Overview':'Resumen','Finances':'Finanzas','People':'Personas','Appearance':'Apariencia','Club board':'Directiva','Club treasurer':'Tesorero del club','Match organiser':'Organizador de partidos','Read-only member':'Miembro de solo lectura','Full access':'Acceso completo','Your club responsibilities':'Tus responsabilidades en el club','Your personal payments are in My Club.':'Tus pagos personales están en Mi club.','Open finances':'Abrir finanzas','Upcoming':'Próximos','Past matches':'Partidos anteriores','Choose a match to manage its players, teams and result.':'Elige un partido para gestionar sus jugadores, equipos y resultado.','New match':'Nuevo partido','Save changes':'Guardar cambios','Cancel':'Cancelar','Save':'Guardar','Close':'Cerrar','Delete':'Eliminar','Edit':'Editar','Search':'Buscar','Name':'Nombre','Date':'Fecha','Time':'Hora','Location':'Lugar','Venue':'Lugar','Status':'Estado','Actions':'Acciones','Loading…':'Cargando…','Something went wrong. Please try again.':'Algo ha salido mal. Inténtalo de nuevo.','Your session ended. Please sign in again.':'Tu sesión ha caducado. Inicia sesión de nuevo.','Saved to the club.':'Guardado en el club.','Choose a teammate first.':'Primero elige a un compañero.','Your vote is in.':'Tu voto se ha registrado.','Continue':'Continuar','Publish update':'Publicar aviso','Remove update':'Eliminar aviso','Remove this update?':'¿Eliminar este aviso?','It will disappear from the club noticeboard.':'Desaparecerá del tablón del club.','A word from the board':'Un mensaje de la directiva','Share something with the whole club.':'Comparte un mensaje con todo el club.','Title':'Título','Club update':'Novedades del club','Match settings':'Configuración del partido','Set the capacity and what your players need to know.':'Establece el aforo y la información para los jugadores.','Player capacity (leave empty for no limit)':'Número máximo de jugadores (vacío = sin límite)','Match notes':'Notas del partido','A full match gets a waiting list. When a player withdraws or you increase capacity, waiting players are added automatically in order.':'Si se completa el aforo, se crea una lista de espera. Si alguien se retira o aumentas el aforo, se incorporarán jugadores automáticamente por orden.',
    'The final whistle':'Final del partido','Record the result and goalscorers to build the club’s history.':'Registra el resultado y los goleadores para crear la historia del club.','Record result':'Registrar resultado','Edit result':'Editar resultado','The final score':'Resultado final','Only record what happened on the pitch.':'Registra únicamente lo que ocurrió en el campo.','Team A':'Equipo A','Team B':'Equipo B','Match report (optional)':'Crónica del partido (opcional)','Add goalscorers (optional)':'Añadir goleadores (opcional)','Save result':'Guardar resultado','Voting log':'Registro de votos','Each entry shows the club and outcome that actually received the vote.':'Cada entrada muestra el club y el resultado del voto.','No votes yet. Be the first to join in.':'Todavía no hay votos. ¡Sé el primero!','Thank you for':'Gracias por','Your vote has been counted.':'Tu voto se ha contabilizado.','Your vote has been added to the club totals.':'Tu voto se ha añadido al recuento del club.','Your club details':'Tus datos del club','Your photo appears around the club. Contact details stay private.':'Tu foto aparecerá en el club. Tus datos de contacto son privados.','Contact email':'Correo electrónico de contacto','Phone':'Teléfono','Birthday (DD/MM)':'Cumpleaños (DD/MM)','Preferred position':'Posición preferida','Choose a position':'Elige una posición','Goalkeeper':'Portero','Defender':'Defensa','Midfielder':'Centrocampista','Forward':'Delantero','Anywhere':'Cualquier posición','Preferred shirt number':'Número de camiseta preferido','Only the day and month are saved. Your birth year is never requested or displayed. Your birthday will appear to club members in the Clubhouse.':'Solo se guardan el día y el mes. Nunca se solicita ni se muestra el año de nacimiento. Tu cumpleaños aparecerá a los miembros del club.','Position and preferred shirt number appear on your squad card. A preferred number is not an exclusive allocation.':'La posición y el número preferido aparecerán en tu ficha. El número preferido no es una asignación exclusiva.',
    'Match centre':'Centro del partido','The squad':'La plantilla','Club owner':'Propietario del club','Clubhouse sections':'Secciones del club','Email sign-in settings':'Configuración del acceso por correo','Members & permissions':'Miembros y permisos','No access':'Sin acceso','Read only':'Solo lectura','Can edit':'Puede editar','Disabled':'Desactivado','Enabled':'Activado','Automatic':'Automático','Manual':'Manual','Default club branding':'Identidad visual predeterminada','Christmas':'Navidad','Halloween':'Halloween','Summer':'Verano','Matchday':'Día de partido','Save appearance':'Guardar apariencia','Applies to all signed-in members. No external services or paid assets are used.':'Se aplica a todos los miembros que hayan iniciado sesión. No se utilizan servicios externos ni recursos de pago.',
    'Confirmed income':'Ingresos confirmados','Paid expenses':'Gastos pagados','Recorded income less paid expenses; this is not a bank reconciliation.':'Ingresos registrados menos gastos pagados; no es una conciliación bancaria.','This section isn’t in your profile':'Esta sección no está incluida en tu perfil.','Choose one of the available Club Office sections.':'Elige una de las secciones disponibles de Gestión del club.','The sections above show the tools included in your profile.':'Las secciones anteriores muestran las herramientas incluidas en tu perfil.',
    "Club Office · Matches":"Gestión del club · Partidos",
    "Choose a match to manage its players, teams and result.":"Elige un partido para gestionar sus jugadores, equipos y resultado.",
    "Manage members":"Gestionar miembros",
    "Members & permissions":"Miembros y permisos",
    "Member management":"Gestión de miembros",
    "Payment history":"Historial de pagos",
    "Payments":"Pagos",
    "Payment reports":"Avisos de pago",
    "Outstanding fees":"Cuotas pendientes",
    "Open fees":"Cuotas pendientes",
    "Income":"Ingresos",
    "Expenses":"Gastos",
    "Balance":"Saldo",
    "Forecast":"Previsión",
    "Season forecast":"Previsión de temporada",
    "Season tickets":"Abonos de temporada",
    "Match fees":"Cuotas de partidos",
    "Paid":"Pagado",
    "Unpaid":"Sin pagar",
    "Pending":"Pendiente",
    "Pending confirmation":"Pendiente de confirmación",
    "Awaiting confirmation":"Pendiente de confirmación",
    "Write off":"Anular deuda",
    "Write-off":"Anulación",
    "Confirm payment":"Confirmar pago",
    "Record expense":"Registrar gasto",
    "Add expense":"Añadir gasto",
    "Description":"Descripción",
    "Amount":"Importe",
    "Category":"Categoría",
    "Paid on":"Fecha de pago",
    "Due date":"Fecha de vencimiento",
    "Player":"Jugador",
    "Players":"Jugadores",
    "All members":"Todos los miembros",
    "Active":"Activo",
    "Inactive":"Inactivo",
    "Role":"Rol",
    "Permissions":"Permisos",
    "Access":"Acceso",
    "Last sign-in":"Último acceso",
    "Last seen":"Visto por última vez",
    "Invite member":"Invitar a un miembro",
    "Add member":"Añadir miembro",
    "Edit member":"Editar miembro",
    "Save member":"Guardar miembro",
    "Search members":"Buscar miembros",
    "Filter":"Filtrar",
    "All":"Todos",
    "Apply":"Aplicar",
    "Reset":"Restablecer",
    "Back":"Volver",
    "Back to club":"Volver al club",
    "Open Clubhouse":"Abrir el club",
    "Club appearance":"Apariencia del club",
    "Seasonal appearance":"Apariencia de temporada",
    "Theme settings":"Configuración del tema",
    "Theme mode":"Modo del tema",
    "Automatic schedule":"Programación automática",
    "Manual theme":"Tema manual",
    "Decorations":"Decoraciones",
    "Enabled":"Activadas",
    "Disabled":"Desactivadas",
    "Default":"Predeterminado",
    "All other dates":"El resto de fechas",
    "1–26 December":"Del 1 al 26 de diciembre",
    "20–31 October":"Del 20 al 31 de octubre",
    "June–August":"De junio a agosto",
    "The club balance":"Saldo del club",
    "Recorded balance":"Saldo registrado",
    "Recorded income":"Ingresos registrados",
    "Paid expenses":"Gastos pagados",
    "Unpaid expenses":"Gastos pendientes",
    "Open payments":"Pagos pendientes",
    "Member payments":"Pagos de miembros",
    "Match payments":"Pagos de partidos",
    "Season ticket payments":"Pagos de abonos",
    "No payments found":"No se han encontrado pagos",
    "No expenses found":"No se han encontrado gastos",
    "No members found":"No se han encontrado miembros",
    "No matches found":"No se han encontrado partidos",
    "No records yet":"Todavía no hay registros",
    "Payment confirmed":"Pago confirmado",
    "Payment received":"Pago recibido",
    "Transfer reported":"Transferencia comunicada",
    "Report transfer":"Comunicar transferencia",
    "I’ve sent payment":"He enviado el pago",
    "Confirm receipt":"Confirmar recepción",
    "Written off":"Anulado",
    "No follow-up":"Sin seguimiento",
    "This is not a bank reconciliation.":"Esto no es una conciliación bancaria.",
    "The forecast uses recorded items only.":"La previsión utiliza únicamente los elementos registrados.",
    "Team selection":"Selección de equipos",
    "Line-up":"Alineación",
    "Lineup":"Alineación",
    "Squad list":"Lista de jugadores",
    "Waiting list":"Lista de espera",
    "Attendance":"Asistencia",
    "Attendance streak":"Racha de asistencia",
    "Match organiser":"Organizador del partido",
    "Club owner":"Propietario del club",
    "Club board":"Directiva del club",
    "Treasurer":"Tesorero",
    "Read-only member":"Miembro de solo lectura",
    "Player profile":"Perfil del jugador",
    "Personal details":"Datos personales",
    "Contact details":"Datos de contacto",
    "Save details":"Guardar datos",
    "Upload photo":"Subir foto",
    "Change photo":"Cambiar foto",
    "Remove photo":"Eliminar foto",
    "Birthday":"Cumpleaños",
    "Position":"Posición",
    "Shirt number":"Número de camiseta",
    "Favourite club":"Equipo favorito",
    "Choose your club":"Elige tu equipo",
    "Search clubs":"Buscar equipos",
    "No club selected":"No has seleccionado ningún equipo",
    "Select a club":"Selecciona un equipo",
    "Match date":"Fecha del partido",
    "Kick-off":"Inicio",
    "Full time":"Final",
    "Start time":"Hora de inicio",
    "End time":"Hora de finalización",
    "Match location":"Lugar del partido",
    "Create match":"Crear partido",
    "Edit match":"Editar partido",
    "Delete match":"Eliminar partido",
    "Delete this upcoming match?":"¿Eliminar este próximo partido?",
    "This action cannot be undone.":"Esta acción no se puede deshacer.",
    "Record a result":"Registrar un resultado",
    "Match result":"Resultado del partido",
    "Goalscorers":"Goleadores",
    "Goal":"Gol",
    "Goals":"Goles",
    "Win":"Victoria",
    "Draw":"Empate",
    "Loss":"Derrota",
    "Wins":"Victorias",
    "Draws":"Empates",
    "Losses":"Derrotas",
    "Statistics":"Estadísticas",
    "Club statistics":"Estadísticas del club",
    "Recorded appearances":"Partidos registrados",
    "No upcoming matches":"No hay próximos partidos",
    "No past matches":"No hay partidos anteriores",
    "Find a teammate":"Buscar compañero",
    "Your profile":"Tu perfil",
    "My details":"Mis datos",
    "Preferred language":"Idioma preferido",
    "English":"Inglés",
    "Español":"Español",
    "Spanish":"Español",
    "Language preference":"Preferencia de idioma",
    "Choose English or Spanish":"Elige inglés o español",
    "Your language preference has been saved.":"Se ha guardado tu preferencia de idioma.",
    "Could not save your preference.":"No se pudo guardar tu preferencia.",
    "Try again":"Intentar de nuevo",
    "Loading":"Cargando",
    "Refresh":"Actualizar",
    "Updated":"Actualizado",
    "View all":"Ver todo",
    "Show more":"Mostrar más",
    "Show less":"Mostrar menos",
    "Details":"Detalles",
    "Notes":"Notas",
    "Optional":"Opcional",
    "Required":"Obligatorio",
    "Yes":"Sí",
    "No":"No",
    "None":"Ninguno",
    "Unknown":"Desconocido",
    "Other":"Otro",
    "Football":"Fútbol",
    "Club member":"Miembro del club",
    "Your season":"Tu temporada",
    "Season":"Temporada",
    "This season":"Esta temporada",
    "All time":"Histórico",
    "Today":"Hoy",
    "Tomorrow":"Mañana",
    "Yesterday":"Ayer",
    "January":"enero",
    "February":"febrero",
    "March":"marzo",
    "April":"abril",
    "May":"mayo",
    "June":"junio",
    "July":"julio",
    "August":"agosto",
    "September":"septiembre",
    "October":"octubre",
    "November":"noviembre",
    "December":"diciembre",
    "Club board · Full access":"Directiva del club · Acceso completo",
    "Club board":"Directiva del club",
    "Club treasurer":"Tesorero del club",
    "Match organiser":"Organizador de partidos",
    "Club member":"Miembro del club",
    "No votes were cast.":"No se han emitido votos.",
    "Voting closed":"Votación cerrada",
    "Voting closes":"La votación se cierra",
    "No one has voted yet.":"Todavía no ha votado nadie.",
    "Your session ended. Please sign in again.":"Tu sesión ha caducado. Inicia sesión de nuevo.",
    "Please choose a valid language.":"Selecciona un idioma válido.",
    "Only English and Spanish are supported.":"Solo se admiten inglés y español.",
    "This payment has already been confirmed":"Este pago ya está confirmado",
    "Payment no longer applies; refresh the page":"Este pago ya no está disponible; actualiza la página",
    "You do not have permission to do this":"No tienes permiso para realizar esta acción",
    "Unable to save club changes. Please refresh and try again.":"No se pudieron guardar los cambios. Actualiza la página e inténtalo de nuevo.",
    "Unable to load predictions":"No se pudieron cargar las predicciones",
    "Enter a whole-number score from 0 to 20.":"Introduce un resultado con números enteros entre 0 y 20.",
    "Only match participants can vote for a teammate who played":"Solo los participantes del partido pueden votar por otro compañero que haya jugado.",
    "Choose a teammate":"Elige a un compañero",
    "Voting opens after the result is recorded":"La votación se abre después de registrar el resultado",
    "Voting closed two days after the match ended":"La votación se cerró dos días después del partido",
    "Your account must be linked to a player profile before you can vote":"Tu cuenta debe estar vinculada a un perfil de jugador para poder votar.",
    "This club is not available in the game":"Este equipo no está disponible en el juego.",
    "Choose like or dislike":"Elige «Me gusta» o «No me gusta».",
    "A match fee can only be written off after the match has ended":"Una cuota solo se puede anular después de que termine el partido.",
    "A confirmed payment cannot be written off":"No se puede anular un pago confirmado.",
    "Select a valid record":"Selecciona un registro válido.",
    "Please complete the text within the stated limit":"Completa el texto respetando el límite indicado.",
    "An error occurred":"Se ha producido un error",
    "Updated":"Actualizado",
    "Voting opens":"La votación se abre",
    "Last updated":"Última actualización",
    "No birthdays added yet":"Todavía no hay cumpleaños añadidos",
    "The season starts with you":"La temporada empieza contigo",
    "Around the club":"Por el club",
    "Your club noticeboard":"Tablón del club",
    "The regulars":"Los habituales",
    "Upcoming birthdays":"Próximos cumpleaños",
    "Fixtures & results":"Calendario y resultados",
    "No matches here yet":"Todavía no hay partidos",
    "No saved team assignments":"No hay alineaciones guardadas",
    "The pitch is waiting":"El campo te espera",
    "The line-ups":"Las alineaciones",
    "The match report":"La crónica del partido",
    "On the scoresheet":"En el marcador",
    "Games & challenges":"Juegos y retos",
    "Loading fixtures":"Cargando partidos",
    "League predictions":"Pronósticos de liga",
    "Club rivalry":"Rivalidad entre clubes",
    "Your club":"Tu club",
    "Let the treasurer know":"Avisar al tesorero",
    "Confirm money received":"Confirmar recepción del dinero",
    "Record a club expense":"Registrar un gasto del club",
    "Amount (€)":"Importe (€)",
    "Confirm expense paid":"Confirmar gasto pagado",
    "The board’s workspace":"Espacio de trabajo de la directiva",
    "Post club update":"Publicar aviso del club",
    "What needs attention":"Asuntos pendientes",
    "Nothing waiting for you":"No tienes nada pendiente",
    "No season yet":"Todavía no hay temporada",
    "No season tickets yet":"Todavía no hay abonos",
    "Add expense":"Añadir gasto",
    "Mark paid":"Marcar como pagado",
    "No expenses here":"No hay gastos",
    "No players found":"No se han encontrado jugadores",
    "Appearance settings saved for the whole club.":"La configuración de apariencia se ha guardado para todo el club.",
    "Season name":"Nombre de la temporada",
    "Starts":"Inicio",
    "Ends":"Fin",
    "Default season ticket (€)":"Abono de temporada predeterminado (€)",
    "Match fee (€)":"Cuota por partido (€)",
    "Ticket amount (€)":"Importe del abono (€)",
    "Accept this unpaid match fee as a loss?":"¿Aceptar esta cuota impagada como una pérdida?",
    "Mark this payment unpaid?":"¿Marcar este pago como no pagado?",
    "Add a player":"Añadir jugador",
    "Add a guest":"Añadir invitado",
    "Guest name":"Nombre del invitado",
    "Who washes the bibs after this match?":"¿Quién lava los petos después de este partido?",
    "The team sheet":"La hoja de equipos",
    "Who do you support?":"¿A qué equipo apoyas?",
    "No upcoming birthdays":"No hay próximos cumpleaños",
    "Your vote has been counted.":"Tu voto se ha contabilizado.",
    "Your prediction has been saved.":"Tu pronóstico se ha guardado.",
    "Thank you for ":"Gracias por ",
    "Fixtures":"Partidos",
    "Results":"Resultados",
    "No results yet":"Todavía no hay resultados",
    "Upcoming football":"Próximos partidos",
    "Club news":"Noticias del club",
    "Announcement":"Aviso",
    "Announcements":"Avisos",
    "Post announcement":"Publicar aviso",
    "Remove announcement":"Eliminar aviso",
    "Add announcement":"Añadir aviso",
    "Edit announcement":"Editar aviso",
    "Season details":"Datos de la temporada",
    "Create season":"Crear temporada",
    "Edit season":"Editar temporada",
    "Delete season":"Eliminar temporada",
    "Confirm deletion":"Confirmar eliminación",
    "Are you sure?":"¿Estás seguro?",
    "Save settings":"Guardar configuración",
    "Settings saved":"Configuración guardada",
    "No data available":"No hay datos disponibles",
    "Current season":"Temporada actual",
    "Club balance":"Saldo del club",
    "Expected income":"Ingresos previstos",
    "Season-end forecast":"Previsión al final de temporada",
    "Unpaid expenses":"Gastos pendientes",
    "Upcoming payments":"Próximos pagos",
    "Paid in full":"Pagado íntegramente",
    "Payment status":"Estado del pago",
    "Waiting for confirmation":"Pendiente de confirmación",
    "Report sent":"Aviso enviado",
    "Transfer pending":"Transferencia pendiente",
    "No payment follow-up":"Sin seguimiento de pago",
    "Remove player":"Eliminar jugador",
    "Archive player":"Archivar jugador",
    "Restore player":"Restaurar jugador",
    "Choose a player":"Elige un jugador",
    "Select player":"Seleccionar jugador",
    "Select season":"Seleccionar temporada",
    "Select date":"Seleccionar fecha",
    "Select time":"Seleccionar hora",
    "Add note":"Añadir nota",
    "Optional notes":"Notas opcionales",
    "Search players":"Buscar jugadores",
    "Search matches":"Buscar partidos",
    "Team A score":"Resultado del equipo A",
    "Team B score":"Resultado del equipo B",
    "Voting closes":"La votación se cierra",
    "Voting is closed":"La votación está cerrada",
    "Voting is open":"La votación está abierta",
    "Vote for a teammate":"Vota por un compañero",
    "Choose your favourite club":"Elige tu equipo favorito",
    "Current favourite":"Equipo favorito actual",
    "Change favourite":"Cambiar equipo favorito",
    "No favourite club selected":"No has elegido ningún equipo favorito"
    ,'Your Colours':'Tus colores'
    ,'Your favourite football club':'Tu equipo de fútbol favorito'
    ,'Change club':'Cambiar equipo'
    ,'Change favourite club':'Cambiar equipo favorito'
    ,'Defender':'Defensa'
    ,'Midfielder':'Centrocampista'
    ,'Forward':'Delantero'
    ,'Goalkeeper':'Portero'
    ,'Shirt':'Camiseta'
    ,'Netherlands':'Países Bajos'
    ,'Club board':'Directiva del club'
    ,'Full access':'Acceso completo'
    ,'FC Castellón member':'Miembro del FC Castellón'
    ,'Edit my details':'Editar mis datos'
    ,'Language / Idioma':'Idioma'
    ,'Preferred language':'Idioma preferido'
    ,'Choose the language used across your club experience.':'Elige el idioma de toda tu experiencia en el club.'
    ,'Display language':'Idioma de visualización'
    ,'Your colours':'Tus colores'
    ,'Your favourite football club':'Tu equipo de fútbol favorito'
    ,'Change club':'Cambiar equipo'
  };
  const lowerTranslations=Object.fromEntries(Object.entries(translations).map(([key,value])=>[key.toLocaleLowerCase('en'),value]));
  let language='en',observer,catalogTranslations={},dynamicTranslations={};
  const originalText=new WeakMap(),lastText=new WeakMap(),originalAttrs=new WeakMap(),lastAttrs=new WeakMap();
  const escapeRegExp=value=>value.replace(/[.*+?^\${}()|[\]\\]/g,'\\$&');
  function translateValue(value){
    if(language==='en')return value;
    if(Object.prototype.hasOwnProperty.call(catalogTranslations,value))return catalogTranslations[value]||value;
    const normalized=String(value).replace(/\d+(?:[.,]\d+)?/g,'{n}').toLocaleLowerCase('en');
    const dynamic=dynamicTranslations[normalized];
    if(dynamic){
      const numbers=String(value).match(/\d+(?:[.,]\d+)?/g)||[];
      let translated=dynamic;
      for(const number of numbers)translated=translated.replace(/\d+(?:[.,]\d+)?/,number);
      return translated;
    }
    if(Object.prototype.hasOwnProperty.call(translations,value))return translations[value];
    return language==='es'?(lowerTranslations[String(value).toLocaleLowerCase('en')]||value):value;
  }
  function translateNode(node){
    if(!node||node.nodeType!==Node.TEXT_NODE||['SCRIPT','STYLE','NOSCRIPT'].includes(node.parentElement?.tagName))return;
    const raw=node.nodeValue,previous=lastText.get(node);
    const source=previous===raw?(originalText.get(node)??raw):raw;
    originalText.set(node,source);
    const trimmed=source.trim();if(!trimmed)return;
    let translated=translateValue(trimmed);
    if(language==='es'&&translated===trimmed){
      for(const [from,to] of Object.entries(translations).filter(([from])=>from.includes(' ')||['Defender','Midfielder','Forward','Goalkeeper','Shirt'].includes(from)).sort((a,b)=>b[0].length-a[0].length)){
        translated=translated.replace(new RegExp(escapeRegExp(from),'gi'),match=>match===match.toUpperCase()?to.toUpperCase():to);
      }
    }
    const next=source.replace(trimmed,translated);
    if(raw!==next)node.nodeValue=next;
    lastText.set(node,next);
  }
  function translateElement(el){
    if(!el||el.nodeType!==Node.ELEMENT_NODE)return;
    let originals=originalAttrs.get(el);if(!originals){originals={};originalAttrs.set(el,originals);}
    let applied=lastAttrs.get(el);if(!applied){applied={};lastAttrs.set(el,applied);}
    for(const attr of ['placeholder','aria-label','title','alt']){
      const current=el.getAttribute(attr);if(current===null)continue;
      const source=applied[attr]===current?(originals[attr]??current):current;
      originals[attr]=source;
      const next=translateValue(source);
      if(next!==current)el.setAttribute(attr,next);
      applied[attr]=next;
    }
  }
  function scan(root=document.body){
    if(!root)return;
    if(root.nodeType===Node.TEXT_NODE){translateNode(root);return;}
    if(root.nodeType===Node.ELEMENT_NODE)translateElement(root);
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    let node;while((node=walker.nextNode()))translateNode(node);
    if(root.querySelectorAll)root.querySelectorAll('*').forEach(translateElement);
  }
  function observe(){
    if(!document.body)return;
    if(observer)observer.disconnect();
    observer=new MutationObserver(records=>{for(const record of records){if(record.type==='characterData')translateNode(record.target);else record.addedNodes.forEach(n=>{if(n.nodeType===Node.ELEMENT_NODE||n.nodeType===Node.TEXT_NODE)scan(n);});}});
    observer.observe(document.body,{subtree:true,childList:true,characterData:true});
  }
  function setLanguage(next){
    language=String(next||'en');
    document.documentElement.lang=language;
    document.documentElement.dataset.language=language;
    document.documentElement.setAttribute('translate','yes');
    scan();observe();
  }
  function setCatalog(next,values){
    language=String(next||language||'en');
    catalogTranslations=values&&typeof values==='object'?values:{};
    dynamicTranslations={};
    for(const [source,translation] of Object.entries(catalogTranslations)){
      if(typeof translation==='string'&&translation&&/\d/.test(source)){
        dynamicTranslations[String(source).replace(/\d+(?:[.,]\d+)?/g,'{n}').toLocaleLowerCase('en')]=translation;
      }
    }
    setLanguage(language);
  }
  function collect(){
    const found=new Set();
    const add=value=>{if(typeof value!=='string')return;const text=value.trim().replace(/\s+/g,' ');if(text&&text.length<=500&&!/^[\d\W_]+$/u.test(text))found.add(text);};
    const root=document.body;if(!root)return [];
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    let node;while((node=walker.nextNode())){
      if(node.parentElement?.closest('input,textarea,select,option,script,style,[contenteditable="true"],.profile-banner,.player-card,.leader,.inline-notes,.result-card,.payment-row,.birthday-panel,.avatar'))continue;
      add(originalText.get(node)??node.nodeValue);
    }
    root.querySelectorAll('*').forEach(el=>{
      const originals=originalAttrs.get(el)||{};
      for(const attr of ['placeholder','aria-label','title','alt'])if(el.hasAttribute(attr))add(originals[attr]??el.getAttribute(attr));
    });
    return [...found];
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',observe);else observe();
  window.FCI18n={setLanguage,setCatalog,collect,get language(){return language;},get locale(){return language==='en'?'en-GB':language;},t:key=>translateValue(key)};
})();
