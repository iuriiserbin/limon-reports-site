
window.addEventListener('error',e=>{try{const c=document.getElementById('conn');c.hidden=false;c.textContent=tr('err',{m:(e.message||'?')+' @'+(e.lineno||0)})}catch(x){}});
window.addEventListener('unhandledrejection',e=>{try{const c=document.getElementById('conn');c.hidden=false;c.textContent=tr('err',{m:String(e.reason&&e.reason.message||e.reason)})}catch(x){}});
const PLAN=window.__T.PLAN, PEOPLE=window.__T.PEOPLE, ROLES={"turno": {"es": ["Turno", ""], "uk": ["Зміна", ""]}, "avatar": {"es": ["Cumpleaños Avatar", "Fiesta en la zona Avatar."], "uk": ["Свята Avatar", "Свято в зоні Avatar."]}, "rec": {"es": ["Recepción", "Caja, quiosco y entrada, de la apertura al cierre."], "uk": ["Рецепція", "Каса, кіоск і вхід, від відкриття до закриття."]}, "rec2": {"es": ["Apoyo recepción", "Cuando llegan muchos cumpleaños a la vez."], "uk": ["Підсилення рецепції", "Коли одночасно приходить багато свят."]}, "sala": {"es": ["Sala", "Vigilancia de la zona de juego: 1 persona por cada 40 niños dentro."], "uk": ["Зал", "Нагляд в ігровій зоні: 1 людина на 40 дітей у парку."]}, "cumple": {"es": ["Cumpleaños", "Anfitrión: 1 persona por cada 3 fiestas a la vez."], "uk": ["Свята", "Ведучий: 1 людина на 3 свята одночасно."]}, "cafe": {"es": ["Cafetería", "Barra de la cafetería durante el horario del parque."], "uk": ["Кафе", "Стійка кафе протягом роботи парку."]}, "tel": {"es": ["Teléfono y reservas", "Llamadas, WhatsApp y reservas."], "uk": ["Телефон і броні", "Дзвінки, WhatsApp і броні."]}, "limp": {"es": ["Limpieza", "Antes de abrir."], "uk": ["Прибирання", "До відкриття."]}}, T={"es": {"eyebrow": "Limón Loco · Turnos", "h1": "Turnos", "lede": "Tu horario de trabajo.", "conn_off": "Sin conexión con la base de datos: ves el plan, pero no puedes coger turnos. Ábrelo desde el enlace de Claude con tu cuenta.", "conn_lost": "Se perdió la conexión con la base de datos. Recarga la página.", "soy": "Soy", "choose": "— elegir —", "show": "Mostrar", "f_all": "todos los turnos", "f_free": "solo libres", "f_mine": "mis turnos", "f_role": "turnos de mi puesto", "mgr": "Modo gestor", "h_people": "Horas por persona", "h_cov": "Horas de la semana", "leg_need": "Imprescindible, libre", "leg_boost": "Refuerzo, libre", "leg_taken": "Cogido", "leg_mine": "Mío", "h_dec": "Horas declaradas", "dec_text": "Mantenimiento y limpieza reparten sus horas y anotan aquí el total de la semana.", "method_sum": "Cómo se calcula el plan", "foot": "Los contratos se muestran solo en horas. Si un turno te lleva por encima del contrato, se marca como horas extra y lo decide el gestor. Las horas de teléfono cuentan para el contrato igual que los turnos.", "puesto": "Puesto", "week": "semana", "month": "mes", "this_week": "esta semana", "november": "noviembre", "over": "+{x} h por encima del contrato", "cov_a": "imprescindibles cubiertas", "cov_b": "refuerzo cubierto", "cov_t": "plan total de la semana", "cov_p": "recepción, sala y cumpleaños imprescindibles; contratos confirmados ≈{c} h", "free_need": "Libre · imprescindible", "free_boost": "Libre · refuerzo", "cumples": "cumple", "cumples_pl": "cumples", "reserv": "reserv.", "kids": "niños sin fiesta", "hours": "h", "fest": "festivo · horario por confirmar", "closed_day": "cerrado · sin turnos", "essential": "imprescindible", "boost": "refuerzo para la hora punta", "noconn": "Sin conexión con la base de datos: aquí no se pueden coger turnos. Abre la página desde el enlace de Claude con tu cuenta.", "assign": "Asignar a", "nobody": "— nadie (liberar) —", "cancel": "Cancelar", "save": "Guardar", "close": "Cerrar", "ok": "Vale", "choose_first": "Primero elige quién eres en «Soy».", "yours": "Este turno es tuyo.", "leave": "Pedir dejar este turno", "taken_by": "Lo tiene {n}. Para cambiarlo, habla con el gestor.", "not_usual": "Ojo: normalmente {n} no hace este puesto.", "over_warn": "Con este turno llegas a {a} h de {l} h por {p}: {x} h serían horas extra. Mejor deja este turno para otra persona o pregunta al gestor.", "take": "Pedir este turno", "take_anyway": "Pedir igualmente", "t_saved": "Turno guardado.", "t_released": "Turno liberado.", "t_busy": "Otra persona lo está cogiendo ahora mismo. Prueba en unos segundos.", "t_already": "Ya lo cogió {n}.", "t_noperm": "No tienes permiso para guardar turnos. Pide al gestor que te invite como editor.", "t_fail": "No se pudo guardar. Prueba otra vez.", "t_rfail": "No se pudo liberar el turno.", "t_dec": "Horas guardadas.", "t_decfail": "No se pudieron guardar las horas.", "t_mgr_on": "Modo gestor: al tocar un turno puedes asignarlo a cualquiera.", "t_mgr_off": "Modo gestor desactivado.", "dec_week": "Semana", "mon": "nov", "v_plan": "Plan de turnos", "v_emp": "Empleados", "emp_pick": "Empleado", "emp_title": "Horario de noviembre · {n}", "emp_total": "horas en noviembre", "emp_shifts": "turnos", "emp_week": "por semana (media)", "emp_limit": "contrato", "emp_none": "Sin turnos todavía.", "emp_wk": "Semana", "emp_free": "Libre", "dl_one": "Descargar PDF", "dl_all": "Descargar todos en PDF", "dl_hint": "El horario se descarga como archivo HTML: ábrelo en el navegador y pulsa «Imprimir» (o Ctrl/Cmd + P). Sale en una hoja A4 horizontal.", "dl_saved": "Archivo descargado. Ábrelo y pulsa «Imprimir».", "dl_fail": "No se pudo descargar el archivo.", "dl_unavail": "Aquí no se pueden descargar archivos. Ábrelo desde el enlace de Claude.", "print_btn": "Imprimir", "print_note": "Generado el {d} desde «Turnos Barakaldo». Los turnos pueden cambiar: consulta la página antes de cada semana.", "print_sign": "Firma", "dow": ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"], "method": ["<b>Recepción:</b> 1 persona, de la apertura al cierre. Con el quiosco, el cajero automático y la app no hace falta una segunda caja. Solo hay apoyo cuando llegan 6 cumpleaños o más en la misma hora.", "<b>Sala:</b> 1 persona por cada 40 niños dentro. Se cuentan los que entran sin fiesta durante 1 h 30 min y la mitad de los niños de los cumpleaños. De lunes a viernes, si hay 8 niños o menos, recepción se queda sola.", "<b>Cumpleaños:</b> 1 anfitrión por cada 3 fiestas a la vez, desde 15 min antes hasta 15 min después de cada fiesta de 2 horas.", "<b>Niños sin fiesta:</b> como en octubre en cada parque (caja y app) + 10 %.", "<b>Fiestas:</b> el mes se sigue llenando durante el propio mes. Las reservas de hoy se multiplican por el coeficiente de cada parque, y las que faltan se reparten por días como se llenaron septiembre y octubre en Barakaldo: más en la 3.ª y 4.ª semana y en fin de semana. En Málaga y Sevilla la hoja no guarda la fecha de reserva, así que el coeficiente sale de meses anteriores. En cada día pone «N cumples (M reserv.)»: M son las ya reservadas.", "<b>Turnos:</b> de 2 a 8 horas; un turno más largo se parte en dos. Rojos = imprescindibles; grises = refuerzo para las horas punta.", "<b>Próximo paso:</b> en cuanto empiecen las reservas por franjas (3 cumpleaños cada 20 min: 16:40, 17:00, 17:20…), el plan las usará directamente. Noviembre sigue con las reservas actuales.", "<b>Semanas incompletas:</b> noviembre empieza en domingo y acaba en lunes, así que el 1.11 y el 30.11 van como semanas aparte y se planifican como los demás días.", "<b>Restricciones y preferencias:</b> lo que una persona no puede se bloquea en el plan y lo que prefiere se marca con ★; los dos cambian al momento, sin recalcular el plan.", "<b>Proponer reparto</b> (solo gestor): no pone más de 9 h al día y deja 12 h entre turnos; solo aplica lo que confirmes.", "Plan generado el 30.10.2026 con las reservas a 30.10. El 2.11 se planifica como día normal, desde las 15:00 (por confirmar). Se recalcula cada lunes; los turnos ya cogidos se mantienen."], "park_lbl": "Parque", "ref": "oct: {r} h", "cov_p2": "recepción, sala y cumpleaños imprescindibles; contratos por confirmar, en octubre ≈{c} h/semana", "baja": "De baja", "err": "Error en la página: {m}. Recarga; si sigue, manda una captura.", "wk_partial": "Semana incompleta: solo {d}. Las horas del resto de esa semana, en {m}, no se cuentan aquí: revisa el límite semanal a mano.", "m_prev": "octubre", "m_next": "diciembre", "v_rules": "Restricciones y preferencias", "f_fit": "me sirven", "per_m": "hasta 14:00", "per_a": "14:00–18:00", "per_e": "desde 18:00", "fit_baja": "Está de baja.", "fit_role": "Pidió no trabajar en {r}.", "fit_date": "No puede el {d}", "fit_grid": "No puede {d} {p}.", "fit_wish": "Prefiere {d} {p}.", "fit_earliest": "No puede antes de las {t}.", "fit_latest": "No puede después de las {t}.", "fit_overlap": "Ya tiene un turno {t} ese día.", "fit_maxday": "Serían {a} h ese día; su máximo son {l} h.", "fit_maxweek": "Serían {a} h esa semana; su máximo son {l} h.", "fit_want": "Serían {a} h esa semana; prefiere {l} h.", "fit_long": "Serían {a} h ese día (más de {l} h).", "fit_rest": "Menos de {n} h de descanso con el turno del {d}.", "fit_ask": "Si al final sí puedes, cambia tus restricciones o habla con el gestor.", "ru_open": "Ver mis restricciones", "wish_ok": "Coincide con tu preferencia.", "no_cand": "Nadie disponible", "not_for_you": "no te sirve", "other_role": "otro puesto", "cf_n": "⚠ Choques con sus restricciones: {n}", "cov_nocand": "turnos imprescindibles libres sin nadie disponible", "leg_block": "no te sirve", "leg_wish": "tu preferencia", "leg_cf": "choca con las restricciones de quien lo tiene", "ru_title": "Restricciones y preferencias", "ru_lede": "Cada persona indica cuándo no puede y qué prefiere. Se aplica al momento: lo que no puede se bloquea en el plan y lo que prefiere se marca con ★. Pulsa una casilla para cambiarla.", "ru_week": "Semana tipo", "ru_week_h": "Una pulsación: no puede. Dos: prefiere. Tres: sin indicar. Un turno que toca una franja «no puede» queda bloqueado.", "ru_cant": "No puede", "ru_want": "Prefiere", "ru_any": "sin indicar", "ru_dates": "Fechas concretas", "ru_dates_h": "Vacaciones, médico o cualquier día que no pueda.", "ru_from": "Del", "ru_to": "al", "ru_reason": "Motivo (opcional)", "ru_del": "Quitar", "ru_add": "Añadir fechas", "ru_lim": "Horario y horas", "ru_earliest": "No antes de", "ru_latest": "No después de", "ru_maxday": "Máx. horas al día", "ru_maxweek": "Máx. horas a la semana", "ru_wantweek": "Prefiere horas a la semana", "ru_roles": "Puestos en los que prefiere no estar", "ru_roles_h": "Marcados: no se le propondrán.", "ru_note": "Comentario", "ru_note_h": "Lo ven el gestor de tu parque y el administrador. No escribas datos médicos.", "ru_clear": "Borrar todo", "ru_unsaved": "Sin guardar", "ru_saved": "Guardado: el plan ya lo tiene en cuenta.", "ru_ro": "Solo lectura.", "ru_eff": "Cómo afecta al plan", "eff_ok": "turnos libres de sus puestos que le sirven", "eff_wish": "coinciden con sus preferencias", "eff_cf": "turnos ya cogidos que chocan", "eff_noroles": "Esta persona no tiene turnos en el plan: apunta sus horas aparte.", "ru_all": "Todo el equipo", "ru_who": "Persona", "ru_no": "No puede", "ru_yes": "Prefiere", "ru_cf": "Choques", "ru_note_of": "Comentario", "sum_earliest": "antes de {t}", "sum_latest": "después de {t}", "sum_maxday": "máx. {n} h/día", "sum_maxweek": "máx. {n} h/sem.", "sum_norole": "sin {r}", "sum_want": "{n} h/sem.", "auto_btn": "Proponer reparto", "auto_text": "Reparte los turnos libres según puestos, contratos, restricciones y preferencias: primero los imprescindibles y los más difíciles de cubrir. No pone más de {d} h al día y deja {n} h entre turnos. Primero verás la propuesta; no se guarda nada hasta que la apliques.", "auto_scope": "Qué repartir:", "auto_this": "esta semana", "auto_all": "todo noviembre", "auto_go": "Ver propuesta", "auto_undo": "Quitar lo repartido", "auto_none": "No hay turnos repartidos automáticamente aquí.", "auto_res": "Propuesta: turnos {n}, {h} h.", "auto_left": "Sin nadie disponible: imprescindibles {a}, de refuerzo {b}.", "auto_more": "y {n} más", "auto_apply": "Aplicar", "auto_done": "Turnos repartidos: {n}.", "auto_part": "Turnos repartidos: {n}; han fallado: {f}.", "auto_undone": "Turnos quitados: {n}.", "orph": "Turnos cogidos que ya no existen en el plan actualizado: {n}. Hay que asignarlos de nuevo: {l}", "v_cost": "Costes", "cost_title": "Costes de personal", "cost_lede": "Coste de cada día según los turnos asignados y la tarifa bruta por hora. Los turnos libres se estiman con la tarifa media de quienes pueden cubrir ese puesto. Las horas extra se cuentan a la misma tarifa.", "cost_priv": "Solo el administrador de parques ve esta pestaña. Las tarifas se guardan aparte, con acceso exclusivo del propietario: no están en el código de la página ni en los horarios impresos.", "cost_rates": "Tarifas por hora", "cost_rate": "€/h", "cost_norate": "Sin tarifa: {l}. Sus horas no suman hasta que la añadas.", "cost_saved": "Tarifa guardada.", "cost_nodata": "Añade tarifas para ver los importes.", "cost_assigned": "Asignado", "cost_freeA": "Imprescindibles libres", "cost_freeB": "Refuerzo libre", "cost_total": "Asignado + imprescindibles", "cost_byparks": "Por parque", "cost_park": "Parque", "cost_net": "Total", "cost_bydays": "Por días", "cost_hint": "Pulsa un día para ver cada turno. ≈ es una estimación.", "cost_date": "Día", "cost_parties": "Cumples", "cost_hours": "Horas asignadas / plan", "cost_week": "Semana {d}", "cost_decl": "{n}: horas apuntadas en la semana", "cost_nr": "sin tarifa", "cost_hshort": "h", "v_mine": "Mi horario", "v_access": "Accesos", "role_employee": "Empleado", "role_manager": "Gestor de parque", "role_admin": "Administrador", "as_lbl": "Ver como", "as_me": "Administrador (tú)", "as_mgr": "Gestor de {p}", "as_emp": "{n}", "as_note": "Vista previa como {r}: lo que ves es lo que vería esa persona. Aquí no se guarda nada.", "t_preview": "En la vista previa no se guarda nada.", "acc_title": "Accesos", "acc_lede": "Solo entra quien está en esta lista. Al añadir a alguien, recibe un email con el enlace; entra con un código que le llega a ese email.", "acc_req": "Solicitudes", "acc_none": "No hay solicitudes.", "acc_people": "Personas con acceso", "acc_nopeople": "Todavía nadie.", "acc_person": "Persona", "acc_claim": "Dice que es", "acc_role": "Nivel", "acc_park": "Parque", "acc_staff": "Empleado", "acc_nostaff": "Sin ficha de empleado", "acc_approve": "Aprobar", "acc_reject": "Rechazar", "acc_save": "Guardar", "acc_remove": "Quitar acceso", "acc_need_person": "Elige el empleado.", "acc_saved": "Acceso guardado.", "acc_removed": "Quitado.", "acc_unknown": "Sin nombre visible", "acc_who": "Qué puede hacer cada nivel", "acc_what": "Qué", "acc_matrix": [["Ver el plan de turnos", "Su parque", "Su parque", "Todos"], ["Coger y dejar sus turnos", "✓", "✓", "✓"], ["Ver y cambiar sus restricciones y su horario", "✓", "✓", "✓"], ["Asignar turnos a otros y proponer reparto", "—", "Su parque", "Todos"], ["Ver horas, horarios y restricciones de otros", "—", "Su parque", "Todos"], ["Tarifas y costes", "—", "—", "✓"], ["Dar y quitar accesos", "—", "—", "✓"]], "cost_who": "Persona", "cost_contract": "Contrato", "cost_net_m": "Neto, €/mes", "cost_gross_m": "Coste total, €/mes", "cost_net_h": "Neto, €/h", "cost_gross_h": "Bruto, €/h", "cost_sum": "Total al mes", "cost_rate_note": "Tarifa = importe al mes ÷ (horas de contrato × 52 ÷ 12). Bruto = coste total para la empresa, y es el que se usa en los costes. Los bonos que se pagan a mes vencido no entran en la tarifa. De baja: sin tarifa, no entran en los costes por día. Las horas de teléfono cuentan para el contrato, pero no entran en estos costes por día: el teléfono tiene su propia tarifa en «Teléfono».", "v_req": "Solicitudes", "req_title_m": "Solicitudes del parque", "req_title_e": "Mis solicitudes", "req_lede_m": "Lo que pide el personal. El horario solo cambia cuando lo apruebas.", "req_lede_e": "Tus peticiones de coger o dejar turnos. El horario cambia cuando las aprueba el gestor.", "req_pending_h": "Pendientes", "req_done_h": "Últimas decisiones", "req_none": "No hay solicitudes pendientes.", "req_none_done": "Aún no hay decisiones.", "req_sent": "Solicitud enviada al gestor.", "req_cancelled": "Solicitud cancelada.", "req_ok": "Aprobada. Ya está en el horario.", "req_no": "Rechazada.", "req_short": "pendiente", "req_take": "quiere coger este turno", "req_drop": "quiere dejar este turno", "req_approve": "Aprobar", "req_reject": "Rechazar", "req_reason": "Motivo (opcional)", "req_cancel": "Cancelar solicitud", "req_pending": "Tu solicitud está pendiente de que la apruebe el gestor.", "st_approved": "aprobada", "st_rejected": "rechazada", "st_cancelled": "cancelada", "st_pending": "pendiente", "err_taken": "Este turno ya está cogido.", "err_not_yours": "Este turno no es tuyo.", "err_not_allowed": "No tienes permiso para esto.", "err_no_slot": "Este turno ya no existe.", "err_not_pending": "Esta solicitud ya está resuelta.", "err_bad_person": "Esa persona no es de este parque.", "err_not_self": "No puedes desactivarte a ti mismo.", "err_bad_range": "Revisa las fechas.", "n_title": "Avisos", "n_none": "No hay avisos.", "n_assigned": "Te han asignado un turno: {when}, {role}.", "n_removed": "Te han quitado un turno: {when}, {role}.", "n_changed": "Cambio en el horario: {when}, {role}: {old} → {now}.", "n_changed_add": "Cambio en el horario: {when}, {role}: asignado a {now}.", "n_changed_del": "Cambio en el horario: {when}, {role}: quitado a {old}.", "n_request_take": "{who} pide coger un turno: {when}, {role}.", "n_request_drop": "{who} pide dejar un turno: {when}, {role}.", "n_ok_take": "Aprobada tu solicitud: {when}, {role}. Ya es tuyo.", "n_ok_drop": "Aprobado dejar el turno: {when}, {role}.", "n_no_take": "Rechazada tu solicitud: {when}, {role}{reason}.", "n_no_drop": "No se ha aprobado dejar el turno: {when}, {role}{reason}.", "n_invited": "Ya tienes acceso al portal de turnos.", "inv_title": "Añadir persona", "inv_email": "Email", "inv_person": "Persona", "inv_lang": "Idioma", "inv_add": "Añadir", "inv_done": "Añadida. Le llegará un email con el enlace.", "acc_list": "Con acceso", "acc_state": "Estado", "acc_on": "activa", "acc_off": "desactivada", "acc_disable": "Desactivar", "acc_enable": "Activar", "acc_missing": "Aún sin acceso: {l}.", "out": "Salir", "tel_title": "Teléfono", "tel_lede": "Las horas de teléfono cuentan para el contrato", "tel_line": "Línea", "tel_h": "Horas", "tel_none": "nadie", "tel_unset": "Horario sin definir", "tel_from": "Desde", "tel_to": "Hasta", "tel_who": "Quién", "tel_save": "Guardar", "tel_del": "Quitar este día", "tel_saved": "Guardado.", "tel_err_time": "La hora de fin debe ser posterior a la de inicio.", "tel_err_rate": "Escribe un número.", "tel_fill": "Aplicar de lunes a viernes", "tel_fill_t": "Teléfono: aplicar de lunes a viernes", "tel_fill_l": "Se crea el horario de lunes a viernes en esas fechas. Si no eliges a nadie, las personas ya asignadas se quedan.", "tel_day_from": "Del día", "tel_day_to": "Al día", "tel_fill_go": "Aplicar", "tel_filled": "Listo: {n} días.", "tel_person": "{who}: {h} h de teléfono este mes", "tel_plan": "{line}: plan del mes {p} h · sin cubrir {o} h", "tel_rate": "€/h", "tel_own": "Solo ves tus horas de teléfono.", "n_phone_assigned": "Teléfono {line}: te han asignado {when}.", "n_phone_removed": "Teléfono {line}: te han quitado {when}.", "n_phone_time": "Teléfono {line}: cambio de hora, {when}.", "n_phone_changed": "Teléfono {line}, {when}: {old} → {now}.", "n_phone_changed_add": "Teléfono {line}, {when}: asignado a {now}.", "n_phone_changed_del": "Teléfono {line}, {when}: quitado a {old}.", "n_phone_bulk": "Teléfono {line}: del {from} al {to}, {start}–{end}: {now}.", "n_phone_bulk_open": "Teléfono {line}: horario del {from} al {to}, {start}–{end}.", "leg_av": "Zona Avatar: solo las personas autorizadas", "fit_avatar": "Este turno de la zona Avatar solo pueden cubrirlo las personas autorizadas.", "err_avatar_only": "Los turnos de la zona Avatar solo pueden cubrirlos las personas autorizadas.", "pt_title": "Cumpleaños reservados", "pt_in": "Reservas en este horario:", "pt_kids": "niños", "pt_notime": "hora por confirmar", "tipo_rv": "Avatar", "tipo_base": "Base", "tipo_clasico": "Clásico", "tipo_prom": "Prom. aniversario", "tipo_colonias": "Colonias", "tipo_colab": "Colaboración", "tipo_none": "Sin tipo", "v_ot": "Horas extra", "mine_tab": "Mis turnos", "all_tab": "Todo el parque", "mine_week": "Esta semana: {x} h", "mine_off": "libre", "mine_nobody": "Aún sin turnos", "mine_tel": "Teléfono", "mine_prev": "Semana anterior", "mine_next": "Semana siguiente", "mine_noperson": "Tu email aún no está vinculado a una persona. Avisa al gestor.", "need_lbl": "Necesarias", "set_lbl": "Puestas", "miss_lbl": "Faltan", "spare_lbl": "De más", "gap_lbl": "Sin nadie:", "av_miss": "Avatar {w}: hace falta {n}", "sh_person": "Persona", "sh_new": "Nuevo turno", "sh_from": "Desde", "sh_to": "Hasta", "sh_del": "Quitar", "sh_add": "+ Añadir turno", "sh_saved": "Guardado", "sh_over": "{a} h esta semana, contrato {l} h.", "err_overlap": "Esa persona ya tiene un turno a esa hora.", "wx_title": "Lluvia, próximos 3 días", "wx_dry": "{d}: sin lluvia.", "wx_noext": "{d}: {mm} mm. Suele venir un +{pct} % de niños sin fiesta. Con este plan no hacen falta más horas.", "wx_ok": "{d}: {mm} mm. Suele venir un +{pct} % de niños sin fiesta. Ya están cubiertas las +{x} h recomendadas.", "wx_more": "{d}: {mm} mm. Suele venir un +{pct} % de niños sin fiesta. Conviene añadir +{x} h: puestas {s} de {n}.", "wx_early": "Aviso temprano, puede cambiar.", "wx_src": "Previsión: MET Norway (CC BY 4.0). El efecto de la lluvia sale de nuestras ventas.", "abs_btn": "Ausencia", "abs_title": "Ausencias · {n}", "abs_kind": "Tipo", "abs_vac": "Vacaciones", "abs_sick": "Baja médica", "abs_clear": "Quitar ausencia", "abs_from": "Desde", "abs_to": "Hasta", "abs_list": "Días marcados este mes:", "abs_none": "Sin ausencias este mes.", "abs_saved": "Ausencia guardada", "abs_warn": "Ese día está marcado: {k}.", "abs_hint": "Para marcar vacaciones o baja, pulsa «Ausencia» junto al nombre.", "ot_fest": "{x} h en festivo ×2", "ot_title": "Horas extra", "ot_lede": "Horas de turno y de teléfono por encima del contrato en el mes. Solo lo ven los administradores.", "ot_lede_mgr": "Horas de turno y de teléfono por encima del contrato en el mes, solo de tu parque. Si alguien empezó a mitad de mes, el contrato se cuenta desde su fecha de alta.", "ot_since": "desde el {d}", "ot_rate": "Precio de la hora extra, €", "ot_contract": "Contrato", "ot_abs": "Días de baja o vacaciones", "ot_norm": "Horas de contrato en el mes", "ot_hours": "Horas de turno y teléfono", "ot_extra": "Extra, h", "ot_eur": "A pagar", "ot_total": "Total", "ot_w": "sem", "ot_m": "mes", "ot_grand": "Total de la red: {h} h extra, {e}.", "ot_note": "Contrato en el mes = horas al día de contrato × días laborables (lunes a viernes sin festivos), menos las bajas y vacaciones: cada día marcado en el plan (también sábado o domingo) resta el contrato semanal ÷ 7 (desde diciembre de 2026; noviembre, solo días laborables), salvo un festivo entre semana, que ya no está en la norma; el ajuste que se escribe aquí también son días naturales. Las horas son las de los turnos puestos en el portal; las de un festivo en día laborable cuentan doble. Desde el 1.12.2026 cuentan también las horas de teléfono.", "pdf_wk_btn": "PDF de la semana", "pdf_mo_btn": "PDF del mes", "pdf_week": "Horario semanal", "pdf_total": "Total", "pdf_hours": "Horas", "pdf_wait": "Preparando el PDF…", "pdf_fail": "No se ha podido crear el PDF.", "pdf_foot": "Generado el {d}. La versión vigente está en el portal.", "n_shift_new": "Nuevo turno: {when}.", "n_shift_del": "Turno quitado: {when}.", "n_shift_mod": "Cambio de hora: {when} (antes {old}).", "n_shift_chg": "Horario de {who}: {when}.", "n_weather": "{park}, {d}: lluvia prevista, {mm} mm. Suele venir un +{pct} % de niños sin fiesta. Conviene añadir +{x} h.", "gate_title": "Turnos", "gate_wait": "…", "gate_off": "", "gate_noid": ""}, "uk": {"eyebrow": "Limón Loco · Turnos", "h1": "Зміни", "lede": "Ваш графік роботи.", "conn_off": "Немає зв’язку з базою: план видно, але брати зміни не можна. Відкрийте сторінку за посиланням Claude зі своїм обліковим записом.", "conn_lost": "Зв’язок із базою втрачено. Оновіть сторінку.", "soy": "Я", "choose": "— обрати —", "show": "Показати", "f_all": "усі зміни", "f_free": "лише вільні", "f_mine": "мої зміни", "f_role": "зміни моєї посади", "mgr": "Режим менеджера", "h_people": "Години по людях", "h_cov": "Години тижня", "leg_need": "Обов’язкова, вільна", "leg_boost": "Підсилення, вільна", "leg_taken": "Зайнята", "leg_mine": "Моя", "h_dec": "Години, вписані вручну", "dec_text": "Обслуговування й прибирання розподіляють години самі й вписують сюди підсумок за тиждень.", "method_sum": "Як рахується план", "foot": "Контракти показані лише в годинах. Якщо зміна виводить людину за контракт, вона позначається як понаднормова, і рішення ухвалює менеджер. Години телефону входять у контракт так само, як зміни.", "puesto": "Посада", "week": "тиждень", "month": "місяць", "this_week": "цей тиждень", "november": "листопад", "over": "+{x} год понад контракт", "cov_a": "обов’язкових закрито", "cov_b": "підсилення закрито", "cov_t": "план на тиждень", "cov_p": "обов’язкові зміни на рецепції, в залі й на святах; підтверджених контрактів ≈{c} год", "free_need": "Вільна · обов’язкова", "free_boost": "Вільна · підсилення", "cumples": "свято", "cumples_pl": "свят", "reserv": "вже бронь", "kids": "дітей без свят", "hours": "год", "fest": "свято · графік уточнюється", "closed_day": "зачинено · без змін", "essential": "обов’язкова", "boost": "підсилення в годину пік", "noconn": "Немає зв’язку з базою: тут не можна брати зміни. Відкрийте сторінку за посиланням Claude зі своїм обліковим записом.", "assign": "Призначити", "nobody": "— нікого (звільнити) —", "cancel": "Скасувати", "save": "Зберегти", "close": "Закрити", "ok": "Гаразд", "choose_first": "Спершу оберіть себе в полі «Я».", "yours": "Це ваша зміна.", "leave": "Попросити зняти зміну", "taken_by": "Її взяв(ла) {n}. Щоб змінити, зверніться до менеджера.", "not_usual": "Увага: зазвичай {n} не працює на цій посаді.", "over_warn": "З цією зміною у вас буде {a} год із {l} год на {p}: {x} год будуть понаднормовими. Краще залиште цю зміну іншим або запитайте менеджера.", "take": "Подати заявку на зміну", "take_anyway": "Подати все одно", "t_saved": "Зміну збережено.", "t_released": "Зміну звільнено.", "t_busy": "Хтось саме зараз бере цю зміну. Спробуйте за кілька секунд.", "t_already": "Її вже взяв(ла) {n}.", "t_noperm": "Немає права зберігати зміни. Попросіть менеджера запросити вас як редактора.", "t_fail": "Не вдалося зберегти. Спробуйте ще раз.", "t_rfail": "Не вдалося звільнити зміну.", "t_dec": "Години збережено.", "t_decfail": "Не вдалося зберегти години.", "t_mgr_on": "Режим менеджера: натисніть зміну, щоб призначити будь-кого.", "t_mgr_off": "Режим менеджера вимкнено.", "dec_week": "Тиждень", "mon": "лист.", "v_plan": "План змін", "v_emp": "Працівники", "emp_pick": "Працівник", "emp_title": "Графік на листопад · {n}", "emp_total": "годин у листопаді", "emp_shifts": "змін", "emp_week": "на тиждень (у середньому)", "emp_limit": "контракт", "emp_none": "Змін поки немає.", "emp_wk": "Тиждень", "emp_free": "Вихідний", "dl_one": "Завантажити PDF", "dl_all": "Завантажити всіх у PDF", "dl_hint": "Графік завантажується як HTML-файл: відкрийте його в браузері й натисніть «Друкувати» (або Ctrl/Cmd + P). Виходить на одному аркуші A4 альбомно.", "dl_saved": "Файл завантажено. Відкрийте його й натисніть «Друкувати».", "dl_fail": "Не вдалося завантажити файл.", "dl_unavail": "Тут не можна завантажувати файли. Відкрийте сторінку за посиланням Claude.", "print_btn": "Друкувати", "print_note": "Створено {d} у «Turnos Barakaldo». Зміни можуть змінюватися: перевіряйте сторінку перед кожним тижнем.", "print_sign": "Підпис", "dow": ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"], "method": ["<b>Рецепція:</b> 1 людина, від відкриття до закриття. Завдяки кіоску, кешавтомату й застосунку друга каса не потрібна. Підсилення — лише коли за годину приходить 6 свят і більше.", "<b>Зал:</b> 1 людина на 40 дітей у парку. Рахуємо дітей без свят протягом 1 год 30 хв після входу і половину дітей зі свят. Пн–пт, коли в парку до 8 дітей, рецепція справляється сама.", "<b>Свята:</b> 1 ведучий на 3 свята одночасно, від 15 хв до початку до 15 хв після кінця 2-годинного свята.", "<b>Діти без свят:</b> рівень жовтня в кожному парку (каса й застосунок) +10 %.", "<b>Свята:</b> місяць дозаповнюється протягом самого місяця. Нинішні броні множаться на коефіцієнт кожного парку, а решту розкладено по днях так, як дозаповнювались вересень і жовтень у Barakaldo: найбільше на 3-й і 4-й тиждень і на вихідних. У реєстрах Málaga й Sevilla немає дати створення броні, тому коефіцієнт узято з попередніх місяців. У кожному дні написано «N свят (M вже бронь)».", "<b>Зміни:</b> від 2 до 8 годин; довша зміна ділиться на дві. Червоні — обов’язкові, сірі — підсилення в години пік.", "<b>Далі:</b> щойно запрацюють броні слотами (3 свята кожні 20 хв: 16:40, 17:00, 17:20…), план братиме їх напряму. Листопад рахується за нинішніми бронями.", "<b>Неповні тижні:</b> листопад починається в неділю й закінчується в понеділок, тому 1.11 і 30.11 — окремі тижні; вони плануються так само, як решта днів.", "<b>Обмеження й побажання:</b> те, що людина не може, блокується в плані, а побажання позначаються ★; обидва діють одразу, без перерахунку плану.", "<b>Запропонувати розподіл</b> (лише менеджер): не більше 9 год на день і 12 год між змінами; застосовується лише те, що ви підтвердите.", "План складено 30.10.2026 за бронями на 30.10. 2.11 плануємо як звичайний день з 15:00 (уточнюється). Перераховується щопонеділка; уже взяті зміни зберігаються."], "park_lbl": "Парк", "ref": "жовт.: {r} год", "cov_p2": "обов’язкові зміни на рецепції, в залі й на святах; контракти уточнюються, у жовтні ≈{c} год/тиждень", "baja": "На лікарняному", "err": "Помилка на сторінці: {m}. Оновіть сторінку; якщо повториться, надішліть знімок екрана.", "wk_partial": "Неповний тиждень: лише {d}. Години решти цього тижня ({m}) тут не рахуються, тому тижневий ліміт перевіряйте вручну.", "m_prev": "жовтень", "m_next": "грудень", "v_rules": "Обмеження й побажання", "f_fit": "підходять мені", "per_m": "до 14:00", "per_a": "14:00–18:00", "per_e": "після 18:00", "fit_baja": "На лікарняному.", "fit_role": "Просить не ставити на «{r}».", "fit_date": "Не може {d}", "fit_grid": "Не може: {d} {p}.", "fit_wish": "Бажано: {d} {p}.", "fit_earliest": "Не може раніше {t}.", "fit_latest": "Не може пізніше {t}.", "fit_overlap": "У цей день уже має зміну {t}.", "fit_maxday": "Буде {a} год за день; максимум {l} год.", "fit_maxweek": "Буде {a} год за тиждень; максимум {l} год.", "fit_want": "Буде {a} год за тиждень; бажано {l} год.", "fit_long": "Буде {a} год за день (понад {l} год).", "fit_rest": "Менше {n} год відпочинку після зміни {d} або перед нею.", "fit_ask": "Якщо все ж можете, змініть свої обмеження або зверніться до менеджера.", "ru_open": "Мої обмеження", "wish_ok": "Збігається з вашим побажанням.", "no_cand": "Немає кому", "not_for_you": "вам не підходить", "other_role": "інша посада", "cf_n": "⚠ Конфліктів з обмеженнями: {n}", "cov_nocand": "вільних обов’язкових змін, на які нікого поставити", "leg_block": "вам не підходить", "leg_wish": "ваше побажання", "leg_cf": "суперечить обмеженням людини на зміні", "ru_title": "Обмеження й побажання", "ru_lede": "Кожен вказує, коли не може і чому надає перевагу. Це діє одразу: те, що людина не може, блокується в плані, а побажання позначаються ★. Натисніть клітинку, щоб її змінити.", "ru_week": "Типовий тиждень", "ru_week_h": "Одне натискання: не можу. Два: бажано. Три: без позначки. Зміна, що зачіпає клітинку «не можу», блокується.", "ru_cant": "Не можу", "ru_want": "Бажано", "ru_any": "без позначки", "ru_dates": "Конкретні дати", "ru_dates_h": "Відпустка, лікар чи будь-який день, коли не можете.", "ru_from": "З", "ru_to": "по", "ru_reason": "Причина (необов’язково)", "ru_del": "Прибрати", "ru_add": "Додати дати", "ru_lim": "Час і години", "ru_earliest": "Не раніше", "ru_latest": "Не пізніше", "ru_maxday": "Макс. годин на день", "ru_maxweek": "Макс. годин на тиждень", "ru_wantweek": "Бажано годин на тиждень", "ru_roles": "Посади, на які краще не ставити", "ru_roles_h": "Позначені не пропонуватимуться.", "ru_note": "Коментар", "ru_note_h": "Його бачать менеджер вашого парку й адміністратор. Не пишіть медичних даних.", "ru_clear": "Очистити все", "ru_unsaved": "Не збережено", "ru_saved": "Збережено: план уже це враховує.", "ru_ro": "Лише перегляд.", "ru_eff": "Як це впливає на план", "eff_ok": "вільних змін на посадах цієї людини підходять", "eff_wish": "збігаються з побажаннями", "eff_cf": "уже взятих змін суперечать", "eff_noroles": "У цієї людини немає змін у плані: години вписуються окремо.", "ru_all": "Уся команда", "ru_who": "Працівник", "ru_no": "Не може", "ru_yes": "Бажано", "ru_cf": "Конфлікти", "ru_note_of": "Коментар", "sum_earliest": "раніше {t}", "sum_latest": "пізніше {t}", "sum_maxday": "макс. {n} год/день", "sum_maxweek": "макс. {n} год/тиж.", "sum_norole": "без «{r}»", "sum_want": "{n} год/тиж.", "auto_btn": "Запропонувати розподіл", "auto_text": "Розподіляє вільні зміни за посадами, контрактами, обмеженнями й побажаннями: спершу обов’язкові й ті, що найважче закрити. Не ставить більше {d} год на день і лишає {n} год між змінами. Спершу ви побачите пропозицію; нічого не збережеться, доки не застосуєте.", "auto_scope": "Що розподілити:", "auto_this": "цей тиждень", "auto_all": "увесь листопад", "auto_go": "Показати пропозицію", "auto_undo": "Зняти розподілене", "auto_none": "Тут немає автоматично розподілених змін.", "auto_res": "Пропозиція: змін {n}, {h} год.", "auto_left": "Немає кому: обов’язкових {a}, підсилень {b}.", "auto_more": "і ще {n}", "auto_apply": "Застосувати", "auto_done": "Розподілено змін: {n}.", "auto_part": "Розподілено змін: {n}; не вдалося: {f}.", "auto_undone": "Знято змін: {n}.", "orph": "Взятих змін, яких більше немає в оновленому плані: {n}. Їх треба призначити знову: {l}", "v_cost": "Витрати", "cost_title": "Витрати на персонал", "cost_lede": "Вартість кожного дня за призначеними змінами й брутто-ставкою за годину. Вільні зміни оцінюються за середньою ставкою тих, хто може працювати на цій посаді. Понаднормові рахуються за тією ж ставкою.", "cost_priv": "Цю вкладку бачить лише адміністратор парків. Ставки зберігаються окремо, доступ має тільки власник: їх немає ні в коді сторінки, ні в роздрукованих графіках.", "cost_rates": "Ставки за годину", "cost_rate": "€/год", "cost_norate": "Без ставки: {l}. Їхні години не враховуються, доки ставку не внесено.", "cost_saved": "Ставку збережено.", "cost_nodata": "Внесіть ставки, щоб побачити суми.", "cost_assigned": "Призначено", "cost_freeA": "Вільні обов’язкові", "cost_freeB": "Вільні підсилення", "cost_total": "Призначено + обов’язкові", "cost_byparks": "По парках", "cost_park": "Парк", "cost_net": "Разом", "cost_bydays": "По днях", "cost_hint": "Натисніть день, щоб побачити кожну зміну. ≈ означає оцінку.", "cost_date": "День", "cost_parties": "Свята", "cost_hours": "Години призначено / план", "cost_week": "Тиждень {d}", "cost_decl": "{n}: години, вписані за тиждень", "cost_nr": "без ставки", "cost_hshort": "год", "v_mine": "Мій графік", "v_access": "Доступи", "role_employee": "Працівник", "role_manager": "Менеджер парку", "role_admin": "Адміністратор", "as_lbl": "Дивитись як", "as_me": "Адміністратор (ви)", "as_mgr": "Менеджер: {p}", "as_emp": "{n}", "as_note": "Попередній перегляд як {r}: ви бачите те, що бачитиме ця людина. Тут нічого не зберігається.", "t_preview": "У попередньому перегляді нічого не зберігається.", "acc_title": "Доступи", "acc_lede": "Увійти може лише той, хто є в цьому списку. Після додавання людина отримує лист із посиланням і входить кодом, що приходить на цю пошту.", "acc_req": "Запити", "acc_none": "Запитів немає.", "acc_people": "Люди з доступом", "acc_nopeople": "Поки нікого.", "acc_person": "Людина", "acc_claim": "Каже, що це", "acc_role": "Рівень", "acc_park": "Парк", "acc_staff": "Працівник", "acc_nostaff": "Без картки працівника", "acc_approve": "Схвалити", "acc_reject": "Відхилити", "acc_save": "Зберегти", "acc_remove": "Забрати доступ", "acc_need_person": "Оберіть працівника.", "acc_saved": "Доступ збережено.", "acc_removed": "Прибрано.", "acc_unknown": "Ім’я не видно", "acc_who": "Що може кожен рівень", "acc_what": "Що", "acc_matrix": [["Бачити план змін", "Свій парк", "Свій парк", "Усі"], ["Брати й залишати свої зміни", "✓", "✓", "✓"], ["Бачити й міняти свої обмеження й графік", "✓", "✓", "✓"], ["Призначати зміни іншим і запускати розподіл", "—", "Свій парк", "Усі"], ["Бачити години, графіки й обмеження інших", "—", "Свій парк", "Усі"], ["Ставки й витрати", "—", "—", "✓"], ["Видавати й забирати доступи", "—", "—", "✓"]], "cost_who": "Працівник", "cost_contract": "Контракт", "cost_net_m": "Нетто, €/міс", "cost_gross_m": "Вартість, €/міс", "cost_net_h": "Нетто, €/год", "cost_gross_h": "Брутто, €/год", "cost_sum": "Разом за місяць", "cost_rate_note": "Ставка = сума за місяць ÷ (години контракту × 52 ÷ 12). Брутто = повна вартість для компанії, саме вона йде у витрати. Бонуси, що виплачуються за фактом місяця, до ставки не входять. На лікарняному: без ставки, у витрати по днях не входять. Години телефону входять у години контракту, але не в ці витрати по днях: у телефону своя ставка в блоці «Телефонія».", "v_req": "Заявки", "req_title_m": "Заявки парку", "req_title_e": "Мої заявки", "req_lede_m": "Що просить персонал. Графік змінюється лише після вашого рішення.", "req_lede_e": "Ваші заявки взяти або віддати зміну. Графік змінюється, коли їх затвердить менеджер.", "req_pending_h": "Чекають на рішення", "req_done_h": "Останні рішення", "req_none": "Заявок на розгляді немає.", "req_none_done": "Рішень ще немає.", "req_sent": "Заявку надіслано менеджеру.", "req_cancelled": "Заявку скасовано.", "req_ok": "Затверджено, зміна вже в графіку.", "req_no": "Відхилено.", "req_short": "на розгляді", "req_take": "хоче взяти цю зміну", "req_drop": "хоче віддати цю зміну", "req_approve": "Затвердити", "req_reject": "Відхилити", "req_reason": "Причина (необов'язково)", "req_cancel": "Скасувати заявку", "req_pending": "Ваша заявка чекає на рішення менеджера.", "st_approved": "затверджено", "st_rejected": "відхилено", "st_cancelled": "скасовано", "st_pending": "на розгляді", "err_taken": "Цю зміну вже взято.", "err_not_yours": "Це не ваша зміна.", "err_not_allowed": "Немає прав на цю дію.", "err_no_slot": "Цієї зміни вже немає.", "err_not_pending": "Цю заявку вже вирішено.", "err_bad_person": "Ця людина не з цього парку.", "err_not_self": "Не можна вимкнути самого себе.", "err_bad_range": "Перевірте дати.", "n_title": "Сповіщення", "n_none": "Сповіщень немає.", "n_assigned": "Вам призначили зміну: {when}, {role}.", "n_removed": "З вас зняли зміну: {when}, {role}.", "n_changed": "Зміна в графіку: {when}, {role}: {old} → {now}.", "n_changed_add": "Зміна в графіку: {when}, {role}: призначено {now}.", "n_changed_del": "Зміна в графіку: {when}, {role}: знято {old}.", "n_request_take": "{who} просить зміну: {when}, {role}.", "n_request_drop": "{who} просить зняти зміну: {when}, {role}.", "n_ok_take": "Заявку затверджено: {when}, {role}. Зміна ваша.", "n_ok_drop": "Зміну знято: {when}, {role}.", "n_no_take": "Заявку відхилено: {when}, {role}{reason}.", "n_no_drop": "Зміну не знято: {when}, {role}{reason}.", "n_invited": "Ви отримали доступ до порталу змін.", "inv_title": "Додати людину", "inv_email": "Пошта", "inv_person": "Працівник", "inv_lang": "Мова", "inv_add": "Додати", "inv_done": "Додано. Людина отримає лист із посиланням.", "acc_list": "Мають доступ", "acc_state": "Стан", "acc_on": "активний", "acc_off": "вимкнений", "acc_disable": "Вимкнути", "acc_enable": "Увімкнути", "acc_missing": "Ще без доступу: {l}.", "out": "Вийти", "tel_title": "Телефонія", "tel_lede": "Години телефону входять у контракт", "tel_line": "Лінія", "tel_h": "Год", "tel_none": "нікого", "tel_unset": "Графік ще не заданий", "tel_from": "З", "tel_to": "До", "tel_who": "Хто", "tel_save": "Зберегти", "tel_del": "Прибрати цей день", "tel_saved": "Збережено.", "tel_err_time": "Кінець має бути пізніше за початок.", "tel_err_rate": "Введіть число.", "tel_fill": "Застосувати Пн–Пт", "tel_fill_t": "Телефонія: застосувати Пн–Пт", "tel_fill_l": "Графік створюється з понеділка по п'ятницю в ці дати. Якщо нікого не вибрати, уже призначені люди лишаються.", "tel_day_from": "З дня", "tel_day_to": "По день", "tel_fill_go": "Застосувати", "tel_filled": "Готово: {n} днів.", "tel_person": "{who}: {h} год телефону за місяць", "tel_plan": "{line}: план місяця {p} год · не закрито {o} год", "tel_rate": "€/год", "tel_own": "Ви бачите лише свої години телефону.", "n_phone_assigned": "Телефонія {line}: вам призначено {when}.", "n_phone_removed": "Телефонія {line}: з вас знято {when}.", "n_phone_time": "Телефонія {line}: змінено час, {when}.", "n_phone_changed": "Телефонія {line}, {when}: {old} → {now}.", "n_phone_changed_add": "Телефонія {line}, {when}: призначено {now}.", "n_phone_changed_del": "Телефонія {line}, {when}: знято {old}.", "n_phone_bulk": "Телефонія {line}: з {from} по {to}, {start}–{end}: {now}.", "n_phone_bulk_open": "Телефонія {line}: графік з {from} по {to}, {start}–{end}.", "leg_av": "Зона Avatar: лише визначені люди", "fit_avatar": "Цю зміну зони Avatar можуть вести лише визначені люди.", "err_avatar_only": "Зміни зони Avatar можуть вести лише визначені люди.", "pt_title": "Заброньовані свята", "pt_in": "Броні в цей час:", "pt_kids": "дітей", "pt_notime": "час уточнюється", "tipo_rv": "Avatar", "tipo_base": "Base", "tipo_clasico": "Clásico", "tipo_prom": "Prom. aniversario", "tipo_colonias": "Colonias", "tipo_colab": "Colaboración", "tipo_none": "Без типу", "v_ot": "Понаднормові", "mine_tab": "Мої зміни", "all_tab": "Увесь парк", "mine_week": "Цього тижня: {x} год", "mine_off": "вихідний", "mine_nobody": "Поки без змін", "mine_tel": "Телефон", "mine_prev": "Попередній тиждень", "mine_next": "Наступний тиждень", "mine_noperson": "Вашу пошту ще не пов'язано з людиною. Скажіть менеджеру.", "need_lbl": "Потрібно", "set_lbl": "Поставлено", "miss_lbl": "Бракує", "spare_lbl": "Понад", "gap_lbl": "Нікого:", "av_miss": "Avatar {w}: потрібен {n}", "sh_person": "Хто", "sh_new": "Нова зміна", "sh_from": "З", "sh_to": "До", "sh_del": "Прибрати", "sh_add": "+ Додати зміну", "sh_saved": "Збережено", "sh_over": "{a} год цього тижня, контракт {l} год.", "err_overlap": "У цієї людини вже є зміна в цей час.", "wx_title": "Дощ, найближчі 3 дні", "wx_dry": "{d}: без дощу.", "wx_noext": "{d}: {mm} мм. Зазвичай на +{pct} % більше дітей без свят. За цим планом додаткових годин не треба.", "wx_ok": "{d}: {mm} мм. Зазвичай на +{pct} % більше дітей без свят. Рекомендовані +{x} год уже закрито.", "wx_more": "{d}: {mm} мм. Зазвичай на +{pct} % більше дітей без свят. Варто додати +{x} год: поставлено {s} з {n}.", "wx_early": "Ранній сигнал, може змінитись.", "wx_src": "Прогноз: MET Norway (CC BY 4.0). Ефект дощу пораховано за нашими продажами.", "abs_btn": "Відсутність", "abs_title": "Відсутність · {n}", "abs_kind": "Що", "abs_vac": "Відпустка", "abs_sick": "Лікарняний", "abs_clear": "Прибрати позначку", "abs_from": "З", "abs_to": "По", "abs_list": "Позначені дні цього місяця:", "abs_none": "Цього місяця відсутностей немає.", "abs_saved": "Збережено", "abs_warn": "Цей день позначено: {k}.", "abs_hint": "Щоб позначити відпустку чи лікарняний, натисніть «Відсутність» біля імені.", "ot_fest": "{x} год у свято ×2", "ot_title": "Понаднормові", "ot_lede": "Години змін і телефону понад контракт за місяць. Бачать лише адміністратори.", "ot_lede_mgr": "Години змін і телефону понад контракт за місяць, лише твого парку. Якщо людина почала посеред місяця, контракт рахується з дати початку роботи.", "ot_since": "з {d}", "ot_rate": "Ціна понаднормової години, €", "ot_contract": "Контракт", "ot_abs": "Дні лікарняного чи відпустки", "ot_norm": "Години за контрактом у місяці", "ot_hours": "Години змін і телефону", "ot_extra": "Понад, год", "ot_eur": "До виплати", "ot_total": "Разом", "ot_w": "тиж", "ot_m": "міс", "ot_grand": "Разом по мережі: {h} год понад контракт, {e}.", "ot_note": "Контракт у місяці = годин на день за контрактом × робочі дні (пн–пт без свят), мінус лікарняний і відпустка: кожен позначений у плані день (і субота чи неділя) віднімає тижневий контракт ÷ 7 (з грудня 2026; листопад — лише будні), крім свята в будній день, якого й так немає в нормі; поправка, яку пишуть тут, — теж календарні дні. Години беруться зі змін у порталі; години у свято, що випало на будній день, рахуються вдвічі. З 1.12.2026 рахуються й години телефону.", "pdf_wk_btn": "PDF тижня", "pdf_mo_btn": "PDF місяця", "pdf_week": "Графік на тиждень", "pdf_total": "Разом", "pdf_hours": "Години", "pdf_wait": "Готуємо PDF…", "pdf_fail": "Не вдалося створити PDF.", "pdf_foot": "Створено {d}. Чинна версія на порталі.", "n_shift_new": "Нова зміна: {when}.", "n_shift_del": "Зміну прибрано: {when}.", "n_shift_mod": "Змінено час: {when} (було {old}).", "n_shift_chg": "Графік {who}: {when}.", "n_weather": "{park}, {d}: прогноз дощу, {mm} мм. Зазвичай на +{pct} % більше дітей без свят. Варто додати +{x} год.", "gate_title": "Turnos", "gate_wait": "…", "gate_off": "", "gate_noid": ""}}, /* 17.12.2026: назви нових парків — і тут, бо довідник dim_park працівникам порталу змін не видно */ PARKS=Object.assign({"LL3": "Barakaldo", "LL1": "Málaga", "LL2": "Sevilla", "LL4": "Las Palmas", "LL5": "Oviedo"},window.__T.PARK_NAMES||{});
/* ---------- російська мова (01.12.2026) ----------
   Власник: третя мова порталу (для бухгалтерії). T.ru — повний словник, перекладений з української; місяці — у блоці місяців page.js.
   Новий ключ у T.es/T.uk треба додати й сюди, інакше tr() покаже іспанський текст. */
