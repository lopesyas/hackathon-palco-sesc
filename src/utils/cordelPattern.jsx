export const cordelSunPath = (color = 'currentColor') => `
  <path d="M12 7.5c-2.5 0-4.5 2-4.5 4.5s2 4.5 4.5 4.5 4.5-2 4.5-4.5-2-4.5-4.5-4.5zm0 2.5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z" fill="${color}"/>
  <path d="M12 2l-1.5 5h3zM12 22l-1.5-5h3zM2 12l5-1.5v3zM22 12l-5-1.5v3zM5.5 5.5l4.5 3-1.5 2zM18.5 18.5l-4.5-3 1.5-2zM5.5 18.5l4.5-3-1.5-2zM18.5 5.5l-4.5 3 1.5 2z" fill="${color}"/>
`;

export const cordelPatternSvg = `data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%231C0F05'%3E%3Cpath d='M100 85c-8 0-15 7-15 15s7 15 15 15 15-7 15-15-7-15-15-15zm0 8c4 0 7 3 7 7s-3 7-7 7-7-3-7-7 3-7 7-7z'/%3E%3Cpath d='M100 60l-3 18h6zM100 140l-3 18h6zM60 100l18-3v6zM140 100l-18-3v6zM72 72l14 10-6 6zM128 128l-14-10 6-6zM72 128l14-10 6-6zM128 72l-14 10-6 6z'/%3E%3C/g%3E%3Cpath d='M20 20l40 40M180 20l-40 40M20 180l40-40M180 180l-40-40M0 100h20M180 100h20M100 0v20M100 180v20' stroke='%231C0F05' stroke-width='2' stroke-linecap='square'/%3E%3C/svg%3E`;

export function SunLogo({ size = 24, color = 'currentColor', className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} dangerouslySetInnerHTML={{ __html: cordelSunPath(color) }} />
  );
}

export function HorizontalDivider() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', width: '100%', margin: '32px 0' }}>
      <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--color-border)' }} />
      <SunLogo size={20} color="var(--color-primary)" className="mx-4" />
      <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--color-border)' }} />
    </div>
  );
}
