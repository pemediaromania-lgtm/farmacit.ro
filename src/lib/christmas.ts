/**
 * Tema de Crăciun din header (cerută de Paul pe 2026-12-01, pe farmatic, libratic, intimatic, jucatic): header roșu cu
 * text alb, logo pe insignă albă, dungă de baston și ninsoare. Pornește și se oprește singură, după calendar.
 */
const STARTS_AT = Date.parse("2026-12-01T00:00:00+02:00");
const ENDS_AT = Date.parse("2027-01-08T00:00:00+02:00");

export function christmasThemeActive(now = Date.now()): boolean {
  return now >= STARTS_AT && now < ENDS_AT;
}
