import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const upstreamChangesUrl =
  'https://github.com/bunker46/bunker46/compare/v0.1.0...v0.3.0'

export const current = VersionInfo.of({
  version: '0.3.0:0',
  releaseNotes: {
    en_US: `Updates Bunker46 to v0.3.0. Two-factor login gets recovery codes, the web interface renews its session by itself, also after sleep, and changes to two-factor login and passkeys ask for the current password. Requests from apps that are more than 10 minutes old or ahead are ignored, so the clocks of your apps must be right. Passkeys now work on StartOS: they are tied to the address chosen in the new Set Primary URL action, by default a public HTTPS domain, else the .local address.

Also included since v0.1.0: the web interface is now also in German, Dutch, French and Spanish, the dashboard charts can show a custom period, Settings shows the running version, and permissions chosen for a nostrconnect:// link are kept when the link changes. Apps that send their permissions on every connect, such as Nostr Vault, no longer leave new requests for permissions they already have, permissions stored twice by earlier approvals are cleaned up, and when permissions are saved twice in quick succession, the last save wins. A revoked connection in one account no longer blocks the same app in another account that uses the same key, and the login rate limit no longer applies to the rest of the web interface.

Includes the five security fixes from v0.1.1: a connection created without permissions can no longer sign anything, permissions in a nostrconnect:// link are shown before they are granted, "Approve all" only approves the requests on screen, turning on two-factor login ends all other sessions, and wrong two-factor codes are limited per account. Sessions and rate limits now see the address of the client instead of the StartOS proxy.

**After updating:** If you use two-factor login, create recovery codes in Settings → Security. Existing connections keep their permissions. Review them, especially connections created from a nostrconnect:// link.

**Updating from 0.1.0:10 or older:** Back up Bunker46 first. If you use a LAN-only relay, switch Bunker46 and your clients to a relay with a public address and verify that signing works. Bunker46 no longer uses relays on private addresses, even by hostname.

[Upstream changes](${upstreamChangesUrl})`,
    es_ES: `Actualiza Bunker46 a v0.3.0. El inicio de sesión en dos pasos tiene códigos de recuperación, la interfaz web renueva la sesión por sí sola, también después de la suspensión, y los cambios en el inicio de sesión en dos pasos y en las llaves de acceso piden la contraseña actual. Se ignoran las solicitudes de aplicaciones con más de 10 minutos de antigüedad o de adelanto, así que los relojes de tus aplicaciones deben estar en hora. Las llaves de acceso ahora funcionan en StartOS: quedan vinculadas a la dirección elegida en la nueva acción Establecer URL principal, por defecto un dominio público HTTPS o, si no hay, la dirección .local.

Incluido también desde v0.1.0: la interfaz web ahora también está en alemán, neerlandés, francés y español, los gráficos del panel pueden mostrar un periodo personalizado, Ajustes muestra la versión en uso y los permisos elegidos para un enlace nostrconnect:// se conservan cuando el enlace cambia. Las aplicaciones que envían sus permisos en cada conexión, como Nostr Vault, ya no dejan nuevas solicitudes para permisos que ya tienen, se eliminan los permisos guardados dos veces por aprobaciones anteriores y, si los permisos se guardan dos veces seguidas, prevalece el último guardado. Una conexión revocada en una cuenta ya no bloquea la misma aplicación en otra cuenta que usa la misma clave, y el límite de intentos de inicio de sesión ya no se aplica al resto de la interfaz web.

Incluye las cinco correcciones de seguridad de v0.1.1: una conexión creada sin permisos ya no puede firmar nada, los permisos de un enlace nostrconnect:// se muestran antes de concederse, "Aprobar todo" solo aprueba las solicitudes que aparecen en pantalla, activar el inicio de sesión en dos pasos cierra todas las demás sesiones y los códigos incorrectos se limitan por cuenta. Las sesiones y los límites de intentos ahora ven la dirección del cliente en lugar del proxy de StartOS.

**Después de actualizar:** Si usas el inicio de sesión en dos pasos, crea códigos de recuperación en Ajustes → Seguridad. Las conexiones existentes conservan sus permisos. Revísalos, sobre todo en las conexiones creadas desde un enlace nostrconnect://.

**Si actualizas desde 0.1.0:10 o anterior:** Haz antes una copia de seguridad de Bunker46. Si usas un relé solo accesible desde la red local, configura Bunker46 y tus clientes con un relé de dirección pública y comprueba que puedes firmar. Bunker46 ya no admite relés con direcciones privadas, ni siquiera por nombre de host.

[Cambios de Bunker46](${upstreamChangesUrl})`,
    de_DE: `Aktualisiert Bunker46 auf v0.3.0. Die Zwei-Faktor-Anmeldung bekommt Wiederherstellungscodes, die Weboberfläche erneuert ihre Sitzung selbst, auch nach dem Ruhezustand, und Änderungen an der Zwei-Faktor-Anmeldung und an Passkeys fragen nach dem aktuellen Passwort. Anfragen von Apps, die mehr als 10 Minuten alt oder voraus sind, werden ignoriert, die Uhren Ihrer Apps müssen also stimmen. Passkeys funktionieren jetzt unter StartOS: Sie sind an die Adresse gebunden, die in der neuen Aktion „Primäre URL festlegen“ gewählt ist, standardmäßig eine öffentliche HTTPS-Domain, sonst die .local-Adresse.

Außerdem seit v0.1.0 enthalten: Die Weboberfläche gibt es jetzt auch auf Deutsch, Niederländisch, Französisch und Spanisch, die Diagramme im Dashboard können einen eigenen Zeitraum zeigen, die Einstellungen zeigen die laufende Version, und die für einen nostrconnect://-Link gewählten Berechtigungen bleiben erhalten, wenn sich der Link ändert. Apps, die ihre Berechtigungen bei jeder Verbindung senden, etwa Nostr Vault, hinterlassen keine neuen Anfragen mehr für Berechtigungen, die sie schon haben, durch frühere Genehmigungen doppelt gespeicherte Berechtigungen werden bereinigt, und wenn Berechtigungen zweimal kurz hintereinander gespeichert werden, gilt das letzte Speichern. Eine widerrufene Verbindung in einem Konto blockiert nicht mehr dieselbe App in einem anderen Konto mit demselben Schlüssel, und die Begrenzung der Anmeldeversuche gilt nicht mehr für den Rest der Weboberfläche.

Enthält die fünf Sicherheitskorrekturen aus v0.1.1: Eine ohne Berechtigungen erstellte Verbindung kann nichts mehr signieren, Berechtigungen aus einem nostrconnect://-Link werden angezeigt, bevor sie erteilt werden, „Alle genehmigen“ genehmigt nur die angezeigten Anfragen, das Einschalten der Zwei-Faktor-Anmeldung beendet alle anderen Sitzungen, und falsche Zwei-Faktor-Codes werden pro Konto begrenzt. Sitzungen und Anfragelimits sehen jetzt die Adresse des Clients statt des StartOS-Proxys.

**Nach dem Update:** Wenn Sie die Zwei-Faktor-Anmeldung nutzen, erstellen Sie Wiederherstellungscodes unter Einstellungen → Sicherheit. Bestehende Verbindungen behalten ihre Berechtigungen. Prüfen Sie diese, besonders bei Verbindungen aus einem nostrconnect://-Link.

**Update von 0.1.0:10 oder älter:** Sichern Sie Bunker46 zuerst. Wenn Sie ein nur im lokalen Netz erreichbares Relay verwenden, stellen Sie Bunker46 und Ihre Clients auf ein Relay mit öffentlicher Adresse um und prüfen Sie, ob das Signieren funktioniert. Bunker46 unterstützt keine Relays mit privaten Adressen mehr, auch nicht per Hostname.

[Änderungen in Bunker46](${upstreamChangesUrl})`,
    pl_PL: `Aktualizuje Bunker46 do v0.3.0. Logowanie dwuskładnikowe ma kody odzyskiwania, interfejs webowy sam odnawia sesję, także po uśpieniu, a zmiany logowania dwuskładnikowego i kluczy dostępu wymagają podania aktualnego hasła. Żądania aplikacji starsze lub wyprzedzające o ponad 10 minut są ignorowane, więc zegary aplikacji muszą być ustawione poprawnie. Klucze dostępu działają teraz w StartOS: są powiązane z adresem wybranym w nowej akcji „Ustaw główny adres URL”, domyślnie publiczną domeną HTTPS, a w jej braku adresem .local.

Zawiera też zmiany od v0.1.0: interfejs webowy jest teraz dostępny także po niemiecku, niderlandzku, francusku i hiszpańsku, wykresy w panelu mogą pokazywać własny okres, Ustawienia pokazują działającą wersję, a uprawnienia wybrane dla linku nostrconnect:// zostają zachowane, gdy link się zmienia. Aplikacje, które wysyłają swoje uprawnienia przy każdym połączeniu, np. Nostr Vault, nie zostawiają już nowych żądań dla uprawnień, które już mają, uprawnienia zapisane podwójnie przez wcześniejsze zatwierdzenia są usuwane, a gdy uprawnienia zostaną zapisane dwa razy szybko po sobie, obowiązuje ostatni zapis. Odwołane połączenie na jednym koncie nie blokuje już tej samej aplikacji na innym koncie używającym tego samego klucza, a limit prób logowania nie dotyczy już reszty interfejsu webowego.

Zawiera pięć poprawek bezpieczeństwa z v0.1.1: połączenie utworzone bez uprawnień nie może już niczego podpisać, uprawnienia z linku nostrconnect:// są pokazywane przed ich przyznaniem, „Zatwierdź wszystko” zatwierdza tylko żądania widoczne na ekranie, włączenie logowania dwuskładnikowego kończy wszystkie inne sesje, a błędne kody są limitowane dla każdego konta. Sesje i limity żądań widzą teraz adres klienta zamiast proxy StartOS.

**Po aktualizacji:** Jeśli używasz logowania dwuskładnikowego, utwórz kody odzyskiwania w Settings → Security. Istniejące połączenia zachowują swoje uprawnienia. Sprawdź je, zwłaszcza w połączeniach utworzonych z linku nostrconnect://.

**Aktualizacja z 0.1.0:10 lub starszej:** Najpierw utwórz kopię zapasową Bunker46. Jeśli korzystasz z przekaźnika dostępnego tylko w sieci lokalnej, ustaw w Bunker46 i klientach przekaźnik z publicznym adresem i sprawdź, czy podpisywanie działa. Bunker46 nie obsługuje już przekaźników pod adresami prywatnymi, również przez nazwę hosta.

[Zmiany w Bunker46](${upstreamChangesUrl})`,
    fr_FR: `Met à jour Bunker46 vers v0.3.0. La connexion à deux facteurs reçoit des codes de récupération, l’interface web renouvelle sa session d’elle-même, aussi après une mise en veille, et les modifications de la connexion à deux facteurs et des clés d’accès demandent le mot de passe actuel. Les requêtes d’applications datées de plus de 10 minutes dans le passé ou le futur sont ignorées : les horloges de vos applications doivent être à l’heure. Les clés d’accès fonctionnent désormais sur StartOS : elles sont liées à l’adresse choisie dans la nouvelle action « Définir l’URL principale », par défaut un domaine public HTTPS, sinon l’adresse .local.

Inclut aussi depuis v0.1.0 : l’interface web est désormais aussi disponible en allemand, néerlandais, français et espagnol, les graphiques du tableau de bord peuvent afficher une période personnalisée, les Paramètres affichent la version en cours, et les permissions choisies pour un lien nostrconnect:// sont conservées lorsque le lien change. Les applications qui envoient leurs permissions à chaque connexion, comme Nostr Vault, ne laissent plus de nouvelles demandes pour des permissions qu’elles ont déjà, les permissions enregistrées deux fois par des approbations précédentes sont nettoyées, et lorsque les permissions sont enregistrées deux fois de suite, c’est le dernier enregistrement qui compte. Une connexion révoquée dans un compte ne bloque plus la même application dans un autre compte qui utilise la même clé, et la limite des tentatives de connexion ne s’applique plus au reste de l’interface web.

Inclut les cinq correctifs de sécurité de v0.1.1 : une connexion créée sans permission ne peut plus rien signer, les permissions d’un lien nostrconnect:// sont affichées avant d’être accordées, « Tout approuver » n’approuve que les demandes affichées, l’activation de la connexion à deux facteurs met fin à toutes les autres sessions et les codes erronés sont limités par compte. Les sessions et les limites de requêtes voient désormais l’adresse du client au lieu du proxy StartOS.

**Après la mise à jour :** Si vous utilisez la connexion à deux facteurs, créez des codes de récupération dans Paramètres → Sécurité. Les connexions existantes gardent leurs permissions. Vérifiez-les, surtout pour les connexions créées depuis un lien nostrconnect://.

**Mise à jour depuis 0.1.0:10 ou plus ancien :** Sauvegardez d’abord Bunker46. Si vous utilisez un relais accessible uniquement sur le réseau local, configurez Bunker46 et vos clients avec un relais à adresse publique, puis vérifiez que la signature fonctionne. Bunker46 ne peut plus utiliser de relais sur une adresse privée, même par nom d’hôte.

[Modifications de Bunker46](${upstreamChangesUrl})`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
