import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const upstreamChangesUrl =
  'https://github.com/dsbaars/bunker46/compare/36a3386...v0.1.0'

export const current = VersionInfo.of({
  version: '0.1.0:11',
  releaseNotes: {
    en_US: `Updates Bunker46 to v0.1.0. Apps such as ngit can reconnect, unsupported requests get an error instead of timing out, and relays that require sign-in (NIP-42) now work.

**Before updating:** Back up Bunker46. If you use a LAN-only relay, switch Bunker46 and your clients to a relay with a public address and verify that signing works. Bunker46 can no longer use relays on private addresses, even by hostname.

[Upstream changes](${upstreamChangesUrl})`,
    es_ES: `Actualiza Bunker46 a v0.1.0. Aplicaciones como ngit pueden volver a conectarse, las solicitudes no admitidas devuelven un error en vez de quedar sin respuesta y los relés con autenticación (NIP-42) ya funcionan.

**Antes de actualizar:** Haz una copia de seguridad de Bunker46. Si usas un relé solo accesible desde la red local, configura Bunker46 y tus clientes con un relé de dirección pública y comprueba que puedes firmar. Bunker46 ya no admite relés con direcciones privadas, ni siquiera por nombre de host.

[Cambios de Bunker46](${upstreamChangesUrl})`,
    de_DE: `Aktualisiert Bunker46 auf v0.1.0. Apps wie ngit können sich erneut verbinden, nicht unterstützte Anfragen erhalten eine Fehlermeldung statt einer Zeitüberschreitung, und Relays mit Anmeldung (NIP-42) funktionieren jetzt.

**Vor dem Update:** Sichern Sie Bunker46. Wenn Sie ein nur im lokalen Netz erreichbares Relay verwenden, stellen Sie Bunker46 und Ihre Clients auf ein Relay mit öffentlicher Adresse um und prüfen Sie, ob das Signieren funktioniert. Bunker46 unterstützt keine Relays mit privaten Adressen mehr, auch nicht per Hostname.

[Änderungen in Bunker46](${upstreamChangesUrl})`,
    pl_PL: `Aktualizuje Bunker46 do v0.1.0. Aplikacje takie jak ngit mogą ponownie się połączyć, nieobsługiwane żądania zwracają błąd zamiast przekroczenia limitu czasu, a przekaźniki wymagające logowania (NIP-42) już działają.

**Przed aktualizacją:** Utwórz kopię zapasową Bunker46. Jeśli korzystasz z przekaźnika dostępnego tylko w sieci lokalnej, ustaw w Bunker46 i klientach przekaźnik z publicznym adresem i sprawdź, czy podpisywanie działa. Bunker46 nie obsługuje już przekaźników pod adresami prywatnymi, również przez nazwę hosta.

[Zmiany w Bunker46](${upstreamChangesUrl})`,
    fr_FR: `Met à jour Bunker46 vers v0.1.0. Les applications comme ngit peuvent se reconnecter, les requêtes non prises en charge renvoient une erreur au lieu de rester sans réponse, et les relais qui exigent une authentification (NIP-42) fonctionnent désormais.

**Avant la mise à jour :** Sauvegardez Bunker46. Si vous utilisez un relais accessible uniquement sur le réseau local, configurez Bunker46 et vos clients avec un relais à adresse publique, puis vérifiez que la signature fonctionne. Bunker46 ne peut plus utiliser de relais sur une adresse privée, même par nom d’hôte.

[Modifications de Bunker46](${upstreamChangesUrl})`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
