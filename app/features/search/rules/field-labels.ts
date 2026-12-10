const CHANNEL_LABEL = new Map<string, string>([
  ['sms', 'SMS'],
  ['whatsapp', 'WhatsApp'],
  ['email', 'Correo'],
  ['social_media', 'Redes sociales'],
  ['search_ads', 'Anuncios en buscadores'],
  ['web', 'Página web'],
]);

const DATA_TARGETED_LABEL = new Map<string, string>([
  ['credentials', 'usuario y clave'],
  ['card', 'datos de tarjeta'],
  ['otp', 'códigos de verificación'],
  ['personal_id', 'documento de identidad'],
  ['bank_data', 'datos bancarios'],
  ['bank_transfer', 'una transferencia'],
  ['app_install', 'instalar una aplicación'],
]);

const NOT_REPORTED = 'No informado por la fuente';

export function channelLabel(channel: string): string {
  return CHANNEL_LABEL.get(channel) ?? NOT_REPORTED;
}

export function dataTargetedLabel(dataTargeted: readonly string[] | null): string {
  if (dataTargeted === null || dataTargeted.length === 0) return NOT_REPORTED;
  return dataTargeted.map((value) => DATA_TARGETED_LABEL.get(value) ?? value).join(', ');
}
