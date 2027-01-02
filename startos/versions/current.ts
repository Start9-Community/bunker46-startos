import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const upstreamChangesUrl =
  'https://github.com/bunker46/bunker46/compare/v0.1.0...v0.2.3'

export const current = VersionInfo.of({
  version: '0.2.3:0',
  releaseNotes: {
    en_US: `Updates Bunker46 to v0.2.3. The web interface is now also in German, Dutch, French and Spanish, the dashboard charts can show a custom period, Settings shows the running version, and permissions chosen for a nostrconnect:// link are kept when the link changes. Apps that send their permissions on every connect, such as Nostr Vault, no longer leave new requests for permissions they already have, permissions stored twice by earlier approvals are cleaned up, and when permissions are saved twice in quick succession, the last save wins. A revoked connection in one account no longer blocks the same app in another account that uses the same key, and the login rate limit no longer applies to the rest of the web interface.

Includes the five security fixes from v0.1.1: a connection created without permissions can no longer sign anything, permissions in a nostrconnect:// link are shown before they are granted, "Approve all" only approves the requests on screen, turning on two-factor login ends all other sessions, and wrong two-factor codes are limited per account. Sessions and rate limits now see the address of the client instead of the StartOS proxy.

**After updating:** Existing connections keep their permissions. Review them, especially connections created from a nostrconnect:// link.

**Updating from 0.1.0:10 or older:** Back up Bunker46 first. If you use a LAN-only relay, switch Bunker46 and your clients to a relay with a public address and verify that signing works. Bunker46 no longer uses relays on private addresses, even by hostname.

[Upstream changes](${upstreamChangesUrl})`,
    es_ES: `Actualiza Bunker46 a v0.2.3. La interfaz web ahora también está en alemán, neerlandés, francés y español, los gráficos del panel pueden mostrar un periodo personalizado, Ajustes muestra la versión en uso y los permisos elegidos para un enlace nostrconnect:// se conservan cuando el enlace cambia. Las aplicaciones que envían sus permisos en cada conexión, como Nostr Vault, ya no dejan nuevas solicitudes para permisos que ya tienen, se eliminan los permisos guardados dos veces por aprobaciones anteriores y, si los permisos se guardan dos veces seguidas, prevalece el último guardado. Una conexión revocada en una cuenta ya no bloquea la misma aplicación en otra cuenta que usa la misma clave, y el límite de intentos de inicio de sesión ya no se aplica al resto de la interfaz web.

Incluye las cinco correcciones de seguridad de v0.1.1: una conexión creada sin permisos ya no puede firmar nada, los permisos de un enlace nostrconnect:// se muestran antes de concederse, "Aprobar todo" solo aprueba las solicitudes que aparecen en pantalla, activar el inicio de sesión en dos pasos cierra todas las demás sesiones y los códigos incorrectos se limitan por cuenta. Las sesiones y los límites de intentos ahora ven la dirección del cliente en lugar del proxy de StartOS.

**Después de actualizar:** Las conexiones existentes conservan sus permisos. Revísalos, sobre todo en las conexiones creadas desde un enlace nostrconnect://.

**Si actualizas desde 0.1.0:10 o anterior:** Haz antes una copia de seguridad de Bunker46. Si usas un relé solo accesible desde la red local, configura Bunker46 y tus clientes con un relé de dirección pública y comprueba que puedes firmar. Bunker46 ya no admite relés con direcciones privadas, ni siquiera por nombre de host.

[Cambios de Bunker46](${upstreamChangesUrl})`,
    de_DE: `Aktualisiert Bunker46 auf v0.2.3. Die Weboberfläche gibt es jetzt auch auf Deutsch, Niederländisch, Französisch und Spanisch, die Diagramme im Dashboard können einen eigenen Zeitraum zeigen, die Einstellungen zeigen die laufende Version, und die für einen nostrconnect://-Link gewählten Berechtigungen bleiben erhalten, wenn sich der Link ändert. Apps, die ihre Berechtigungen bei jeder Verbindung senden, etwa Nostr Vault, hinterlassen keine neuen Anfragen mehr für Berechtigungen, die sie schon haben, durch frühere Genehmigungen doppelt gespeicherte Berechtigungen werden bereinigt, und wenn Berechtigungen zweimal kurz hintereinander gespeichert werden, gilt das letzte Speichern. Eine widerrufene Verbindung in einem Konto blockiert nicht mehr dieselbe App in einem anderen Konto mit demselben Schlüssel, und die Begrenzung der Anmeldeversuche gilt nicht mehr für den Rest der Weboberfläche.

Enthält die fünf Sicherheitskorrekturen aus v0.1.1: Eine ohne Berechtigungen erstellte Verbindung kann nichts mehr signieren, Berechtigungen aus einem nostrconnect://-Link werden angezeigt, bevor sie erteilt werden, „Alle genehmigen“ genehmigt nur die angezeigten Anfragen, das Einschalten der Zwei-Faktor-Anmeldung beendet alle anderen Sitzungen, und falsche Zwei-Faktor-Codes werden pro Konto begrenzt. Sitzungen und Anfragelimits sehen jetzt die Adresse des Clients statt des StartOS-Proxys.

**Nach dem Update:** Bestehende Verbindungen behalten ihre Berechtigungen. Prüfen Sie diese, besonders bei Verbindungen aus einem nostrconnect://-Link.

**Update von 0.1.0:10 oder älter:** Sichern Sie Bunker46 zuerst. Wenn Sie ein nur im lokalen Netz erreichbares Relay verwenden, stellen Sie Bunker46 und Ihre Clients auf ein Relay mit öffentlicher Adresse um und prüfen Sie, ob das Signieren funktioniert. Bunker46 unterstützt keine Relays mit privaten Adressen mehr, auch nicht per Hostname.

[Änderungen in Bunker46](${upstreamChangesUrl})`,
    pl_PL: `Aktualizuje Bunker46 do v0.2.3. Interfejs webowy jest teraz dostępny także po niemiecku, niderlandzku, francusku i hiszpańsku, wykresy w panelu mogą pokazywać własny okres, Ustawienia pokazują działającą wersję, a uprawnienia wybrane dla linku nostrconnect:// zostają zachowane, gdy link się zmienia. Aplikacje, które wysyłają swoje uprawnienia przy każdym połączeniu, np. Nostr Vault, nie zostawiają już nowych żądań dla uprawnień, które już mają, uprawnienia zapisane podwójnie przez wcześniejsze zatwierdzenia są usuwane, a gdy uprawnienia zostaną zapisane dwa razy szybko po sobie, obowiązuje ostatni zapis. Odwołane połączenie na jednym koncie nie blokuje już tej samej aplikacji na innym koncie używającym tego samego klucza, a limit prób logowania nie dotyczy już reszty interfejsu webowego.

Zawiera pięć poprawek bezpieczeństwa z v0.1.1: połączenie utworzone bez uprawnień nie może już niczego podpisać, uprawnienia z linku nostrconnect:// są pokazywane przed ich przyznaniem, „Zatwierdź wszystko” zatwierdza tylko żądania widoczne na ekranie, włączenie logowania dwuskładnikowego kończy wszystkie inne sesje, a błędne kody są limitowane dla każdego konta. Sesje i limity żądań widzą teraz adres klienta zamiast proxy StartOS.

**Po aktualizacji:** Istniejące połączenia zachowują swoje uprawnienia. Sprawdź je, zwłaszcza w połączeniach utworzonych z linku nostrconnect://.

**Aktualizacja z 0.1.0:10 lub starszej:** Najpierw utwórz kopię zapasową Bunker46. Jeśli korzystasz z przekaźnika dostępnego tylko w sieci lokalnej, ustaw w Bunker46 i klientach przekaźnik z publicznym adresem i sprawdź, czy podpisywanie działa. Bunker46 nie obsługuje już przekaźników pod adresami prywatnymi, również przez nazwę hosta.

[Zmiany w Bunker46](${upstreamChangesUrl})`,
    fr_FR: `Met à jour Bunker46 vers v0.2.3. L’interface web est désormais aussi disponible en allemand, néerlandais, français et espagnol, les graphiques du tableau de bord peuvent afficher une période personnalisée, les Paramètres affichent la version en cours, et les permissions choisies pour un lien nostrconnect:// sont conservées lorsque le lien change. Les applications qui envoient leurs permissions à chaque connexion, comme Nostr Vault, ne laissent plus de nouvelles demandes pour des permissions qu’elles ont déjà, les permissions enregistrées deux fois par des approbations précédentes sont nettoyées, et lorsque les permissions sont enregistrées deux fois de suite, c’est le dernier enregistrement qui compte. Une connexion révoquée dans un compte ne bloque plus la même application dans un autre compte qui utilise la même clé, et la limite des tentatives de connexion ne s’applique plus au reste de l’interface web.

Inclut les cinq correctifs de sécurité de v0.1.1 : une connexion créée sans permission ne peut plus rien signer, les permissions d’un lien nostrconnect:// sont affichées avant d’être accordées, « Tout approuver » n’approuve que les demandes affichées, l’activation de la connexion à deux facteurs met fin à toutes les autres sessions et les codes erronés sont limités par compte. Les sessions et les limites de requêtes voient désormais l’adresse du client au lieu du proxy StartOS.

**Après la mise à jour :** Les connexions existantes gardent leurs permissions. Vérifiez-les, surtout pour les connexions créées depuis un lien nostrconnect://.

**Mise à jour depuis 0.1.0:10 ou plus ancien :** Sauvegardez d’abord Bunker46. Si vous utilisez un relais accessible uniquement sur le réseau local, configurez Bunker46 et vos clients avec un relais à adresse publique, puis vérifiez que la signature fonctionne. Bunker46 ne peut plus utiliser de relais sur une adresse privée, même par nom d’hôte.

[Modifications de Bunker46](${upstreamChangesUrl})`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
