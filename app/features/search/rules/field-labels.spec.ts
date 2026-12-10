import { describe, expect, it } from 'vitest';
import { channelLabel, dataTargetedLabel } from './field-labels';

describe('channelLabel', () => {
  it('shows the channel in plain Spanish', () => {
    expect(channelLabel('whatsapp')).toBe('WhatsApp');
    expect(channelLabel('web')).toBe('Página web');
  });

  it('never shows the raw "unknown" value', () => {
    expect(channelLabel('unknown')).toBe('No informado por la fuente');
  });
});

describe('dataTargetedLabel', () => {
  it('lists what the site asks for in plain Spanish', () => {
    expect(dataTargetedLabel(['credentials', 'otp'])).toBe('usuario y clave, códigos de verificación');
  });

  it('says the source did not report it when missing', () => {
    expect(dataTargetedLabel(null)).toBe('No informado por la fuente');
  });
});
