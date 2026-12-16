// The German text of the site. It defines the shape every other language
// must fill (see en.ts): a text missing there stops the build. Long texts
// that are pages of their own (llms.txt) are written in their page files.

export const de = {
	meta: {
		title: "Malenter – offene Informationen für Malente und seine Dörfer",
		description:
			"Ein unabhängiges, gemeinnütziges Open-Source-Projekt im Aufbau: Haushalt, Ratssitzungen, Termine, Bürgerbeteiligung und Umweltdaten aus Malente – an einem Ort, kostenlos und verständlich erklärt.",
	},
	ui: {
		skip: "Zum Inhalt springen",
		mainNav: "Hauptnavigation",
		languageNav: "Sprache",
		themeToggle: "Zwischen heller und dunkler Ansicht wechseln",
	},
	tagline: "Offene Informationen für Malente",
	// The start page's sections. An id is the jump target in the address ("/#idee").
	sections: {
		idea: { id: "idee", label: "Die Idee" },
		plans: { id: "vorhaben", label: "Was entsteht" },
		principles: { id: "grundsaetze", label: "Grundsätze" },
		cooperation: { id: "zusammenarbeit", label: "Zusammenarbeit" },
	},
	hero: {
		status: "Im Aufbau",
		eyebrow: "Bad Malente-Gremsmühlen und die Dörfer ringsum",
		titleLead: "Was in Malente passiert –",
		titleAccent: "offen und verständlich.",
		lede: "Malenter bündelt, was heute verstreut ist: den Haushalt der Gemeinde, die Ratssitzungen, die Termine im Ort und Daten über unsere Seen und unsere Umwelt. Kostenlos, ohne Abo und ohne Social-Media-Konto, als offenes Projekt, an dem alle mitwirken können.",
		cta: "Was entsteht",
		imageAlt: "Luftbild im Frühling: Seen, Wälder, Felder und Dörfer rund um Malente unter blauem Himmel",
	},
	idea: {
		statement: "Vieles ist öffentlich – aber kaum zu finden.",
		paragraphs: [
			"Haushaltspläne liegen als lange PDF-Dateien im Ratsinformationssystem. Termine, Beschlüsse und Neuigkeiten verteilen sich auf Aushänge, Bezahlzeitungen und Facebook-Gruppen. Wer wissen will, was im Ort entschieden wird, muss suchen.",
			"Und wo Daten offen vorliegen, etwa zu Wasserständen oder zur Trinkwasserqualität, fehlt meist die Erklärung: Was bedeutet dieser Wert, womit lässt er sich vergleichen, ist er gut oder schlecht?",
		],
		imageAlt: "Verschneite Häuser und Gärten zwischen zwei Seen, aus der Luft im Winter",
	},
	plans: {
		statement: "Sechs Dinge, an einem Ort.",
		lede: "Die Seite wächst Schritt für Schritt. Das ist der Plan:",
		planned: "geplant",
		items: [
			{
				label: "Haushalt",
				title: "Offener Haushalt",
				text: "Einnahmen und Ausgaben der Gemeinde über alle Haushaltsjahre: durchsuchbar, als Grafik und mit Erläuterung, wohin das Geld fließt.",
			},
			{
				label: "Rat",
				title: "Ratssitzungen und Protokolle",
				text: "Tagesordnungen, Beschlüsse und Protokolle von Gemeindevertretung und Ausschüssen, kurz zusammengefasst und leicht zu finden.",
			},
			{
				label: "Kalender",
				title: "Malenter Kalender",
				text: "Sitzungen, Veranstaltungen und Fristen im Ort in einem Kalender, auch zum Abonnieren auf dem eigenen Telefon.",
			},
			{
				label: "Stimmen",
				title: "Stimmen aus der Malenter Politik",
				text: "Beiträge aus Fraktionen, Gemeindevertretung und Bürgerschaft im Blog-Format, nebeneinander und für alle Seiten offen.",
			},
		],
		participation: {
			label: "Mitbestimmen",
			title: "Meinungen und Unterschriften sammeln",
			text: "Eine Plattform für direkte Demokratie im Ort: Zu einzelnen Themen gibt es ausführliche Informationen mit Quellen und den Argumenten aller Seiten, und dazu werden Meinungen und Unterschriften gesammelt.",
			note: "Entschieden wird nicht auf malenter.de, sondern weiter in der Gemeindevertretung oder per Bürgerentscheid. Die Plattform macht sichtbar, was die Menschen im Ort bewegt, und gibt Anliegen Gewicht.",
		},
		data: {
			label: "Umwelt & offene Daten",
			title: "Daten aus der Region, mit Erklärung",
			text: "Seewasserstände, Trinkwasseranalysen und weitere offene Daten aus der Region an einem Ort. Zu jedem Datensatz: woher er kommt, was er misst und wie man ihn einordnet. Denn eine Zahl ohne Zusammenhang hilft niemandem.",
			imageAlt: "Ein Eisvogel sitzt auf einem Schilfhalm vor einem verschneiten Steg am Wasser",
		},
	},
	principles: {
		statement: "Transparent, offen, kostenlos.",
		lede: "Malenter ist ein Open-Source-Projekt: Der Code liegt offen auf GitHub, die aufbereiteten Daten sind Open Data. Jede und jeder kann nachsehen, wie es gemacht ist, und mitbauen.",
		items: [
			{
				title: "Transparent",
				text: "Jede Zahl bekommt ihre Quelle, ihren Zusammenhang und eine Einordnung, die man ohne Fachwissen versteht. Wie die Seite rechnet, steht offen im Code.",
			},
			{
				title: "Open Source und Open Data",
				text: "Der gesamte Code ist freie Software auf GitHub. Die aufbereiteten Daten stehen offen zum Herunterladen und Weiterverwenden bereit, auch für andere Gemeinden.",
			},
			{
				title: "Kostenlos und werbefrei",
				text: "Frei lesbar, ohne Abo, ohne Anmeldung und ohne Werbung. Für alle, die in Malente wohnen, und alle, die sich für Malente interessieren.",
			},
			{
				title: "Unabhängig und überparteilich",
				text: "Kein Angebot der Gemeinde und keiner Partei, sondern ein gemeinnütziges Projekt von Malentern für Malenter.",
			},
		],
		contribute: {
			title: "Mitwirken erwünscht",
			text: "Ob Code, Daten, Texte, Ideen oder ein gefundener Fehler: Beiträge sind auf GitHub willkommen.",
			cta: "Auf GitHub mitwirken",
		},
	},
	cooperation: {
		statement: "Eine Lücke schließen – und dann Platz machen.",
		paragraphs: [
			"Malenter gibt es, weil heute eine Lücke besteht: Der Haushalt erscheint nur als PDF, Beschlüsse stecken im Ratsinformationssystem, Daten stehen ohne Erklärung im Netz. Eine PDF-Datei ist für Bürgerinnen und Bürger mühsam zu lesen und für Computer kaum auszuwerten.",
			"Jeder Teil der Plattform ist deshalb als Übergang gedacht. Sobald die Gemeinde oder ein anderer öffentlicher Träger etwas selbst offen, maschinenlesbar und verständlich anbietet, verweisen wir dorthin und stellen unseren Teil ein. Das wäre für uns der größte Erfolg.",
		],
		offer: {
			title: "Offen für Zusammenarbeit",
			text: "Mit der Gemeinde Malente, dem Kreis Ostholstein und anderen öffentlichen Trägern arbeiten wir gern zusammen. Wir helfen dabei, Ideen, Code und Daten aus malenter.de in öffentliche digitale Angebote zu übernehmen. Die offenen Lizenzen machen das ohne Hürden möglich.",
		},
	},
	openly: {
		title: "Offen gelegt: wo und wie wir arbeiten",
		items: [
			{
				term: "Website",
				text: "Statische Seiten, gebaut mit Astro, gehostet bei ALL-INKL.COM in Deutschland.",
			},
			{
				term: "Domain und DNS",
				text: "Bei der Hetzner Online GmbH in Deutschland.",
			},
			{
				term: "Interaktive Teile",
				text: "Geplant auf einem eigenen Server bei Hetzner in Helsinki (Finnland, EU).",
			},
			{
				term: "Entwicklung",
				text: "Öffentlich auf GitHub: jede Änderung ist dort nachvollziehbar. Code unter AGPL-3.0, Texte und Daten unter CC BY 4.0.",
			},
			{
				term: "Besucherdaten",
				text: "Keine Cookies, kein Tracking, keine Inhalte von Dritten. Details in der Datenschutzerklärung.",
			},
		],
	},
	footer: {
		note: "Malenter ist ein unabhängiges, gemeinnütziges Open-Source-Projekt im Aufbau. Es ist kein Angebot der Gemeinde Malente.",
		status: "Stand: Dezember 2026 · die Seite wird gerade gebaut",
		imprint: "Impressum",
		responsible: "Verantwortlich",
		privacy: "Datenschutz",
		email: "E-Mail",
		license: "Code: AGPL-3.0 · Texte und Daten: CC BY 4.0",
		source: "Quellcode auf GitHub",
	},
};

export type Copy = typeof de;
