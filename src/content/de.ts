import type { Content } from "./types.ts";
import { METRICS } from "./site.ts";

const n = new Intl.NumberFormat("de-DE");
const alerts = `${n.format(METRICS.alerts)}+`;
const endpoints = `${n.format(METRICS.endpoints)}+`;
const satisfaction = `${METRICS.satisfaction}\u00a0%`;

export const de: Content = {
  locale: "de",
  meta: {
    title: "Dhruvesh Bawane | Cybersicherheit",
    description: "Cybersecurity-Fachkraft mit Schwerpunkt auf Security Operations, SIEM und Detection Engineering. Berufserfahrung, die Projekte VANTAGE und Overwatch, Studium und Zertifizierungen.",
  },
  nav: [
    { id: "about", label: "Über mich" },
    { id: "experience", label: "Erfahrung" },
    { id: "skills", label: "Kompetenzen" },
    { id: "projects", label: "Projekte" },
    { id: "education", label: "Studium" },
    { id: "certifications", label: "Zertifikate" },
    { id: "contact", label: "Kontakt" },
  ],
  ui: {
    skip: "Zum Inhalt springen", mainNav: "Hauptnavigation", menu: "Menü", close: "Menü schließen", email: "E-Mail", theme: "Farben", chooseTheme: "Farbschema auswählen",
    language: "Sprache", cv: "Lebenslauf", cvLong: "Lebenslauf herunterladen (PDF)", top: "Nach oben", home: "Dhruvesh Bawane, zum Seitenanfang", newTab: "öffnet in neuem Tab",
    connect: "Kontakt aufnehmen", closeConnect: "Kontaktlinks schließen", copyEmail: "E-Mail-Adresse kopieren", copied: "Adresse kopiert", pause: "Laufband anhalten", play: "Laufband fortsetzen", views: "Ansicht auswählen",
  },
  hero: {
    tagline: "Cybersecurity-Fachkraft mit Schwerpunkt auf defensiver Sicherheit, Bedrohungserkennung und Security Operations.",
    projects: "Projekte ansehen",
    experience: "Zur Berufserfahrung",
    alerts: "Sicherheitsmeldungen untersucht und bearbeitet",
    endpoints: "Endgeräte durch Anwendungskontrolle geschützt",
    field: `Eine visuelle Darstellung von über ${n.format(METRICS.alerts)} untersuchten und bearbeiteten Sicherheitsmeldungen.`,
  },
  about: {
    title: { text: "Über mich", fit: 4.05 },
    lead: "Ich untersuche **Sicherheitsmeldungen**, optimiere die **Erkennungsregeln** dahinter und helfe, **Tausende Endgeräte** durch Anwendungskontrolle zu schützen.",
    body: "Meine Arbeit verbindet Betrieb und Engineering. Ich binde Protokollquellen an, halte Sensoren funktionsfähig, teste Erkennungsregeln und verfolge Meldungen bis zu ihrer Ursache zurück. In eigenen Laboren baue und dokumentiere ich denselben Prozess von Grund auf.",
    focusTitle: "Meine Arbeitsgebiete",
    focus: [
      { name: "Security Operations", proof: "Untersuchung von Meldungen, Erstbewertung, Behebung und Eskalation" },
      { name: "SIEM-Betrieb", proof: "Überwachung und Protokollanalyse, von der Protokollanbindung bis zum Agentenstatus" },
      { name: "Detection Engineering", proof: "Regeln erstellt, optimiert und getestet, im Beruf und im eigenen Labor VANTAGE" },
      { name: "Endgerätesicherheit und Anwendungskontrolle", proof: "Schutz und Untersuchung von Endgeräten, Freigabe- und Sperrlisten" },
      { name: "Schwachstellenmanagement", proof: "Prüfung, Priorisierung und Nachverfolgung der Behebung" },
      { name: "Identitäts- und Zugriffsverwaltung", proof: "Kontoberechtigungen, MFA, privilegierte Zugriffe und Gastzugriffe" },
      { name: "Sicherheitsbewertungen und Governance", proof: "Anwendungen, Netzwerke, Firewalls und Konten" },
    ],
  },
  experience: {
    title: { text: "Berufserfahrung", fit: 6.92 },
    employer: { name: "T.D. Williamson India Pvt. Ltd.", place: "Vadodara, Indien", period: "September 2024 – heute" },
    roles: [
      {
        title: ["IT-Sicherheitsanalyst\u00a0I"],
        period: "Juni 2026 – heute",
        figures: [{ value: alerts, label: "Meldungen bearbeitet" }, { value: endpoints, label: "Endgeräte geschützt" }],
        points: [
          `Untersuchte und bearbeitete **mehr als ${n.format(METRICS.alerts)} Sicherheitsmeldungen** durch Ereignisuntersuchung, Protokollanalyse und Erstbewertung von Vorfällen.`,
          "Untersuchte verdächtige Aktivitäten und bereinigte betroffene Endgeräte mit **Plattformen für SIEM und Endpoint Detection and Response (EDR)**.",
          "Arbeitete an **SIEM-Protokollanbindung, Agenten-Onboarding und Agentenverwaltung**, einschließlich Statusprüfungen von Sicherheitssensoren.",
          "Erstellte, optimierte und testete **Erkennungsregeln**, um die Qualität der Meldungen zu verbessern und Fehlalarme zu reduzieren.",
          "Verwaltete **Freigabe- und Sperrlisten für Anwendungen** als Teil des **Endgeräteschutzes**.",
          "Betreute die **Bewertung und Behebung von Schwachstellen**, von der Prüfung und Priorisierung der Befunde bis zur Koordination und Nachverfolgung der Behebung.",
          "Unterstützte die Verwaltung von Identitäten und Berechtigungen durch **Prüfungen von MFA, privilegierten Zugriffen und Gastkonten**.",
          "Führte **Sicherheitsbewertungen und Audits** von Unternehmensanwendungen, Endgeräten, Netzwerken, Firewalls und Administratorkonten anhand anerkannter Sicherheitsstandards durch.",
        ],
      },
      {
        title: ["IT-Service-Desk-", "Analyst\u00a0I"],
        period: "Juli 2025 – Mai 2026",
        context: "Helpdesk-Aufgaben, daneben praktische Sicherheitsarbeit und Einarbeitung mit dem Cybersecurity-Team.",
        points: [
          "Bearbeitete **Sicherheitsmeldungen, gemeldete Phishing-Fälle und verdächtige Aktivitäten** und leitete mögliche Bedrohungen weiter.",
          "Übernahm die **Untersuchung und Bereinigung von Endgeräten** und unterstützte **Anwendungskontrolle und Schwachstellenmanagement**.",
          "Führte Sicherheitsprüfungen von Benutzeraktivitäten, Gerätekonformität und Systemprotokollen durch.",
          "Verwaltete **Benutzerkonten**, Berechtigungen und Zugriffsrichtlinien nach dem Prinzip der geringsten Rechte.",
          "Unterstützte gemeinsam mit den Security- und Infrastrukturteams eine **Betriebssystem-Migration** und die Geräteverwaltung.",
        ],
      },
      {
        title: ["IT-Service-Desk-", "Trainee"],
        period: "September 2024 – Juli 2025",
        context: "Praktikum",
        figures: [{ value: `${satisfaction}+`, label: "interne Benutzerzufriedenheit" }],
        points: [
          "Überwachte IT-Systeme und **Sicherheitsprotokolle** und meldete ungewöhnliche Aktivitäten zur Prüfung.",
          "Dokumentierte technische Probleme, Sicherheitsvorfälle und deren Lösungen und pflegte die Wissensdatenbank sowie Security-Awareness-Materialien.",
          "Sammelte praktische Erfahrung mit **Endgerätesicherheit, Verzeichnisverwaltung, VPNs** und der Behebung von Netzwerkfehlern.",
          "Wandte **ITIL-Praktiken** zur Erfassung, Nachverfolgung und Lösung von IT-Vorfällen an.",
          `Erreichte eine **interne Benutzerzufriedenheit von mehr als ${satisfaction}**.`,
        ],
        award: { before: "Erhielt den ", name: "TDW Act-As-One Award", after: " für die Lösung eines kritischen Vorfalls im Außeneinsatz außerhalb der regulären Arbeitszeit." },
      },
    ],
  },
  skills: {
    title: { text: "Fachkompetenzen", fit: 7.1 },
    note: "Meine praktischen Kompetenzen. Die Tools stehen gesondert darunter.",
    groups: [
      { name: "Security Operations und Incident Response", items: ["Untersuchung von Sicherheitsmeldungen und Erstbewertung von Vorfällen", "Vorfallsbearbeitung, Untersuchung und Bereinigung von Endgeräten", "Analyse verdächtiger Aktivitäten und Eskalation von Sicherheitsereignissen"] },
      { name: "SIEM-Überwachung und Detection Engineering", items: ["SIEM-Überwachung, Protokollanalyse und Validierung der Telemetrie", "Optimierung von Erkennungsregeln und Reduzierung von Fehlalarmen", "Anbindung von Protokollquellen und Agentenverwaltung"] },
      { name: "Endgerätesicherheit und Anwendungskontrolle", items: ["Erkennung, Untersuchung und Reaktion auf Endgeräten", "Freigabe- und Sperrlisten für Anwendungen", "Bereitstellung und Zustandsüberwachung von Endgeräte-Agenten"] },
      { name: "Schwachstellenmanagement", items: ["Schwachstellenbewertung und Analyse von Befunden", "Risikobasierte Priorisierung und Nachverfolgung der Behebung", "Schwachstellenberichte und Exposure Management"] },
      { name: "Identitäts- und Zugriffsverwaltung", items: ["Verzeichnisberechtigungen und Richtlinienverwaltung", "Prüfung von MFA und privilegierten Zugriffen", "Identitätslebenszyklus und Zugriffs-Governance"] },
      { name: "Netzwerksicherheit", items: ["VPN und Behebung von Netzwerkfehlern", "Firewall-Konfiguration und Sicherheitsprüfung", "Überwachung der Netzwerksicherheit und Analyse des Datenverkehrs"] },
      { name: "Sicherheitsbewertungen und Governance", items: ["Sicherheitsbewertung von Unternehmensanwendungen und Endgeräten", "Audits von Zugriffen, Konfigurationen und Sicherheitskontrollen", "Audits von Netzwerken, Firewalls und Administratorkonten"] },
    ],
  },
  tools: {
    title: { text: "Tools & Plattformen", fit: 8.41 },
    note: "Technologien, die ich aus praktischer Arbeit, eigenen Labs und meinem Studium kenne.",
    groups: [
      { name: "Endgerätesicherheit & SIEM", tools: ["Elastic Security", "Microsoft Defender XDR", "SentinelOne"] },
      { name: "Anwendungskontrolle & Endgeräteverwaltung", tools: ["Airlock Digital", "Microsoft Intune", "Microsoft Configuration Manager (SCCM)"] },
      { name: "Schwachstellenmanagement", tools: ["Tenable Nessus"] },
      { name: "Netzwerksicherheit", tools: ["Cisco Meraki", "Palo Alto Panorama", "Netskope", "Cisco ASA"] },
      { name: "Identitäts- & Zugriffsverwaltung", tools: ["Microsoft Active Directory", "Gruppenrichtlinien"] },
      { name: "Cloud-Plattformen", tools: ["Microsoft Azure"] },
      { name: "Datensicherheit & Governance", tools: ["Varonis"] },
      { name: "Cyber Threat Intelligence", tools: ["Recorded Future"] },
      { name: "E-Mail-Sicherheit", tools: ["Abnormal Security"] },
      { name: "IT-Service-Management", tools: ["ServiceNow"] },
      { name: "Virtualisierung & Laborinfrastruktur", tools: ["VMware Workstation"] },
    ],
  },
  projects: {
    title: { text: "Projekte", fit: 3.62 },
    note: "Zwei eigenständige Laborprojekte. Beide sind öffentlich, dokumentiert und frei einsehbar.",
    linkTitles: { dashboard: "Live-Dashboard", report: "Projektbericht", source: "Quellcode" },
    items: [
      {
        key: "vantage", name: "VANTAGE", fit: 3.2,
        kind: "Sicherheitsüberwachung & Detection Engineering",
        summary: [
          "Ein eigenständiges Labor für SIEM, Detection Engineering und Security Operations auf Basis des Elastic Stack. Es sammelt Ereignisse aus Windows, Linux und dem Netzwerk und löst mit **36 Erkennungsregeln** Alarme aus.",
          "Eine Regel gilt erst dann als wirksam, wenn **ein echtes Ereignis auf einem Laborrechner ihren Alarm ausgelöst hat**. Alle 36 Regeln haben diesen Test bestanden.",
        ],
        meta: [
          { label: "Im Labor aktiv", value: "Elastic Security, Sysmon, Suricata, Windows-Ereignisprotokolle, PowerShell-Skriptblockprotokollierung" },
          { label: "Offline getestet", value: "7 Sigma-Regeln an gespeicherten Ereignissen, 4 YARA-Regeln an harmlosen Beispieldateien" },
          { label: "Schwerpunkte", value: "Detection Engineering, Threat Hunting, Untersuchungsabläufe, MITRE ATT&CK" },
        ],
        figures: [{ value: "36", label: "Erkennungsregeln, jede durchgängig getestet" }, { value: "24", label: "live ausgeführte Testszenarien" }, { value: "6", label: "dokumentierte Untersuchungen" }],
        flowTitle: "Wie aus einem Ereignis ein Alarm wird",
        flow: [
          { name: "Erfassen", detail: "Elastic Agent, Sysmon und Suricata" },
          { name: "Anonymisieren", detail: "Private Namen und Adressen werden ersetzt" },
          { name: "Speichern", detail: "Elasticsearch" },
          { name: "Erkennen", detail: "36 Regeln, alle fünf Minuten geprüft" },
          { name: "Untersuchen", detail: "Alarm bis zum Ereignis zurückverfolgt" },
        ],
        views: [
          { label: "Übersicht", alt: "Übersicht des VANTAGE-Dashboards mit 522 Alarmen, davon 125 mit hohem Schweregrad, und 36 von 36 validierten Regeln" },
          { label: "Alarmnachweis", alt: "Kibana-Alarm: Ein Webserver-Prozess hat eine Shell gestartet, zugeordnet zur MITRE-ATT&CK-Technik T1505.003, Web Shell" },
        ],
        links: { dashboard: "522 aufgezeichnete Laboralarme ansehen", report: "Architektur, Erkennungsregeln, Tests und Ergebnisse (PDF)", source: "Regeln, Tests und Dokumentation" },
      },
      {
        key: "overwatch", name: "OVERWATCH", fit: 4.4,
        kind: "Automatisierte Schwachstellenanalyse & Risikopriorisierung",
        summary: [
          "Ein eigenständiges Projekt zum Schwachstellenmanagement. Die Python-Pipeline sammelt Befunde aus Tenable Nessus, **ordnet jeden Befund einem System zu** und stuft ihn nach Schweregrad und Kritikalität des Systems ein.",
          "Ein Rohscan listet Hunderte Befunde auf. Overwatch zeigt, **welches System betroffen ist und was zuerst geprüft werden sollte**.",
        ],
        meta: [
          { label: "Technologie", value: "Python und Tenable Nessus" },
          { label: "Schwerpunkte", value: "Schwachstellenerfassung, Asset-Zuordnung, Risikopriorisierung, Asset-Kritikalität, interaktive Berichte" },
        ],
        figures: [{ value: "361", label: "Befunde im Labordatensatz" }, { value: "3", label: "Systeme mit eigener Kritikalität" }, { value: "32", label: "automatisierte Tests" }],
        flowTitle: "Wie aus einem Befund eine Priorität wird",
        flow: [
          { name: "Erfassen", detail: "Nessus REST API, Host für Host" },
          { name: "Zuordnen", detail: "Jeder Befund behält sein System" },
          { name: "Bewerten", detail: "Schweregrad × Kritikalität" },
          { name: "Bereinigen", detail: "Private Werte werden entfernt" },
          { name: "Berichten", detail: "CSV und interaktives Dashboard" },
        ],
        views: [
          { label: "Dashboard", alt: "Overwatch-Dashboard mit 361 Befunden auf drei Laborsystemen und einer Liste der wichtigsten Befunde" },
          { label: "Befunddetails", alt: "Befunddetails zur Apache-Tomcat-AJP-Schwachstelle Ghostcat: CVSS 9.8, Priorität 12 von 12, im CISA-Katalog bekannter ausgenutzter Schwachstellen geführt" },
        ],
        links: { dashboard: "361 Befunde durchsuchen und filtern", report: "Methode, Ergebnisse und Grenzen (PDF)", source: "Pipeline, Tests und öffentlicher Datensatz" },
      },
    ],
  },
  education: {
    title: { text: "Studium", fit: 3.35 },
    degree: "Bachelor of Technology in",
    subject: ["Computer Science", "and Engineering"],
    university: "Parul University",
    place: "Vadodara, Gujarat, Indien",
    facts: [
      { label: "CGPA (Notendurchschnitt)", value: "7,13 / 10" },
      { label: "Abschlussprädikat", value: "First Class" },
      { label: "Zeitraum", value: "September 2021 – Dezember 2025" },
    ],
    rankTitle: "Akademische Platzierungen",
    ranks: [
      { place: 195, total: 4793, label: "Rang im Studiengang", sentence: "195 von 4.793" },
      { place: 161, total: 1632, label: "Rang in der Fachrichtung", sentence: "161 von 1.632" },
    ],
    rankNote: "B.Tech in Computer Science and Engineering, laut Rangbescheinigung der Universität.",
    courseworkTitle: "Relevante Lehrveranstaltungen",
    coursework: [
      { name: "Cybersicherheit", items: ["Informations- und Netzwerksicherheit", "Grundlagen der Kryptografie", "Cybersicherheit", "Digitale Forensik"] },
      { name: "Informatik", items: ["Computernetzwerke", "Betriebssysteme", "Datenstrukturen und Algorithmen", "Datenbankmanagementsysteme"] },
      { name: "Mathematik", items: ["Analysis", "Lineare Algebra", "Differentialgleichungen", "Wahrscheinlichkeit und Statistik", "Numerische und quantitative Methoden"] },
      { name: "Künstliche Intelligenz", items: ["Maschinelles Lernen", "Statistisches Lernen und Datenanalyse"] },
    ],
  },
  certifications: {
    title: { text: "Zertifizierungen", fit: 6.46 },
    note: "Berufliche Zertifizierungen und Schulungen",
    issuer: "Aussteller", earned: "Erworben", validUntil: "Gültig bis",
    items: [
      { earned: "2. Januar 2026", valid: "2. Januar 2029", action: "Zertifikat überprüfen" },
      { earned: "1. Dezember 2025", action: "Zertifikat überprüfen" },
      { earned: "19. September 2025", action: "Zertifikat ansehen" },
      { earned: "3. September 2025", action: "Zertifikat ansehen" },
      { earned: "13. Januar 2026", valid: "13. Januar 2029", action: "Zertifikat ansehen" },
      { earned: "Juni 2024", action: "Zertifikat ansehen" },
    ],
  },
  contact: {
    lineOne: { text: "Reden wir über", fit: 6.05 },
    lineTwo: { text: "Sicherheit.", fit: 4.34 },
    text: "Offen für Gespräche über Cybersicherheit, Sicherheitsforschung, neue Bedrohungen und technische Ideen.",
    links: { email: "Schreiben Sie mir direkt", linkedin: "Beruflich vernetzen", github: "Code und Projekte", cv: "PDF" },
  },
  footer: { nav: "Bereiche", elsewhere: "Profile", rights: "Alle Rechte vorbehalten." },
};
