// The German text of the site. It defines the shape every other language
// must fill (see en.ts): a text missing there stops the build. Long texts
// that are pages of their own (llms.txt) are written in their page files.

export const de = {
	meta: {
		title: "Malenter – offene Informationen für Malente und seine Dörfer",
		description:
			"Ein unabhängiges, nicht kommerzielles Open-Source-Projekt für Malente: Der Offene Haushalt, die Wahlergebnisse und ein Kalender sind online, als Prototypen. Weitere Ideen – Ratssitzungen, Beteiligung und Umweltdaten – stehen auf der Roadmap. Kostenlos und verständlich erklärt.",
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
		live: { id: "online", label: "Jetzt online" },
		idea: { id: "idee", label: "Die Idee" },
		plans: { id: "ideen", label: "Roadmap" },
		principles: { id: "grundsaetze", label: "Grundsätze" },
		cooperation: { id: "zusammenarbeit", label: "Zusammenarbeit" },
	},
	hero: {
		status: "Drei Teile online",
		eyebrow: "Bad Malente-Gremsmühlen und die Dörfer ringsum",
		titleLead: "Was in Malente passiert –",
		titleAccent: "offen und verständlich.",
		lede: "Malenter bereitet auf, was die Gemeinde und andere Stellen veröffentlichen, und bündelt es an einem Ort. Haushalt, Wahlergebnisse und Termine sind schon online; Ratssitzungen und Daten über unsere Seen und unsere Umwelt sind als Ideen geplant. Kostenlos, ohne Abo und ohne Social-Media-Konto, als offenes Projekt, an dem alle mitwirken können.",
		cta: "Das ist schon online",
		ctaPlans: "Ideen auf der Roadmap",
		imageAlt: "Luftbild im Frühling: Seen, Wälder, Felder und Dörfer rund um Malente unter blauem Himmel",
	},
	live: {
		label: "Jetzt online",
		status: "Prototyp",
		statement: "Drei Teile sind online.",
		text: "Haushalt, Wahlen und Termine: jeder Teil hat eine eigene Adresse und nennt zu allem, was er zeigt, die Quelle. Alle drei sind Prototypen, die weiter wachsen.",
		// An id is the jump target the portals link to ("/#wahlen"): never rename one alone.
		budget: {
			id: "haushalt",
			label: "Haushalt",
			title: "Offener Haushalt",
			text: "Einnahmen und Ausgaben der Gemeinde über die Haushaltsjahre hinweg, geplant und tatsächlich: als Grafik, mit Erläuterungen und einem Glossar. Alle Zahlen gibt es auch als offene Daten zum Herunterladen und über eine dokumentierte Schnittstelle (API).",
			cta: "haushalt.malenter.de öffnen",
		},
		elections: {
			id: "wahlen",
			label: "Wahlen",
			title: "Wahlen und Ergebnisse",
			text: "Wie Malente seit den 1970er Jahren gewählt hat: Gemeinde, Kreis, Land, Bund und Europa, vielfach bis zum Wahlbezirk und für die Dörfer im Verlauf der Jahre. Dazu die Gemeindevertretung, die nächsten Wahltermine und Abstimmungen. Was noch fehlt, steht dabei.",
			cta: "wahlen.malenter.de öffnen",
		},
		calendar: {
			id: "kalender",
			label: "Kalender",
			title: "Malenter Kalender",
			text: "Öffentliche Termine aus der Gemeinde und den Dörfern an einem Ort: Veranstaltungen, Vereine und Gottesdienste, später auch Sitzungen. Als Liste oder Monat, nach Ortsteil und Art gefiltert, jeder Termin mit seiner Quelle.",
			cta: "kalender.malenter.de öffnen",
		},
		disclaimer: {
			title: "Bitte beachten: noch Prototypen",
			text: "Zahlen und Termine werden automatisch aus öffentlichen Quellen gelesen und geprüft. Dabei können uns Fehler unterlaufen: Einzelne Angaben können falsch, veraltet oder unvollständig sein. Verbindlich sind allein die amtlichen Dokumente und bei Terminen die Veranstalter, auf die wir jeweils verweisen.",
		},
		feedback: {
			title: "Fehler gefunden? Wir freuen uns über Rückmeldung.",
			text: "Ihnen ist ein falscher Wert oder Termin aufgefallen, eine Erklärung ist unklar, oder Sie haben eine Idee, was wir noch zeigen sollten? Schreiben Sie uns. Jeder Hinweis, jede Korrektur und jede Anregung macht Malenter besser.",
			mail: "Rückmeldung per E-Mail",
			mailSubject: "Rückmeldung zu Malenter",
			issue: "Fehler auf GitHub melden",
		},
	},
	idea: {
		statement: "Vieles ist öffentlich – aber verstreut.",
		paragraphs: [
			"Die Gemeinde veröffentlicht vieles: Haushaltspläne, Sitzungsunterlagen und Beschlüsse stehen im Ratsinformationssystem, vollständig und in der Form, die das Gesetz vorsieht. Termine und Neuigkeiten aus dem Ort verteilen sich dazu auf Aushänge, Zeitungen und Gruppen in sozialen Netzwerken. Wer sich einen Überblick verschaffen möchte, braucht etwas Zeit.",
			"Und wo Daten offen vorliegen, etwa zu Wasserständen oder zur Trinkwasserqualität, hilft oft eine Einordnung: Was bedeutet dieser Wert, und womit lässt er sich vergleichen?",
		],
		imageAlt: "Verschneite Häuser und Gärten zwischen zwei Seen, aus der Luft im Winter",
	},
	plans: {
		statement: "Weitere Ideen auf der Roadmap.",
		lede: "Malenter wächst Schritt für Schritt. Diese Ideen stehen als Nächstes auf der Roadmap. Noch ist keine davon umgesetzt, und was davon wann und in welcher Form entsteht, ist offen. Ihre Rückmeldungen entscheiden mit.",
		planned: "Idee",
		items: [
			{
				label: "Rat",
				title: "Ratssitzungen und Beschlüsse",
				text: "Sitzungen von Gemeindevertretung und Ausschüssen leichter zugänglich machen: vorab verständlich erklärt, was auf der Tagesordnung steht, hinterher die Beschlüsse sachlich zusammengefasst, jeweils mit Verweis auf die offiziellen Unterlagen im Ratsinformationssystem.",
			},
			{
				label: "Stimmen",
				title: "Stimmen aus der Malenter Politik",
				text: "Raum für Beiträge aller Fraktionen, aus der Gemeindevertretung und aus der Bürgerschaft, im Blog-Format: gleichberechtigt nebeneinander und für alle Seiten offen.",
			},
		],
		participation: {
			label: "Beteiligung",
			title: "Beteiligung der Bürgerinnen und Bürger",
			text: "Zu einzelnen Themen ausgewogen informieren, mit Quellen und den Argumenten aller Seiten. Dazu die Möglichkeit, eine Meinung zu äußern, an Umfragen teilzunehmen und Anliegen zu unterstützen. Die Ergebnisse wären öffentlich und stünden allen offen, auch der Gemeindevertretung.",
			note: "Malenter hat keine Entscheidungsmacht und will keine: Entschieden wird in der Gemeindevertretung, und das ist gut so. Beteiligung auf malenter.de wäre eine Ergänzung zu den bestehenden Wegen, kein Ersatz.",
		},
		data: {
			label: "Umwelt & offene Daten",
			title: "Umweltdaten aus der Region, mit Erklärung",
			text: "Etwa auf umwelt.malenter.de: Gewässer und Seewasserstände, Trinkwasser, Biodiversität, Klima und alles weitere, was hier vor Ort zählt. Ein offenes Datenportal mit Schnittstelle (API) und Downloads, und zugleich schön und verständlich aufbereitet: woher jeder Datensatz kommt, was er misst und wie man ihn einordnet. Denn eine Zahl ohne Zusammenhang hilft niemandem.",
			imageAlt: "Ein Eisvogel sitzt auf einem Schilfhalm vor einem verschneiten Steg am Wasser",
		},
	},
	suggest: {
		title: "Was fehlt Ihnen?",
		text: "Sie suchen eine Information über Malente und finden sie nicht? Oder Sie haben eine Idee, was auf malenter.de noch entstehen sollte? Schreiben Sie uns. Ihre Hinweise bestimmen mit, was als Nächstes kommt.",
		mail: "Vorschlag per E-Mail",
		mailSubject: "Vorschlag für malenter.de",
		issue: "Vorschlag auf GitHub",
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
				text: "Der gesamte Code ist freie Software auf GitHub. Die aufbereiteten Daten gibt es als Download und über dokumentierte Schnittstellen (APIs), frei zum Weiterverwenden, auch für andere Gemeinden, für Forschung und für eigene Anwendungen.",
			},
			{
				title: "Kostenlos und werbefrei",
				text: "Frei lesbar, ohne Abo, ohne Anmeldung und ohne Werbung. Für alle, die in Malente wohnen, und alle, die sich für Malente interessieren.",
			},
			{
				title: "Unabhängig und überparteilich",
				text: "Kein Angebot der Gemeinde und keiner Partei, sondern ein nicht kommerzielles Projekt von Malenterinnen und Malentern für Malenterinnen und Malenter. Wir bewerten keine Entscheidungen und geben keine politischen Empfehlungen: Wir bereiten auf, was öffentlich ist, damit sich alle selbst ein Bild machen können.",
			},
		],
		contribute: {
			title: "Mitwirken erwünscht",
			text: "Ob Code, Daten, Texte, Ideen oder ein gefundener Fehler: Beiträge sind auf GitHub willkommen.",
			cta: "Auf GitHub mitwirken",
		},
	},
	cooperation: {
		statement: "Ergänzen – und gern Platz machen.",
		paragraphs: [
			"Die Gemeinde veröffentlicht Haushalt, Beschlüsse und viele Daten bereits. Malenter setzt darauf auf: Wir bereiten diese Veröffentlichungen zusätzlich so auf, dass man sie am Bildschirm schnell überblickt und dass auch Computer sie auswerten können.",
			"Jeder Teil der Plattform ist deshalb als Ergänzung gedacht. Bietet die Gemeinde oder ein anderer öffentlicher Träger etwas Vergleichbares selbst an, verweisen wir gern dorthin und stellen unseren Teil ein. Das wäre für uns ein schöner Erfolg.",
		],
		offer: {
			title: "Offen für Zusammenarbeit",
			text: "Mit der Gemeinde Malente, dem Kreis Ostholstein und anderen öffentlichen Trägern arbeiten wir gern zusammen, wo das gewünscht ist. Ideen, Code und Daten aus malenter.de dürfen frei übernommen werden; die offenen Lizenzen machen das ohne Hürden möglich.",
		},
	},
	openly: {
		title: "Offen gelegt: wo und wie wir arbeiten",
		items: [
			{
				term: "Websites",
				text: "Diese Seite, der Offene Haushalt, die Wahlen und der Kalender sind statische Seiten, gebaut mit Astro und gehostet bei ALL-INKL.COM in Deutschland.",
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
				term: "Künstliche Intelligenz",
				text: "Wo künftig eine KI hilft, etwa beim Vorschlagen von Terminen, prüft ein Mensch das Ergebnis, bevor es erscheint. Wir sagen dazu, wo KI im Einsatz ist.",
			},
			{
				term: "Entwicklung",
				text: "Öffentlich auf GitHub: jede Änderung ist dort nachvollziehbar. Code unter MIT-Lizenz, Texte und Daten unter CC BY 4.0.",
			},
			{
				term: "Daten beim Besuch",
				text: "Keine Cookies, kein Tracking, keine Inhalte von Dritten. Details in der Datenschutzerklärung.",
			},
		],
	},
	footer: {
		note: "Malenter ist ein unabhängiges, nicht kommerzielles Open-Source-Projekt im Aufbau. Es ist kein Angebot der Gemeinde Malente.",
		status: "Stand: Dezember 2026 · Haushalt, Wahlen und Kalender sind online, weitere Teile sind Ideen",
		imprint: "Impressum",
		responsible: "Verantwortlich",
		privacy: "Datenschutz",
		accessibility: "Barrierefreiheit",
		imprintPage: "Impressum als eigene Seite",
		email: "E-Mail",
		license: "Code: MIT · Texte und Daten: CC BY 4.0",
		budget: "Offener Haushalt: haushalt.malenter.de (Prototyp)",
		elections: "Wahlen: wahlen.malenter.de (Prototyp)",
		calendar: "Kalender: kalender.malenter.de (Prototyp)",
		source: "Quellcode auf GitHub",
	},
};

export type Copy = typeof de;
