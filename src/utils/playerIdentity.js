export function createPlayerId(name = 'Player') {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
  const random = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `PL-${initials || 'ATH'}-${random}`;
}

export function createQrCodeDataUrl(value) {
  const size = 29;
  let seed = 0;
  for (let index = 0; index < value.length; index += 1) {
    seed = (seed * 31 + value.charCodeAt(index)) % 1000003;
  }

  const cells = Array.from({ length: size }, (_, row) =>
    Array.from({ length: size }, (_, col) => {
      const finder =
        (row < 7 && col < 7) ||
        (row < 7 && col >= size - 7) ||
        (row >= size - 7 && col < 7);
      if (finder) {
        const localRow = row < 7 ? row : size - 1 - row;
        const localCol = col < 7 ? col : size - 1 - col;
        return localRow === 0 || localRow === 6 || localCol === 0 || localCol === 6 || (localRow >= 2 && localRow <= 4 && localCol >= 2 && localCol <= 4);
      }
      const mixed = (row * 17 + col * 29 + seed + row * col) % 11;
      return mixed === 0 || mixed === 2 || mixed === 5 || mixed === 7;
    }),
  );

  const cell = 8;
  const padding = 16;
  const rects = cells
    .flatMap((row, rowIndex) =>
      row.map((filled, colIndex) =>
        filled
          ? `<rect x="${padding + colIndex * cell}" y="${padding + rowIndex * cell}" width="${cell}" height="${cell}" rx="1"/>`
          : '',
      ),
    )
    .join('');
  const dimension = size * cell + padding * 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${dimension}" height="${dimension}" viewBox="0 0 ${dimension} ${dimension}"><rect width="100%" height="100%" rx="20" fill="#f8fafc"/><g fill="#020617">${rects}</g><text x="50%" y="${dimension - 6}" text-anchor="middle" font-family="Arial" font-size="10" fill="#0f172a">${value}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
