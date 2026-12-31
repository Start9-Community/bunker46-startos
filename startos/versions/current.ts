import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.0:11',
  releaseNotes: {
    en_US:
      'Updates Bunker46 to its first tagged release, v0.1.0. Apps such as ngit now get the expected reply when they reconnect, unsupported requests get an answer instead of silence, and relays that require sign-in (NIP-42) now work. Relays on a private network, or host names that point to one, are now refused. Moves to start-sdk 5.0.1 and Valkey 8.1.13.',
    es_ES:
      'Actualiza Bunker46 a su primera versión etiquetada, v0.1.0. Aplicaciones como ngit reciben ahora la respuesta esperada al reconectarse, las solicitudes no admitidas reciben una respuesta en lugar de silencio y los relés que exigen inicio de sesión (NIP-42) ya funcionan. Los relés en una red privada, o los nombres de host que apuntan a una, se rechazan ahora. Pasa a start-sdk 5.0.1 y Valkey 8.1.13.',
    de_DE:
      'Aktualisiert Bunker46 auf die erste getaggte Version, v0.1.0. Apps wie ngit erhalten beim erneuten Verbinden jetzt die erwartete Antwort, nicht unterstützte Anfragen bekommen eine Antwort statt keiner, und Relays mit Anmeldung (NIP-42) funktionieren jetzt. Relays in einem privaten Netz oder Hostnamen, die auf eines zeigen, werden jetzt abgelehnt. Wechselt auf start-sdk 5.0.1 und Valkey 8.1.13.',
    pl_PL:
      'Aktualizuje Bunker46 do pierwszego oznaczonego wydania, v0.1.0. Aplikacje takie jak ngit otrzymują teraz oczekiwaną odpowiedź przy ponownym łączeniu, nieobsługiwane żądania dostają odpowiedź zamiast ciszy, a przekaźniki wymagające logowania (NIP-42) teraz działają. Przekaźniki w sieci prywatnej lub nazwy hostów wskazujące na nią są teraz odrzucane. Przechodzi na start-sdk 5.0.1 i Valkey 8.1.13.',
    fr_FR:
      "Met à jour Bunker46 vers sa première version étiquetée, v0.1.0. Les applications comme ngit reçoivent désormais la réponse attendue lors d'une reconnexion, les requêtes non prises en charge reçoivent une réponse au lieu d'un silence, et les relais qui exigent une connexion (NIP-42) fonctionnent désormais. Les relais sur un réseau privé, ou les noms d'hôte qui pointent vers un tel réseau, sont désormais refusés. Passe à start-sdk 5.0.1 et Valkey 8.1.13.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
