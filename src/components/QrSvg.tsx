import {useMemo} from 'react';
import QRCode from 'qrcode';

interface QrSvgProps {
  value: string;
  label: string;
  className?: string;
}

export function QrSvg({value, label, className = 'w-full h-full'}: QrSvgProps) {
  const {size, pathData} = useMemo(() => {
    const qr = QRCode.create(value, {errorCorrectionLevel: 'M'});
    const moduleCount = qr.modules.size;
    const quietZone = 2;
    const totalSize = moduleCount + quietZone * 2;
    const segments: string[] = [];

    for (let row = 0; row < moduleCount; row += 1) {
      for (let col = 0; col < moduleCount; col += 1) {
        if (qr.modules.get(row, col)) {
          segments.push(`M${col + quietZone},${row + quietZone}h1v1h-1z`);
        }
      }
    }

    return {
      size: totalSize,
      pathData: segments.join(''),
    };
  }, [value]);

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={label}
      className={className}
      shapeRendering="crispEdges"
    >
      <rect width={size} height={size} fill="#ffffff" />
      <path d={pathData} fill="#0f172a" />
    </svg>
  );
}
