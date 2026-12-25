import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

import { templates } from '@/data/templates';

export const alt = 'Unkey Templates: fork a real app, run it on Unkey';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), 'public/logo-light.svg'), 'base64');

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        background: '#040406',
        color: '#ffffff',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', fontSize: 34 }}>
        <img src={`data:image/svg+xml;base64,${logo}`} width={166} height={56} alt="" />
        <div style={{ width: 2, height: 36, margin: '0 26px', background: '#464853' }} />
        Templates
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', fontSize: 92, letterSpacing: -3 }}>
        <div style={{ display: 'flex' }}>Fork a Real App.</div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          Run It on
          <div
            style={{
              display: 'flex',
              marginLeft: 22,
              padding: '0 14px',
              background: '#def135',
              color: '#040406',
            }}
          >
            Unkey.
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', fontSize: 28, color: '#9194a1' }}>
        {templates.map((template) => template.framework).join(', ')}
      </div>
    </div>,
    size,
  );
}