T.ru={
 "eyebrow":"Limón Loco · Turnos",
 "h1":"Смены",
 "lede":"Ваш график работы.",
 "conn_off":"Нет связи с базой: план виден, но брать смены нельзя. Откройте страницу по ссылке Claude со своей учётной записью.",
 "conn_lost":"Связь с базой потеряна. Обновите страницу.",
 "soy":"Я",
 "choose":"— выбрать —",
 "show":"Показать",
 "f_all":"все смены",
 "f_free":"только свободные",
 "f_mine":"мои смены",
 "f_role":"смены моей должности",
 "mgr":"Режим менеджера",
 "h_people":"Часы по людям",
 "h_cov":"Часы недели",
 "leg_need":"Обязательная, свободная",
 "leg_boost":"Усиление, свободная",
 "leg_taken":"Занята",
 "leg_mine":"Моя",
 "h_dec":"Часы, вписанные вручную",
 "dec_text":"Обслуживание и уборка распределяют часы сами и вписывают сюда итог за неделю.",
 "method_sum":"Как считается план",
 "foot":"Контракты показаны только в часах. Если смена выводит человека за контракт, она отмечается как сверхурочная, и решение принимает менеджер. Часы телефона входят в контракт так же, как смены.",
 "puesto":"Должность",
 "week":"неделя",
 "month":"месяц",
 "this_week":"эта неделя",
 "over":"+{x} ч сверх контракта",
 "cov_a":"обязательных закрыто",
 "cov_b":"усиления закрыто",
 "cov_t":"план на неделю",
 "cov_p":"обязательные смены на ресепшене, в зале и на праздниках; подтверждённых контрактов ≈{c} ч",
 "free_need":"Свободна · обязательная",
 "free_boost":"Свободна · усиление",
 "cumples":"праздник",
 "cumples_pl":"праздников",
 "reserv":"уже бронь",
 "kids":"детей без праздников",
 "hours":"ч",
 "fest":"праздник · график уточняется",
 "closed_day":"закрыто · без смен",
 "essential":"обязательная",
 "boost":"усиление в час пик",
 "noconn":"Нет связи с базой: здесь нельзя брать смены. Откройте страницу по ссылке Claude со своей учётной записью.",
 "assign":"Назначить",
 "nobody":"— никого (освободить) —",
 "cancel":"Отмена",
 "save":"Сохранить",
 "close":"Закрыть",
 "ok":"Хорошо",
 "choose_first":"Сначала выберите себя в поле «Я».",
 "yours":"Это ваша смена.",
 "leave":"Попросить снять смену",
 "taken_by":"Её взял(а) {n}. Чтобы изменить, обратитесь к менеджеру.",
 "not_usual":"Внимание: обычно {n} не работает на этой должности.",
 "over_warn":"С этой сменой у вас будет {a} ч из {l} ч на {p}: {x} ч будут сверхурочными. Лучше оставьте эту смену другим или спросите менеджера.",
 "take":"Подать заявку на смену",
 "take_anyway":"Подать всё равно",
 "t_saved":"Смена сохранена.",
 "t_released":"Смена освобождена.",
 "t_busy":"Кто-то как раз сейчас берёт эту смену. Попробуйте через несколько секунд.",
 "t_already":"Её уже взял(а) {n}.",
 "t_noperm":"Нет права сохранять смены. Попросите менеджера пригласить вас как редактора.",
 "t_fail":"Не удалось сохранить. Попробуйте ещё раз.",
 "t_rfail":"Не удалось освободить смену.",
 "t_dec":"Часы сохранены.",
 "t_decfail":"Не удалось сохранить часы.",
 "t_mgr_on":"Режим менеджера: нажмите на смену, чтобы назначить кого угодно.",
 "t_mgr_off":"Режим менеджера выключен.",
 "dec_week":"Неделя",
 "v_plan":"План смен",
 "v_emp":"Сотрудники",
 "emp_pick":"Сотрудник",
 "emp_shifts":"смен",
 "emp_week":"в неделю (в среднем)",
 "emp_limit":"контракт",
 "emp_none":"Смен пока нет.",
 "emp_wk":"Неделя",
 "emp_free":"Выходной",
 "dl_one":"Скачать PDF",
 "dl_all":"Скачать всех в PDF",
 "dl_hint":"График скачивается как HTML-файл: откройте его в браузере и нажмите «Печать» (или Ctrl/Cmd + P). Помещается на одном листе A4 альбомно.",
 "dl_saved":"Файл скачан. Откройте его и нажмите «Печать».",
 "dl_fail":"Не удалось скачать файл.",
 "dl_unavail":"Здесь нельзя скачивать файлы. Откройте страницу по ссылке Claude.",
 "print_btn":"Печать",
 "print_note":"Создано {d} в «Turnos Barakaldo». Смены могут меняться: проверяйте страницу перед каждой неделей.",
 "print_sign":"Подпись",
 "dow":["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
 "method":["<b>Ресепшен:</b> 1 человек, от открытия до закрытия. Благодаря киоску, кассовому автомату и приложению вторая касса не нужна. Усиление — только когда за час приходят 6 праздников и больше.", "<b>Зал:</b> 1 человек на 40 детей в парке. Считаем детей без праздников в течение 1 ч 30 мин после входа и половину детей с праздников. Пн–пт, когда в парке до 8 детей, ресепшен справляется сам.", "<b>Праздники:</b> 1 ведущий на 3 праздника одновременно, от 15 мин до начала до 15 мин после конца 2-часового праздника.", "<b>Дети без праздников:</b> уровень октября в каждом парке (касса и приложение) +10 %.", "<b>Праздники:</b> месяц дозаполняется в течение самого месяца. Нынешние брони умножаются на коэффициент каждого парка, а остальное разложено по дням так, как дозаполнялись сентябрь и октябрь в Barakaldo: больше всего на 3-й и 4-й неделе и в выходные. В реестрах Málaga и Sevilla нет даты создания брони, поэтому коэффициент взят из предыдущих месяцев. В каждом дне написано «N праздников (M уже бронь)».", "<b>Смены:</b> от 2 до 8 часов; более длинная смена делится на две. Красные — обязательные, серые — усиление в часы пик.", "<b>Дальше:</b> как только заработают брони слотами (3 праздника каждые 20 мин: 16:40, 17:00, 17:20…), план будет брать их напрямую. Ноябрь считается по нынешним броням.", "<b>Неполные недели:</b> ноябрь начинается в воскресенье и заканчивается в понедельник, поэтому 1.11 и 30.11 — отдельные недели; они планируются так же, как остальные дни.", "<b>Ограничения и пожелания:</b> то, что человек не может, блокируется в плане, а пожелания отмечаются ★; и то и другое действует сразу, без пересчёта плана.", "<b>Предложить распределение</b> (только менеджер): не больше 9 ч в день и 12 ч между сменами; применяется только то, что вы подтвердите.", "План составлен 30.10.2026 по броням на 30.10. 2.11 планируем как обычный день с 15:00 (уточняется). Пересчитывается каждый понедельник; уже взятые смены сохраняются."],
 "park_lbl":"Парк",
 "ref":"окт.: {r} ч",
 "cov_p2":"обязательные смены на ресепшене, в зале и на праздниках; контракты уточняются, в октябре ≈{c} ч/неделю",
 "baja":"На больничном",
 "err":"Ошибка на странице: {m}. Обновите страницу; если повторится, пришлите снимок экрана.",
 "wk_partial":"Неполная неделя: только {d}. Часы остальной части этой недели ({m}) здесь не считаются, поэтому недельный лимит проверяйте вручную.",
 "v_rules":"Ограничения и пожелания",
 "f_fit":"подходят мне",
 "per_m":"до 14:00",
 "per_a":"14:00–18:00",
 "per_e":"после 18:00",
 "fit_baja":"На больничном.",
 "fit_role":"Просит не ставить на «{r}».",
 "fit_date":"Не может {d}",
 "fit_grid":"Не может: {d} {p}.",
 "fit_wish":"Желательно: {d} {p}.",
 "fit_earliest":"Не может раньше {t}.",
 "fit_latest":"Не может позже {t}.",
 "fit_overlap":"В этот день уже есть смена {t}.",
 "fit_maxday":"Будет {a} ч за день; максимум {l} ч.",
 "fit_maxweek":"Будет {a} ч за неделю; максимум {l} ч.",
 "fit_want":"Будет {a} ч за неделю; желательно {l} ч.",
 "fit_long":"Будет {a} ч за день (больше {l} ч).",
 "fit_rest":"Меньше {n} ч отдыха после смены {d} или перед ней.",
 "fit_ask":"Если всё же можете, измените свои ограничения или обратитесь к менеджеру.",
 "ru_open":"Мои ограничения",
 "wish_ok":"Совпадает с вашим пожеланием.",
 "no_cand":"Некого поставить",
 "not_for_you":"вам не подходит",
 "other_role":"другая должность",
 "cf_n":"⚠ Конфликтов с ограничениями: {n}",
 "cov_nocand":"свободных обязательных смен, на которые некого поставить",
 "leg_block":"вам не подходит",
 "leg_wish":"ваше пожелание",
 "leg_cf":"противоречит ограничениям человека на смене",
 "ru_title":"Ограничения и пожелания",
 "ru_lede":"Каждый указывает, когда не может и что предпочитает. Это действует сразу: то, что человек не может, блокируется в плане, а пожелания отмечаются ★. Нажмите на ячейку, чтобы её изменить.",
 "ru_week":"Обычная неделя",
 "ru_week_h":"Одно нажатие: не могу. Два: желательно. Три: без отметки. Смена, которая задевает ячейку «не могу», блокируется.",
 "ru_cant":"Не могу",
 "ru_want":"Желательно",
 "ru_any":"без отметки",
 "ru_dates":"Конкретные даты",
 "ru_dates_h":"Отпуск, врач или любой день, когда не можете.",
 "ru_from":"С",
 "ru_to":"по",
 "ru_reason":"Причина (необязательно)",
 "ru_del":"Убрать",
 "ru_add":"Добавить даты",
 "ru_lim":"Время и часы",
 "ru_earliest":"Не раньше",
 "ru_latest":"Не позже",
 "ru_maxday":"Макс. часов в день",
 "ru_maxweek":"Макс. часов в неделю",
 "ru_wantweek":"Желательно часов в неделю",
 "ru_roles":"Должности, на которые лучше не ставить",
 "ru_roles_h":"Отмеченные не будут предлагаться.",
 "ru_note":"Комментарий",
 "ru_note_h":"Его видят менеджер вашего парка и администратор. Не пишите медицинских данных.",
 "ru_clear":"Очистить всё",
 "ru_unsaved":"Не сохранено",
 "ru_saved":"Сохранено: план уже это учитывает.",
 "ru_ro":"Только просмотр.",
 "ru_eff":"Как это влияет на план",
 "eff_ok":"свободных смен на должностях этого человека подходят",
 "eff_wish":"совпадают с пожеланиями",
 "eff_cf":"уже взятых смен противоречат",
 "eff_noroles":"У этого человека нет смен в плане: часы вписываются отдельно.",
 "ru_all":"Вся команда",
 "ru_who":"Сотрудник",
 "ru_no":"Не может",
 "ru_yes":"Желательно",
 "ru_cf":"Конфликты",
 "ru_note_of":"Комментарий",
 "sum_earliest":"раньше {t}",
 "sum_latest":"позже {t}",
 "sum_maxday":"макс. {n} ч/день",
 "sum_maxweek":"макс. {n} ч/нед.",
 "sum_norole":"без «{r}»",
 "sum_want":"{n} ч/нед.",
 "auto_btn":"Предложить распределение",
 "auto_text":"Распределяет свободные смены по должностям, контрактам, ограничениям и пожеланиям: сначала обязательные и те, которые труднее всего закрыть. Не ставит больше {d} ч в день и оставляет {n} ч между сменами. Сначала вы увидите предложение; ничего не сохранится, пока не примените.",
 "auto_scope":"Что распределить:",
 "auto_this":"эта неделя",
 "auto_go":"Показать предложение",
 "auto_undo":"Снять распределённое",
 "auto_none":"Здесь нет автоматически распределённых смен.",
 "auto_res":"Предложение: смен {n}, {h} ч.",
 "auto_left":"Некого поставить: обязательных {a}, усилений {b}.",
 "auto_more":"и ещё {n}",
 "auto_apply":"Применить",
 "auto_done":"Распределено смен: {n}.",
 "auto_part":"Распределено смен: {n}; не удалось: {f}.",
 "auto_undone":"Снято смен: {n}.",
 "orph":"Взятых смен, которых больше нет в обновлённом плане: {n}. Их нужно назначить снова: {l}",
 "v_cost":"Расходы",
 "cost_title":"Расходы на персонал",
 "cost_lede":"Стоимость каждого дня по назначенным сменам и брутто-ставке за час. Свободные смены оцениваются по средней ставке тех, кто может работать на этой должности. Сверхурочные считаются по той же ставке.",
 "cost_priv":"Эту вкладку видит только администратор парков. Ставки хранятся отдельно, доступ есть только у владельца: их нет ни в коде страницы, ни в распечатанных графиках.",
 "cost_rates":"Ставки за час",
 "cost_rate":"€/ч",
 "cost_norate":"Без ставки: {l}. Их часы не учитываются, пока ставка не внесена.",
 "cost_saved":"Ставка сохранена.",
 "cost_nodata":"Внесите ставки, чтобы увидеть суммы.",
 "cost_assigned":"Назначено",
 "cost_freeA":"Свободные обязательные",
 "cost_freeB":"Свободные усиления",
 "cost_total":"Назначено + обязательные",
 "cost_byparks":"По паркам",
 "cost_park":"Парк",
 "cost_net":"Итого",
 "cost_bydays":"По дням",
 "cost_hint":"Нажмите на день, чтобы увидеть каждую смену. ≈ означает оценку.",
 "cost_date":"День",
 "cost_parties":"Праздники",
 "cost_hours":"Часы назначено / план",
 "cost_week":"Неделя {d}",
 "cost_decl":"{n}: часы, вписанные за неделю",
 "cost_nr":"без ставки",
 "cost_hshort":"ч",
 "v_mine":"Мой график",
 "v_access":"Доступы",
 "role_employee":"Сотрудник",
 "role_manager":"Менеджер парка",
 "role_admin":"Администратор",
 "as_lbl":"Смотреть как",
 "as_me":"Администратор (вы)",
 "as_mgr":"Менеджер: {p}",
 "as_emp":"{n}",
 "as_note":"Предварительный просмотр как {r}: вы видите то, что будет видеть этот человек. Здесь ничего не сохраняется.",
 "t_preview":"В предварительном просмотре ничего не сохраняется.",
 "acc_title":"Доступы",
 "acc_lede":"Войти может только тот, кто есть в этом списке. После добавления человек получает письмо со ссылкой и входит по коду, который приходит на эту почту.",
 "acc_req":"Запросы",
 "acc_none":"Запросов нет.",
 "acc_people":"Люди с доступом",
 "acc_nopeople":"Пока никого.",
 "acc_person":"Человек",
 "acc_claim":"Говорит, что это",
 "acc_role":"Уровень",
 "acc_park":"Парк",
 "acc_staff":"Сотрудник",
 "acc_nostaff":"Без карточки сотрудника",
 "acc_approve":"Одобрить",
 "acc_reject":"Отклонить",
 "acc_save":"Сохранить",
 "acc_remove":"Забрать доступ",
 "acc_need_person":"Выберите сотрудника.",
 "acc_saved":"Доступ сохранён.",
 "acc_removed":"Убрано.",
 "acc_unknown":"Имя не видно",
 "acc_who":"Что может каждый уровень",
 "acc_what":"Что",
 "acc_matrix":[["Видеть план смен", "Свой парк", "Свой парк", "Все"], ["Брать и оставлять свои смены", "✓", "✓", "✓"], ["Видеть и менять свои ограничения и график", "✓", "✓", "✓"], ["Назначать смены другим и запускать распределение", "—", "Свой парк", "Все"], ["Видеть часы, графики и ограничения других", "—", "Свой парк", "Все"], ["Ставки и расходы", "—", "—", "✓"], ["Выдавать и забирать доступы", "—", "—", "✓"]],
 "cost_who":"Сотрудник",
 "cost_contract":"Контракт",
 "cost_net_m":"Нетто, €/мес",
 "cost_gross_m":"Стоимость, €/мес",
 "cost_net_h":"Нетто, €/ч",
 "cost_gross_h":"Брутто, €/ч",
 "cost_sum":"Итого за месяц",
 "cost_rate_note":"Ставка = сумма за месяц ÷ (часы контракта × 52 ÷ 12). Брутто = полная стоимость для компании, именно она идёт в расходы. Бонусы, которые выплачиваются по факту месяца, в ставку не входят. На больничном: без ставки, в расходы по дням не входят. Часы телефона входят в часы контракта, но в эти расходы по дням не попадают: у телефона своя ставка в блоке «Телефония».",
 "v_req":"Заявки",
 "req_title_m":"Заявки парка",
 "req_title_e":"Мои заявки",
 "req_lede_m":"Что просит персонал. График меняется только после вашего решения.",
 "req_lede_e":"Ваши заявки взять или отдать смену. График меняется, когда их утвердит менеджер.",
 "req_pending_h":"Ждут решения",
 "req_done_h":"Последние решения",
 "req_none":"Заявок на рассмотрении нет.",
 "req_none_done":"Решений ещё нет.",
 "req_sent":"Заявка отправлена менеджеру.",
 "req_cancelled":"Заявка отменена.",
 "req_ok":"Утверждено, смена уже в графике.",
 "req_no":"Отклонено.",
 "req_short":"на рассмотрении",
 "req_take":"хочет взять эту смену",
 "req_drop":"хочет отдать эту смену",
 "req_approve":"Утвердить",
 "req_reject":"Отклонить",
 "req_reason":"Причина (необязательно)",
 "req_cancel":"Отменить заявку",
 "req_pending":"Ваша заявка ждёт решения менеджера.",
 "st_approved":"утверждено",
 "st_rejected":"отклонено",
 "st_cancelled":"отменено",
 "st_pending":"на рассмотрении",
 "err_taken":"Эту смену уже взяли.",
 "err_not_yours":"Это не ваша смена.",
 "err_not_allowed":"Нет прав на это действие.",
 "err_no_slot":"Этой смены уже нет.",
 "err_not_pending":"Эта заявка уже решена.",
 "err_bad_person":"Этот человек не из этого парка.",
 "err_not_self":"Нельзя отключить самого себя.",
 "err_bad_range":"Проверьте даты.",
 "n_title":"Уведомления",
 "n_none":"Уведомлений нет.",
 "n_assigned":"Вам назначили смену: {when}, {role}.",
 "n_removed":"С вас сняли смену: {when}, {role}.",
 "n_changed":"Изменение в графике: {when}, {role}: {old} → {now}.",
 "n_changed_add":"Изменение в графике: {when}, {role}: назначен(а) {now}.",
 "n_changed_del":"Изменение в графике: {when}, {role}: снят(а) {old}.",
 "n_request_take":"{who} просит смену: {when}, {role}.",
 "n_request_drop":"{who} просит снять смену: {when}, {role}.",
 "n_ok_take":"Заявка утверждена: {when}, {role}. Смена ваша.",
 "n_ok_drop":"Смена снята: {when}, {role}.",
 "n_no_take":"Заявка отклонена: {when}, {role}{reason}.",
 "n_no_drop":"Смена не снята: {when}, {role}{reason}.",
 "n_invited":"Вы получили доступ к порталу смен.",
 "inv_title":"Добавить человека",
 "inv_email":"Почта",
 "inv_person":"Сотрудник",
 "inv_lang":"Язык",
 "inv_add":"Добавить",
 "inv_done":"Добавлено. Человек получит письмо со ссылкой.",
 "acc_list":"Имеют доступ",
 "acc_state":"Состояние",
 "acc_on":"активен",
 "acc_off":"отключён",
 "acc_disable":"Отключить",
 "acc_enable":"Включить",
 "acc_missing":"Ещё без доступа: {l}.",
 "out":"Выйти",
 "tel_title":"Телефония",
 "tel_lede":"Часы телефона входят в контракт",
 "tel_line":"Линия",
 "tel_h":"Ч",
 "tel_none":"никого",
 "tel_unset":"График ещё не задан",
 "tel_from":"С",
 "tel_to":"До",
 "tel_who":"Кто",
 "tel_save":"Сохранить",
 "tel_del":"Убрать этот день",
 "tel_saved":"Сохранено.",
 "tel_err_time":"Конец должен быть позже начала.",
 "tel_err_rate":"Введите число.",
 "tel_fill":"Применить Пн–Пт",
 "tel_fill_t":"Телефония: применить Пн–Пт",
 "tel_fill_l":"График создаётся с понедельника по пятницу в эти даты. Если никого не выбрать, уже назначенные люди остаются.",
 "tel_day_from":"С дня",
 "tel_day_to":"По день",
 "tel_fill_go":"Применить",
 "tel_filled":"Готово: {n} дней.",
 "tel_person":"{who}: {h} ч телефона за месяц",
 "tel_plan":"{line}: план месяца {p} ч · не закрыто {o} ч",
 "tel_rate":"€/ч",
 "tel_own":"Вы видите только свои часы телефона.",
 "n_phone_assigned":"Телефония {line}: вам назначено {when}.",
 "n_phone_removed":"Телефония {line}: с вас снято {when}.",
 "n_phone_time":"Телефония {line}: изменено время, {when}.",
 "n_phone_changed":"Телефония {line}, {when}: {old} → {now}.",
 "n_phone_changed_add":"Телефония {line}, {when}: назначен(а) {now}.",
 "n_phone_changed_del":"Телефония {line}, {when}: снят(а) {old}.",
 "n_phone_bulk":"Телефония {line}: с {from} по {to}, {start}–{end}: {now}.",
 "n_phone_bulk_open":"Телефония {line}: график с {from} по {to}, {start}–{end}.",
 "leg_av":"Зона Avatar: только определённые люди",
 "fit_avatar":"Эту смену зоны Avatar могут вести только определённые люди.",
 "err_avatar_only":"Смены зоны Avatar могут вести только определённые люди.",
 "pt_title":"Забронированные праздники",
 "pt_in":"Брони в это время:",
 "pt_kids":"детей",
 "pt_notime":"время уточняется",
 "tipo_rv":"Avatar",
 "tipo_base":"Base",
 "tipo_clasico":"Clásico",
 "tipo_prom":"Prom. aniversario",
 "tipo_colonias":"Colonias",
 "tipo_colab":"Colaboración",
 "tipo_none":"Без типа",
 "v_ot":"Сверхурочные",
 "mine_tab":"Мои смены",
 "all_tab":"Весь парк",
 "mine_week":"На этой неделе: {x} ч",
 "mine_off":"выходной",
 "mine_nobody":"Пока без смен",
 "mine_tel":"Телефон",
 "mine_prev":"Предыдущая неделя",
 "mine_next":"Следующая неделя",
 "mine_noperson":"Ваша почта ещё не связана с человеком. Скажите менеджеру.",
 "need_lbl":"Нужно",
 "set_lbl":"Поставлено",
 "miss_lbl":"Не хватает",
 "spare_lbl":"Сверх",
 "gap_lbl":"Никого:",
 "av_miss":"Avatar {w}: нужен {n}",
 "sh_person":"Кто",
 "sh_new":"Новая смена",
 "sh_from":"С",
 "sh_to":"До",
 "sh_del":"Убрать",
 "sh_add":"+ Добавить смену",
 "sh_saved":"Сохранено",
 "sh_over":"{a} ч на этой неделе, контракт {l} ч.",
 "err_overlap":"У этого человека уже есть смена в это время.",
 "wx_title":"Дождь, ближайшие 3 дня",
 "wx_dry":"{d}: без дождя.",
 "wx_noext":"{d}: {mm} мм. Обычно на +{pct} % больше детей без праздников. По этому плану дополнительные часы не нужны.",
 "wx_ok":"{d}: {mm} мм. Обычно на +{pct} % больше детей без праздников. Рекомендованные +{x} ч уже закрыты.",
 "wx_more":"{d}: {mm} мм. Обычно на +{pct} % больше детей без праздников. Стоит добавить +{x} ч: поставлено {s} из {n}.",
 "wx_early":"Ранний сигнал, может измениться.",
 "wx_src":"Прогноз: MET Norway (CC BY 4.0). Эффект дождя посчитан по нашим продажам.",
 "abs_btn":"Отсутствие",
 "abs_title":"Отсутствие · {n}",
 "abs_kind":"Что",
 "abs_vac":"Отпуск",
 "abs_sick":"Больничный",
 "abs_clear":"Убрать отметку",
 "abs_from":"С",
 "abs_to":"По",
 "abs_list":"Отмеченные дни этого месяца:",
 "abs_none":"В этом месяце отсутствий нет.",
 "abs_saved":"Сохранено",
 "abs_warn":"Этот день отмечен: {k}.",
 "abs_hint":"Чтобы отметить отпуск или больничный, нажмите «Отсутствие» рядом с именем.",
 "ot_fest":"{x} ч в праздник ×2",
 "ot_title":"Сверхурочные",
 "ot_lede":"Часы смен и телефона сверх контракта за месяц. Видят только администраторы.",
"ot_lede_mgr":"Часы смен и телефона сверх контракта за месяц, только вашего парка. Если человек начал работать в середине месяца, контракт считается с даты начала работы.",
"ot_since":"с {d}",
 "ot_rate":"Цена сверхурочного часа, €",
 "ot_contract":"Контракт",
 "ot_abs":"Дни больничного или отпуска",
 "ot_norm":"Часы по контракту в месяце",
 "ot_hours":"Часы смен и телефона",
 "ot_extra":"Сверх, ч",
 "ot_eur":"К выплате",
 "ot_total":"Итого",
 "ot_w":"нед",
 "ot_m":"мес",
 "ot_grand":"Итого по сети: {h} ч сверх контракта, {e}.",
 "ot_note":"Контракт в месяце = часов в день по контракту × рабочие дни (пн–пт без праздников), минус больничный и отпуск: каждый отмеченный в плане день (и суббота или воскресенье) вычитает недельный контракт ÷ 7 (с декабря 2026; ноябрь — только будни), кроме праздника в будний день, которого и так нет в норме; поправка, которую пишут здесь, — тоже календарные дни. Часы берутся из смен в портале; часы в праздник, выпавший на будний день, считаются вдвойне. С 1.12.2026 учитываются и часы телефона.",
 "pdf_wk_btn":"PDF недели",
 "pdf_mo_btn":"PDF месяца",
 "pdf_week":"График на неделю",
 "pdf_total":"Итого",
 "pdf_hours":"Часы",
 "pdf_wait":"Готовим PDF…",
 "pdf_fail":"Не удалось создать PDF.",
 "pdf_foot":"Создано {d}. Действующая версия — на портале.",
 "n_shift_new":"Новая смена: {when}.",
 "n_shift_del":"Смена убрана: {when}.",
 "n_shift_mod":"Изменено время: {when} (было {old}).",
 "n_shift_chg":"График {who}: {when}.",
 "n_weather":"{park}, {d}: прогноз дождя, {mm} мм. Обычно на +{pct} % больше детей без праздников. Стоит добавить +{x} ч.",
 "gate_title":"Turnos",
 "gate_wait":"…",
 "gate_off":"",
 "gate_noid":"",
 "v_hours":"Часы",
 "hours_tab":"Мои часы",
 "month_lbl":"Месяц",
 "hr_title":"Часы за {m}",
 "hr_lede":"Часы смен и телефонии за каждую неделю месяца и итого. Норма — из контракта: недельный лимит, распределённый на рабочие дни месяца, минус отпуск и больничный.",
 "hr_week":"Неделя",
 "hr_total":"Итого за месяц",
 "hr_norm":"Норма",
 "hr_diff":"Разница",
 "hr_park":"Весь парк",
 "hr_none":"без контракта",
 "hr_part":"Неполные недели в начале и в конце месяца учитывают только дни этого месяца.",
 "role_accountant":"Бухгалтерия",
 "v_conta":"Для бухгалтерии",
 "err_bad_month":"Неверный месяц.",
 "mc_open":"Месяц открыт. Когда в графике уже фактические часы, закройте его для бухгалтерии.",
 "mc_close":"Закрыть месяц",
 "mc_closed":"✓ Месяц закрыт {d} ({by}).",
 "mc_late":"⚠ Правок после закрытия: {n} (последняя {d}). Бухгалтерия это видит.",
 "mc_reclose":"Закрыть ещё раз",
 "mc_reopen":"Открыть снова",
 "mc_conf_t":"Закрыть {m} · {p}",
 "mc_conf":"Бухгалтерия выгрузит часы этого месяца такими, как сейчас. Если потом измените смену или отсутствие, бухгалтерия увидит отметку.",
 "mc_done":"Месяц закрыт.",
 "mc_reopened":"Месяц снова открыт.",
 "co_title":"Часы для бухгалтерии · {m}",
 "co_lede":"Часы смен и телефонии каждого человека по графику его парка. В конце месяца менеджер парка исправляет график на фактические часы и закрывает месяц. Норма — из контракта: недельный лимит, распределённый на рабочие дни месяца, минус отпуск и больничный. Праздник в будний день считается вдвойне. У уборки и техника нет смен в графике: считаются часы, которые они вписывают за каждую неделю.",
 "co_park":"Парк",
 "co_state":"Состояние месяца",
 "co_closed":"Закрыто",
 "co_late":"Правок после закрытия",
 "co_worked":"Отработано часов",
 "co_fest":"Из них в праздник в будний день",
 "co_fest_day":"Праздник в будний день",
 "co_counted":"Засчитано (праздник ×2)",
 "co_extra":"Сверх нормы",
 "co_wd":"Рабочих дней",
 "co_st_open":"Открыт",
 "co_st_closed":"Закрыт",
 "co_st_late":"Закрыт, есть правки",
 "co_dl":"Скачать Excel",
 "co_wait":"Готовлю Excel…",
 "co_open_warn":"Не закрыто: {l}. В файле будут часы на сейчас, и это отмечено.",
 "co_all_closed":"Все парки закрыли месяц.",
 "co_date":"Дата",
 "co_day":"День",
 "co_start":"Начало",
 "co_end":"Конец",
 "co_abs_day":"Отсутствие в этот день",
 "co_yes":"да",
 "co_by":"Кто закрыл",
 "co_last":"Последняя правка",
 "co_at":"Выгружено",
 "co_month":"Месяц",
 "co_tel":"Из них телефон",
 "co_kind":"Тип",
 "co_kind_shift":"Смена",
 "co_kind_tel":"Телефон",
 "co_decl":"Из них вписанные за неделю",
 "co_kind_decl":"Неделя (вписанные часы)",
 "co_hours":"Часы",
 "xs_sum":"Итого",
 "xs_day":"По дням",
 "xs_state":"Состояние",
 "mc_xlsx":"Excel для бухгалтерии"
};
for(const[k,v]of Object.entries({"turno": ["Смена", ""], "avatar": ["Праздники Avatar", "Праздник в зоне Avatar."], "rec": ["Ресепшен", "Касса, киоск и вход, от открытия до закрытия."], "rec2": ["Усиление ресепшена", "Когда одновременно приходит много праздников."], "sala": ["Зал", "Присмотр в игровой зоне: 1 человек на 40 детей в парке."], "cumple": ["Праздники", "Ведущий: 1 человек на 3 праздника одновременно."], "cafe": ["Кафе", "Стойка кафе во время работы парка."], "tel": ["Телефон и брони", "Звонки, WhatsApp и брони."], "limp": ["Уборка", "До открытия."]}))if(ROLES[k])ROLES[k].ru=v;

const PARK_ORDER=window.__T.PARK_ORDER;
/* місяць (15.11.2026): сторінка показує один місяць, boot.js уже відфільтрував дні; вибір місяця — #month (shifts_module) */
const MONTH=window.__T.MONTH||PLAN[PARK_ORDER[0]].days[0].d.slice(0,7), MONTHS=window.__T.MONTHS||[MONTH];
const DK=(w,p)=>MONTH==='2026-11'?`w${w}_${p}`:`${MONTH}_w${w}_${p}`;   // задекларовані години: тиждень у межах місяця; листопад — старі ключі
{const MN={es:['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],uk:['січень','лютий','березень','квітень','травень','червень','липень','серпень','вересень','жовтень','листопад','грудень'],ru:['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь']},
 MS={es:['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'],uk:['січ.','лют.','бер.','квіт.','трав.','черв.','лип.','серп.','вер.','жовт.','лист.','груд.'],ru:['янв.','февр.','март','апр.','май','июнь','июль','авг.','сент.','окт.','нояб.','дек.']},m=+MONTH.slice(5,7)-1;
 const LOC=['січні','лютому','березні','квітні','травні','червні','липні','серпні','вересні','жовтні','листопаді','грудні'];
 for(const l of ['es','uk','ru'])Object.assign(T[l],{mon:MS[l][m],m_prev:MN[l][(m+11)%12],m_next:MN[l][(m+1)%12],m_name:MN[l][m],november:MN[l][m]});
 Object.assign(T.es,{emp_title:`Horario de ${MN.es[m]} · {n}`,emp_total:`horas en ${MN.es[m]}`,auto_all:`todo ${MN.es[m]}`});
 Object.assign(T.uk,{emp_title:`Графік на ${MN.uk[m]} · {n}`,emp_total:`годин у ${LOC[m]}`,auto_all:`увесь ${MN.uk[m]}`});
 const LOCRU=['январе','феврале','марте','апреле','мае','июне','июле','августе','сентябре','октябре','ноябре','декабре'];
 Object.assign(T.ru,{emp_title:`График на ${MN.ru[m]} · {n}`,emp_total:`часов в ${LOCRU[m]}`,auto_all:`весь ${MN.ru[m]}`})}
const ROLE_ORDER=['turno','rec','rec2','sala','cumple','avatar','cafe','tel','limp'];
const PBY=Object.fromEntries(PEOPLE.map(p=>[p.id,p]));
const S={park:'LL3',view:'plan',emp:'',dl:null,me:'',week:0,flt:'all',mgr:false,claims:{},declared:{},rules:{},rates:{},costOpen:'',role:null,as:null,auth:'wait',roles:{},reqs:{},myReq:null,prof:{},accD:{},meOwn:'',byP:{},ruP:'',ruD:null,ruFor:'',db:null,user:null,uid:null,owner:false,day:0,live:false,lang:'es',connMsg:''};
try{S.me=localStorage.getItem('ll_me')||localStorage.getItem('ll3_me')||'';S.lang=localStorage.getItem('ll3_lang')||(['uk','ru'].includes((navigator.language||'').slice(0,2))?(navigator.language||'').slice(0,2):'es');S.park=localStorage.getItem('ll_park')||'LL3'}catch(e){}
if(!PBY[S.me])S.me='';if(!PLAN[S.park])S.park=PLAN.LL3?'LL3':PARK_ORDER[0];if(S.me&&PBY[S.me])S.park=PBY[S.me].park;
const $=id=>document.getElementById(id);
const tr=(k,v={})=>{let s=(T[S.lang]&&T[S.lang][k]!==undefined)?T[S.lang][k]:(T.es[k]!==undefined?T.es[k]:k);if(typeof s==='string')for(const[a,b]of Object.entries(v))s=s.split('{'+a+'}').join(String(b));return s};
const LOC_TAG=()=>({uk:'uk-UA',ru:'ru-RU'})[S.lang]||'es-ES', HTML_LANG=()=>['uk','ru'].includes(S.lang)?S.lang:'es';   // 01.12: + російська
const PN=id=>PBY[id]?PBY[id].name[S.lang]:id;
const RN=r=>ROLES[r][S.lang][0], RD=r=>ROLES[r][S.lang][1]+(r==='avatar'?' '+PEOPLE.filter(p=>p.roles.includes('avatar')&&!p.baja).map(p=>PN(p.id)).join(', ')+'.':'');
const PP=()=>PEOPLE.filter(p=>p.park===S.park);
const ACT=()=>PP().filter(p=>!p.baja);
const dd=s=>new Date(s+'T12:00:00');
const fmtD=s=>{const d=dd(s);return `${tr('dow')[(d.getDay()+6)%7]} ${d.getDate()}.${d.getMonth()+1}`};
const h=n=>String(Math.round(n*10)/10).replace('.',',');
const WEEKS=(()=>{const o=[];PLAN[PARK_ORDER[0]].days.forEach((d,i)=>{if(!i||dd(d.d).getDay()===1)o.push([i,i+1]);else o[o.length-1][1]=i+1});return o})();   // пн–нд; неповні тижні на початку й наприкінці місяця
const wkOf=i=>WEEKS.findIndex(([a,b])=>i>=a&&i<b);
const lead=days=>(dd(days[0].d).getDay()+6)%7;
const slotsAll=[];for(const pk of PARK_ORDER)PLAN[pk].days.forEach((d,i)=>d.slots.forEach(s=>{s.pk=pk;s.id=`${pk}_${d.d}_${s.role}_${s.pos}_${s.start.replace(':','')}`;s.d=d.d;s.week=wkOf(i);slotsAll.push(s)}));
const weekDays=w=>PLAN[S.park].days.slice(WEEKS[w][0],WEEKS[w][1]);
function hoursOf(person,{week=null,month=null,contract=false}={}){let t=0;for(const s of slotsAll){const c=S.claims[s.id];if(!c||c.person!==person)continue;if(contract&&s.role==='tel')continue;if(week!==null&&s.week!==week)continue;if(month&&s.d.slice(0,7)!==month)continue;t+=s.h}
 if(week!==null){const dk=DK(week,person);if(S.declared[dk])t+=Number(S.declared[dk].hours)||0}
 if(month){for(let w=0;w<WEEKS.length;w++){const dk=DK(w,person);if(S.declared[dk])t+=Number(S.declared[dk].hours)||0}}
 return t}
function limitInfo(p){if(p.per==='mes'||p.limit==null)return{used:hoursOf(p.id,{month:MONTH})+telRowsOf(p.id,MONTH).reduce((t,r)=>t+telNet(r),0),limit:p.per==='mes'?p.limit:null,per:'month'};return{used:hoursOf(p.id,{week:S.week,contract:true})+telWeek(p.id,S.week),limit:p.limit,per:'week'}}   /* 01.12.2026: + телефонія */
function toast(t){const x=$('toast');x.textContent=t;x.hidden=false;clearTimeout(toast._t);toast._t=setTimeout(()=>{x.hidden=true},2600)}
function dialog(title,nodes,buttons){const d=$('dlg');$('dlg-t').textContent=title;$('dlg-b').replaceChildren(...nodes);const r=$('dlg-r');r.replaceChildren();
 for(const[lab,cls,fn]of buttons){const bt=document.createElement('button');bt.type='button';bt.textContent=lab;if(cls)bt.className=cls;bt.onclick=async()=>{d.close();if(fn)await fn()};r.append(bt)}
 if(typeof d.showModal==='function')d.showModal();else d.setAttribute('open','')}
const Pp=t=>{const p=document.createElement('p');p.style.margin='0';p.textContent=t;return p};
function slotEl(s){const c=S.claims[s.id];const b=document.createElement('button');b.type='button';b.className='slot';const mine=!!(c&&S.me&&c.person===S.me);
 b.classList.add(c?(mine?'mine':'taken'):(s.pri==='A'?'need':'boost'));
 const t=document.createElement('span');t.className='t';t.textContent=`${s.start}–${s.end}`;
 const w=document.createElement('span');w.className='w';w.textContent=c?PN(c.person):(s.pri==='A'?tr('free_need'):tr('free_boost'));
 b.append(t,w);b.title=`${RN(s.role)} · ${fmtD(s.d)} ${s.start}–${s.end} (${h(s.h)} ${tr('hours')})`;decorateSlot(b,w,s,c);
 const me=PBY[S.me];let show=true;
 if(S.flt==='free')show=!c;else if(S.flt==='mine')show=mine;else if(S.flt==='fit')show=!c&&!!me&&me.park===s.pk&&me.roles.includes(roleKey(s.role))&&!fit(S.me,s).no.length;else if(S.flt==='role')show=!!me&&me.roles.includes(s.role==='rec2'?'rec':s.role);
 if(!show)b.classList.add('hide');b.onclick=()=>openSlot(s);return b}
function openSlot(s){const c=S.claims[s.id];const head=`${PARKS[s.pk]} · ${RN(s.role)} · ${fmtD(s.d)} · ${s.start}–${s.end}`;
 const info=[Pp(`${h(s.h)} ${tr('hours')} · ${s.pri==='A'?tr('essential'):tr('boost')}. ${RD(s.role)}`),...partyInfo(s)];
 if(!S.live){dialog(head,[...info,Pp(tr('noconn'))],[[tr('close'),'',null]]);return}
 if(S.mgr&&isMgrOf(s.pk)){const sel=document.createElement('select');sel.id='assign';sel.append(new Option(tr('nobody'),''));rankCands(s).forEach(x=>sel.append(new Option(x.lab,x.id)));sel.value=c?c.person:'';const rb=document.createElement('div');rb.className='warnbox';rb.style.whiteSpace='pre-line';const why=()=>{const f=sel.value?fit(sel.value,s):{no:[],warn:[]};const l=[...f.no.map(x=>'⛔ '+x),...f.warn.map(x=>'⚠ '+x)];rb.hidden=!l.length;rb.textContent=l.join('\n')};sel.onchange=why;why();
  const lab=document.createElement('label');lab.className='ctl';lab.htmlFor='assign';lab.style.marginTop='10px';lab.append(tr('assign')+' ',sel);
  dialog(head,[...info,lab,rb],[[tr('cancel'),'',null],[tr('save'),'primary',()=>sel.value?claim(s,sel.value,true):release(s)]]);return}
 const _rq=myPending(s.id);if(_rq){dialog(head,[...info,Pp(tr('req_pending'))],[[tr('close'),'',null],[tr('req_cancel'),'',()=>cancelReq(_rq.id)]]);return}
 if(!S.me){dialog(head,[...info,Pp(tr('choose_first'))],[[tr('ok'),'primary',()=>$('who').focus()]]);return}
 if(c&&c.person===S.me){const fm=fit(S.me,s);dialog(head,[...info,...(fm.no.length?[whyBox(fm.no.map(x=>'⚠ '+x))]:[]),Pp(tr('yours'))],[[tr('close'),'',null],[tr('leave'),'',()=>release(s)]]);return}
 if(c){dialog(head,[...info,Pp(tr('taken_by',{n:PN(c.person)}))],[[tr('close'),'',null]]);return}
 if(s.role==='avatar'&&!PBY[S.me].roles.includes('avatar')){dialog(head,[...info,whyBox(['⛔ '+tr('fit_avatar')])],[[tr('close'),'',null]]);return}
 const f0=fit(S.me,s);if(f0.no.length){dialog(head,[...info,whyBox(f0.no.map(x=>'⛔ '+x)),Pp(tr('fit_ask'))],[[tr('close'),'',null],[tr('ru_open'),'primary',()=>{S.view='reglas';S.ruP=S.me;S.ruD=null;render()}]]);return}
 const me=PBY[S.me];const body=[...info];if(!me.roles.includes(s.role==='rec2'?'rec':s.role)||me.park!==s.pk)body.push(Pp(tr('not_usual',{n:PN(me.id)})));if(f0.wish.length)body.push(Pp('★ '+tr('wish_ok')));f0.warn.forEach(x=>body.push(Pp('⚠ '+x)));
 const li=limitInfo(me);const after=li.used+(s.role==='tel'?0:s.h);const over=li.limit!=null&&after>li.limit+1e-9;
 if(over){const wb=document.createElement('div');wb.className='warnbox';wb.textContent=tr('over_warn',{a:h(after),l:li.limit,p:tr(li.per),x:h(after-li.limit)});body.push(wb)}
 dialog(head,body,[[tr('cancel'),'',null],[over?tr('take_anyway'):tr('take'),'primary',()=>claim(s,S.me,false)]])}
async function _claim(s,person,force){if(S.as){toast(tr('t_preview'));return}const ref=S.db.collection('claims').doc(s.id);
 try{const l=await ref.acquire({holder:S.uid||'anon',ttlMs:5000});if(!l.acquired){toast(tr('t_busy'));return}
  const cur=await ref.get();const cd=cur.exists?cur.data():null;
  if(cd&&cd.person&&!force&&cd.person!==person){toast(tr('t_already',{n:PN(cd.person)}));return}
  await ref.set({person,park:s.pk,by:S.uid||null,at:new Date().toISOString(),slot:s.id,date:s.d,role:s.role,start:s.start,end:s.end,h:s.h});toast(tr('t_saved'))}
 catch(e){toast(e&&e.code==='invalid_argument'?tr('t_noperm'):tr('t_fail'))}}
async function _release(s){if(S.as){toast(tr('t_preview'));return}try{await S.db.collection('claims').doc(s.id).delete();toast(tr('t_released'))}catch(e){toast(tr('t_rfail'))}}
function renderStatic(){document.documentElement.lang=HTML_LANG();document.querySelectorAll('[data-i]').forEach(el=>{el.textContent=tr(el.dataset.i)});
 document.querySelectorAll('#lang button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.l===S.lang)));
 const pb=$('parks');const vis=PARK_ORDER.filter(canSeePark);pb.hidden=vis.length<2;pb.replaceChildren(...vis.map(pk=>{const b=document.createElement('button');b.type='button';b.textContent=PARKS[pk];b.setAttribute('aria-pressed',String(pk===S.park));b.onclick=()=>{S.park=pk;S.day=0;try{localStorage.setItem('ll_park',pk)}catch(e){}render()};return b}));
 pb.setAttribute('aria-label',tr('park_lbl'));
 const who=$('who');who.replaceChildren(new Option(tr('choose'),''));
 for(const pk of PARK_ORDER){const og=document.createElement('optgroup');og.label=PARKS[pk];PEOPLE.filter(p=>p.park===pk&&!p.baja).forEach(p=>og.append(new Option(PN(p.id),p.id)));who.append(og)}
 who.value=S.me;who.parentElement.hidden=!isAdmin();
 const f=$('flt');f.replaceChildren(...[['all','f_all'],['free','f_free'],['fit','f_fit'],['mine','f_mine'],['role','f_role']].map(([v,k])=>new Option(tr(k),v)));f.value=S.flt;
 $('method').replaceChildren(...[...tr('method'),...((window.__T.METHOD[S.lang]||(S.lang==='ru'?window.__T.METHOD.uk:null)||{})[S.park]||[])].map(x=>{const li=document.createElement('li');li.innerHTML=x;return li}));   // власні рядки сторінки, не ввід користувача
 $('sec-dec').hidden=!decPeople().length;
 if(S.connMsg){$('conn').hidden=false;$('conn').textContent=tr(S.connMsg)}
 renderRoleBar()}
function renderPeople(){const box=$('people');box.replaceChildren();
 for(const p of visiblePeople()){const li=limitInfo(p);const d=document.createElement('div');d.className='pc'+(p.id===S.me?' me':'');
  const top=document.createElement('div');top.className='top';const n=document.createElement('b');n.textContent=PN(p.id);const hv=document.createElement('span');hv.className='h';
  hv.textContent=li.limit!=null?`${h(li.used)} / ${li.limit} ${tr('hours')}`:`${h(li.used)} ${tr('hours')}`;top.append(n,hv);d.append(top);
  if(li.limit!=null){const m=document.createElement('div');m.className='meter'+(li.used>li.limit?' over':'');const i=document.createElement('i');i.style.width=Math.min(100,li.used/li.limit*100)+'%';m.append(i);d.append(m)}
  const sub=document.createElement('div');sub.className='sub';sub.textContent=p.baja?`${p.note[S.lang]} · ${tr('baja')}`:`${p.note[S.lang]} · ${li.per==='month'?tr('november'):tr('this_week')}`+(p.ref!=null&&p.limit==null?` · ${tr('ref',{r:p.ref})}`:'')+zecSub(p.id);d.append(sub);if(p.baja)d.style.opacity='.6';
  if(li.limit!=null&&li.used>li.limit){const x=document.createElement('div');x.className='x';x.textContent=tr('over',{x:h(li.used-li.limit)});d.append(x)}
  const sm=ruleSummary(ruleOf(p.id));if(sm.no.length||sm.yes.length){const z=document.createElement('div');z.className='sub';z.textContent=[...sm.no.map(x=>'⛔ '+x),...sm.yes.map(x=>'★ '+x)].join(' · ');d.append(z)}
  const cf=conflictsOf(p.id).length;if(cf){const x=document.createElement('div');x.className='x';x.textContent=tr('cf_n',{n:cf});d.append(x)}
  box.append(d)}}
function _oldCov(){const W=slotsAll.filter(s=>s.pk===S.park&&s.week===S.week);const sum=f=>W.filter(f).reduce((a,s)=>a+s.h,0);
 const A=sum(s=>s.pri==='A'),Af=sum(s=>s.pri==='A'&&S.claims[s.id]),B=sum(s=>s.pri==='B'),Bf=sum(s=>s.pri==='B'&&S.claims[s.id]);
 const park=sum(s=>['rec','rec2','sala','cumple','avatar'].includes(s.role)&&s.pri==='A');
 const floor=ACT().filter(p=>p.roles.some(r=>['sala','cumple'].includes(r)));
 const shr=weekDays(S.week).length/7;const cap=floor.filter(p=>p.limit!=null&&p.per!=='mes').reduce((a,p)=>a+p.limit,0)*shr;
 const capRef=floor.reduce((a,p)=>a+(p.limit!=null&&p.per!=='mes'?p.limit:(p.ref||0)*7/31),0)*shr;
 const capTxt=cap>0?tr('cov_p',{c:h(cap)}):tr('cov_p2',{c:h(capRef)});
 const nc=W.filter(s=>s.pri==='A'&&!S.claims[s.id]&&!cands(s).length);
 const cells=[[`${h(Af)} / ${h(A)} ${tr('hours')}`,tr('cov_a')],[`${h(Bf)} / ${h(B)} ${tr('hours')}`,tr('cov_b')],[`${h(A+B)} ${tr('hours')}`,tr('cov_t')],[`${h(park)} ${tr('hours')}`,capTxt],[String(nc.length),tr('cov_nocand')]];
 $('cov').replaceChildren(...(isMgrOf(S.park)?cells:cells.slice(0,3)).map(([v,l])=>{const d=document.createElement('div');const b=document.createElement('b');b.textContent=v;const sp=document.createElement('span');sp.textContent=l;d.append(b,sp);return d}))}
function _oldHead(d){const x=document.createElement('div');x.className='dh'+((['sa','su'].includes(d.t))?' we':'');
 const b=document.createElement('b');b.textContent=fmtD(d.d);x.append(b);
 const shut=d.open===d.close;if(shut||d.fest){const f=document.createElement('span');f.className='fest';f.textContent=tr(shut?'closed_day':'fest');x.append(f)}
 const s=document.createElement('div');s.className='sub';const tot=d.slots.reduce((a,z)=>a+z.h,0);
 s.textContent=shut?'':`${d.open}–${d.close} · ${d.parties} ${d.parties===1?tr('cumples'):tr('cumples_pl')} (${d.booked} ${tr('reserv')}) · ~${d.walk} ${tr('kids')} · ${h(tot)} ${tr('hours')}`;x.append(s);const pc=partyChips(d);if(pc)x.append(pc);return x}
function _oldGrid(){const g=$('grid');g.replaceChildren();const days=weekDays(S.week);const part=days.length<7;g.style.gridTemplateColumns=part?`112px repeat(${days.length},minmax(160px,280px))`:'';g.style.minWidth=part?'0':'';
 const c0=document.createElement('div');c0.className='rh';c0.textContent=tr('puesto');g.append(c0);days.forEach(d=>g.append(dayHead(d)));
 for(const r of ROLE_ORDER){if(!days.some(d=>d.slots.some(s=>s.role===r)))continue;
  const rh=document.createElement('div');rh.className='rh';rh.append(RN(r));const sp=document.createElement('span');sp.textContent=RD(r);rh.append(sp);g.append(rh);
  for(const d of days){const cell=document.createElement('div');cell.className='cell';const ss=slotsAll.filter(s=>s.pk===S.park&&s.d===d.d&&s.role===r).sort((a,b)=>a.start.localeCompare(b.start)||a.pos-b.pos);
   if(!ss.length){const e=document.createElement('span');e.className='empty';e.textContent='—';cell.append(e)}else ss.forEach(s=>cell.append(slotEl(s)));g.append(cell)}}}
function _oldDay(){const tabs=$('daytabs');tabs.replaceChildren();const days=weekDays(S.week);if(S.day>=days.length)S.day=0;
 days.forEach((d,i)=>{const b=document.createElement('button');b.type='button';b.textContent=fmtD(d.d);b.setAttribute('aria-pressed',String(i===S.day));b.onclick=()=>{S.day=i;renderDay()};tabs.append(b)});
 const d=days[S.day];const body=$('daybody');body.replaceChildren();const hd=document.createElement('div');hd.className='dayhead';const x=dayHead(d);x.className='';hd.append(x);const pl=partyList(d);if(pl)hd.append(pl);body.append(hd);
 for(const r of ROLE_ORDER){const ss=slotsAll.filter(s=>s.pk===S.park&&s.d===d.d&&s.role===r).sort((a,b)=>a.start.localeCompare(b.start)||a.pos-b.pos);if(!ss.length)continue;
  const rb=document.createElement('div');rb.className='roleblock';const h3=document.createElement('h3');h3.textContent=RN(r);const c=document.createElement('div');c.className='cell';ss.forEach(s=>c.append(slotEl(s)));rb.append(h3,c);body.append(rb)}}
function renderDec(){const t=$('dec');t.replaceChildren();const ppl=decPeople();if(!ppl.length)return;
 const hr=document.createElement('tr');[tr('dec_week'),...ppl.map(p=>PN(p.id))].forEach(x=>{const th=document.createElement('th');th.textContent=x;hr.append(th)});t.append(hr);
 for(let w=0;w<WEEKS.length;w++){const days=weekDays(w);const row=document.createElement('tr');const td=document.createElement('td');td.textContent=days.length>1?`${fmtD(days[0].d)} – ${fmtD(days[days.length-1].d)}`:fmtD(days[0].d);row.append(td);
  for(const p of ppl){const pid=p.id;const c=document.createElement('td');c.className='n';const k=DK(w,pid);const inp=document.createElement('input');inp.type='number';inp.min='0';inp.step='0.5';inp.id=`dec-${k}`;
   inp.setAttribute('aria-label',`${PN(pid)} · ${tr('dec_week')} ${w+1}`);inp.value=S.declared[k]?S.declared[k].hours:'';inp.disabled=!S.live;
   inp.onchange=async()=>{if(S.as){toast(tr('t_preview'));return}const v=inp.value===''?null:Math.max(0,Number(inp.value));try{const ref=S.db.collection('declared').doc(k);if(v===null)await ref.delete();else await ref.set({person:pid,park:p.park,week:w,hours:v,by:S.uid||null,at:new Date().toISOString()});toast(tr('t_dec'))}catch(e){toast(tr('t_decfail'))}};
   c.append(inp,' '+tr('hours'));row.append(c)}
  t.append(row)}}
function renderWeeks(){const box=$('weeks');box.replaceChildren();for(let w=0;w<WEEKS.length;w++){const days=weekDays(w);const b=document.createElement('button');b.type='button';b.textContent=days.length>1?`${dd(days[0].d).getDate()}–${dd(days[days.length-1].d).getDate()} ${tr('mon')}`:`${dd(days[0].d).getDate()} ${tr('mon')}`;b.setAttribute('aria-pressed',String(w===S.week));b.onclick=()=>{S.week=w;S.day=0;render()};box.append(b)}
 const cur=weekDays(S.week),nt=$('wknote');nt.hidden=cur.length>=7;if(cur.length<7)nt.textContent=tr('wk_partial',{d:fmtD(cur[0].d),m:tr(S.week===0?'m_prev':'m_next')})}
function personShifts(pid){return slotsAll.filter(s=>S.claims[s.id]&&S.claims[s.id].person===pid).sort((a,b)=>a.d.localeCompare(b.d)||a.start.localeCompare(b.start))}
function empData(pid){const p=PBY[pid];const sh=personShifts(pid);const weeks=WEEKS.map((_,w)=>{const t=sh.filter(s=>s.week===w).reduce((a,s)=>a+s.h,0);const dk=S.declared[DK(w,pid)];return t+(dk?Number(dk.hours)||0:0)});
 const cw=WEEKS.map((_,w)=>weeks[w]-sh.filter(s=>s.week===w&&s.role==='tel').reduce((a,s)=>a+s.h,0));
 return{p,sh,weeks,cw,tot:weeks.reduce((a,b)=>a+b,0)}}
const limTxt=p=>p.limit==null?(p.ref!=null?tr('ref',{r:p.ref}):'—'):`${p.limit} ${tr('hours')} / ${p.per==='mes'?tr('month'):tr('week')}`;
function renderEmp(){const sel=$('emp');sel.replaceChildren(...ACT().map(p=>new Option(PN(p.id),p.id)));if(!S.emp||!PBY[S.emp]||PBY[S.emp].park!==S.park||PBY[S.emp].baja)S.emp=(S.me&&PBY[S.me]&&PBY[S.me].park===S.park)?S.me:ACT()[0].id;if(!isMgrOf(S.park)&&S.me)S.emp=S.me;sel.value=S.emp;
 $('dlall').hidden=!isMgrOf(S.park);sel.parentElement.hidden=!isMgrOf(S.park);const {p,sh,weeks,cw,tot}=empData(S.emp);$('emp-h').textContent=`${PARKS[p.park]} · ${tr('emp_title',{n:PN(p.id)})}`;
 const cells=[[`${h(tot)} ${tr('hours')}`,tr('emp_total')],[String(sh.length),tr('emp_shifts')],[`${h(tot*7/PLAN[p.park].days.length)} ${tr('hours')}`,tr('emp_week')],[limTxt(p),tr('emp_limit')]];
 $('empsum').replaceChildren(...cells.map(([v,l])=>{const d=document.createElement('div');const b=document.createElement('b');b.textContent=v;const sp=document.createElement('span');sp.textContent=l;d.append(b,sp);return d}));
 const cal=$('cal');cal.replaceChildren();tr('dow').forEach(x=>{const c=document.createElement('div');c.className='ch';c.textContent=x;cal.append(c)});const wh=document.createElement('div');wh.className='ch';wh.textContent=tr('emp_wk');cal.append(wh);
 const list=$('emplist');list.replaceChildren();
 const blank=()=>{const c=document.createElement('div');c.className='na';c.setAttribute('aria-hidden','true');return c};
 for(let w=0;w<WEEKS.length;w++){const wd_=weekDays(w),ld=lead(wd_);for(let i=0;i<ld;i++)cal.append(blank());for(const d of wd_){const c=document.createElement('div');const ds=sh.filter(s=>s.d===d.d);if(!ds.length)c.className='off';
   const n=document.createElement('span');n.className='dn';n.textContent=fmtD(d.d);c.append(n);
   for(const s of ds){const x=document.createElement('div');x.className='sh';const b=document.createElement('b');b.textContent=`${s.start}–${s.end}`;x.append(b,RN(s.role)+(s.pk!==p.park?` · ${PARKS[s.pk]}`:''));c.append(x);
    const it=document.createElement('div');it.className='item';const t=document.createElement('b');t.textContent=`${fmtD(d.d)} · ${s.start}–${s.end}`;it.append(t,`${RN(s.role)} · ${h(s.h)} ${tr('hours')}`);list.append(it)}
   cal.append(c)}
  for(let i=ld+wd_.length;i<7;i++)cal.append(blank());
  const wt=document.createElement('div');const over=p.limit!=null&&p.per!=='mes'&&cw[w]>p.limit;wt.className='wt'+(over?' over':'');wt.textContent=`${h(weeks[w])} ${tr('hours')}`;cal.append(wt)}
 if(!sh.length){const e=document.createElement('p');e.className='muted';e.style.margin='0';e.textContent=tr('emp_none');list.append(e)}}
function esc(x){return String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function printableOne(pid){const {p,sh,weeks,cw,tot}=empData(pid);
 let rows='';for(let w=0;w<WEEKS.length;w++){const wd_=weekDays(w),ld=lead(wd_);rows+='<tr>'+'<td class="na"></td>'.repeat(ld);for(const d of wd_){const ds=sh.filter(s=>s.d===d.d);
   rows+=`<td${ds.length?'':' class="off"'}><div class="dn">${esc(fmtD(d.d))}</div>`+(ds.length?ds.map(s=>`<div class="sh"><b>${s.start}–${s.end}</b>${esc(RN(s.role))}</div>`).join(''):`<div class="fr">${esc(tr('emp_free'))}</div>`)+'</td>'}
  rows+='<td class="na"></td>'.repeat(7-ld-wd_.length);const over=p.limit!=null&&p.per!=='mes'&&cw[w]>p.limit;rows+=`<td class="wt${over?' over':''}">${h(weeks[w])} ${esc(tr('hours'))}</td></tr>`}
 return `<section class="pg"><header><div><div class="eb">Limón Loco ${esc(PARKS[p.park])}</div><h1>${esc(tr('emp_title',{n:PN(pid)}))}</h1></div><div class="sum"><b>${h(tot)} ${esc(tr('hours'))}</b> · ${sh.length} ${esc(tr('emp_shifts'))} · ${esc(tr('emp_limit'))}: ${esc(limTxt(p))}</div></header>
 <table><thead><tr>${tr('dow').map(x=>`<th>${esc(x)}</th>`).join('')}<th>${esc(tr('emp_wk'))}</th></tr></thead><tbody>${rows}</tbody></table>
 <footer><span>${esc(tr('print_note',{d:new Date().toLocaleDateString(LOC_TAG())}))}</span><span class="sg">${esc(tr('print_sign'))}: ____________________</span></footer></section>`}
function printableDoc(pids){return `<!doctype html><html lang="${HTML_LANG()}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(tr('emp_title',{n:pids.length===1?PN(pids[0]):PARKS[S.park]}))}</title>
<style>@page{size:A4 landscape;margin:10mm}body{font:12px/1.35 system-ui,-apple-system,"Segoe UI",sans-serif;color:#1d2419;margin:0;padding:16px;background:#fff}
.pg{break-after:page;page-break-after:always}.pg:last-child{break-after:auto;page-break-after:auto}
header{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;margin-bottom:8px}.eb{font:600 10px/1 ui-monospace,Menlo,monospace;letter-spacing:.08em;text-transform:uppercase;color:#3e7a1e}
h1{font-size:18px;margin:4px 0 0}.sum{font-size:12px}table{border-collapse:collapse;width:100%;table-layout:fixed}th,td{border:1px solid #c9ccb8;padding:5px 6px;vertical-align:top}
th{background:#f1f2ea;font-size:11px;text-align:left}td{height:58px}td.off{background:#f7f8f2}td.na{background:#e9ebdf}.dn{font:600 11px/1 ui-monospace,Menlo,monospace;color:#5b6553;margin-bottom:3px}
.sh{border-left:3px solid #2453a6;padding:1px 0 1px 5px;margin-top:3px}.sh b{display:block;font:600 11.5px/1.2 ui-monospace,Menlo,monospace}.fr{color:#8a8f80;font-size:11px}
td.wt{width:78px;text-align:right;font:600 12px/1.2 ui-monospace,Menlo,monospace;vertical-align:middle;background:#f1f2ea}td.wt.over{color:#b3261e}th:last-child{width:78px}
footer{display:flex;justify-content:space-between;gap:12px;margin-top:8px;font-size:10.5px;color:#5b6553}.sg{white-space:nowrap}
.bar{margin-bottom:12px}.bar button{font:600 13px system-ui;padding:8px 14px;border-radius:8px;border:1px solid #3e7a1e;background:#3e7a1e;color:#fff;cursor:pointer}
@media print{.bar{display:none}body{padding:0}}</style></head><body><div class="bar"><button onclick="window.print()">${esc(tr('print_btn'))}</button></div>${pids.map(printableOne).join('')}`}
async function download(pids,name){if(!S.dl){toast(tr('dl_unavail'));return}
 try{await S.dl.save({filename:name,data:printableDoc(pids)});toast(tr('dl_saved'))}catch(e){if(e&&e.code==='declined')return;toast(e&&(e.code==='unavailable'||e.code==='not_granted')?tr('dl_unavail'):tr('dl_fail'))}}
/* Обмеження й побажання працівників: документ rules/<person>. Обмеження блокують зміну, побажання її підсвічують. */
const PER={m:[0,840],a:[840,1080],e:[1080,1440]};
const PERK=['m','a','e'];
const mm=t=>Number(t.slice(0,2))*60+Number(t.slice(3));
const dowOf=d=>(dd(d).getDay()+6)%7;
const roleKey=r=>r==='rec2'?'rec':r;
const DAYMAX=9,RESTMIN=12;
function reindex(){const m={};for(const s of slotsAll){const c=S.claims[s.id];if(c&&c.person)(m[c.person]=m[c.person]||[]).push(s)}S.byP=m}
const ruleOf=pid=>S.rules[pid]||{};
function fit(pid,s,extra){const p=PBY[pid],r=ruleOf(pid),no=[],warn=[],wish=[];let rest=false,long=false;
 if(!p||p.baja){no.push(tr('fit_baja'));return{no,warn,wish,rest,long}}
 if(s.role==='avatar'&&!p.roles.includes('avatar'))no.push(tr('fit_avatar'));
 const a=mm(s.start),b=mm(s.end),dow=dowOf(s.d),g=(r.grid||{})[dow]||{};
 if((r.noRoles||[]).includes(roleKey(s.role)))no.push(tr('fit_role',{r:RN(s.role)}));
 for(const x of r.dates||[])if(x.from&&s.d>=x.from&&s.d<=(x.to||x.from))no.push(tr('fit_date',{d:fmtD(s.d)})+(x.note?` (${x.note})`:''));
 for(const k of PERK){const[u,v]=PER[k];if(a<v&&b>u){if(g[k]==='no')no.push(tr('fit_grid',{d:tr('dow')[dow],p:tr('per_'+k)}));else if(g[k]==='yes')wish.push(tr('fit_wish',{d:tr('dow')[dow],p:tr('per_'+k)}))}}
 if(r.earliest&&a<mm(r.earliest))no.push(tr('fit_earliest',{t:r.earliest}));
 if(r.latest&&b>mm(r.latest))no.push(tr('fit_latest',{t:r.latest}));
 const mine=(S.byP[pid]||[]).concat(extra||[]).filter(x=>x.id!==s.id);const same=mine.filter(x=>x.d===s.d);
 for(const x of same)if(a<mm(x.end)&&b>mm(x.start)){no.push(tr('fit_overlap',{t:`${x.start}–${x.end}`}));break}
 const dayH=same.reduce((q,x)=>q+x.h,0)+s.h,wkH=mine.filter(x=>x.week===s.week).reduce((q,x)=>q+x.h,0)+s.h;
 if(r.maxDay&&dayH>r.maxDay+1e-9)no.push(tr('fit_maxday',{a:h(dayH),l:r.maxDay}));
 if(r.maxWeek&&wkH>r.maxWeek+1e-9)no.push(tr('fit_maxweek',{a:h(wkH),l:r.maxWeek}));
 if(r.wantWeek&&wkH>r.wantWeek+1e-9)warn.push(tr('fit_want',{a:h(wkH),l:r.wantWeek}));
 if(!r.maxDay&&dayH>DAYMAX+1e-9){long=true;warn.push(tr('fit_long',{a:h(dayH),l:DAYMAX}))}
 const abs=(d,t)=>dd(d).getTime()/60000+mm(t),A=abs(s.d,s.start),B=abs(s.d,s.end);
 for(const x of mine){if(x.d===s.d)continue;const gap=A>=abs(x.d,x.end)?A-abs(x.d,x.end):abs(x.d,x.start)-B;if(gap>=0&&gap<RESTMIN*60){rest=true;warn.push(tr('fit_rest',{d:fmtD(x.d),n:RESTMIN}));break}}
 return{no,warn,wish,rest,long}}
const cands=s=>PEOPLE.filter(p=>p.park===s.pk&&!p.baja&&p.roles.includes(roleKey(s.role))&&!fit(p.id,s).no.length);
const conflictsOf=pid=>(S.byP[pid]||[]).filter(s=>fit(pid,s).no.length);
function _decorateSlot(b,w,s,c){
 if(c){if(!isMgrOf(s.pk)&&c.person!==S.me)return;const f=fit(c.person,s);if(f.no.length){b.classList.add('conflict');w.textContent='⚠ '+w.textContent;b.title+=' · '+f.no.join('; ')}return}
 if(isMgrOf(s.pk)&&s.pri==='A'&&!cands(s).length){b.classList.add('nocand');w.textContent=tr('no_cand')}
 const me=PBY[S.me];if(!me||me.park!==s.pk)return;const f=fit(S.me,s);
 if(f.no.length){b.classList.add('blocked');w.textContent='⛔ '+tr('not_for_you');b.title+=' · '+f.no.join('; ')}
 else if(f.wish.length&&me.roles.includes(roleKey(s.role))){b.classList.add('wish');w.textContent='★ '+w.textContent}}
function whyBox(list){const wb=document.createElement('div');wb.className='warnbox';wb.style.whiteSpace='pre-line';wb.textContent=list.join('\n');return wb}
function rankCands(s){const hrs=p=>(S.byP[p.id]||[]).filter(x=>x.week===s.week).reduce((a,x)=>a+x.h,0);
 return ACT().filter(p=>p.roles.length&&(s.role!=='avatar'||p.roles.includes('avatar'))).map(p=>{const f=fit(p.id,s),usual=p.roles.includes(roleKey(s.role));const rk=!f.no.length&&usual?0:!f.no.length?1:2;
  const lab=rk===0?`${f.wish.length?'★':'✓'} ${PN(p.id)} · ${h(hrs(p))} ${tr('hours')}`:rk===1?`${PN(p.id)} · ${tr('other_role')}`:`⛔ ${PN(p.id)}`;return{id:p.id,lab,rk,hrs:hrs(p),wish:f.wish.length}})
 .sort((a,b)=>a.rk-b.rk||b.wish-a.wish||a.hrs-b.hrs)}
/* ---------- вкладка ---------- */
const canEditRule=pid=>S.live&&(isMgrOf(PBY[pid].park)||S.me===pid);
function ruleSummary(r){const by={no:{},yes:{}};for(const[d,g]of Object.entries(r.grid||{}))for(const k of PERK){if(g[k]==='no'||g[k]==='yes')(by[g[k]][k]=by[g[k]][k]||[]).push(Number(d))}
 const fmt=o=>PERK.filter(k=>o[k]).map(k=>`${o[k].sort((a,b)=>a-b).map(d=>tr('dow')[d]).join(', ')} ${tr('per_'+k)}`);
 const no=fmt(by.no);for(const x of r.dates||[])if(x.from)no.push(x.to&&x.to!==x.from?`${dd(x.from).getDate()}–${dd(x.to).getDate()} ${tr('mon')}`:`${dd(x.from).getDate()} ${tr('mon')}`);
 if(r.earliest)no.push(tr('sum_earliest',{t:r.earliest}));if(r.latest)no.push(tr('sum_latest',{t:r.latest}));if(r.maxDay)no.push(tr('sum_maxday',{n:r.maxDay}));if(r.maxWeek)no.push(tr('sum_maxweek',{n:r.maxWeek}));
 for(const x of r.noRoles||[])no.push(tr('sum_norole',{r:RN(x)}));
 const yes=fmt(by.yes);if(r.wantWeek)yes.push(tr('sum_want',{n:r.wantWeek}));return{no,yes}}
function draftOf(pid){if(S.ruD&&S.ruD.pid===pid)return S.ruD;const r=S.rules[pid]||{};S.ruD={pid,dirty:false,grid:JSON.parse(JSON.stringify(r.grid||{})),dates:(r.dates||[]).map(x=>({from:x.from||'',to:x.to||'',note:x.note||''})),earliest:r.earliest||'',latest:r.latest||'',maxDay:r.maxDay||'',maxWeek:r.maxWeek||'',wantWeek:r.wantWeek||'',noRoles:[...(r.noRoles||[])],note:r.note||''};return S.ruD}
function draftRule(d){const grid={};for(const[k,g]of Object.entries(d.grid)){const o={};for(const x of PERK)if(g[x])o[x]=g[x];if(Object.keys(o).length)grid[k]=o}
 const pos=v=>{const n=Number(v);return n>0?n:null};
 return{grid,dates:d.dates.filter(x=>x.from).map(x=>({from:x.from,to:x.to&&x.to>=x.from?x.to:x.from,note:x.note.trim().slice(0,60)})),earliest:d.earliest||null,latest:d.latest||null,maxDay:pos(d.maxDay),maxWeek:pos(d.maxWeek),wantWeek:pos(d.wantWeek),noRoles:d.noRoles,note:d.note.trim().slice(0,300)}}
const ruleEmpty=r=>!Object.keys(r.grid).length&&!r.dates.length&&!r.earliest&&!r.latest&&!r.maxDay&&!r.maxWeek&&!r.wantWeek&&!r.noRoles.length&&!r.note;
function withDraft(d,fn){const k=S.rules[d.pid];S.rules[d.pid]=draftRule(d);try{return fn()}finally{if(k===undefined)delete S.rules[d.pid];else S.rules[d.pid]=k}}
function renderRuEffect(d){const box=$('ru-eff');if(!box)return;const p=PBY[d.pid];
 const res=withDraft(d,()=>{const my=slotsAll.filter(s=>s.pk===p.park&&p.roles.includes(roleKey(s.role)));const free=my.filter(s=>!S.claims[s.id]);
  const ok=free.filter(s=>!fit(d.pid,s).no.length),wish=ok.filter(s=>fit(d.pid,s).wish.length);
  return{tot:free.length,ok:ok.length,wish:wish.length,cf:conflictsOf(d.pid).map(s=>({s,why:fit(d.pid,s).no}))}});
 box.replaceChildren();const c=document.createElement('div');c.className='cov';
 [[`${res.ok} / ${res.tot}`,tr('eff_ok')],[String(res.wish),tr('eff_wish')],[String(res.cf.length),tr('eff_cf')]].forEach(([v,l])=>{const x=document.createElement('div');const b=document.createElement('b');b.textContent=v;const sp=document.createElement('span');sp.textContent=l;x.append(b,sp);c.append(x)});box.append(c);
 if(!p.roles.length){const n=document.createElement('p');n.className='muted';n.style.margin='0';n.textContent=tr('eff_noroles');box.append(n)}
 if(res.cf.length){const u=document.createElement('ul');u.className='cflist';res.cf.slice(0,30).forEach(({s,why})=>{const li=document.createElement('li');li.textContent=`${fmtD(s.d)} ${s.start}–${s.end} · ${RN(s.role)}: ${why.join('; ')}`;u.append(li)});box.append(u)}}
function renderRuList(){const box=$('ru-list');if(!box)return;box.replaceChildren();
 const t=document.createElement('table');t.className='dec rulist';const hr=document.createElement('tr');[tr('ru_who'),tr('ru_no'),tr('ru_yes'),tr('ru_cf')].forEach(x=>{const th=document.createElement('th');th.textContent=x;hr.append(th)});t.append(hr);
 for(const p of ACT()){const r=ruleOf(p.id),sm=ruleSummary(r),cf=conflictsOf(p.id).length;const row=document.createElement('tr');const a=document.createElement('td');const b=document.createElement('button');b.type='button';b.className='linkb';b.textContent=PN(p.id);b.onclick=()=>{S.ruP=p.id;S.ruD=null;renderRules(true);$('ru-p').focus()};a.append(b);
  const n=document.createElement('td');n.textContent=sm.no.join(' · ')||'—';const y=document.createElement('td');y.textContent=sm.yes.join(' · ')||'—';const f=document.createElement('td');f.className='n';f.textContent=cf?`⚠ ${cf}`:'—';if(cf)f.style.color='var(--need)';row.append(a,n,y,f);t.append(row);
  if(r.note){const nr=document.createElement('tr');const nc=document.createElement('td');nc.colSpan=4;nc.className='ruonote';nc.textContent=`${tr('ru_note_of')}: ${r.note}`;nr.append(nc);t.append(nr)}}
 box.append(t)}
function renderRuForm(){const d=draftOf(S.ruP),p=PBY[d.pid],edit=canEditRule(d.pid),f=$('ru-form');f.replaceChildren();
 const mark=()=>{d.dirty=true;renderRuEffect(d);const st=$('ru-st');st.textContent=tr('ru_unsaved')};
 const sec=(k,hint)=>{const s=document.createElement('section');s.className='rusec';const h3=document.createElement('h3');h3.textContent=tr(k);s.append(h3);if(hint){const q=document.createElement('p');q.className='muted';q.textContent=tr(hint);s.append(q)}return s};
 if(!edit){const n=document.createElement('p');n.className='note off';n.style.margin='0';n.textContent=tr(S.live?'ru_ro':'noconn');f.append(n)}
 /* тижнева сітка */
 const s1=sec('ru_week','ru_week_h');const tb=document.createElement('div');tb.className='rutab';tb.append(document.createElement('div'));PERK.forEach(k=>{const c=document.createElement('div');c.className='ruh';c.textContent=tr('per_'+k);tb.append(c)});
 tr('dow').forEach((nm,i)=>{const l=document.createElement('div');l.className='ruh';l.textContent=nm;tb.append(l);
  PERK.forEach(k=>{const b=document.createElement('button');b.type='button';b.id=`ru-${i}-${k}`;const paint=()=>{const v=(d.grid[i]||{})[k]||'';b.className='rucell '+v;b.textContent=v==='no'?tr('ru_cant'):v==='yes'?tr('ru_want'):'–';b.setAttribute('aria-label',`${nm} ${tr('per_'+k)}: ${v==='no'?tr('ru_cant'):v==='yes'?tr('ru_want'):tr('ru_any')}`)};paint();b.disabled=!edit;
   b.onclick=()=>{const cur=(d.grid[i]||{})[k]||'';(d.grid[i]=d.grid[i]||{})[k]=cur===''?'no':cur==='no'?'yes':'';paint();mark()};tb.append(b)})});s1.append(tb);f.append(s1);
 /* дати */
 const s2=sec('ru_dates','ru_dates_h');const dl=document.createElement('div');dl.className='rudates';
 d.dates.forEach((x,i)=>{const r=document.createElement('div');r.className='bar';const mk=(k,lab)=>{const lb=document.createElement('label');lb.className='ctl';lb.append(tr(lab)+' ');const q=document.createElement('input');q.type='date';q.min=PLAN[S.park].days[0].d;q.max=PLAN[S.park].days[PLAN[S.park].days.length-1].d;q.value=x[k];q.disabled=!edit;q.oninput=()=>{x[k]=q.value;mark()};lb.append(q);return lb};
  const nt=document.createElement('input');nt.type='text';nt.maxLength=60;nt.value=x.note;nt.disabled=!edit;nt.placeholder=tr('ru_reason');nt.setAttribute('aria-label',tr('ru_reason'));nt.oninput=()=>{x.note=nt.value;mark()};
  const del=document.createElement('button');del.type='button';del.textContent=tr('ru_del');del.disabled=!edit;del.onclick=()=>{d.dates.splice(i,1);d.dirty=true;renderRuForm();renderRuEffect(d)};r.append(mk('from','ru_from'),mk('to','ru_to'),nt,del);dl.append(r)});
 const add=document.createElement('button');add.type='button';add.textContent=tr('ru_add');add.disabled=!edit;add.onclick=()=>{d.dates.push({from:'',to:'',note:''});d.dirty=true;renderRuForm();renderRuEffect(d)};s2.append(dl,add);f.append(s2);
 /* час і години */
 const s3=sec('ru_lim');const lb=document.createElement('div');lb.className='rulim';const fld=(k,lab,type,ph)=>{const l=document.createElement('label');l.className='rufld';const sp=document.createElement('span');sp.textContent=tr(lab);const q=document.createElement('input');q.type=type;if(type==='number'){q.min='1';q.max='60';q.step='0.5'}q.value=d[k]||'';q.disabled=!edit;if(ph)q.placeholder=ph;q.oninput=()=>{d[k]=q.value;mark()};l.append(sp,q);return l};
 lb.append(fld('earliest','ru_earliest','time'),fld('latest','ru_latest','time'),fld('maxDay','ru_maxday','number'),fld('maxWeek','ru_maxweek','number'),fld('wantWeek','ru_wantweek','number'));s3.append(lb);
 const ct=document.createElement('p');ct.className='muted';ct.textContent=`${tr('emp_limit')}: ${limTxt(p)}`;s3.append(ct);f.append(s3);
 /* посади */
 if(false){const s4=sec('ru_roles','ru_roles_h');const w=document.createElement('div');w.className='bar';p.roles.forEach(r=>{const l=document.createElement('label');l.className='ctl';const q=document.createElement('input');q.type='checkbox';q.checked=d.noRoles.includes(r);q.disabled=!edit;q.onchange=()=>{d.noRoles=q.checked?[...d.noRoles,r]:d.noRoles.filter(x=>x!==r);mark()};l.append(q,' '+RN(r));w.append(l)});s4.append(w);f.append(s4)}
 /* коментар */
 const s5=sec('ru_note','ru_note_h');const ta=document.createElement('textarea');ta.rows=2;ta.maxLength=300;ta.value=d.note;ta.disabled=!edit;ta.setAttribute('aria-label',tr('ru_note'));ta.oninput=()=>{d.note=ta.value;d.dirty=true;$('ru-st').textContent=tr('ru_unsaved')};s5.append(ta);f.append(s5);
 const bar=document.createElement('div');bar.className='bar';const sv=document.createElement('button');sv.type='button';sv.className='primary';sv.textContent=tr('save');sv.disabled=!edit;sv.onclick=ruSave;const cl=document.createElement('button');cl.type='button';cl.textContent=tr('ru_clear');cl.disabled=!edit;cl.onclick=()=>{S.ruD=null;const dd_=draftOf(d.pid);dd_.grid={};dd_.dates=[];dd_.earliest=dd_.latest=dd_.maxDay=dd_.maxWeek=dd_.wantWeek=dd_.note='';dd_.noRoles=[];dd_.dirty=true;renderRuForm();renderRuEffect(dd_);$('ru-st').textContent=tr('ru_unsaved')};bar.append(sv,cl);f.append(bar);
 $('ru-st').textContent=d.dirty?tr('ru_unsaved'):''}
async function ruSave(){if(S.as){toast(tr('t_preview'));return}const d=S.ruD;if(!d)return;const r=draftRule(d),ref=S.db.collection('rules').doc(d.pid);
 try{if(ruleEmpty(r))await ref.delete();else await ref.set({...r,person:d.pid,park:PBY[d.pid].park,by:S.uid||null,at:new Date().toISOString()});d.dirty=false;$('ru-st').textContent='';toast(tr('ru_saved'));render()}
 catch(e){toast(e&&e.code==='invalid_argument'?tr('t_noperm'):tr('t_fail'))}}
function renderRules(force){if(S.view!=='reglas')return;const sel=$('ru-p');const team=isMgrOf(S.park);$('ru-all-sec').hidden=!team;sel.parentElement.hidden=!team;if(!team&&S.me&&S.ruP!==S.me){S.ruP=S.me;S.ruD=null}const ppl=ACT();if(!S.ruP||!PBY[S.ruP]||PBY[S.ruP].park!==S.park||PBY[S.ruP].baja){S.ruP=(S.me&&PBY[S.me]&&PBY[S.me].park===S.park)?S.me:ppl[0].id;S.ruD=null}
 sel.replaceChildren(...ppl.map(p=>new Option(PN(p.id),p.id)));sel.value=S.ruP;if(team)renderRuList();
 const d=draftOf(S.ruP);const had=$('ru-form').childElementCount>0&&S.ruFor===S.ruP+S.lang;if(force||!had||!d.dirty){const ae=document.activeElement&&document.activeElement.id;renderRuForm();S.ruFor=S.ruP+S.lang;if(ae&&$(ae))$(ae).focus()}renderRuEffect(d)}
/* ---------- автопідбір ---------- */
function autoPlan(week){const ppl=ACT().filter(p=>p.roles.length),extra={};ppl.forEach(p=>extra[p.id]=[]);
 const free=slotsAll.filter(s=>s.pk===S.park&&!S.claims[s.id]&&(week===null||s.week===week));
 const ord=free.map(s=>({s,n:ppl.filter(p=>p.roles.includes(roleKey(s.role))&&!fit(p.id,s).no.length).length})).sort((a,b)=>(a.s.pri===b.s.pri?0:a.s.pri==='A'?-1:1)||a.n-b.n||a.s.d.localeCompare(b.s.d)||a.s.start.localeCompare(b.s.start));
 const out=[],none=[];
 const cap=(p,r)=>{let c=p.per==='mes'?null:(p.limit!=null?p.limit:(p.ref?Math.max(8,p.ref*7/31):40));if(r.maxWeek)c=c==null?r.maxWeek:Math.min(c,r.maxWeek);return c};
 for(const{s}of ord){let best=null,bs=-1e9;for(const p of ppl){if(!p.roles.includes(roleKey(s.role)))continue;const f=fit(p.id,s,extra[p.id]);if(f.no.length||f.rest||f.long)continue;
   const r=ruleOf(p.id),all=(S.byP[p.id]||[]).concat(extra[p.id]);if(p.per==='mes'&&p.limit!=null&&all.reduce((a,x)=>a+x.h,0)+s.h>p.limit+1e-9)continue;
   const used=all.filter(x=>x.week===s.week&&x.role!=='tel').reduce((a,x)=>a+x.h,0),c=cap(p,r);if(c!=null&&s.role!=='tel'&&used+s.h>c+1e-9)continue;
   let sc=(f.wish.length?3:0)-(used+s.h)/(c||40)*4+1/p.roles.length;if(r.wantWeek)sc+=used+s.h<=r.wantWeek?2:-2;
   const sd=all.filter(x=>x.d===s.d);if(sd.some(x=>x.end===s.start||x.start===s.end))sc+=1.5;else if(sd.length)sc-=1;
   if(sc>bs){bs=sc;best=p}}
  if(best){extra[best.id].push(s);out.push({s,p:best.id})}else none.push(s)}
 return{out,none,extra}}
async function applyAuto(list){if(S.as){toast(tr('t_preview'));return}let ok=0,fail=0;for(const{s,p}of list){const ref=S.db.collection('claims').doc(s.id);for(let tr_=0;tr_<3;tr_++){try{await ref.set({person:p,park:s.pk,by:S.uid||null,at:new Date().toISOString(),slot:s.id,date:s.d,role:s.role,start:s.start,end:s.end,h:s.h,auto:true});ok++;break}catch(e){if(e&&(e.code==='resource_exhausted'||e.code==='unavailable')&&tr_<2){await new Promise(r=>setTimeout(r,1500));continue}fail++;break}}}
 toast(fail?tr('auto_part',{n:ok,f:fail}):tr('auto_done',{n:ok}))}
async function undoAuto(list){if(S.as){toast(tr('t_preview'));return}let ok=0;for(const s of list){try{await S.db.collection('claims').doc(s.id).delete();ok++}catch(e){}}toast(tr('auto_undone',{n:ok}))}
function openAuto(){const wd_=weekDays(S.week);const sel=document.createElement('select');sel.id='auto-scope';sel.append(new Option(`${tr('auto_this')} (${wd_.length>1?`${dd(wd_[0].d).getDate()}–${dd(wd_[wd_.length-1].d).getDate()}`:dd(wd_[0].d).getDate()} ${tr('mon')})`,'w'),new Option(tr('auto_all'),'a'));
 const lab=document.createElement('label');lab.className='ctl';lab.htmlFor='auto-scope';lab.style.marginTop='10px';lab.append(tr('auto_scope')+' ',sel);
 const scoped=()=>sel.value==='w'?S.week:null;const autos=()=>slotsAll.filter(s=>s.pk===S.park&&S.claims[s.id]&&S.claims[s.id].auto&&(scoped()===null||s.week===scoped()));
 dialog(tr('auto_btn'),[Pp(tr('auto_text',{d:DAYMAX,n:RESTMIN})),lab],[[tr('cancel'),'',null],[tr('auto_undo'),'',()=>{const l=autos();if(!l.length){toast(tr('auto_none'));return}undoAuto(l)}],[tr('auto_go'),'primary',()=>previewAuto(scoped())]])}
function previewAuto(week){const{out,none}=autoPlan(week);const hrs=out.reduce((a,x)=>a+x.s.h,0),byP={};out.forEach(x=>{byP[x.p]=(byP[x.p]||0)+x.s.h});
 const A=none.filter(s=>s.pri==='A');const nodes=[Pp(tr('auto_res',{n:out.length,h:h(hrs)}))];
 const t=document.createElement('table');t.className='dec';Object.entries(byP).sort((a,b)=>b[1]-a[1]).forEach(([pid,v])=>{const r=document.createElement('tr');const a=document.createElement('td');a.textContent=PN(pid);const b=document.createElement('td');b.className='n';b.textContent=`${h(v)} ${tr('hours')}`;r.append(a,b);t.append(r)});nodes.push(t);
 if(none.length){const wb=whyBox([tr('auto_left',{a:A.length,b:none.length-A.length}),...A.slice(0,10).map(s=>`${fmtD(s.d)} ${s.start}–${s.end} · ${RN(s.role)}`),...(A.length>10?[tr('auto_more',{n:A.length-10})]:[])]);nodes.push(wb)}
 dialog(tr('auto_btn'),nodes,[[tr('cancel'),'',null],[tr('auto_apply'),'primary',()=>out.length?applyAuto(out):null]])}
function renderOrphans(){const box=$('orph');if(!box)return;const ids=new Set(slotsAll.map(s=>s.id));const o=Object.entries(S.claims).filter(([k,c])=>!ids.has(k)&&c.park===S.park);box.hidden=!o.length||!isMgrOf(S.park);if(o.length)box.textContent=tr('orph',{n:o.length,l:o.slice(0,6).map(([k,c])=>`${PN(c.person)} ${c.date||''} ${c.start||''}–${c.end||''}`).join('; ')})}
/* Витрати на персонал: лише власник у режимі менеджера. Ставки в rates/<person> (читає й пише тільки власник), у коді сторінки їх немає. */
const canCost=()=>S.owner&&isAdmin();
const rateOf=pid=>{const r=S.rates[pid],v=r&&Number(r.rate);return v>0?v:null};
const eurF=n=>n.toLocaleString(LOC_TAG(),{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
let _avg={};
function roleAvg(pk,role){const k=pk+roleKey(role);if(k in _avg)return _avg[k];const of=l=>{const v=l.map(p=>rateOf(p.id)).filter(x=>x!=null);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null};
 const act=PEOPLE.filter(p=>p.park===pk&&!p.baja);const a=of(act.filter(p=>p.roles.includes(roleKey(role))));return _avg[k]=a!=null?a:of(act)}
function costDay(pk,d){const r={d,hPlan:0,hTaken:0,eur:0,eurA:0,hA:0,eurB:0,hB:0,lines:[]};
 for(const s of slotsAll){if(s.pk!==pk||s.d!==d.d)continue;r.hPlan+=s.h;const c=S.claims[s.id];
  if(c&&c.person){const v=s.role==='tel'?null:rateOf(c.person);r.hTaken+=s.h;if(v!=null)r.eur+=v*s.h;r.lines.push({s,pid:c.person,v,est:false})}
  else{const a=s.role==='tel'?null:roleAvg(pk,s.role);if(s.pri==='A'){r.hA+=s.h;if(a!=null)r.eurA+=a*s.h}else{r.hB+=s.h;if(a!=null)r.eurB+=a*s.h}r.lines.push({s,pid:null,v:a,est:true})}}
 {const nd=d.need||0,miss=Math.max(0,nd-r.hTaken),a=roleAvg(pk,'turno');r.hPlan=Math.max(nd,r.hTaken);r.hA=miss;if(a!=null)r.eurA=a*miss}
 return r}
function costPark(pk){const days=PLAN[pk].days.map(d=>costDay(pk,d));const weeks=WEEKS.map(([a,b],w)=>{const ds=days.slice(a,b);const decl=PEOPLE.filter(p=>p.park===pk&&p.decl).map(p=>{const q=S.declared[DK(w,p.id)],hrs=q?Number(q.hours)||0:0,v=rateOf(p.id);return{pid:p.id,hrs,v,eur:v!=null?v*hrs:0}}).filter(x=>x.hrs>0);
  const sum=k=>ds.reduce((t,x)=>t+x[k],0),de=decl.reduce((t,x)=>t+x.eur,0);return{w,ds,decl,hPlan:sum('hPlan'),hTaken:sum('hTaken')+decl.reduce((t,x)=>t+x.hrs,0),eur:sum('eur')+de,eurA:sum('eurA'),eurB:sum('eurB'),parties:ds.reduce((t,x)=>t+x.d.parties,0)}});
 const sum=k=>weeks.reduce((t,x)=>t+x[k],0);return{days,weeks,hPlan:sum('hPlan'),hTaken:sum('hTaken'),eur:sum('eur'),eurA:sum('eurA'),eurB:sum('eurB'),parties:sum('parties')}}
function td(t,c){const x=document.createElement('td');if(c)x.className=c;x.textContent=t;return x}
function renderCostRates(){const box=$('cost-rates');const key=S.park+S.lang;const fm=v=>v!=null&&v!==''?eurF(Number(v)):'—';
 if(box.dataset.k!==key){box.dataset.k=key;box.replaceChildren();const t=document.createElement('table');t.className='dec costr';const hr=document.createElement('tr');[tr('cost_who'),tr('cost_contract'),tr('cost_net_m'),tr('cost_gross_m'),tr('cost_net_h'),tr('cost_gross_h')].forEach(x=>{const th=document.createElement('th');th.textContent=x;hr.append(th)});t.append(hr);
  for(const p of PP()){const r=document.createElement('tr');if(p.baja)r.className='rbaja';const nm=td(p.baja?`${PN(p.id)} · ${tr('baja')}`:PN(p.id));const c=td(limTxt(p),'n');const a1=td('—','n');a1.id=`nm-${p.id}`;const a2=td('—','n');a2.id=`gm-${p.id}`;r.append(nm,c,a1,a2);
   for(const[k,lab]of[['net','cost_net_h'],['rate','cost_gross_h']]){const cell=document.createElement('td');cell.className='n';if(p.baja){cell.textContent='—'}else{const q=document.createElement('input');q.type='number';q.min='0';q.step='0.01';q.id=`${k}-${p.id}`;q.setAttribute('inputmode','decimal');q.setAttribute('aria-label',`${PN(p.id)}: ${tr(lab)}`);
     q.onchange=async()=>{const v=q.value===''?null:Number(q.value),cur={...(S.rates[p.id]||{})};if(v>0)cur[k]=Math.round(v*100)/100;else delete cur[k];cur.at=new Date().toISOString();const ref=S.db.collection('rates').doc(p.id);try{if(cur.rate==null&&cur.net==null&&cur.cost_month==null)await ref.delete();else await ref.set(cur);toast(tr('cost_saved'))}catch(e){toast(tr('t_fail'))}};cell.append(q)}r.append(cell)}t.append(r)}
  const f=document.createElement('tr');f.className='wk';const a3=td(tr('cost_sum'));a3.colSpan=2;const b1=td('—','n');b1.id='nm-sum';const b2=td('—','n');b2.id='gm-sum';f.append(a3,b1,b2,td(''),td(''));t.append(f);box.append(t)}
 let sn=0,sg=0;for(const p of PP()){const x=S.rates[p.id]||{};if($(`nm-${p.id}`))$(`nm-${p.id}`).textContent=fm(x.net_month);if($(`gm-${p.id}`))$(`gm-${p.id}`).textContent=fm(x.cost_month);sn+=Number(x.net_month)||0;sg+=Number(x.cost_month)||0;for(const k of['net','rate']){const q=$(`${k}-${p.id}`);if(q&&document.activeElement!==q)q.value=x[k]!=null?x[k]:''}}
 if($('nm-sum')){$('nm-sum').textContent=sn?eurF(sn):'—';$('gm-sum').textContent=sg?eurF(sg):'—'}
 const miss=ACT().filter(p=>rateOf(p.id)==null).map(p=>PN(p.id));const m=$('cost-miss');m.hidden=!miss.length;m.textContent=miss.length?tr('cost_norate',{l:miss.join(', ')}):''}
function renderCost(){if(S.view!=='costes'||!canCost())return;_avg={};renderCostRates();const all=PARK_ORDER.map(pk=>[pk,costPark(pk)]);const cur=all.find(x=>x[0]===S.park)[1];const tot=c=>c.eur+c.eurA;
 const has=Object.keys(S.rates).some(k=>rateOf(k)!=null);$('cost-empty').hidden=has;
 /* картки */
 const cells=[[eurF(cur.eur),tr('cost_assigned')],['≈ '+eurF(cur.eurA),tr('cost_freeA')],['≈ '+eurF(cur.eurB),tr('cost_freeB')],['≈ '+eurF(tot(cur)),tr('cost_total')]];
 $('cost-sum').replaceChildren(...cells.map(([v,l])=>{const d=document.createElement('div');const b=document.createElement('b');b.textContent=v;const sp=document.createElement('span');sp.textContent=l;d.append(b,sp);return d}));
 /* по парках */
 const tp=$('cost-parks');tp.replaceChildren();const hr=document.createElement('tr');[tr('cost_park'),tr('cost_assigned'),tr('cost_freeA'),tr('cost_freeB'),tr('cost_total')].forEach(x=>{const th=document.createElement('th');th.textContent=x;hr.append(th)});tp.append(hr);
 all.forEach(([pk,c])=>{const r=document.createElement('tr');r.append(td(PARKS[pk]),td(eurF(c.eur),'n'),td('≈ '+eurF(c.eurA),'n'),td('≈ '+eurF(c.eurB),'n'),td('≈ '+eurF(tot(c)),'n'));tp.append(r)});
 const S_=k=>all.reduce((t,[,c])=>t+c[k],0);const rn=document.createElement('tr');rn.className='wk';rn.append(td(tr('cost_net')),td(eurF(S_('eur')),'n'),td('≈ '+eurF(S_('eurA')),'n'),td('≈ '+eurF(S_('eurB')),'n'),td('≈ '+eurF(S_('eur')+S_('eurA')),'n'));tp.append(rn);
 /* по днях */
 const t=$('cost-days');t.replaceChildren();const h0=document.createElement('tr');[tr('cost_date'),tr('cost_parties'),tr('cost_hours'),tr('cost_assigned'),tr('cost_freeA'),tr('cost_freeB'),tr('cost_total')].forEach(x=>{const th=document.createElement('th');th.textContent=x;h0.append(th)});t.append(h0);
 const line=(lab,par,hh,c,cls)=>{const r=document.createElement('tr');if(cls)r.className=cls;r.append(td(lab),td(par,'n'),td(hh,'n'),td(eurF(c.eur),'n'),td('≈ '+eurF(c.eurA),'n'),td('≈ '+eurF(c.eurB),'n'),td('≈ '+eurF(c.eur+c.eurA),'n'));return r};
 for(const w of cur.weeks){
  for(const c of w.ds){const open=S.costOpen===c.d.d;const r=line(`${open?'▾':'▸'} ${fmtD(c.d.d)}`,String(c.d.parties),`${h(c.hTaken)} / ${h(c.hPlan)}`,c,'cday');r.tabIndex=0;r.setAttribute('role','button');r.setAttribute('aria-expanded',String(open));const tg=()=>{S.costOpen=open?'':c.d.d;renderCost()};r.onclick=tg;r.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}};t.append(r);
   if(open){const dr=document.createElement('tr');dr.className='cdet';const dc=document.createElement('td');dc.colSpan=7;const u=document.createElement('table');u.className='dec';const ord=c.lines.slice().sort((a,b)=>a.s.start.localeCompare(b.s.start)||a.s.role.localeCompare(b.s.role));
     for(const x of ord){const q=document.createElement('tr');q.append(td(`${x.s.start}–${x.s.end}`),td(RN(x.s.role)),td(x.pid?PN(x.pid):(x.s.pri==='A'?tr('free_need'):tr('free_boost'))),td(`${h(x.s.h)} ${tr('hours')}`,'n'),td(x.v!=null?`${x.est?'≈ ':''}${eurF(x.v)}/${tr('cost_hshort')}`:tr('cost_nr'),'n'),td(x.v!=null?`${x.est?'≈ ':''}${eurF(x.v*x.s.h)}`:'—','n'));u.append(q)}dc.append(u);dr.append(dc);t.append(dr)}}
  for(const x of w.decl){const r=document.createElement('tr');r.className='cdecl';const a=td(tr('cost_decl',{n:PN(x.pid)}));a.colSpan=2;const eu=td(x.v!=null?eurF(x.eur):tr('cost_nr'),'n');r.append(a,td(`${h(x.hrs)} ${tr('hours')}`,'n'),eu,td('—','n'),td('—','n'),td(x.v!=null?eurF(x.eur):'—','n'));t.append(r)}
  const a=w.ds[0].d.d,b=w.ds[w.ds.length-1].d.d;const lb=w.ds.length>1?`${dd(a).getDate()}–${dd(b).getDate()} ${tr('mon')}`:`${dd(a).getDate()} ${tr('mon')}`;t.append(line(tr('cost_week',{d:lb}),String(w.parties),`${h(w.hTaken)} / ${h(w.hPlan)}`,w,'wk'))}
 t.append(line(tr('november'),String(cur.parties),`${h(cur.hTaken)} / ${h(cur.hPlan)}`,cur,'wk mo'))}
/* Рівні доступу. Адміністратор парків = власник сторінки: лише йому база дає читати ставки й призначати рівні.
   Працівник і менеджер парку: документ roles/<id акаунта> {role, park, person}. Запит на доступ: requests/<id акаунта>. */
const ROLE=()=>S.as||S.role;
const isAdmin=()=>{const r=ROLE();return !!r&&r.role==='admin'};
const isMgrOf=pk=>{const r=ROLE();return !!r&&(r.role==='admin'||(r.role==='manager'&&r.park===pk))};
const canSeePark=pk=>{const r=ROLE();return !!r&&(r.role==='admin'||r.park===pk)};
const visiblePeople=()=>isMgrOf(S.park)?PP():PP().filter(p=>p.id===S.me);
const decPeople=()=>visiblePeople().filter(p=>p.decl);
function applyRole(){const r=S.role;if(!r||r.role==='admin'||r.role==='accountant')return;S.park=r.park;S.me=r.person&&PBY[r.person]?r.person:'';if(r.role==='employee'){S.emp=S.me;S.ruP=S.me}S.ruD=null;S.ruFor='';S.mgr=false}
function applyMgr(){const can=isMgrOf(S.park);$('mgrwrap').hidden=!can;if(!can&&S.mgr){S.mgr=false;$('mgr').checked=false}}
function initAccess(db){
 if(S.owner){S.role={role:'admin',park:null,person:null};S.auth='ok';
  db.collection('rates').onSnapshot(sn=>{const m={};sn.docs.forEach(d=>{if(PBY[d.id])m[d.id]=d.data()});S.rates=m;render()},()=>{});
  db.collection('roles').onSnapshot(sn=>{const m={};sn.docs.forEach(d=>{m[d.id]=d.data()});S.roles=m;render()},()=>{});
  db.collection('requests').onSnapshot(sn=>{const m={};sn.docs.forEach(d=>{m[d.id]=d.data()});S.reqs=m;render()},()=>{});return}
 if(!S.uid){S.auth='ok';return}
 db.doc('roles/'+S.uid).onSnapshot(sn=>{const x=sn.exists?sn.data():null;S.role=x&&((['employee','manager'].includes(x.role)&&x.park)||x.role==='accountant')?x:null;S.auth='ok';if(S.role)applyRole();render()},()=>{S.auth='ok';render()});
 db.doc('requests/'+S.uid).onSnapshot(sn=>{S.myReq=sn.exists?sn.data():null;if(!S.role)render()},()=>{})}
/* ---------- екран без доступу ---------- */
function renderGate(){document.documentElement.lang=HTML_LANG();document.querySelectorAll('[data-i]').forEach(el=>{el.textContent=tr(el.dataset.i)});document.querySelectorAll('#lang button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.l===S.lang)));
 $('app').hidden=true;const g=$('gate');g.hidden=false;g.replaceChildren();const t=document.createElement('h3');t.textContent=tr('gate_title');g.append(t);const say=k=>{const p=document.createElement('p');p.textContent=k;g.append(p)};
 if(S.auth==='wait'){say(tr('gate_wait'));return}if(S.auth==='off'){say(tr('gate_off'));return}if(!S.uid){say(tr('gate_noid'));return}
 if(S.myReq){const n=S.myReq.person&&PBY[S.myReq.person]?PN(S.myReq.person):(S.myReq.name||'—');say(tr('gate_sent',{n}));const b=document.createElement('button');b.type='button';b.textContent=tr('gate_cancel');b.onclick=async()=>{try{await S.db.collection('requests').doc(S.uid).delete()}catch(e){toast(tr('t_fail'))}};g.append(b);return}
 say(tr('gate_text'));const row=document.createElement('div');row.className='bar';const lab=document.createElement('label');lab.className='ctl';lab.htmlFor='g-who';lab.append(tr('gate_who')+' ');const sel=document.createElement('select');sel.id='g-who';sel.append(new Option(tr('choose'),''));
 for(const pk of PARK_ORDER){const og=document.createElement('optgroup');og.label=PARKS[pk];PEOPLE.filter(p=>p.park===pk&&!p.baja).forEach(p=>og.append(new Option(PN(p.id),p.id)));sel.append(og)}sel.append(new Option(tr('gate_other'),'_'));lab.append(sel);
 const nm=document.createElement('input');nm.type='text';nm.maxLength=60;nm.placeholder=tr('gate_name');nm.setAttribute('aria-label',tr('gate_name'));nm.hidden=true;sel.onchange=()=>{nm.hidden=sel.value!=='_'};
 const go=document.createElement('button');go.type='button';go.className='primary';go.textContent=tr('gate_send');go.onclick=async()=>{const person=sel.value&&sel.value!=='_'?sel.value:'';const name=nm.value.trim();if(!person&&!name){toast(tr('gate_pick'));return}try{await S.db.collection('requests').doc(S.uid).set({person,name:person?'':name,at:new Date().toISOString()})}catch(e){toast(tr('gate_fail'))}};row.append(lab,nm,go);g.append(row)}
/* ---------- перемикач «дивитись як» і верхній ряд ---------- */
function setPreview(v){if(S.as===null)S.meOwn=S.me;S.mgr=false;$('mgr').checked=false;
 if(!v){S.as=null;S.me=S.meOwn}else if(v.startsWith('m:')){S.as={role:'manager',park:v.slice(2),person:null};S.me='';S.park=v.slice(2)}else{const id=v.slice(2);S.as={role:'employee',person:id,park:PBY[id].park};S.me=id;S.emp=id;S.ruP=id;S.park=PBY[id].park}
 S.ruD=null;S.ruFor='';if(!['plan','empleados','reglas','horas'].includes(S.view))S.view='plan';render()}
function renderRoleBar(){const r=ROLE();$('vabtn').hidden=!isMgrOf(S.park);const em=document.querySelector('#views button[data-v=empleados]');if(!isMgrOf(S.park))em.textContent=tr('v_mine');
 $('aswrap').hidden=!S.owner;const a=$('asrole');if(S.owner){const cur=S.as?(S.as.role==='manager'?'m:'+S.as.park:'e:'+S.as.person):'';a.replaceChildren(new Option(tr('as_me'),''));PARK_ORDER.forEach(pk=>a.append(new Option(tr('as_mgr',{p:PARKS[pk]}),'m:'+pk)));
   for(const pk of PARK_ORDER){const og=document.createElement('optgroup');og.label=PARKS[pk];PEOPLE.filter(p=>p.park===pk&&!p.baja).forEach(p=>og.append(new Option(tr('as_emp',{n:PN(p.id)}),'e:'+p.id)));a.append(og)}a.value=cur}
 const n=$('asnote');n.hidden=!S.as;if(S.as)n.textContent=tr('as_note',{r:S.as.role==='manager'?tr('as_mgr',{p:PARKS[S.as.park]}):tr('as_emp',{n:PN(S.as.person)})})}
/* ---------- вкладка «Доступи» ---------- */
function accSelect(opts,val,on,lab){const s=document.createElement('select');s.setAttribute('aria-label',lab);opts.forEach(([v,t])=>s.append(new Option(t,v)));s.value=val||'';s.onchange=()=>on(s.value);return s}
function accRow(id,base,isReq){const d=S.accD[id]||(S.accD[id]={role:base.role||'employee',park:base.park||(base.person&&PBY[base.person]?PBY[base.person].park:'LL3'),person:base.person||''});const tr_=document.createElement('tr');const pf=S.prof[id]||{};
 const who=document.createElement('td');const nm=document.createElement('b');nm.textContent=pf.name||tr('acc_unknown');who.append(nm);if(pf.email){const e=document.createElement('div');e.className='muted';e.style.fontSize='12.5px';e.textContent=pf.email;who.append(e)}
 if(isReq){const c=document.createElement('div');c.style.fontSize='12.5px';c.textContent=`${tr('acc_claim')}: ${base.person&&PBY[base.person]?PN(base.person):(base.name||'—')}`;who.append(c)}
 const rolC=document.createElement('td'),parkC=document.createElement('td'),perC=document.createElement('td');
 const paint=()=>{const park=accSelect(PARK_ORDER.map(p=>[p,PARKS[p]]),d.park,v=>{d.park=v;paint()},tr('acc_park'));parkC.replaceChildren(d.role==='manager'?park:document.createTextNode('—'));
  const list=PEOPLE.filter(p=>!p.baja&&(d.role!=='manager'||p.park===d.park));const per=accSelect([['',d.role==='manager'?tr('acc_nostaff'):tr('choose')],...list.map(p=>[p.id,`${PN(p.id)} · ${PARKS[p.park]}`])],d.person,v=>{d.person=v},tr('acc_staff'));perC.replaceChildren(per)};
 rolC.append(accSelect([['employee',tr('role_employee')],['manager',tr('role_manager')]],d.role,v=>{d.role=v;paint()},tr('acc_role')));paint();
 const act=document.createElement('td');const ok=document.createElement('button');ok.type='button';ok.className='primary';ok.textContent=tr(isReq?'acc_approve':'acc_save');
 ok.onclick=async()=>{if(d.role==='employee'&&!d.person){toast(tr('acc_need_person'));return}const park=d.role==='employee'?PBY[d.person].park:d.park;try{await S.db.collection('roles').doc(id).set({role:d.role,park,person:d.person||null,at:new Date().toISOString()});if(S.reqs[id])await S.db.collection('requests').doc(id).delete();delete S.accD[id];toast(tr('acc_saved'))}catch(e){toast(tr('t_fail'))}};
 const no=document.createElement('button');no.type='button';no.textContent=tr(isReq?'acc_reject':'acc_remove');no.style.marginLeft='6px';no.onclick=async()=>{try{await S.db.collection(isReq?'requests':'roles').doc(id).delete();delete S.accD[id];toast(tr('acc_removed'))}catch(e){toast(tr('t_fail'))}};
 act.append(ok,no);tr_.append(who,rolC,parkC,perC,act);return tr_}
function accTable(ids,src,isReq){const t=document.createElement('table');t.className='dec accT';const hr=document.createElement('tr');[tr('acc_person'),tr('acc_role'),tr('acc_park'),tr('acc_staff'),''].forEach(x=>{const th=document.createElement('th');th.textContent=x;hr.append(th)});t.append(hr);ids.forEach(id=>t.append(accRow(id,src[id],isReq)));return t}
function _renderView(){if(S.view==='costes'&&!canCost())S.view='plan';if(S.view==='accesos'&&!isMgrOf(S.park))S.view='plan';$('v-access').hidden=S.view!=='accesos';$('vcbtn').hidden=!canCost();$('v-cost').hidden=S.view!=='costes';$('v-plan').hidden=S.view!=='plan';$('v-emp').hidden=S.view!=='empleados';$('v-rules').hidden=S.view!=='reglas';document.querySelectorAll('#views button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===S.view)))}
function _oldRender(){if(!ROLE()){renderGate();return}$('gate').hidden=true;$('app').hidden=false;reindex();applyMgr();renderStatic();renderView();renderWeeks();renderOrphans();$('autobtn').hidden=!(S.mgr&&isMgrOf(S.park));renderPeople();renderCov();renderGrid();renderDay();renderDec();renderEmp();renderRules();renderCost();renderAccess();renderReqs();renderPhone();renderBell();renderAvLegend()}
document.querySelectorAll('#lang button').forEach(b=>{b.onclick=()=>{S.lang=b.dataset.l;try{localStorage.setItem('ll3_lang',S.lang)}catch(e){}render()}});
$('who').onchange=async e=>{S.me=e.target.value;if(S.me&&PBY[S.me]){S.park=PBY[S.me].park;S.emp=S.me}try{localStorage.setItem('ll_me',S.me);localStorage.setItem('ll_park',S.park)}catch(x){}
 if(S.db&&S.uid){try{await S.db.doc(`data/users/${S.uid}/profile`).set({person:S.me})}catch(x){}}render()};
$('flt').onchange=e=>{S.flt=e.target.value;render()};
$('mgr').onchange=e=>{S.mgr=e.target.checked;toast(S.mgr?tr('t_mgr_on'):tr('t_mgr_off'));S.ruFor='';render()};
$('autobtn').onclick=openAuto;
$('asrole').onchange=e=>setPreview(e.target.value);
$('ru-p').onchange=e=>{S.ruP=e.target.value;S.ruD=null;renderRules(true)};
document.querySelectorAll('#views button').forEach(b=>{b.onclick=()=>{S.view=b.dataset.v;try{history.replaceState(null,'','#'+S.view)}catch(e){}render()}});
if(['plan','empleados','reglas','horas'].includes((location.hash||'').slice(1)))S.view=location.hash.slice(1);
$('emp').onchange=e=>{S.emp=e.target.value;renderEmp()};
$('dl1').onclick=()=>download([S.emp],`Horario_${PARKS[S.park]}_${S.emp}_${T.es.m_name}_${MONTH.slice(0,4)}.html`);
$('dlall').onclick=()=>download(ACT().map(p=>p.id),`Horarios_${PARKS[S.park]}_${T.es.m_name}_${MONTH.slice(0,4)}.html`);
/* ---------- портал: заявки працівників, рішення менеджера, сповіщення, доступи ---------- */
const SB=window.__T.sb,ME=window.__T.me,KICK=window.__T.kick;
Object.assign(S,{reqList:[],notifs:[],members:[],reqSig:'',notSig:'',memSig:'',accKey:'',reqKey:''});
const rpcErr=e=>{const m=(e&&e.message)||'';const k=m.match(/turnos_err\.(\w+)/);return k?tr('err_'+k[1]):tr('t_fail')};
async function rpc(fn,args){const{data,error}=await SB.rpc(fn,args);if(error)throw error;return data}
const myPending=id=>S.reqList.find(r=>r.slot_id===id&&r.status==='pending'&&r.person===S.me);
const pendOf=id=>S.reqList.find(r=>r.slot_id===id&&r.status==='pending');
const slotById=id=>slotsAll.find(s=>s.id===id);
async function pollReqs(){const{data,error}=await SB.from('turnos_requests').select('*').order('created_at',{ascending:false}).limit(300);if(error)return;const g=JSON.stringify(data);if(g===S.reqSig)return;S.reqSig=g;S.reqList=data;render()}
async function pollNotifs(){const{data,error}=await SB.from('turnos_notifications').select('id,kind,payload,created_at,read_at').order('created_at',{ascending:false}).limit(60);if(error)return;const g=JSON.stringify(data);if(g===S.notSig)return;S.notSig=g;S.notifs=data;renderBell()}
async function pollMembers(){if(ME.role==='employee')return;const{data,error}=await SB.from('turnos_members').select('*').order('email');if(error)return;const g=JSON.stringify(data);if(g===S.memSig)return;S.memSig=g;S.members=data;render()}
function startPortal(){$('acct-mail').textContent=ME.email;$('logout').onclick=()=>window.__T.signOut();$('bell').onclick=openBell;
 pollNotifs();pollMembers();pollPhone();pollWeather();pollOt();pollClose();setInterval(()=>{if(!document.hidden){pollShifts();pollNotifs();pollMembers();pollPhone();pollWeather();pollClose()}},20000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){pollShifts();pollNotifs();pollPhone();pollWeather();pollClose()}})}
/* працівник не змінює графік напряму: заявка йде менеджеру */
function claim(s,person,force){if(S.as){toast(tr('t_preview'));return}if(isMgrOf(s.pk))return _claim(s,person,force);return sendReq('take',s)}
async function release(s){if(S.as){toast(tr('t_preview'));return}if(isMgrOf(s.pk))return _release(s);return sendReq('drop',s)}
async function sendReq(kind,s){try{await rpc('turnos_request',{p_kind:kind,p_slot:s.id,p_note:null});toast(tr('req_sent'));await pollReqs();KICK()}catch(e){toast(rpcErr(e))}}
async function cancelReq(id){try{await rpc('turnos_cancel_request',{p_id:id});toast(tr('req_cancelled'));await pollReqs()}catch(e){toast(rpcErr(e))}}
async function decide(id,ok,reason){if(S.as){toast(tr('t_preview'));return}try{await rpc('turnos_decide',{p_id:id,p_approve:ok,p_reason:reason||null});toast(tr(ok?'req_ok':'req_no'));await pollReqs();KICK()}catch(e){toast(rpcErr(e));pollReqs()}}
/* ---------- зона Avatar і типи свят (власник 01.11, Barakaldo) ---------- */
const TIPO_ORD=['rv','base','clasico','prom','colonias','colab',''];
const tipoN=p=>tr('tipo_'+(p.tipo||'none'))+(p.av&&p.tipo!=='rv'?' + Avatar':'');
const partyTxt=p=>[p.t||tr('pt_notime'),tipoN(p),...(p.k?[`${p.k} ${tr('pt_kids')}`]:[])].join(' · ');
function partyChips(d){const pl=d.plist||[];if(!pl.length)return null;const x=document.createElement('div');x.className='ptypes';const chip=(t,c)=>{const e=document.createElement('span');e.className='pchip'+(c?' av':'');e.textContent=t;x.append(e)};
 const av=pl.filter(p=>p.av);if(av.length)chip('🥽 Avatar '+av.map(p=>p.t||'?').join(', '),true);const cnt={};pl.filter(p=>!p.av).forEach(p=>{cnt[p.tipo]=(cnt[p.tipo]||0)+1});
 Object.keys(cnt).sort((a,b)=>TIPO_ORD.indexOf(a)-TIPO_ORD.indexOf(b)).forEach(k=>chip(`${tr('tipo_'+(k||'none'))} ${cnt[k]}`));return x}
function partyList(d){const pl=d.plist||[];if(!pl.length)return null;const x=document.createElement('details');x.className='plist';const m=document.createElement('summary');m.textContent=`${tr('pt_title')} (${pl.length})`;const u=document.createElement('ul');
 pl.forEach(p=>{const l=document.createElement('li');if(p.av)l.className='av';l.textContent=(p.av?'🥽 ':'')+partyTxt(p);u.append(l)});x.append(m,u);return x}
function partyInfo(s){if(s.role!=='cumple'&&s.role!=='avatar')return[];const d=PLAN[s.pk].days.find(x=>x.d===s.d),pl=((d&&d.plist)||[]).filter(p=>p.t&&p.t>=s.start&&p.t<s.end&&p.av===(s.role==='avatar'));if(!pl.length)return[];
 const b=document.createElement('p');b.style.margin='0';b.style.whiteSpace='pre-line';b.textContent=[tr('pt_in'),...pl.map(partyTxt)].join('\n');return[b]}
function renderAvLegend(){const e=$('leg-av');if(e)e.hidden=!slotsAll.some(s=>s.pk===S.park&&s.role==='avatar')}
function decorateSlot(b,w,s,c){_decorateSlot(b,w,s,c);if(s.role==='avatar'){b.classList.add('av');const g=document.createElement('span');g.className='avtag';g.textContent='🥽 Avatar';b.prepend(g)}if(pendOf(s.id)){b.classList.add('pend');w.textContent='⏳ '+(w.textContent||tr('req_short'))}}
const reqTitle=r=>{const s=slotById(r.slot_id);return s?`${fmtD(s.d)} · ${s.start}–${s.end} · ${RN(s.role)}`:r.slot_id};
function reqRow(r,canDecide){const d=document.createElement('div');d.className='reqrow';const t=document.createElement('div');const b=document.createElement('b');b.textContent=reqTitle(r);t.append(b);
 const sub=document.createElement('div');sub.className='muted';sub.style.fontSize='13px';sub.textContent=`${PBY[r.person]?PN(r.person):r.person} · ${tr(r.kind==='take'?'req_take':'req_drop')}`+(r.status==='pending'?'':` · ${tr('st_'+r.status)}`)+(r.reason&&r.reason!=='taken'?` · ${r.reason}`:'');t.append(sub);
 if(canDecide&&r.kind==='take'){const s=slotById(r.slot_id);if(s&&PBY[r.person]){const f=fit(r.person,s);const l=[...f.no.map(x=>'⛔ '+x),...f.warn.map(x=>'⚠ '+x)];if(l.length){const w=document.createElement('div');w.className='warnbox';w.style.whiteSpace='pre-line';w.textContent=l.join('\n');t.append(w)}}}
 d.append(t);const act=document.createElement('div');act.className='reqact';
 if(r.status==='pending'&&canDecide){const ok=document.createElement('button');ok.type='button';ok.className='primary';ok.textContent=tr('req_approve');ok.onclick=()=>decide(r.id,true);
  const no=document.createElement('button');no.type='button';no.textContent=tr('req_reject');no.onclick=()=>{const ta=document.createElement('textarea');ta.rows=3;ta.maxLength=300;ta.placeholder=tr('req_reason');ta.style.width='100%';dialog(reqTitle(r),[ta],[[tr('cancel'),'',null],[tr('req_reject'),'primary',()=>decide(r.id,false,ta.value)]])};act.append(ok,no)}
 else if(r.status==='pending'&&r.person===S.me){const c=document.createElement('button');c.type='button';c.textContent=tr('req_cancel');c.onclick=()=>cancelReq(r.id);act.append(c)}
 d.append(act);return d}
function renderReqs(){if(S.view!=='solicitudes')return;const mgr=isMgrOf(S.park);$('req-h').textContent=tr(mgr?'req_title_m':'req_title_e');$('req-lede').textContent=tr(mgr?'req_lede_m':'req_lede_e');
 const L=S.reqList.filter(r=>r.park===S.park&&(mgr||r.person===S.me));const pend=L.filter(r=>r.status==='pending'),done=L.filter(r=>r.status!=='pending').slice(0,30);
 const fill=(el,list,none)=>{el.replaceChildren();if(!list.length){const p=document.createElement('p');p.className='muted';p.style.margin='0';p.textContent=tr(none);el.append(p);return}list.forEach(r=>el.append(reqRow(r,mgr)))};
 fill($('req-pend'),pend,'req_none');fill($('req-done'),done,'req_none_done')}
/* ---------- дзвіночок ---------- */
function notifText(n){const p=n.payload||{},when=p.date?`${fmtD(p.date)} ${p.start}–${p.end}`:'',role=p.role?RN(p.role):'',who=x=>x&&PBY[x]?PN(x):(x||'');
 const v={when,role,who:who(p.person),old:who(p.old),now:who(p.new),line:PARKS[p.line]||p.line||'',from:p.from?fmtD(p.from):'',to:p.to?fmtD(p.to):'',start:p.start||'',end:p.end||'',reason:p.reason&&p.reason!=='taken'?` (${p.reason})`:''};
 if(n.kind==='phone_changed')return tr(p.new&&p.old&&p.new!==p.old?'n_phone_changed':p.new?'n_phone_changed_add':'n_phone_changed_del',v);
 if(n.kind==='weather')return tr('n_weather',{d:fmtD(p.date),mm:h(Number(p.mm)),pct:p.pct,x:h(Number(p.extra)),park:PARKS[p.park]||p.park});
 if(n.kind==='shift_mod')return tr('n_shift_mod',{when,old:`${p.old_start}–${p.old_end}`});
 if(n.kind==='shift_chg')return tr('n_shift_chg',{when,who:who(p.person)});
 if(n.kind==='phone_bulk')return tr(p.new?'n_phone_bulk':'n_phone_bulk_open',v);
 if(n.kind==='changed')return tr(p.new&&p.old?'n_changed':p.new?'n_changed_add':'n_changed_del',v);
 if(n.kind==='request')return tr(p.req_kind==='drop'?'n_request_drop':'n_request_take',v);
 if(n.kind==='approved')return tr(p.req_kind==='drop'?'n_ok_drop':'n_ok_take',v);
 if(n.kind==='rejected')return tr(p.req_kind==='drop'?'n_no_drop':'n_no_take',v);
 return tr('n_'+n.kind,v)}
function renderBell(){const u=S.notifs.filter(n=>!n.read_at).length;const c=$('bell-n');c.textContent=u;c.hidden=!u;const hasReq=isMgrOf(S.park)?S.reqList.filter(r=>r.park===S.park&&r.status==='pending').length:0;const vb=$('vrbtn');if(vb)vb.textContent=tr('v_req')+(hasReq?` (${hasReq})`:'')}
async function openBell(){const list=document.createElement('div');list.style.display='grid';list.style.gap='8px';list.style.maxHeight='60vh';list.style.overflow='auto';
 if(!S.notifs.length){const p=document.createElement('p');p.className='muted';p.textContent=tr('n_none');list.append(p)}
 S.notifs.forEach(n=>{const d=document.createElement('div');d.className='nrow'+(n.read_at?'':' unread');const t=document.createElement('div');t.textContent=notifText(n);const a=document.createElement('div');a.className='muted';a.style.fontSize='12px';a.textContent=new Date(n.created_at).toLocaleString(LOC_TAG(),{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});d.append(t,a);list.append(d)});
 dialog(tr('n_title'),[list],[[tr('close'),'',null]]);if(S.notifs.some(n=>!n.read_at)){try{await rpc('turnos_mark_read',{p_ids:null});S.notSig='';pollNotifs()}catch(e){}}}
/* ---------- телефонія: окремо від змін, поза контрактом ---------- */
Object.assign(S,{tel:[],telSig:'',telRates:{},telRSig:''});
async function pollPhone(){const{data,error}=await SB.from('turnos_phone').select('*').order('d');if(error)return;const g=JSON.stringify(data);let ch=g!==S.telSig;if(ch){S.telSig=g;S.tel=data}
 if(ME.role==='admin'){const r=await SB.from('turnos_phone_rates').select('*');if(!r.error){const g2=JSON.stringify(r.data);if(g2!==S.telRSig){S.telRSig=g2;S.telRates=Object.fromEntries(r.data.map(x=>[x.person,Number(x.eur_h)]));ch=true}}}
 if(ch){renderPhone();render()}}   // 01.12: телефонія входить у «Години» й бухгалтера — перемалювати їх, коли прийшли дані
const telEdit=line=>isMgrOf(line)&&!S.as;
function telLines(){const own=PARK_ORDER.filter(pk=>isMgrOf(pk));if(own.length)return own;return [...new Set(S.tel.map(r=>r.line))]}
const telHM=t=>t.endsWith(':00')?String(Number(t.slice(0,2))):t;
const telName=id=>id?(PBY[id]?PN(id).split(' ')[0]:id):'';
const telMonth=()=>PLAN[S.park].days[0].d.slice(0,7);
function telField(lab,el){const l=document.createElement('label');l.className='ctl';l.style.display='grid';l.style.gap='4px';const s=document.createElement('span');s.textContent=lab;l.append(s,el);return l}
function telInput(type,val){const i=document.createElement('input');i.type=type;i.value=val;return i}
function telPeople(line,cur){const sel=document.createElement('select');sel.append(new Option(tr('tel_none'),''));const act=PEOPLE.filter(p=>!p.baja);[...act.filter(p=>p.park===line),...act.filter(p=>p.park!==line)].forEach(p=>sel.append(new Option(PN(p.id),p.id)));sel.value=cur&&PBY[cur]?cur:'';return sel}
async function telSave(line,d,start,end,person){if(end<=start){toast(tr('tel_err_time'));return}const{error}=await SB.from('turnos_phone').upsert({id:line+'_'+d,line,d,start_t:start,end_t:end,person:person||null});if(error){toast(rpcErr(error));return}toast(tr('tel_saved'));S.telSig='';await pollPhone();KICK()}
async function telDrop(line,d){const{error}=await SB.from('turnos_phone').delete().eq('id',line+'_'+d);if(error){toast(rpcErr(error));return}toast(tr('tel_saved'));S.telSig='';await pollPhone();KICK()}
function telOpen(line,d,row){const a=telInput('time',row?row.start_t:'13:00'),b=telInput('time',row?row.end_t:'19:00'),w=telPeople(line,row&&row.person);
 const btns=[[tr('close'),'',null]];if(row)btns.push([tr('tel_del'),'',()=>telDrop(line,d)]);btns.push([tr('tel_save'),'primary',()=>telSave(line,d,a.value,b.value,w.value)]);
 dialog(`${tr('tel_title')} · ${PARKS[line]} · ${fmtD(d)}`,[telField(tr('tel_from'),a),telField(tr('tel_to'),b),telField(tr('tel_who'),w)],btns)}
function telFill(){const lines=telLines().filter(telEdit);if(!lines.length)return;const days=PLAN[S.park].days.map(x=>x.d);const wd=weekDays(S.week)[0].d;
 const ln=document.createElement('select');lines.forEach(l=>ln.append(new Option(PARKS[l],l)));const f=telInput('date',wd),t=telInput('date',days[days.length-1]),a=telInput('time','13:00'),b=telInput('time','19:00');let w=telPeople(lines[0],'');
 const wb=telField(tr('tel_who'),w);ln.onchange=()=>{const nw=telPeople(ln.value,'');w.replaceWith(nw);w=nw};
 dialog(tr('tel_fill_t'),[Pp(tr('tel_fill_l')),telField(tr('tel_line'),ln),telField(tr('tel_day_from'),f),telField(tr('tel_day_to'),t),telField(tr('tel_from'),a),telField(tr('tel_to'),b),wb],[[tr('close'),'',null],[tr('tel_fill_go'),'primary',async()=>{if(b.value<=a.value){toast(tr('tel_err_time'));return}try{const n=await rpc('turnos_phone_fill',{p_line:ln.value,p_from:f.value,p_to:t.value,p_start:a.value,p_end:b.value,p_person:w.value||null});toast(tr('tel_filled',{n}));S.telSig='';await pollPhone();KICK()}catch(e){toast(rpcErr(e))}}]])}
async function telRate(person,val){const v=val===''?null:Number(String(val).replace(',','.'));if(v!==null&&!(v>=0)){toast(tr('tel_err_rate'));return}const q=v===null?SB.from('turnos_phone_rates').delete().eq('person',person):SB.from('turnos_phone_rates').upsert({person,eur_h:v});const{error}=await q;if(error){toast(rpcErr(error));return}toast(tr('tel_saved'));S.telRSig='';await pollPhone()}
function renderPhone(){const sec=$('sec-tel');if(!sec||!PLAN[S.park])return;const lines=telLines();sec.hidden=!lines.length;if(!lines.length)return;const ym=telMonth();
 const tabs=$('tel-weeks');tabs.replaceChildren();for(let w=0;w<WEEKS.length;w++){const ds=weekDays(w);const b=document.createElement('button');b.type='button';b.textContent=ds.length>1?`${dd(ds[0].d).getDate()}–${dd(ds[ds.length-1].d).getDate()} ${tr('mon')}`:`${dd(ds[0].d).getDate()} ${tr('mon')}`;b.setAttribute('aria-pressed',String(w===S.week));b.onclick=()=>{S.week=w;S.day=0;render()};tabs.append(b)}
 const by={};S.tel.forEach(r=>{by[r.line+'|'+r.d]=r});const days=weekDays(S.week);const t=$('tel-grid');t.replaceChildren();t.style.minWidth=(150+days.length*68)+'px';
 const hr=document.createElement('tr');const th0=document.createElement('th');th0.textContent=tr('tel_line');hr.append(th0);days.forEach(x=>{const th=document.createElement('th');th.textContent=fmtD(x.d);hr.append(th)});const thH=document.createElement('th');thH.textContent=tr('tel_h');thH.className='n';hr.append(thH);t.append(hr);
 lines.forEach(line=>{const tr_=document.createElement('tr');const c0=document.createElement('td');c0.textContent=PARKS[line];c0.className='telln';tr_.append(c0);let sum=0;const hasMonth=S.tel.some(r=>r.line===line&&r.d.slice(0,7)===ym);
  if(!hasMonth&&telEdit(line)){const un=document.createElement('div');un.className='muted telunl';un.textContent=tr('tel_unset');c0.append(un)}
  if(!hasMonth&&!telEdit(line)){const c=document.createElement('td');c.colSpan=days.length;c.className='muted telun';c.textContent=tr('tel_unset');tr_.append(c)}
  else days.forEach(x=>{const r=by[line+'|'+x.d];const c=document.createElement('td');const lab=document.createElement(telEdit(line)?'button':'div');if(telEdit(line)){lab.type='button';lab.onclick=()=>telOpen(line,x.d,r)}
    if(r){sum+=Number(r.h);lab.className='telc '+(r.person?'telok':'telno');const a=document.createElement('div');a.textContent=`${telHM(r.start_t)}–${telHM(r.end_t)}`;const b=document.createElement('div');b.textContent=r.person?telName(r.person):tr('tel_none');lab.append(a,b)}
    else{lab.className='telc telno0';lab.textContent='—'}
    c.append(lab);tr_.append(c)});
  const cH=document.createElement('td');cH.className='n';cH.textContent=sum?h(sum):'—';tr_.append(cH);t.append(tr_)});
 const box=$('tel-sum');box.replaceChildren();const mon=S.tel.filter(r=>r.d.slice(0,7)===ym);const hp={};mon.forEach(r=>{if(r.person)hp[r.person]=(hp[r.person]||0)+Number(r.h)});
 Object.entries(hp).forEach(([pid,hh])=>{const d=document.createElement('div');d.className='telsumr';const s=document.createElement('span');s.textContent=tr('tel_person',{who:PBY[pid]?PN(pid):pid,h:h(hh)});d.append(s);
  if(ME.role==='admin'){const w=document.createElement('label');w.className='telrate';const i=document.createElement('input');i.inputMode='decimal';i.value=S.telRates[pid]!=null?String(S.telRates[pid]).replace('.',','):'';i.setAttribute('aria-label',tr('tel_rate'));i.onchange=()=>telRate(pid,i.value.trim());const u=document.createElement('span');u.textContent=tr('tel_rate');const e=document.createElement('b');e.textContent=S.telRates[pid]!=null?`= ${h(S.telRates[pid]*hh)} €`:'';w.append(i,u,e);d.append(w)}
  box.append(d)});
 if(ME.role!=='employee')lines.forEach(line=>{const m=mon.filter(r=>r.line===line);if(!m.length)return;const pl=m.reduce((a,r)=>a+Number(r.h),0),op=m.filter(r=>!r.person).reduce((a,r)=>a+Number(r.h),0);const d=document.createElement('div');d.className='telsumr muted';d.textContent=tr('tel_plan',{line:PARKS[line],p:h(pl),o:h(op)});box.append(d)});
 const fb=$('tel-fill');fb.hidden=!lines.some(telEdit);fb.onclick=telFill;$('tel-note').hidden=lines.some(telEdit)}
/* ---------- доступи ---------- */
function renderAccess(){if(S.view!=='accesos'||!isMgrOf(S.park))return;const key=S.park+S.lang+(isAdmin()?'a':'m');
 if(S.accKey!==key){S.accKey=key;const per=$('inv-person');per.replaceChildren(new Option(tr('choose'),''));PEOPLE.filter(p=>p.park===S.park&&!p.baja).forEach(p=>per.append(new Option(PN(p.id),p.id)));
  const rol=$('inv-role');rol.replaceChildren(new Option(tr('role_employee'),'employee'));if(isAdmin())rol.append(new Option(tr('role_manager'),'manager'),new Option(tr('role_admin'),'admin'),new Option(tr('role_accountant'),'accountant'));
  $('inv-park').textContent=PARKS[S.park]}
 const mem=S.members.filter(m=>m.park===S.park||(['admin','accountant'].includes(m.role)&&isAdmin()));const box=$('acc-list');box.replaceChildren();
 const t=document.createElement('table');t.className='dec accT';const hr=document.createElement('tr');[tr('inv_email'),tr('inv_person'),tr('acc_role'),tr('acc_state'),''].forEach(x=>{const th=document.createElement('th');th.textContent=x;hr.append(th)});t.append(hr);
 mem.forEach(m=>{const r=document.createElement('tr');const c=x=>{const td=document.createElement('td');td.textContent=x;return td};r.append(c(m.email),c(m.person&&PBY[m.person]?PN(m.person):'—'),c(tr('role_'+m.role)),c(tr(m.active?'acc_on':'acc_off')));
  const a=document.createElement('td');if(m.email!==ME.email&&(isAdmin()||m.role==='employee')){const b=document.createElement('button');b.type='button';b.textContent=tr(m.active?'acc_disable':'acc_enable');b.onclick=async()=>{try{await rpc('turnos_set_active',{p_email:m.email,p_active:!m.active});S.memSig='';await pollMembers()}catch(e){toast(rpcErr(e))}};a.append(b)}r.append(a);t.append(r)});
 box.append(t);const have=new Set(S.members.map(m=>m.person));const miss=PEOPLE.filter(p=>p.park===S.park&&!p.baja&&!have.has(p.id)).map(p=>PN(p.id));const w=$('acc-miss');w.hidden=!miss.length;w.textContent=miss.length?tr('acc_missing',{l:miss.join(', ')}):''}
$('inv-form').onsubmit=async e=>{e.preventDefault();if(S.as){toast(tr('t_preview'));return}const email=$('inv-email').value.trim().toLowerCase();const role=$('inv-role').value;const person=$('inv-person').value||null;
 if(!/^\S+@\S+\.\S+$/.test(email)){$('inv-email').focus();return}if(role==='employee'&&!person){toast(tr('acc_need_person'));return}
 try{await rpc('turnos_invite',{p_email:email,p_role:role,p_park:S.park,p_person:person,p_lang:$('inv-lang').value});$('inv-email').value='';$('inv-person').value='';toast(tr('inv_done'));S.memSig='';await pollMembers();KICK()}catch(x){toast(rpcErr(x))}};

/* ---------- зміни: людина + час, без поділу на функції (власник 02.11) ---------- */
const TODAY=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Madrid'});
const hm=x=>`${String(Math.floor(x/60)).padStart(2,'0')}:${String(x%60).padStart(2,'0')}`;
const dayIdx={};for(const pk of PARK_ORDER)PLAN[pk].days.forEach((d,i)=>{dayIdx[pk+d.d]=[d,i]});
Object.assign(S,{mineAll:false,wx:{},otRate:null,otAdj:{},otMonth:'',shSig:'',wxSig:''});
/* відпустка й лікарняний по днях (власник 04.11): фон клітинки; робочі дні з відсутністю зменшують норму місяця. Без таблиці в базі — вимкнено */
S.abs={};S.absOk=!!window.__T.ABS_OK;
function applyAbs(rows){const m={};(rows||[]).forEach(r=>{m[r.person+'|'+r.d]=r.kind});S.abs=m}
applyAbs(window.__T.ABS||[]);
const absOf=(pid,d)=>S.abs[pid+'|'+d]||'';
async function pollAbs(){if(!S.absOk)return;try{applyAbs(await window.__T.all('turnos_absences','*',['d']))}catch(e){}}
/* свято в будній день: години змін зараховуються ×2 (власник 04.11) */
const festWd=d=>!!(d&&d.fest&&dd(d.d).getDay()>=1&&dd(d.d).getDay()<=5);
const ABSF={vac:'#fff3c4',sick:'#fde1dd'};
{const i=WEEKS.findIndex(([a,b])=>PLAN[PARK_ORDER[0]].days.slice(a,b).some(d=>d.d===TODAY));if(i>=0)S.week=i}
function applyShifts(rows){slotsAll.length=0;for(const pk of PARK_ORDER)PLAN[pk].days.forEach(d=>{d.slots=[]});const c={};
 for(const r of rows){const x=dayIdx[r.park+r.d];if(!x)continue;const s={id:r.id,pk:r.park,d:r.d,role:'turno',pos:1,start:r.start_t,end:r.end_t,h:Number(r.h),pri:'A',week:wkOf(x[1])};x[0].slots.push(s);slotsAll.push(s);c[r.id]={person:r.person}}
 S.claims=c;reindex()}
applyShifts(window.__T.SHIFTS||[]);
async function pollShifts(){try{await pollAbs();const rows=await window.__T.all('turnos_shifts');const g=JSON.stringify(rows)+JSON.stringify(S.abs);if(g===S.shSig)return;S.shSig=g;applyShifts(rows);render()}catch(e){}}
async function pollWeather(){if(!isMgrOf(S.park))return;const{data,error}=await SB.from('turnos_weather').select('*').gte('d',TODAY).order('fetched_on');if(error)return;const g=JSON.stringify(data);if(g===S.wxSig)return;S.wxSig=g;const m={};(data||[]).forEach(r=>{m[r.park+r.d]=r});S.wx=m;renderWx();if(isMgrOf(S.park))renderGrid()}
async function pollOt(){if(S.as)return;if(isAcct()){const b=await SB.from('turnos_ot_adj').select('*');if(b.error)return;const m={};(b.data||[]).forEach(x=>{m[x.person+x.month]=Number(x.abs_days)});S.otAdj=m;render();return}if(!isAdmin()){if(!isMgrOf(S.park))return;const b=await SB.from('turnos_ot_adj').select('*');if(b.error)return;const m={};(b.data||[]).forEach(x=>{m[x.person+x.month]=Number(x.abs_days)});S.otAdj=m;render();return}const[a,b]=await Promise.all([SB.from('turnos_settings').select('*'),SB.from('turnos_ot_adj').select('*')]);if(a.error||b.error)return;const r=(a.data||[]).find(x=>x.key==='overtime_rate');S.otRate=r?Number(r.value):null;const rp=(a.data||[]).find(x=>x.key==='overtime_rate_park');S.otRates=rp&&rp.value&&typeof rp.value==='object'?rp.value:{};const m={};(b.data||[]).forEach(x=>{m[x.person+x.month]=Number(x.abs_days)});S.otAdj=m;renderOt()}
const fieldPeople=()=>ACT().filter(p=>(!p.decl&&p.roles.some(r=>r!=='limp'))||(S.byP[p.id]||[]).some(s=>s.week===S.week));
const setH=d=>d.slots.reduce((a,s)=>a+s.h,0);
const shiftsOf=(d,pid)=>d.slots.filter(s=>S.claims[s.id].person===pid).sort((a,b)=>a.start.localeCompare(b.start));
function gaps(d){const iv=d.slots.map(s=>[mm(s.start),mm(s.end)]).sort((a,b)=>a[0]-b[0]);const cl=mm(d.close);let c=mm(d.open);const out=[];for(const[a,b]of iv){if(a>c&&c<cl)out.push([c,Math.min(a,cl)]);c=Math.max(c,b)}if(c<cl)out.push([c,cl]);return out.filter(([a,b])=>b-a>=30).map(([a,b])=>`${hm(a)}–${hm(b)}`)}
/* зона Avatar: обов'язків на зміні більше немає, тому перевіряємо, чи в цей час у парку є хтось із дозволених людей */
function avatarCheck(d){const w=(d.plist||[]).filter(p=>p.av&&p.t).map(p=>[mm(p.t)-15,mm(p.t)+135]).sort((a,b)=>a[0]-b[0]);if(!w.length)return null;const ok=PEOPLE.filter(p=>p.roles.includes('avatar')&&!p.baja);const M=[];for(const x of w){const l=M[M.length-1];if(l&&x[0]<=l[1])l[1]=Math.max(l[1],x[1]);else M.push([x[0],x[1]])}
 const cov=d.slots.filter(s=>ok.some(p=>p.id===S.claims[s.id].person)).map(s=>[mm(s.start),mm(s.end)]).sort((a,b)=>a[0]-b[0]);const miss=[];
 for(const[a,b]of M){let c=a;for(const[u,v]of cov){if(u>c)break;c=Math.max(c,v)}if(c<b)miss.push(`${hm(c)}–${hm(b)}`)}
 return{win:M.map(([a,b])=>`${hm(a)}–${hm(b)}`).join(', '),miss,names:ok.map(p=>PN(p.id).split(' ')[0]).join(' / ')}}
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
function headLines(d,box){const n=d.need||0,s=setH(d),dlt=s-n;const l=el('div','nl');const a=el('span','',`${tr('need_lbl')} ${h(n)}`);const b=el('span','',`${tr('set_lbl')} ${h(s)}`);l.append(a,' · ',b);box.append(l);
 const bar=el('div','meter'+(s>n&&n?' full':''));const i=document.createElement('i');i.style.width=(n?Math.min(100,s/n*100):0)+'%';bar.append(i);box.append(bar);
 if(n&&dlt<-.01)box.append(el('div','dl miss',`${tr('miss_lbl')} ${h(-dlt)} ${tr('hours')}`));else if(n&&dlt>.01)box.append(el('div','dl',`${tr('spare_lbl')} ${h(dlt)} ${tr('hours')}`));
 const pc=partyChips(d);if(pc)box.append(pc);
 const w=S.wx[S.park+d.d];if(w&&w.level>0)box.append(el('div','wxchip',`🌧 ${h(Number(w.mm))} mm${Number(w.extra_h)>0?` · +${h(Number(w.extra_h))} ${tr('hours')}`:''}`));
 const g=gaps(d);if(g.length&&d.d>=TODAY)box.append(el('div','warnl',`${tr('gap_lbl')} ${g.join(', ')}`));
 const av=avatarCheck(d);if(av&&av.miss.length&&d.d>=TODAY)box.append(el('div','warnl av',`🥽 ${tr('av_miss',{w:av.miss.join(', '),n:av.names})}`))}
function dayHead(d){const x=el('div','dh'+(['sa','su'].includes(d.t)?' we':'')+(d.d===TODAY?' today':''));x.append(el('b','',fmtD(d.d)));const shut=d.open===d.close;   // 17.12.2026: зачинений день (1.01) — open=close
 if(shut||d.fest)x.append(el('span','fest',tr(shut?'closed_day':'fest')));
 x.append(el('div','sub',shut?'':`${d.open}–${d.close} · ${d.parties} ${d.parties===1?tr('cumples'):tr('cumples_pl')}`));headLines(d,x);return x}
function shiftChip(s,d,pid){const f=fit(pid,s);const b=el('button','shift'+(f.no.length?' conflict':''));b.type='button';b.append(el('span','t',`${s.start}–${s.end}`));if(f.no.length)b.title=f.no.join('; ');b.onclick=()=>openShift(d,pid,s);return b}
function addBtn(d,pid){const b=el('button','addsh','+');b.type='button';b.setAttribute('aria-label',`${tr('sh_new')} · ${PN(pid)} · ${fmtD(d.d)}`);b.onclick=()=>openShift(d,pid,null);return b}
function renderGrid(){const g=$('grid');g.replaceChildren();const days=weekDays(S.week);const part=days.length<7;g.style.gridTemplateColumns=part?`150px repeat(${days.length},minmax(160px,280px))`:'150px repeat(7,minmax(132px,1fr))';g.style.minWidth=part?'0':'';
 const c0=el('div','rh',tr('sh_person'));g.append(c0);days.forEach(d=>g.append(dayHead(d)));
 let lg=$('abs-leg');if(!lg&&S.absOk){lg=el('div','absleg');lg.id='abs-leg';g.before(lg)}if(lg)lg.replaceChildren(el('span','abschip abs-vac',tr('abs_vac')),el('span','abschip abs-sick',tr('abs_sick')),el('span','muted',tr('abs_hint')));
 for(const p of fieldPeople()){const li=limitInfo(p);const rh=el('div','rh'+(p.id===S.me?' me':''));rh.append(PN(p.id));const over=li.limit!=null&&li.used>li.limit+1e-9;rh.append(el('span',over?'over':'',li.limit!=null?`${h(li.used)} / ${li.limit} ${tr('hours')}`:`${h(li.used)} ${tr('hours')}`));
  if(S.absOk){const ab=el('button','absbtn',tr('abs_btn'));ab.type='button';ab.setAttribute('aria-label',tr('abs_title',{n:PN(p.id)}));ab.onclick=()=>openAbs(p.id);rh.append(ab)}g.append(rh);
  for(const d of days){const k=absOf(p.id,d.d);const cell=el('div','cell'+(k?' abs-'+k:''));if(k)cell.append(el('span','abslbl',tr('abs_'+k)));shiftsOf(d,p.id).forEach(s=>cell.append(shiftChip(s,d,p.id)));cell.append(addBtn(d,p.id));g.append(cell)}}}
function renderDay(){const tabs=$('daytabs');tabs.replaceChildren();const days=weekDays(S.week);if(S.day>=days.length)S.day=0;
 days.forEach((d,i)=>{const b=el('button','',fmtD(d.d));b.type='button';b.setAttribute('aria-pressed',String(i===S.day));b.onclick=()=>{S.day=i;renderDay()};tabs.append(b)});
 const d=days[S.day];const body=$('daybody');body.replaceChildren();const hd=el('div','dayhead');const x=dayHead(d);x.className='';hd.append(x);const pl=partyList(d);if(pl)hd.append(pl);const ab=fieldPeople().filter(p=>absOf(p.id,d.d));if(ab.length){const l=el('div','absday');ab.forEach(p=>{const k=absOf(p.id,d.d);l.append(el('span','abschip abs-'+k,`${PN(p.id)} · ${tr('abs_'+k)}`))});hd.append(l)}body.append(hd);
 const box=el('div','roleblock');const rows=d.slots.slice().sort((a,b)=>a.start.localeCompare(b.start));rows.forEach(s=>{const pid=S.claims[s.id].person;const f=fit(pid,s);const b=el('button','shrow'+(f.no.length?' conflict':''));b.type='button';b.append(el('span','n',PN(pid)),el('span','t',`${s.start}–${s.end}`));b.onclick=()=>openShift(d,pid,s);box.append(b)});
 const add=el('button','primary',tr('sh_add'));add.type='button';add.onclick=()=>openShift(d,null,null);box.append(add);body.append(box)}
function renderCov(){const days=weekDays(S.week);const n=days.reduce((a,d)=>a+(d.need||0),0),s=days.reduce((a,d)=>a+setH(d),0),m=days.reduce((a,d)=>a+Math.max(0,(d.need||0)-setH(d)),0);
 $('cov').replaceChildren(...[[`${h(n)} ${tr('hours')}`,tr('need_lbl')],[`${h(s)} ${tr('hours')}`,tr('set_lbl')],[`${h(m)} ${tr('hours')}`,tr('miss_lbl')]].map(([v,l])=>{const c=document.createElement('div');c.append(el('b','',v),el('span','',l));return c}))}
function openShift(d,pid,s){const P=fieldPeople();const sel=el('select');sel.id='sh-p';if(pid&&!P.some(p=>p.id===pid))sel.append(new Option(PN(pid),pid));P.forEach(p=>sel.append(new Option(PN(p.id),p.id)));if(pid)sel.value=pid;else sel.selectedIndex=0;
 const a=document.createElement('input');a.type='time';a.step='900';a.id='sh-a';a.value=s?s.start:d.open;const b=document.createElement('input');b.type='time';b.step='900';b.id='sh-b';b.value=s?s.end:hm(Math.min(mm(d.open)+480,mm(d.close)));
 const row=(t,e)=>{const l=el('label','ctl',t+' ');l.append(e);l.style.marginTop='8px';return l};const rb=el('div','warnbox');rb.style.whiteSpace='pre-line';
 const why=()=>{const p=sel.value;if(!p||!a.value||!b.value||b.value<=a.value){rb.hidden=true;return}const t={id:s?s.id:'new',pk:d.slots[0]?d.slots[0].pk:S.park,d:d.d,role:'turno',start:a.value,end:b.value,h:(mm(b.value)-mm(a.value))/60,week:wkOf(dayIdx[S.park+d.d][1]),pri:'A'};const f=fit(p,t);const per=PBY[p];const l=[...f.no.map(x=>'⛔ '+x),...f.warn.map(x=>'⚠ '+x)];const ak=absOf(p,d.d);if(ak)l.push('⚠ '+tr('abs_warn',{k:tr('abs_'+ak)}));
  if(per.limit!=null&&per.per!=='mes'){const u=(S.byP[p]||[]).filter(x=>x.week===t.week&&x.id!==t.id&&x.role!=='tel').reduce((q,x)=>q+x.h,0)+t.h;if(u>per.limit+1e-9)l.push('⚠ '+tr('sh_over',{a:h(u),l:per.limit}))}rb.textContent=l.join('\n');rb.hidden=!l.length};
 [sel,a,b].forEach(e=>{e.onchange=why;e.oninput=why});why();
 const save=async()=>{if(!a.value||!b.value||b.value<=a.value){toast(tr('tel_err_time'));return}const o={park:S.park,d:d.d,person:sel.value,start_t:a.value,end_t:b.value};const q=s?SB.from('turnos_shifts').update(o).eq('id',s.id):SB.from('turnos_shifts').insert(o);const{error}=await q;if(error){toast(rpcErr(error));return}S.shSig='';await pollShifts();KICK();toast(tr('sh_saved'))};
 const drop=async()=>{const{error}=await SB.from('turnos_shifts').delete().eq('id',s.id);if(error){toast(rpcErr(error));return}S.shSig='';await pollShifts();KICK();toast(tr('sh_saved'))};
 const btns=[[tr('cancel'),'',null]];if(s)btns.push([tr('sh_del'),'',drop]);btns.push([tr('save'),'primary',save]);
 dialog(`${PARKS[S.park]} · ${fmtD(d.d)}`,[row(tr('sh_person'),sel),row(tr('sh_from'),a),row(tr('sh_to'),b),rb],btns)}
/* ---------- відпустка й лікарняний ---------- */
function openAbs(pid){const days=PLAN[S.park].days;const d0=days[0].d,d1=days[days.length-1].d;
 const sel=el('select');sel.id='abs-k';[['vac',tr('abs_vac')],['sick',tr('abs_sick')],['',tr('abs_clear')]].forEach(([v,t])=>sel.append(new Option(t,v)));
 const wd=weekDays(S.week);const a=document.createElement('input');a.type='date';a.id='abs-a';a.min=d0;a.max=d1;a.value=(wd[0]||days[0]).d;const b=document.createElement('input');b.type='date';b.id='abs-b';b.min=d0;b.max=d1;b.value=a.value;a.onchange=()=>{if(b.value<a.value)b.value=a.value};
 const row=(t,e)=>{const l=el('label','ctl',t+' ');l.append(e);l.style.marginTop='8px';return l};
 const cur=days.filter(x=>absOf(pid,x.d));const lst=el('div','abslist');
 if(cur.length){const rng=[];for(const x of cur){const k=absOf(pid,x.d),q=rng[rng.length-1];if(q&&q.k===k&&dd(x.d)-dd(q.b)<=1.5*864e5)q.b=x.d;else rng.push({k,a:x.d,b:x.d})}
  lst.append(el('div','muted',tr('abs_list')));rng.forEach(r=>{const q=el('div');q.append(el('span','abschip abs-'+r.k,`${tr('abs_'+r.k)}: ${fmtD(r.a)}${r.b!==r.a?' – '+fmtD(r.b):''}`));lst.append(q)})}
 else lst.append(el('div','muted',tr('abs_none')));
 const save=async()=>{if(!a.value||!b.value||b.value<a.value){toast(tr('tel_err_time'));return}const ds=days.filter(x=>x.d>=a.value&&x.d<=b.value).map(x=>x.d);if(!ds.length)return;let error=null;
  if(sel.value)({error}=await SB.from('turnos_absences').upsert(ds.map(x=>({person:pid,d:x,kind:sel.value}))));
  else for(const x of ds){if(!absOf(pid,x))continue;({error}=await SB.from('turnos_absences').delete().eq('person',pid).eq('d',x));if(error)break}
  if(error){toast(rpcErr(error));return}S.shSig='';await pollShifts();KICK();toast(tr('abs_saved'))};
 dialog(tr('abs_title',{n:PN(pid)}),[row(tr('abs_kind'),sel),row(tr('abs_from'),a),row(tr('abs_to'),b),lst],[[tr('cancel'),'',null],[tr('save'),'primary',save]])}
/* ---------- дощ ---------- */
function renderWx(){const box=$('sec-wx');if(!box)return;const ds=PLAN[S.park].days.filter(d=>d.d>TODAY).slice(0,3);const rows=ds.map(d=>[d,S.wx[S.park+d.d]]).filter(x=>x[1]);box.hidden=!isMgrOf(S.park)||!rows.length;if(box.hidden)return;box.replaceChildren(el('h2','',tr('wx_title')));
 rows.forEach(([d,w],i)=>{const r=el('div','wxrow'+(w.level?' rain':''));const need=(d.need||0)+Number(w.extra_h),s=setH(d);let t;
  if(!w.level)t=tr('wx_dry',{d:fmtD(d.d)});else if(!Number(w.extra_h))t=tr('wx_noext',{d:fmtD(d.d),mm:h(Number(w.mm)),pct:w.pct});else if(s>=need-.01)t=tr('wx_ok',{d:fmtD(d.d),mm:h(Number(w.mm)),pct:w.pct,x:h(Number(w.extra_h))});else t=tr('wx_more',{d:fmtD(d.d),mm:h(Number(w.mm)),pct:w.pct,x:h(Number(w.extra_h)),s:h(s),n:h(need)});
  r.append(el('span','',(w.level?'🌧 ':'')+t));if(w.level&&dd(d.d)-dd(TODAY)>=2.5*864e5)r.append(el('span','muted',' '+tr('wx_early')));box.append(r)});
 box.append(el('p','muted wxsrc',tr('wx_src')))}
/* ---------- понаднормові: лише адміністратор, ставка лише в базі ---------- */
const otMonths=()=>[...new Set(PLAN[PARK_ORDER[0]].days.map(d=>d.d.slice(0,7)))];
/* ---------- телефонія в контракті (01.12.2026) ----------
   Власник: «години по телефонії також рахуй як години в контракт». Рядок turnos_phone з людиною = її робочі години: у «Годинах»,
   у бухгалтера (екран і Excel) і в понаднормових. Час, що збігається зі зміною цієї ж людини того ж дня, двічі не рахується;
   свято в будній день ×2, як для змін (свято — за парком людини). */
const telMin=t=>{const[a,b]=String(t||'00:00').slice(0,5).split(':').map(Number);return a*60+(b||0)};
function telRowsOf(pid,month){return (S.tel||[]).filter(r=>r.person===pid&&(!month||r.d.startsWith(month)))}
function telNet(r){const a=telMin(r.start_t),b=telMin(r.end_t);let ov=0;for(const s of (S.byP[r.person]||[]))if(s.d===r.d){const x=Math.max(a,telMin(s.start)),y=Math.min(b,telMin(s.end));if(y>x)ov+=y-x}return Math.max(0,Number(r.h)-ov/60)}
function telDay(r){const p=PBY[r.person];return dayIdx[((p&&p.park)||r.line)+r.d]||dayIdx[r.line+r.d]}
function telWeek(pid,w){let t=0;for(const r of telRowsOf(pid,MONTH)){const x=telDay(r);if(x&&wkOf(x[1])===w)t+=telNet(r)}return t}
const declOf=pid=>WEEKS.map((_,w)=>{const q=S.declared[DK(w,pid)];return{w,h:q?Number(q.hours)||0:0}}).filter(x=>x.h>0);   // 02.12: години, вписані за тиждень (прибирання, технік) — без дат, тому без ×2 за свято
function otPerson(p,month){const days=(PLAN[p.park]||{days:[]}).days.filter(d=>d.d.startsWith(month));let hrs=0,festH=0,telH=0;
 for(const s of (S.byP[p.id]||[]).filter(s=>s.d.startsWith(month)&&s.role!=='tel')){const x=dayIdx[(s.pk||p.park)+s.d];const k=festWd(x&&x[0])?2:1;hrs+=s.h*k;if(k===2)festH+=s.h}
 for(const r of telRowsOf(p.id,month)){const x=telDay(r);const k=festWd(x&&x[0])?2:1;const v=telNet(r);hrs+=v*k;telH+=v;if(k===2)festH+=v}
 let declH=0;if(month===MONTH)for(const q of declOf(p.id)){hrs+=q.h;declH+=q.h}   // 03.12: вписані за тиждень години — і в норму контракту (прибирання Sevilla 20 год/тиж)
 if(p.limit==null)return{hrs,norm:null,extra:0,festH,telH,declH};
 const{wd,abs,absAuto,absMan,norm}=normCalc(p,days,month);return{hrs,norm,extra:Math.max(0,hrs-norm),wd,abs,absAuto,absMan,festH,telH,declH}}
/* 07.12.2026 (власник): віднімається КОЖЕН день відпустки чи лікарняного, а не лише будні: день = тижневий контракт ÷ 7 (тиждень відсутності = мінус тижневий контракт).
   Свято в будній день не віднімається — його й так немає в нормі. Ручна поправка «дні» — теж календарні дні. */
function normCalc(p,days,month){if(p.since)days=days.filter(d=>d.d>=p.since);   // 30.12.2026: норма — з дати початку роботи (turnos_people.since)
 const wdays=days.filter(d=>{const w=dd(d.d).getDay();return w>=1&&w<=5&&!d.fest});const wd=wdays.length;const cal=month>='2026-12';   // листопад (закритий) — старе правило: лише будні × контракт/5
 const absAuto=(cal?days.filter(d=>!festWd(d)):wdays).filter(d=>absOf(p.id,d.d)).length;const absMan=S.otAdj[p.id+month]||0;const abs=absAuto+absMan;
 const norm=p.per==='mes'?p.limit:cal?Math.max(0,p.limit/5*wd-p.limit/7*abs):p.limit/5*Math.max(0,wd-abs);return{wd,abs,absAuto,absMan,norm}}
/* 30.12.2026 (власник): «Horas extra» без ставки й € бачить і менеджер Las Palmas — лише свій парк, поправки норми лише читає. */
function otOk(){return isAdmin()||(['LL4'].includes(S.park)&&isMgrOf(S.park))}
function renderOt(){const box=$('v-ot');if(!box||S.view!=='extra'||!otOk())return;const adm=isAdmin();if(!S.otMonth)S.otMonth=otMonths().slice(-1)[0];const rateOf=pk=>{const v=S.otRates&&S.otRates[pk];return v!=null?Number(v):S.otRate};const f=n=>n==null?'—':h(n);const money=x=>Math.round(x).toLocaleString('es-ES')+' €';const eur=(n,pk)=>{const r=rateOf(pk);return r==null?'—':money(n*r)};box.replaceChildren();
 const head=el('section','');head.style.display='grid';head.style.gap='8px';head.append(el('h2','',tr('ot_title')),el('p','muted',tr(adm?'ot_lede':'ot_lede_mgr')));const bar=el('div','bar');bar.append(el('span','',tr('ot_rate')+':'));for(const pk of PARK_ORDER){const ri=document.createElement('input');ri.type='number';ri.min='0';ri.step='0.5';const r0=rateOf(pk);ri.value=r0==null?'':r0;ri.id='ot-rate-'+pk;ri.onchange=async()=>{const v=Number(ri.value);if(!(v>=0))return;const o=Object.assign({},S.otRates||{},{[pk]:v});const{error}=await SB.from('turnos_settings').upsert({key:'overtime_rate_park',value:o});if(error){toast(tr('t_fail'));return}S.otRates=o;renderOt()};const rl=el('label','ctl',PARKS[pk]+' ');rl.append(ri);bar.append(rl)}if(adm)head.append(bar);const cb=el('div','bar');PARK_ORDER.forEach(pk=>cb.append(el('span','muted',`${PARKS[pk]}: ${tr('co_st_'+mcState(pk))}`)));const xb=el('button','',tr('co_dl'));xb.type='button';xb.onclick=saveXlsx;cb.append(xb);if(adm)head.append(cb);box.append(head);
 let grand=0,grandE=0;for(const pk of (adm?PARK_ORDER:[S.park])){const rows=PEOPLE.filter(p=>p.park===pk&&((p.limit!=null&&!p.baja)||(S.byP[p.id]||[]).some(s=>s.d.startsWith(S.otMonth)))).map(p=>[p,otPerson(p,S.otMonth)]);if(!rows.length)continue;const sec=el('section','');sec.style.display='grid';sec.style.gap='6px';sec.append(el('h3','',PARKS[pk]));const wrap=el('div','');wrap.style.overflowX='auto';const t=el('table','ot');const hr=document.createElement('tr');[tr('sh_person'),tr('ot_contract'),tr('ot_abs'),tr('ot_norm'),tr('ot_hours'),tr('ot_extra'),...(adm?[tr('ot_eur')]:[])].forEach(x=>hr.append(el('th','',x)));t.append(hr);let sE=0;
  rows.forEach(([p,r])=>{const q=document.createElement('tr');q.append(el('td','',PN(p.id)),el('td','n',p.limit==null?'—':`${p.limit} ${tr('hours')}/${p.per==='mes'?tr('ot_m'):tr('ot_w')}`+(p.since&&p.since.startsWith(S.otMonth)?' · '+tr('ot_since',{d:p.since.slice(8,10)+'.'+p.since.slice(5,7)}):'')));const c=el('td','n');if(p.limit!=null&&p.per!=='mes'&&!adm)c.textContent=r.abs?h(r.abs):'—';else if(p.limit!=null&&p.per!=='mes'){const inp=document.createElement('input');inp.type='number';inp.min='0';inp.step='1';inp.value=r.absMan||'';inp.setAttribute('aria-label',`${tr('ot_abs')} · ${PN(p.id)}`);inp.onchange=async()=>{const v=Math.max(0,Number(inp.value)||0);const{error}=await SB.from('turnos_ot_adj').upsert({person:p.id,month:S.otMonth,abs_days:v});if(error){toast(tr('t_fail'));return}S.otAdj[p.id+S.otMonth]=v;renderOt()};if(r.absAuto)c.append(el('span','muted',`${r.absAuto} + `));c.append(inp)}else c.textContent='—';q.append(c,el('td','n',f(r.norm)),el('td','n',f(r.hrs)+(r.festH?` · ${tr('ot_fest',{x:h(r.festH)})}`:'')),el('td','n'+(r.extra>0?' hot':''),r.extra>0?h(r.extra):'—'),...(adm?[el('td','n'+(r.extra>0?' hot':''),r.extra>0?eur(r.extra,pk):'—')]:[]));t.append(q);sE+=r.extra});
  const ft=document.createElement('tr');ft.className='tot';ft.append(el('td','',tr('ot_total')),el('td'),el('td'),el('td'),el('td'),el('td','n',h(sE)),...(adm?[el('td','n',eur(sE,pk))]:[]));t.append(ft);wrap.append(t);sec.append(wrap);box.append(sec);grand+=sE;const rp=rateOf(pk);if(rp!=null)grandE+=sE*rp}
 if(adm)box.append(el('p','otsum',tr('ot_grand',{h:h(grand),e:money(grandE)})));box.append(el('p','muted',tr('ot_note')))}
/* ---------- екран працівника ---------- */
function renderMine(){const box=$('v-mine');box.replaceChildren();const me=S.me&&PBY[S.me]?S.me:'';if(!me){box.append(el('p','note',tr('mine_noperson')));return}
 const days=weekDays(S.week);const nav=el('div','minenav');const prev=el('button','','‹');prev.type='button';prev.disabled=S.week===0;prev.setAttribute('aria-label',tr('mine_prev'));prev.onclick=()=>{S.week--;S.day=0;render()};const next=el('button','','›');next.type='button';next.disabled=S.week>=WEEKS.length-1;next.setAttribute('aria-label',tr('mine_next'));next.onclick=()=>{S.week++;S.day=0;render()};
 const a=dd(days[0].d),b=dd(days[days.length-1].d);nav.append(prev,el('b','',days.length>1?`${a.getDate()}–${b.getDate()} ${tr('mon')}`:`${a.getDate()} ${tr('mon')}`),next);box.append(nav);if(MONTHS.length>1)box.append(monthSel('month-mine'));
 const tb=el('div','tabs minetabs');[[false,tr('mine_tab')],[true,tr('all_tab')],['h',tr('hours_tab')]].forEach(([v,t])=>{const x=el('button','',t);x.type='button';x.setAttribute('aria-pressed',String(v==='h'?!!S.mineHours:(!S.mineHours&&S.mineAll===v)));x.onclick=()=>{if(v==='h')S.mineHours=true;else{S.mineHours=false;S.mineAll=v}renderMine()};if(v==='h')x.style.gridColumn='1 / -1';tb.append(x)});box.append(tb);
 if(S.mineHours){nav.hidden=true;box.append(hoursMine(me));return}
 const list=el('div','minelist');
 if(!S.mineAll){let tot=0;for(const d of days){const mine=shiftsOf(d,me);const tel=(S.tel||[]).filter(t=>t.person===me&&t.d===d.d);tot+=mine.reduce((q,s)=>q+s.h,0);const k=absOf(me,d.d);const r=el('div','minerow'+(d.d===TODAY?' today':'')+(mine.length||tel.length?'':' off')+(k?' abs-'+k:''));r.append(el('span','d',fmtD(d.d)));const c=el('span','w');if(k)c.append(el('div','abslbl',tr('abs_'+k)));else if(!mine.length&&!tel.length)c.textContent=tr('mine_off');mine.forEach(s=>c.append(el('div','',`${s.start}–${s.end}`)));tel.forEach(t=>c.append(el('div','tel',`${tr('mine_tel')} ${t.start_t}–${t.end_t}`)));r.append(c);list.append(r)}box.append(list,el('p','minetot',tr('mine_week',{x:h(tot)})))}
 else{for(const d of days){const r=el('div','minerow day'+(d.d===TODAY?' today':''));r.append(el('span','d',fmtD(d.d)));const c=el('span','w');const ss=d.slots.slice().sort((x,y)=>x.start.localeCompare(y.start));if(!ss.length)c.append(el('div','muted',tr('mine_nobody')));ss.forEach(s=>{const q=el('div',S.claims[s.id].person===me?'me':'');q.append(el('span','',PN(S.claims[s.id].person)),el('span','t',`${s.start}–${s.end}`));c.append(q)});r.append(c);list.append(r)}box.append(list)}}
/* ---------- збірка екрана ---------- */
function renderView(){_renderView();$('v-req').hidden=true;$('v-hours').hidden=S.view!=='horas';$('v-ot').hidden=S.view!=='extra'||!otOk();$('vobtn').hidden=!otOk();if(S.view==='extra'&&!otOk())S.view='plan';if(S.view==='conta'&&!isAdmin())S.view='plan';$('v-conta').hidden=S.view!=='conta';$('vkbtn').hidden=!isAdmin()}   // 01.12: екран бухгалтера й Excel — також адміністратору
function render(){if(!ROLE()){renderGate();return}$('gate').hidden=true;$('app').hidden=false;reindex();document.body.classList.toggle('conta',isAcct());if(isAcct()){renderStatic();['v-plan','v-access','v-req','v-cost','v-emp','v-rules','v-ot','v-hours','v-mine'].forEach(i=>{$(i).hidden=true});$('v-conta').hidden=false;$('bell').hidden=true;if(!S.acOnce){S.acOnce=true;pollOt();pollClose()}renderConta();return}const worker=!isMgrOf(S.park);if(!worker&&!S.wxOnce){S.wxOnce=true;pollWeather();pollOt()}document.body.classList.toggle('worker',worker);renderStatic();renderBell();if(worker){['v-plan','v-access','v-req','v-cost','v-emp','v-rules','v-ot','v-hours'].forEach(i=>{$(i).hidden=true});$('v-mine').hidden=false;$('bell').hidden=!S.notifs.some(n=>!n.read_at);renderMine();return}
 $('v-mine').hidden=true;$('bell').hidden=false;applyMgr();renderView();renderZec();renderWeeks();renderPeople();renderCov();renderGrid();renderDay();renderWx();renderDec();renderEmp();renderRules();renderCost();renderAccess();renderPhone();renderOt();renderHours();if(S.view==='conta'&&isAdmin())renderConta();fillMonthSel($('month'));$('monthwrap').hidden=MONTHS.length<2;$('method').parentElement.hidden=true}
/* ---------- PDF: файл формує браузер, дані нікуди не надсилаються; бібліотека вантажиться лише після натискання ---------- */
const PDF_LIB=[['https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.10/pdfmake.min.js','sha384-vseuUuO/VRMn00lXYd5m/Pk4l/7RjMqhXGf6G0RALy+On0txYb39dQsUQDAd7q5L'],['https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.10/vfs_fonts.min.js','sha384-nXUiXap6sIVQQCtbYdJPsTOTJwv3rZjOdv8Ckh+3udRCVp3YLpdgHnjpPHD/LaC0']];
let _pdfLib=null;
function loadPdf(){if(!_pdfLib){_pdfLib=(async()=>{for(const[u,i]of PDF_LIB)await new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.integrity=i;s.crossOrigin='anonymous';s.onload=ok;s.onerror=no;document.head.append(s)})})();_pdfLib.catch(()=>{_pdfLib=null})}return _pdfLib}
const pdfLayout={hLineWidth:()=>.5,vLineWidth:()=>.5,hLineColor:()=>'#c9cdbc',vLineColor:()=>'#c9cdbc',paddingLeft:()=>5,paddingRight:()=>5,paddingTop:()=>4,paddingBottom:()=>4};
const WEEKEND='#f1f4e8',HEAD='#e4e9d8';
const pdfName=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^\w-]+/g,'_');
const weekLabel=days=>{const a=dd(days[0].d),b=dd(days[days.length-1].d);return days.length>1?`${a.getDate()}–${b.getDate()} ${tr('mon')}`:`${a.getDate()} ${tr('mon')}`};
const telOf=(pid,d)=>(S.tel||[]).filter(t=>t.person===pid&&t.d===d);
function pdfDoc(content){return{pageSize:'A4',pageOrientation:'landscape',pageMargins:[28,28,28,34],content,defaultStyle:{fontSize:10},styles:{eb:{fontSize:9,bold:true,color:'#3e7a1e'},title:{fontSize:15,bold:true,color:'#1d2419',margin:[0,2,0,8]},muted:{fontSize:8,color:'#5b6553'},h2:{fontSize:11,bold:true,margin:[0,12,0,4]}},
 footer:(cp,pc)=>({margin:[28,8,28,0],columns:[{text:tr('pdf_foot',{d:new Date().toLocaleDateString(LOC_TAG())}),style:'muted'},{text:`${cp} / ${pc}`,alignment:'right',style:'muted'}]})}}
/* тиждень парку: люди × дні */
function pdfWeek(w,brk){const days=weekDays(w);const ppl=ACT().filter(p=>(!p.decl&&p.roles.some(r=>r!=='limp'))||(S.byP[p.id]||[]).some(s=>s.week===w));const fillOf=d=>['sa','su'].includes(d.t)?WEEKEND:undefined;
 const head=[{text:tr('sh_person'),bold:true,fillColor:HEAD},...days.map(d=>({text:fmtD(d.d),bold:true,alignment:'center',fillColor:HEAD})),{text:tr('pdf_hours'),bold:true,alignment:'right',fillColor:HEAD}];const body=[head];let tot=0;
 for(const p of ppl){let t=0;const row=[{text:PN(p.id)}];for(const d of days){const ss=shiftsOf(d,p.id);t+=ss.reduce((a,s)=>a+s.h,0);const k=absOf(p.id,d.d);row.push({stack:[...(k?[{text:tr('abs_'+k),fontSize:8,bold:true}]:[]),...ss.map(s=>({text:`${s.start}–${s.end}`}))],alignment:'center',fillColor:k?ABSF[k]:fillOf(d)})}row.push({text:t?h(t):'',alignment:'right'});tot+=t;body.push(row)}
 body.push([{text:tr('pdf_total'),bold:true,fillColor:HEAD},...days.map(d=>{const x=setH(d);return{text:x?h(x):'',bold:true,alignment:'center',fillColor:HEAD}}),{text:h(tot),bold:true,alignment:'right',fillColor:HEAD}]);
 const out=[{text:`Limón Loco · ${PARKS[S.park]}`,style:'eb',...(brk?{pageBreak:'before'}:{})},{text:`${tr('pdf_week')} · ${weekLabel(days)}`,style:'title'},{table:{headerRows:1,dontBreakRows:true,widths:['auto',...days.map(()=>'*'),'auto'],body},layout:pdfLayout}];
 /* телефон окремим блоком, у зміни не змішуємо */
 const tel=days.map(d=>(S.tel||[]).filter(t=>t.line===S.park&&t.d===d.d&&t.person));if(tel.some(x=>x.length)){out.push({text:tr('tel_title'),style:'h2'},{table:{widths:days.map(()=>'*'),body:[days.map(d=>({text:fmtD(d.d),bold:true,alignment:'center',fillColor:HEAD})),tel.map(x=>({stack:x.map(t=>({text:`${PN(t.person)}\n${t.start_t}–${t.end_t}`})),alignment:'center',fontSize:9}))]},layout:pdfLayout})}
 return out}
/* місяць однієї людини */
function pdfPerson(pid,brk){const{p,sh,weeks,tot}=empData(pid);const head=[...tr('dow').map(x=>({text:x,bold:true,alignment:'center',fillColor:HEAD})),{text:tr('emp_wk'),bold:true,alignment:'right',fillColor:HEAD}];const body=[head];
 for(let w=0;w<WEEKS.length;w++){const wd_=weekDays(w),ld=lead(wd_);const row=[];for(let i=0;i<ld;i++)row.push({text:'',fillColor:'#f7f7f4'});
  for(const d of wd_){const ss=sh.filter(s=>s.d===d.d),te=telOf(pid,d.d);const st=[{text:fmtD(d.d),style:'muted'}];ss.forEach(s=>st.push({text:`${s.start}–${s.end}`,bold:true}));te.forEach(t=>st.push({text:`${tr('mine_tel')} ${t.start_t}–${t.end_t}`,fontSize:8.5}));const k=absOf(pid,d.d);if(k)st.push({text:tr('abs_'+k),bold:true,fontSize:9});else if(!ss.length&&!te.length)st.push({text:tr('mine_off'),style:'muted'});row.push({stack:st,fillColor:k?ABSF[k]:(['sa','su'].includes(d.t)?WEEKEND:undefined)})}
  for(let i=ld+wd_.length;i<7;i++)row.push({text:'',fillColor:'#f7f7f4'});row.push({text:`${h(weeks[w])} ${tr('hours')}`,alignment:'right',bold:true});body.push(row)}
 return[{text:`Limón Loco · ${PARKS[p.park]}`,style:'eb',...(brk?{pageBreak:'before'}:{})},{text:tr('emp_title',{n:PN(pid)}),style:'title',margin:[0,2,0,2]},{text:`${h(tot)} ${tr('hours')} · ${sh.length} ${tr('emp_shifts')} · ${tr('emp_limit')}: ${limTxt(p)}`,fontSize:10,margin:[0,0,0,8]},{table:{headerRows:1,dontBreakRows:true,widths:[...Array(7).fill('*'),'auto'],body},layout:pdfLayout},{text:`${tr('print_sign')}: ____________________`,alignment:'right',margin:[0,18,0,0]}]}
async function savePdf(content,name){if(S.pdfBusy)return;S.pdfBusy=true;toast(tr('pdf_wait'));try{await loadPdf();pdfMake.createPdf(pdfDoc(content)).download(name)}catch(e){console.error(e);toast(tr('pdf_fail'))}finally{S.pdfBusy=false}}
const monthKey=()=>PLAN[S.park].days[0].d.slice(0,7);
$('pdf-week').onclick=()=>savePdf(pdfWeek(S.week,false),`Horario_${pdfName(PARKS[S.park])}_${weekDays(S.week)[0].d}.pdf`);
$('pdf-month').onclick=()=>savePdf(WEEKS.flatMap((_,w)=>pdfWeek(w,w>0)),`Horario_${pdfName(PARKS[S.park])}_${monthKey()}.pdf`);
$('dl1').onclick=()=>savePdf(pdfPerson(S.emp,false),`Horario_${pdfName(PN(S.emp))}_${monthKey()}.pdf`);
$('dlall').onclick=()=>{const l=ACT().filter(p=>(S.byP[p.id]||[]).length||(S.tel||[]).some(t=>t.person===p.id));savePdf(l.flatMap((p,i)=>pdfPerson(p.id,i>0)),`Horarios_${pdfName(PARKS[S.park])}_${monthKey()}.pdf`)};

/* ---------- місяць і лічильник годин (15.11.2026) ----------
   Місяць: сторінка показує один місяць, boot.js фільтрує дні. Перемикач пише ll_month у браузері й перезавантажує сторінку.
   «Години»: години змін за кожен тиждень місяця, разом і норма за контрактом (як у понаднормових: тижневий ліміт / 5 × будні
   місяця без свят мінус дні відпустки й лікарняного; місячний контракт — ліміт). Телефон не входить, задекларовані години входять. */
Object.assign(T.es,{v_hours:'Horas',hours_tab:'Mis horas',month_lbl:'Mes',hr_title:'Horas de {m}',hr_lede:'Horas de turnos y de teléfono de cada semana del mes y el total. La norma sale del contrato: el límite semanal repartido entre los días laborables del mes, menos vacaciones y bajas.',hr_week:'Semana',hr_total:'Total del mes',hr_norm:'Norma',hr_diff:'Diferencia',hr_park:'Todo el parque',hr_none:'sin contrato',hr_part:'Las semanas incompletas del principio y del final del mes cuentan solo los días de este mes.'});
Object.assign(T.uk,{v_hours:'Години',hours_tab:'Мої години',month_lbl:'Місяць',hr_title:'Години за {m}',hr_lede:'Години змін і телефонії за кожен тиждень місяця й разом. Норма — з контракту: тижневий ліміт, розкладений на робочі дні місяця, мінус відпустка й лікарняний.',hr_week:'Тиждень',hr_total:'Разом за місяць',hr_norm:'Норма',hr_diff:'Різниця',hr_park:'Увесь парк',hr_none:'без контракту',hr_part:'Неповні тижні на початку й наприкінці місяця рахують лише дні цього місяця.'});
const monthLabel=(ym,cap=true)=>{const x=new Date(ym+'-15T12:00:00').toLocaleDateString(LOC_TAG(),{month:'long',year:'numeric'});return cap?x.charAt(0).toUpperCase()+x.slice(1):x};
function switchMonth(ym){if(ym===MONTH)return;try{localStorage.setItem('ll_month',ym)}catch(e){}const u=new URL(location.href);if(!u.searchParams.has('m')){location.reload();return}u.searchParams.delete('m');location.replace(u.toString())}   // з #вкладкою replace на ту саму адресу не перезавантажує
function fillMonthSel(sel){if(!sel)return sel;sel.replaceChildren(...MONTHS.map(m=>new Option(monthLabel(m),m)));sel.value=MONTH;sel.onchange=e=>switchMonth(e.target.value);sel.setAttribute('aria-label',tr('month_lbl'));return sel}
function monthSel(id){const w=el('label','ctl');w.htmlFor=id;w.append(el('span','',tr('month_lbl')+' '));const s_=document.createElement('select');s_.id=id;w.append(fillMonthSel(s_));return w}
function normOf(p){if(!p||p.limit==null)return null;if(p.per==='mes')return p.limit;const days=(PLAN[p.park]||PLAN[S.park]).days.filter(d=>d.d.startsWith(MONTH));
 return normCalc(p,days,MONTH).norm}
const weekH=id=>WEEKS.map((_,w)=>hoursOf(id,{week:w,contract:true})+telWeek(id,w));
const diffTd=(sum,n)=>{if(n==null)return el('td','n muted','—');const x=sum-n;return el('td','n'+(x>0.05?' hot':''),Math.abs(x)<0.05?'0':(x>0?'+':'−')+h(Math.abs(x)))};
function renderHours(){const box=$('v-hours');if(!box||S.view!=='horas')return;box.replaceChildren();box.append(el('h2','',tr('hr_title',{m:monthLabel(MONTH,false)})),el('p','muted',tr('hr_lede')));if(isMgrOf(S.park))box.append(closeBar(S.park));
 const ids=[...new Set([...ACT().map(p=>p.id),...PP().filter(p=>(S.byP[p.id]||[]).length||telRowsOf(p.id,MONTH).length).map(p=>p.id)])];
 const wrap=el('div','');wrap.style.overflowX='auto';const t=el('table','ot');const hr=document.createElement('tr');
 [tr('sh_person'),...WEEKS.map((_,w)=>weekLabel(weekDays(w))),tr('hr_total'),tr('hr_norm'),tr('hr_diff')].forEach((x,i)=>hr.append(el('th',i?'n':'',x)));t.append(hr);
 const tw=WEEKS.map(()=>0);let tt=0,tn=0;
 for(const id of ids){const p=PBY[id];const ws=weekH(id);const sum=ws.reduce((a,b)=>a+b,0);const n=normOf(p);const q=document.createElement('tr');q.append(el('td','',PN(id)));
  ws.forEach((x,w)=>{tw[w]+=x;q.append(el('td','n'+(p.limit!=null&&p.per!=='mes'&&x>p.limit+1e-9?' hot':''),x?h(x):'—'))});tt+=sum;if(n!=null)tn+=n;
  q.append(el('td','n',h(sum)),el('td','n',n==null?tr('hr_none'):h(n)),diffTd(sum,n));t.append(q)}
 const f=document.createElement('tr');f.append(el('th','',tr('hr_park')));tw.forEach(x=>f.append(el('th','n',h(x))));f.append(el('th','n',h(tt)),el('th','n',h(tn)),el('th','n',''));t.append(f);
 wrap.append(t);box.append(wrap);if(WEEKS.some((_,w)=>weekDays(w).length<7))box.append(el('p','muted',tr('hr_part')))}
function hoursMine(me){const box=el('div','');box.style.display='grid';box.style.gap='8px';const p=PBY[me];const ws=weekH(me);const sum=ws.reduce((a,b)=>a+b,0);const n=normOf(p);
 box.append(el('b','',tr('hr_title',{m:monthLabel(MONTH,false)})));const t=el('table','ot');t.style.minWidth='0';   // телефон: без мінімальної ширини таблиць менеджера
const hr=document.createElement('tr');hr.append(el('th','',tr('hr_week')),el('th','n',tr('hours')));t.append(hr);
 ws.forEach((x,w)=>{const q=document.createElement('tr');q.append(el('td','',weekLabel(weekDays(w))),el('td','n'+(p&&p.limit!=null&&p.per!=='mes'&&x>p.limit+1e-9?' hot':''),x?h(x):'—'));t.append(q)});
 [[tr('hr_total'),h(sum)],[tr('hr_norm'),n==null?tr('hr_none'):h(n)]].forEach(([a,b])=>{const q=document.createElement('tr');q.append(el('th','',a),el('th','n',b));t.append(q)});
 if(n!=null){const q=document.createElement('tr');q.append(el('th','',tr('hr_diff')));const d=diffTd(sum,n);q.append(d);t.append(q)}
 box.append(t);return box}
/* ---------- бухгалтер і закриття місяця (29.11.2026) ----------
   Власник: бухгалтер вивантажує по кожному працівнику відпрацьовані години й години понад норму; зміни, телефонія (з 01.12.2026) і години,
   вписані за тиждень (прибирання, технік; з 02.12.2026). Наприкінці місяця менеджер парку виправляє графік на факт і закриває місяць (turnos_close_month);
   правку змін, відсутностей чи поправок норми після закриття база рахує сама (late_edits), повторне закриття обнуляє.
   Години — як у «Понаднормових» (otPerson): свято в будній день ×2, норма з контракту мінус відпустка й лікарняний.
   Excel формує браузер (SheetJS з cdnjs, контрольна сума в build.py); дані нікуди не надсилаються, бібліотека вантажиться лише після натискання. */
Object.assign(T.es,{mc_xlsx:'Excel para contabilidad',role_accountant:'Contabilidad',v_conta:'Contabilidad',err_bad_month:'Mes no válido.',
 mc_open:'El mes está abierto. Cuando el horario ya tenga las horas reales, ciérralo para contabilidad.',mc_close:'Cerrar el mes',mc_closed:'✓ Mes cerrado el {d} ({by}).',mc_late:'⚠ {n} cambios después del cierre (el último, el {d}). Contabilidad ve este aviso.',mc_reclose:'Cerrar de nuevo',mc_reopen:'Reabrir',
 mc_conf_t:'Cerrar {m} · {p}',mc_conf:'Contabilidad descargará las horas de este mes tal como están ahora. Si después cambias un turno o una ausencia, contabilidad verá el aviso.',mc_done:'Mes cerrado.',mc_reopened:'Mes reabierto.',
 co_title:'Horas para contabilidad · {m}',co_lede:'Horas de turnos y de teléfono de cada persona según el horario de su parque. Al final del mes cada gestor corrige el horario con las horas reales y cierra el mes. La norma sale del contrato: el límite semanal repartido entre los días laborables del mes, menos vacaciones y bajas. Un festivo entre semana cuenta doble. Limpieza y técnicos no tienen turnos en el horario: cuentan las horas que apuntan cada semana.',
 co_park:'Parque',co_state:'Estado del mes',co_closed:'Cerrado',co_late:'Cambios después del cierre',co_worked:'Horas trabajadas',co_fest:'De ellas, festivo entre semana',co_fest_day:'Festivo entre semana',co_counted:'Horas computadas (festivo ×2)',co_extra:'Por encima de la norma',co_wd:'Días laborables',
 co_st_open:'Abierto',co_st_closed:'Cerrado',co_st_late:'Cerrado, con cambios',co_dl:'Descargar Excel',co_wait:'Preparando el Excel…',co_open_warn:'Sin cerrar: {l}. El Excel sale con las horas que hay ahora y lo indica.',co_all_closed:'Todos los parques han cerrado el mes.',
 co_date:'Fecha',co_day:'Día',co_start:'Inicio',co_end:'Fin',co_abs_day:'Ausencia ese día',co_yes:'sí',co_by:'Cerrado por',co_last:'Último cambio',co_at:'Descargado el',co_month:'Mes',co_tel:'De ellas, teléfono',co_kind:'Tipo',co_kind_shift:'Turno',co_kind_tel:'Teléfono',co_decl:'De ellas, apuntadas por semana',co_kind_decl:'Semana (horas apuntadas)',co_hours:'Horas',xs_sum:'Resumen',xs_day:'Por días',xs_state:'Estado'});
Object.assign(T.uk,{mc_xlsx:'Excel для бухгалтера',role_accountant:'Бухгалтер',v_conta:'Для бухгалтера',err_bad_month:'Неправильний місяць.',
 mc_open:'Місяць відкритий. Коли в графіку вже фактичні години, закрийте його для бухгалтера.',mc_close:'Закрити місяць',mc_closed:'✓ Місяць закрито {d} ({by}).',mc_late:'⚠ Правок після закриття: {n} (остання {d}). Бухгалтер це бачить.',mc_reclose:'Закрити ще раз',mc_reopen:'Відкрити знову',
 mc_conf_t:'Закрити {m} · {p}',mc_conf:'Бухгалтер вивантажить години цього місяця такими, як зараз. Якщо потім зміните зміну чи відсутність, бухгалтер побачить позначку.',mc_done:'Місяць закрито.',mc_reopened:'Місяць знову відкрито.',
 co_title:'Години для бухгалтера · {m}',co_lede:'Години змін і телефонії кожної людини за графіком її парку. Наприкінці місяця менеджер парку виправляє графік на фактичні години й закриває місяць. Норма — з контракту: тижневий ліміт, розкладений на робочі дні місяця, мінус відпустка й лікарняний. Свято в будній день рахується вдвічі. Прибирання й технік не мають змін у графіку: рахуються години, які вони вписують за кожен тиждень.',
 co_park:'Парк',co_state:'Стан місяця',co_closed:'Закрито',co_late:'Правок після закриття',co_worked:'Відпрацьовано годин',co_fest:'З них у свято в будній день',co_fest_day:'Свято в будній день',co_counted:'Зараховано (свято ×2)',co_extra:'Понад норму',co_wd:'Робочих днів',
 co_st_open:'Відкрито',co_st_closed:'Закрито',co_st_late:'Закрито, є правки',co_dl:'Завантажити Excel',co_wait:'Готую Excel…',co_open_warn:'Не закрито: {l}. У файлі будуть години на зараз, і це позначено.',co_all_closed:'Усі парки закрили місяць.',
 co_date:'Дата',co_day:'День',co_start:'Початок',co_end:'Кінець',co_abs_day:'Відсутність того дня',co_yes:'так',co_by:'Хто закрив',co_last:'Остання правка',co_at:'Вивантажено',co_month:'Місяць',co_tel:'З них телефон',co_kind:'Тип',co_kind_shift:'Зміна',co_kind_tel:'Телефон',co_decl:'З них вписані за тиждень',co_kind_decl:'Тиждень (вписані години)',co_hours:'Години',xs_sum:'Разом',xs_day:'По днях',xs_state:'Стан'});
function isAcct(){const r=ROLE();return !!r&&r.role==='accountant'}
S.mclose={};S.mcSig='';
const mcTime=ts=>ts?new Date(ts).toLocaleString(LOC_TAG(),{timeZone:'Europe/Madrid',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}):'';
async function pollClose(){if(ME.role==='employee')return;try{const{data,error}=await SB.from('turnos_month_close').select('*').eq('month',MONTH);if(error)return;const g=JSON.stringify(data);if(g===S.mcSig)return;S.mcSig=g;const m={};(data||[]).forEach(r=>{m[r.park]=r});S.mclose=m;render()}catch(e){}}
const mcOf=pk=>(S.mclose||{})[pk]||null;
const mcState=pk=>{const r=mcOf(pk);return !r?'open':r.late_edits>0?'late':'closed'};
async function setClose(pk,close){if(S.as){toast(tr('t_preview'));return}try{await rpc('turnos_close_month',{p_park:pk,p_month:MONTH,p_close:close});S.mcSig='';await pollClose();toast(tr(close?'mc_done':'mc_reopened'))}catch(e){toast(rpcErr(e))}}
function closeBar(pk){const r=mcOf(pk);const b=el('div','note mcbar'+(r&&r.late_edits>0?' off':''));const btn=(t,c,f)=>{const x=el('button',c,t);x.type='button';x.onclick=f;return x};
 if(!r){b.append(el('span','',tr('mc_open')),btn(tr('mc_close'),'primary',()=>dialog(tr('mc_conf_t',{m:monthLabel(MONTH,false),p:PARKS[pk]}),[Pp(tr('mc_conf'))],[[tr('cancel'),'',null],[tr('mc_close'),'primary',()=>setClose(pk,true)]])));return b}
 b.append(el('span','',tr('mc_closed',{d:mcTime(r.closed_at),by:r.closed_by||'—'})));
 if(r.late_edits>0)b.append(el('span','',tr('mc_late',{n:r.late_edits,d:mcTime(r.last_late_at)})),btn(tr('mc_reclose'),'primary',()=>setClose(pk,true)));
 b.append(btn(tr('mc_xlsx'),'',()=>saveXlsx(pk)),btn(tr('mc_reopen'),'',()=>setClose(pk,false)));return b}   // 01.12: Excel для бухгалтера в «Годинах» — лише цей парк, після закриття
const contractTxt=p=>p.limit==null?tr('hr_none'):`${h(p.limit)} ${tr('hours')}/${p.per==='mes'?tr('ot_m'):tr('ot_w')}`;
function contaData(){const rows=[],parks=[];for(const pk of PARK_ORDER){let w=0,x=0;
  for(const p of PEOPLE.filter(p=>p.park===pk&&((p.limit!=null&&!p.baja)||(S.byP[p.id]||[]).some(s=>s.d.startsWith(MONTH))||telRowsOf(p.id,MONTH).length||declOf(p.id).length))){const r=otPerson(p,MONTH);const worked=r.hrs-r.festH;w+=worked;x+=r.extra;rows.push({pk,p,r,worked})}
  parks.push({pk,st:mcState(pk),mc:mcOf(pk),worked:w,extra:x})}return{rows,parks}}
function contaDays(){const out=[];for(const s of slotsAll){const c=S.claims[s.id];if(!c||!c.person||s.role==='tel'||!s.d.startsWith(MONTH))continue;const x=dayIdx[s.pk+s.d];out.push({pk:(PBY[c.person]||{}).park||s.pk,pid:c.person,d:s.d,start:s.start,end:s.end,h:s.h,fest:festWd(x&&x[0]),abs:absOf(c.person,s.d),tel:false})}
 for(const p of PEOPLE)for(const r of telRowsOf(p.id,MONTH)){const x=telDay(r);out.push({pk:p.park,pid:p.id,d:r.d,start:String(r.start_t).slice(0,5),end:String(r.end_t).slice(0,5),h:telNet(r),fest:festWd(x&&x[0]),abs:absOf(p.id,r.d),tel:true})}
 for(const p of PEOPLE)for(const q of declOf(p.id)){const ds=weekDays(q.w);const a=ds[0].d,b=ds[ds.length-1].d;out.push({pk:p.park,pid:p.id,d:a,rng:a===b?dmy(a):`${dmy(a)}–${dmy(b)}`,start:'',end:'',h:q.h,fest:false,abs:null,tel:false,decl:true})}
 const o=pk=>PARK_ORDER.indexOf(pk);out.sort((a,b)=>o(a.pk)-o(b.pk)||PN(a.pid).localeCompare(PN(b.pid))||a.d.localeCompare(b.d)||a.start.localeCompare(b.start));return out}
function renderConta(){const box=$('v-conta');if(!box)return;box.replaceChildren();if(isAcct())zecForAcct(box);const{rows,parks}=contaData();
 box.append(el('h2','',tr('co_title',{m:monthLabel(MONTH,false)})),el('p','muted',tr('co_lede')));
 const bar=el('div','bar');if(MONTHS.length>1)bar.append(monthSel('month-conta'));const dl=el('button','primary',tr('co_dl'));dl.type='button';dl.onclick=saveXlsx;bar.append(dl);box.append(bar);
 const open=parks.filter(x=>x.st==='open').map(x=>PARKS[x.pk]);box.append(el('p','note'+(open.length?' off':''),open.length?tr('co_open_warn',{l:open.join(', ')}):tr('co_all_closed')));
 const tbl=(heads)=>{const t=el('table','ot');const hr=document.createElement('tr');heads.forEach((x,i)=>hr.append(el('th',i?'n':'',x)));t.append(hr);return t};
 const wrap=el('div','');wrap.style.overflowX='auto';const t=tbl([tr('co_park'),tr('co_state'),tr('co_closed'),tr('co_late'),tr('co_worked'),tr('co_extra')]);
 for(const x of parks){const q=document.createElement('tr');q.append(el('td','',PARKS[x.pk]),el('td','n'+(x.st!=='closed'?' hot':''),tr('co_st_'+x.st)),el('td','n',x.mc?mcTime(x.mc.closed_at):'—'),el('td','n',x.mc&&x.mc.late_edits?`${x.mc.late_edits} · ${mcTime(x.mc.last_late_at)}`:'—'),el('td','n',h(x.worked)),el('td','n',x.extra>0?h(x.extra):'—'));t.append(q)}
 wrap.append(t);box.append(wrap);
 for(const pk of PARK_ORDER){const rs=rows.filter(x=>x.pk===pk);if(!rs.length)continue;const sec=el('section','');sec.style.display='grid';sec.style.gap='6px';sec.append(el('h3','',`${PARKS[pk]} · ${tr('co_st_'+mcState(pk))}`));
  const w2=el('div','');w2.style.overflowX='auto';const t2=tbl([tr('sh_person'),tr('ot_contract'),tr('ot_norm'),tr('co_worked'),tr('co_tel'),tr('co_decl'),tr('co_fest'),tr('co_counted'),tr('co_extra')]);
  for(const{p,r,worked}of rs){const q=document.createElement('tr');q.append(el('td','',PN(p.id)),el('td','n',contractTxt(p)),el('td','n',r.norm==null?'—':h(r.norm)),el('td','n',h(worked)),el('td','n',r.telH?h(r.telH):'—'),el('td','n',r.declH?h(r.declH):'—'),el('td','n',r.festH?h(r.festH):'—'),el('td','n',h(r.hrs)),el('td','n'+(r.extra>0?' hot':''),r.extra>0?h(r.extra):'—'));t2.append(q)}
  w2.append(t2);sec.append(w2);box.append(sec)}}
const XLSX_URL='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js',XLSX_SRI='sha384-vtjasyidUo0kW94K5MXDXntzOJpQgBKXmE7e2Ga4LG0skTTLeBi97eFAXsqewJjw';
let _xlsxLib=null;
function loadXlsx(){if(!_xlsxLib){_xlsxLib=new Promise((ok,no)=>{const s=document.createElement('script');s.src=XLSX_URL;s.integrity=XLSX_SRI;s.crossOrigin='anonymous';s.onload=ok;s.onerror=no;document.head.append(s)});_xlsxLib.catch(()=>{_xlsxLib=null})}return _xlsxLib}
const r2=x=>Math.round((Number(x)||0)*100)/100;
const dmy=s=>`${s.slice(8,10)}/${s.slice(5,7)}/${s.slice(0,4)}`;
async function saveXlsx(pk){const only=typeof pk==='string'?pk:null;if(S.xlBusy)return;S.xlBusy=true;toast(tr('co_wait'));
 try{await loadXlsx();let{rows,parks}=contaData();if(only){rows=rows.filter(x=>x.pk===only);parks=parks.filter(x=>x.pk===only)}const X=window.XLSX;const wb=X.utils.book_new();
  const add=(aoa,name,cols,filter)=>{const ws=X.utils.aoa_to_sheet(aoa);ws['!cols']=cols.map(w=>({wch:w}));if(filter&&aoa.length>1)ws['!autofilter']={ref:X.utils.encode_range({s:{r:0,c:0},e:{r:aoa.length-1,c:aoa[0].length-1}})};X.utils.book_append_sheet(wb,ws,name)};
  const sum=[[tr('co_month'),tr('co_park'),tr('co_state'),tr('sh_person'),tr('ot_contract'),tr('co_wd'),tr('ot_abs'),tr('ot_norm'),tr('co_worked'),tr('co_tel'),tr('co_decl'),tr('co_fest'),tr('co_counted'),tr('co_extra')]];
  for(const{pk,p,r,worked}of rows)sum.push([MONTH,PARKS[pk],tr('co_st_'+mcState(pk)),PN(p.id),contractTxt(p),r.wd==null?'':r.wd,r.abs==null?'':r2(r.abs),r.norm==null?'':r2(r.norm),r2(worked),r2(r.telH),r2(r.declH),r2(r.festH),r2(r.hrs),r2(r.extra)]);
  const days=[[tr('co_park'),tr('sh_person'),tr('co_date'),tr('co_day'),tr('co_kind'),tr('co_start'),tr('co_end'),tr('co_hours'),tr('co_fest_day'),tr('co_abs_day')]];
  for(const x of contaDays().filter(x=>!only||x.pk===only))days.push([PARKS[x.pk],PN(x.pid),x.rng||dmy(x.d),x.decl?'':tr('dow')[(dd(x.d).getDay()+6)%7],tr(x.decl?'co_kind_decl':x.tel?'co_kind_tel':'co_kind_shift'),x.start,x.end,r2(x.h),x.fest?tr('co_yes'):'',x.abs?tr('abs_'+x.abs):'']);
  const state=[[tr('co_park'),tr('co_state'),tr('co_closed'),tr('co_by'),tr('co_late'),tr('co_last')]];
  for(const x of parks)state.push([PARKS[x.pk],tr('co_st_'+x.st),x.mc?mcTime(x.mc.closed_at):'',x.mc?(x.mc.closed_by||''):'',x.mc?x.mc.late_edits:'',x.mc&&x.mc.last_late_at?mcTime(x.mc.last_late_at):'']);
  state.push([],[tr('co_at'),mcTime(new Date().toISOString())]);
  add(sum,tr('xs_sum'),[9,12,20,26,14,10,12,12,12,12,14,14,14,14],true);add(days,tr('xs_day'),[12,26,23,6,24,8,8,8,14,16],true);add(state,tr('xs_state'),[14,20,18,30,14,18],false);
  X.writeFile(wb,only?`Horas_${MONTH}_${PARKS[only]}.xlsx`:`Horas_${MONTH}.xlsx`)}
 catch(e){console.error(e);toast(tr('t_fail'))}finally{S.xlBusy=false}}

/* ---------- ставки ZEC (29.12.2026) ----------
   Скільки повних ставок дають контракти парку: мінімум, поріг тривоги, ціль. Рахує база (turnos_zec), історія контрактів — turnos_contract_log.
   Кому показувати, вирішує база: без права вона віддає порожньо, і блоку немає. «Що буде без людини» й «Приміряти контракт» лише рахують, нічого не змінюють. */
Object.assign(T.es,{z_title:'Jornadas ZEC, media de {y}',z_how:'Contamos contratos, no horas de turnos',z_margin:'Margen de {e} jornadas: {h} h de contrato por semana',z_short:'Faltan {e} jornadas: {h} h de contrato por semana',z_bad:'Por debajo del mínimo ZEC',z_mid:'Cumple el mínimo, pero por debajo del aviso de {a}',z_ok:'Por encima del aviso de {a}',z_min:'mínimo {n}',z_goal:'objetivo {n}',z_tap:'Toca a una persona para ver el resultado sin ella',z_days:'{n} días',z_year:'todo el año',z_rest:'hasta fin de año',z_reset:'Como está ahora',z_try:'Probar otro contrato',z_col:'jornada',z_without:'sin la persona',
 z_check_t:'El {d}: {e} jornadas',z_check:'Ese día hay que acreditar al menos {n}. Hasta entonces no reducimos contratos.',z_now_t:'Hoy: {e} jornadas',z_now:'El mínimo de {n} se mide como media del año.',z_idle_t:'{n}: confirmar que trabaja',z_idle:'Tiene contrato de {h} h, pero ningún turno en los últimos 14 días.',z_next:'El próximo es el {d}.',z_baja_t:'{n}: de baja',z_baja:'Hay que preguntar a Protelum si cuenta estos días.',z_out_t:'{n} no cuenta',z_out:'Administra la sociedad. Con esa persona serían {e}.',z_sub:'{e} jornada ZEC',z_sub_out:'no cuenta para ZEC',
 z_dt:'Probar otro contrato',z_dl:'Solo es un cálculo: el contrato en el portal no cambia.',z_who:'Persona',z_from:'Desde',z_new:'Horas por semana',z_fire:'sin contrato',z_dnow:'ahora',z_dday:'desde el {d}',z_davg:'media de {y}',z_tbad:'Baja del mínimo ZEC',z_tmid:'Cumple el mínimo, por debajo del aviso de {a}',z_tok:'Por encima del aviso de {a}',z_need:'Para volver a {n} hay que añadir {h} h de contrato por semana.',z_left:'Margen después del cambio: {h} h de contrato por semana.'});
Object.assign(T.uk,{z_title:'Ставки ZEC, середнє за {y}',z_how:'Рахуємо контракти, а не години змін',z_margin:'Запас {e} ставки, це {h} год контрактів на тиждень',z_short:'Не вистачає {e} ставки, це {h} год контрактів на тиждень',z_bad:'Нижче мінімуму ZEC',z_mid:'Мінімум є, але нижче порогу {a}',z_ok:'Вище порогу {a}',z_min:'мінімум {n}',z_goal:'ціль {n}',z_tap:'Натисніть на людину: що буде без неї',z_days:'{n} дн.',z_year:'весь рік',z_rest:'до кінця року',z_reset:'Як є зараз',z_try:'Приміряти інший контракт',z_col:'ставка',z_without:'без людини',
 z_check_t:'На {d}: {e} ставки',z_check:'Цього дня треба підтвердити щонайменше {n}. До того контракти не зменшуємо.',z_now_t:'Сьогодні: {e} ставки',z_now:'Мінімум {n} рахують як середнє за рік.',z_idle_t:'{n}: підтвердити роботу',z_idle:'Контракт на {h} год є, а змін за останні 14 днів немає.',z_next:'Наступна — {d}.',z_baja_t:'{n}: лікарняний',z_baja:'Уточнити в Protelum, чи рахуються ці дні.',z_out_t:'{n} не рахується',z_out:'Співадмініструє компанію. Разом було б {e}.',z_sub:'{e} ставки ZEC',z_sub_out:'не рахується в ZEC',
 z_dt:'Приміряти інший контракт',z_dl:'Це лише розрахунок: контракт у порталі не змінюється.',z_who:'Людина',z_from:'З якого дня',z_new:'Годин на тиждень',z_fire:'без контракту',z_dnow:'зараз',z_dday:'з {d}',z_davg:'середнє за {y}',z_tbad:'Опуститься нижче мінімуму ZEC',z_tmid:'Мінімум є, але нижче порогу {a}',z_tok:'Вище порогу {a}',z_need:'Щоб повернутися до {n}, треба додати {h} год контрактів на тиждень.',z_left:'Запас після зміни: {h} год контрактів на тиждень.'});
Object.assign(T.ru,{z_title:'Ставки ZEC, среднее за {y}',z_how:'Считаем контракты, а не часы смен',z_margin:'Запас {e} ставки, это {h} ч контрактов в неделю',z_short:'Не хватает {e} ставки, это {h} ч контрактов в неделю',z_bad:'Ниже минимума ZEC',z_mid:'Минимум есть, но ниже порога {a}',z_ok:'Выше порога {a}',z_min:'минимум {n}',z_goal:'цель {n}',z_tap:'Нажмите на человека: что будет без него',z_days:'{n} дн.',z_year:'весь год',z_rest:'до конца года',z_reset:'Как есть сейчас',z_try:'Примерить другой контракт',z_col:'ставка',z_without:'без человека',
 z_check_t:'На {d}: {e} ставки',z_check:'В этот день нужно подтвердить не меньше {n}. До этого контракты не уменьшаем.',z_now_t:'Сегодня: {e} ставки',z_now:'Минимум {n} считают как среднее за год.',z_idle_t:'{n}: подтвердить работу',z_idle:'Контракт на {h} ч есть, а смен за последние 14 дней нет.',z_next:'Следующая — {d}.',z_baja_t:'{n}: больничный',z_baja:'Уточнить в Protelum, считаются ли эти дни.',z_out_t:'{n} не считается',z_out:'Соадминистратор компании. Вместе было бы {e}.',z_sub:'{e} ставки ZEC',z_sub_out:'не считается в ZEC',
 z_dt:'Примерить другой контракт',z_dl:'Это только расчёт: контракт в портале не меняется.',z_who:'Человек',z_from:'С какого дня',z_new:'Часов в неделю',z_fire:'без контракта',z_dnow:'сейчас',z_dday:'с {d}',z_davg:'среднее за {y}',z_tbad:'Опустится ниже минимума ZEC',z_tmid:'Минимум есть, но ниже порога {a}',z_tok:'Выше порога {a}',z_need:'Чтобы вернуться к {n}, нужно добавить {h} ч контрактов в неделю.',z_left:'Запас после изменения: {h} ч контрактов в неделю.'});
S.zec={};S.zecAt={};S.zecOff={};S.zecDays=0;
const z2=(x,n=2)=>Number(x).toFixed(n).replace('.',','), zNum=x=>String(x).replace('.',','), zDay=s=>`${+s.slice(8,10)}.${s.slice(5,7)}`;
const zTone=(x,z)=>x<z.min?'bad':x<z.alert?'mid':'ok';
const zCoef=(hrs,z)=>Math.min(1,Math.round(hrs/z.full_h*1000)/1000);
function zNm(id,z){const f=PN(id).split(' ')[0];const dup=z.people.filter(p=>PN(p.id).split(' ')[0]===f).length>1;const t=id.split('_')[1];return dup&&t?`${f} ${t[0].toUpperCase()}.`:f}
/* дані: раз на 5 хвилин на парк; бухгалтер бачить парк, для якого вимога записана (база вибирає сама) */
async function pollZec(key){if(S.zecAt[key]&&Date.now()-S.zecAt[key]<3e5)return;S.zecAt[key]=Date.now();
 try{const{data,error}=await SB.rpc('turnos_zec',{p_park:key==='*'?null:key});if(error)throw error;const was=JSON.stringify(S.zec[key]||null);S.zec[key]=data||null;if(JSON.stringify(S.zec[key])!==was)render()}catch(e){S.zec[key]=S.zec[key]||null}}
const zecSeen=z=>!!z&&!(S.as&&S.as.role==='manager'&&!z.mgr);   // перегляд «як менеджер» показує те, що бачить менеджер
const zecOf=pid=>{const z=S.zec[S.park];return zecSeen(z)?z.people.find(p=>p.id===pid):null};
function zecSub(pid){const p=zecOf(pid);return p?' · '+(p.out?tr('z_sub_out'):tr('z_sub',{e:z2(p.etc)})):''}
function zecBlock(z,title){const ppl=z.people.filter(p=>!p.out),off=S.zecOff,full=z.left>=z.days;const D=S.zecDays&&S.zecDays<z.left?S.zecDays:z.left;
 const cut=p=>off[p.id]?p.etc*D/z.days:0;const sum=ppl.reduce((a,p)=>a+p.avg-cut(p),0),now=ppl.reduce((a,p)=>a+(off[p.id]?0:p.etc),0);const m=sum-z.min,tn=zTone(sum,z);
 const any=ppl.some(p=>off[p.id]);const flip=id=>()=>{S.zecOff={...S.zecOff,[id]:!S.zecOff[id]};render()};
 const sec=el('section','zec');const head=el('div','zhead');head.append(el('h2','',title),el('span','muted',tr('z_how')));sec.append(head);
 const top=el('div','ztop');const L=el('div','zsum');L.append(el('div','znum',z2(sum)),el('div','',tr(m>=0?'z_margin':'z_short',{e:z2(Math.abs(m),Math.abs(m)<.01?3:2),h:m>=0?Math.round(m*z.full_h):Math.ceil(-m*z.full_h-1e-9)})),el('div','zchip '+tn,tr('z_'+tn,{a:zNum(z.alert)})));
 const R=el('div','zright');const max=Math.max(z.target,sum)+.4,X=v=>(v/max*100).toFixed(3)+'%';
 const lab=el('div','zlab');for(const[v,c,t]of[[z.min,'bad',tr('z_min',{n:zNum(z.min)})],[z.alert,'mid',zNum(z.alert)],[z.target,'ok',tr('z_goal',{n:zNum(z.target)})]]){const s=el('span',c);if(c==='ok'){s.append(el('em','',tr('z_goal',{n:''})),zNum(v))}else s.textContent=t;s.style.left=X(v);lab.append(s)}
 const tr0=el('div','ztrack');for(const[v,c]of[[z.min,'bad'],[z.alert,'mid'],[z.target,'ok']]){const i=el('i',c);i.style.left=X(v);i.setAttribute('aria-hidden','true');tr0.append(i)}
 const bars=el('div','zbars');for(const p of ppl){const w=p.avg-cut(p);if(w<=.0005)continue;const c=el('div','zb');c.style.width=X(w);const b=el('button',(off[p.id]?'off':p.idle||p.baja?'warn':''));b.type='button';b.append(el('b','',zNm(p.id,z)),el('span','',off[p.id]?z2(w):`${h(p.h)} ${tr('hours')}`));b.setAttribute('aria-pressed',String(!!off[p.id]));b.title=PN(p.id);b.onclick=flip(p.id);c.append(b);bars.append(c)}
 tr0.append(bars);const ctl=el('div','zctl');ctl.append(el('span','muted',tr('z_tap')));
 const opts=[...[90,181].filter(n=>n<z.left).map(n=>[n,tr('z_days',{n})]),[0,tr(full?'z_year':'z_rest')]];const cur=opts.some(o=>o[0]===S.zecDays)?S.zecDays:0;
 const tb=el('div','tabs');for(const[n,t]of opts){const b=el('button','',t);b.type='button';b.setAttribute('aria-pressed',String(n===cur));b.onclick=()=>{S.zecDays=n;render()};tb.append(b)}ctl.append(tb);
 if(any){const b=el('button','linkb',tr('z_reset'));b.type='button';b.onclick=()=>{S.zecOff={};render()};ctl.append(b)}
 const tb2=el('button','ztry',tr('z_try'));tb2.type='button';tb2.onclick=()=>zecTry(z);ctl.append(tb2);
 R.append(lab,tr0,ctl);top.append(L,R);sec.append(top);
 const rows=el('div','zrows');for(const p of ppl){const b=el('button',off[p.id]?'off':'');b.type='button';b.setAttribute('aria-pressed',String(!!off[p.id]));b.append(el('b','',zNm(p.id,z)),el('span','',off[p.id]?tr('z_without'):`${h(p.h)} ${tr('hours')} · ${z2(p.etc)}`));b.onclick=flip(p.id);rows.append(b)}sec.append(rows);
 const T3=el('div','ztiles');const tile=(t,x,w)=>{const d=el('div',w?'warn':'');d.append(el('b','',t),el('span','',x));T3.append(d)};
 if(z.check_d)tile(tr('z_check_t',{d:zDay(z.check_d),e:z2(now)}),tr('z_check',{n:zNum(z.min)}));else tile(tr('z_now_t',{e:z2(now)}),tr('z_now',{n:zNum(z.min)}));
 for(const p of ppl){if(p.baja)tile(tr('z_baja_t',{n:zNm(p.id,z)}),tr('z_baja'),1);else if(p.idle)tile(tr('z_idle_t',{n:zNm(p.id,z)}),tr('z_idle',{h:h(p.h)})+(p.next?' '+tr('z_next',{d:zDay(p.next)}):''),1)}
 const all=z.people.reduce((a,p)=>a+p.avg-(p.out?0:cut(p)),0);const outs=z.people.filter(p=>p.out&&p.h>0);if(outs.length)tile(tr('z_out_t',{n:outs.map(p=>zNm(p.id,z)).join(', ')}),tr('z_out',{e:z2(all)}));
 sec.append(T3);return sec}
/* приміряти контракт: лише розрахунок */
function zecTry(z){const ppl=z.people.filter(p=>!p.out&&p.h>0);if(!ppl.length)return;const first=z.today.slice(0,8)+'01',nx=new Date(first+'T12:00:00');nx.setMonth(nx.getMonth()+1);
 const q={id:ppl[0].id,h:20,d:nx.toLocaleDateString('sv-SE')};const y0=z.year+'-01-01',y1=z.year+1+'-01-01',days=(a,b)=>Math.round((dd(b)-dd(a))/864e5);
 const intro=Pp(tr('z_dl'));intro.className='muted';const f=el('div','zform'),fld=(t,n)=>{const l=el('label','rufld');l.append(el('span','',t),n);return l};
 const sel=document.createElement('select');ppl.forEach(p=>sel.append(new Option(zNm(p.id,z),p.id)));const dt=document.createElement('input');dt.type='date';dt.value=q.d;dt.min=z.today;dt.max=z.year+'-12-31';f.append(fld(tr('z_who'),sel),fld(tr('z_from'),dt));
 const ob=el('div','tabs zopts'),out=el('div');out.setAttribute('aria-live','polite');
 const paint=()=>{const p=ppl.find(x=>x.id===q.id);const now=ppl.reduce((a,x)=>a+x.etc,0),avg=z.people.filter(x=>!x.out).reduce((a,x)=>a+x.avg,0);const dl=zCoef(q.h,z)-p.etc;const day=now+dl;const from=q.d<y0?y0:q.d;const av=avg+dl*Math.max(0,days(from,y1))/z.days;
  ob.replaceChildren(...[...new Set([z.full_h,35,30,25,20,10,0,p.h])].sort((a,b)=>b-a).map(n=>{const b=el('button','',n?`${h(n)} ${tr('hours')}`:tr('z_fire'));b.type='button';b.setAttribute('aria-pressed',String(n===q.h));b.onclick=()=>{q.h=n;paint()};return b}));
  const worst=Math.min(day,av),tn=zTone(worst,z),m=worst-z.min;const box=el('div','zres '+tn);box.append(el('b','zt',tr('z_t'+tn,{a:zNum(z.alert)})));const g=el('div','z3');for(const[v,t]of[[now,tr('z_dnow')],[day,tr('z_dday',{d:zDay(q.d)})],[av,tr('z_davg',{y:z.year})]]){const c=el('div');c.append(el('b','',z2(v)),el('span','',t));g.append(c)}
  box.append(g,el('div','',m<0?tr('z_need',{n:zNum(z.min),h:Math.ceil(-m*z.full_h-1e-9)}):tr('z_left',{h:Math.round(m*z.full_h)})));out.replaceChildren(box)};
 sel.onchange=()=>{q.id=sel.value;paint()};dt.onchange=()=>{if(dt.value){q.d=dt.value;paint()}};paint();
 const wrap=el('div','zdlg');wrap.append(intro,f,el('div','muted',tr('z_new')),ob,out);dialog(tr('z_dt'),[wrap],[[tr('close'),'',null]])}
function renderZec(){const box=$('sec-zec');if(!box)return;const pk=S.park,z=isMgrOf(pk)&&zecSeen(S.zec[pk])?S.zec[pk]:null;if(isMgrOf(pk))pollZec(pk);box.hidden=!z;box.replaceChildren(...(z?[zecBlock(z,tr('z_title',{y:z.year}))]:[]))}
function zecForAcct(box){pollZec('*');const z=S.zec['*'];if(z)box.prepend(zecBlock(z,`${PARKS[z.park]} · ${tr('z_title',{y:z.year})}`))}

render();
(async()=>{const say=k=>{S.connMsg=k;$('conn').hidden=false;$('conn').textContent=tr(k)};
 let db=null,user=null;try{[db,user]=await Promise.all([window.claude?.use?.('db')??null,window.claude?.use?.('user')??null])}catch(e){}
 if(!db){S.auth='off';say('conn_off');render();return}
 S.db=db;S.user=user;S.live=true;
 try{S.dl=await window.claude.use('downloads')}catch(e){S.dl=null}
 if(user){S.uid=await user.id();S.owner=await user.isOwner();initAccess(db);
  if(S.uid&&S.owner){try{const pr=await db.doc(`data/users/${S.uid}/profile`).get();const pp=pr.exists?pr.data().person:null;if(pp&&PBY[pp]){S.me=pp;S.park=PBY[pp].park}}catch(e){}}}
 if(!user)S.auth='ok';db.collection('claims').onSnapshot(sn=>{const m={};sn.docs.forEach(d=>{const x=d.data();if(x&&x.person)m[d.id]=x});S.claims=m;render()},()=>say('conn_lost'));
 db.collection('rules').onSnapshot(sn=>{const m={};sn.docs.forEach(d=>{m[d.id]=d.data()});S.rules=m;if(S.ruD&&!S.ruD.dirty)S.ruD=null;render()},()=>{});
 db.collection('declared').onSnapshot(sn=>{const m={};sn.docs.forEach(d=>{m[d.id]=d.data()});S.declared=m;render()},()=>{});
 render();startPortal()})();
