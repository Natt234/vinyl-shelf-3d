import * as THREE from 'three';
import { AlbumItem } from '../types/album';

/**
 * Draws a crisp procedural album sleeve cover on an offscreen HTML5 Canvas.
 * Procedural textures avoid WebGL cross-origin restrictions while giving each record unique graphic art.
 */
export function createAlbumCoverTexture(album: AlbumItem): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  // Base gradient background
  const bgGrad = ctx.createLinearGradient(0, 0, size, size);
  bgGrad.addColorStop(0, album.backgroundColor);
  bgGrad.addColorStop(1, '#09090b');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, size, size);

  // Subtle ambient glow
  const radial = ctx.createRadialGradient(
    size * 0.65,
    size * 0.35,
    20,
    size * 0.5,
    size * 0.5,
    size * 0.7
  );
  radial.addColorStop(0, `${album.accentColor}44`);
  radial.addColorStop(1, 'transparent');
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, size, size);

  // Pattern artwork per album
  ctx.save();
  drawCoverPattern(ctx, album, size);
  ctx.restore();

  // Subtle vinyl ring-wear & paper grain vignette
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size * 0.43, 0, Math.PI * 2);
  ctx.stroke();

  // Top metadata badge
  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  ctx.font = '600 16px Inter, system-ui, sans-serif';
  ctx.fillText(album.genre.toUpperCase(), 32, 46);

  ctx.textAlign = 'right';
  ctx.fillStyle = album.accentColor;
  ctx.fillText(`${album.year}  •  33⅓ RPM`, size - 32, 46);
  ctx.textAlign = 'left';

  // Bottom scrim for readable typography
  const scrim = ctx.createLinearGradient(0, size * 0.58, 0, size);
  scrim.addColorStop(0, 'rgba(0,0,0,0)');
  scrim.addColorStop(1, 'rgba(0,0,0,0.88)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, size * 0.58, size, size * 0.42);

  // Artist & Title
  ctx.fillStyle = album.secondaryColor;
  ctx.font = '600 22px Inter, system-ui, sans-serif';
  ctx.fillText(album.artist.toUpperCase(), 32, size - 78);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 32px Inter, system-ui, sans-serif';
  const titleLines = wrapText(ctx, album.title, size - 64);
  const startY = titleLines.length > 1 ? size - 46 : size - 34;
  titleLines.slice(0, 2).forEach((line, idx) => {
    ctx.fillText(line, 32, startY + idx * 34);
  });

  // Border frame
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, size - 4, size - 4);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  // Overlay custom cover image onto the 3D sleeve texture when available
  if (album.coverImageUrl) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const scale = Math.max(size / img.width, size / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const offsetX = (size - drawW) / 2;
      const offsetY = (size - drawH) / 2;
      ctx.clearRect(0, 0, size, size);
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

      // Dark bottom gradient scrim so artist & title remain clearly readable
      const imgScrim = ctx.createLinearGradient(0, size * 0.5, 0, size);
      imgScrim.addColorStop(0, 'rgba(0,0,0,0)');
      imgScrim.addColorStop(0.55, 'rgba(0,0,0,0.55)');
      imgScrim.addColorStop(1, 'rgba(0,0,0,0.92)');
      ctx.fillStyle = imgScrim;
      ctx.fillRect(0, size * 0.5, size, size * 0.5);

      // Subtle top gradient for metadata readability
      const topScrim = ctx.createLinearGradient(0, 0, 0, size * 0.22);
      topScrim.addColorStop(0, 'rgba(0,0,0,0.65)');
      topScrim.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = topScrim;
      ctx.fillRect(0, 0, size, size * 0.22);

      // Top metadata badge
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.font = '600 16px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(album.genre.toUpperCase(), 32, 46);

      ctx.textAlign = 'right';
      ctx.fillStyle = album.accentColor;
      ctx.fillText(`${album.year}  •  33⅓ RPM`, size - 32, 46);
      ctx.textAlign = 'left';

      // Artist & Title
      ctx.fillStyle = album.secondaryColor;
      ctx.font = '600 22px Inter, system-ui, sans-serif';
      ctx.fillText(album.artist.toUpperCase(), 32, size - 78);

      ctx.fillStyle = '#ffffff';
      ctx.font = '700 32px Inter, system-ui, sans-serif';
      const imgTitleLines = wrapText(ctx, album.title, size - 64);
      const imgStartY = imgTitleLines.length > 1 ? size - 46 : size - 34;
      imgTitleLines.slice(0, 2).forEach((line, idx) => {
        ctx.fillText(line, 32, imgStartY + idx * 34);
      });

      // Subtle border frame so the sleeve edge reads nicely in 3D
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, size - 4, size - 4);

      texture.needsUpdate = true;
    };
    img.src = album.coverImageUrl;
  }

  return texture;
}

function drawCoverPattern(
  ctx: CanvasRenderingContext2D,
  album: AlbumItem,
  size: number
): void {
  const cx = size / 2;
  const cy = size * 0.46;

  switch (album.pattern) {
    case 'prism': {
      ctx.strokeStyle = album.accentColor;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 115);
      ctx.lineTo(cx + 125, cy + 95);
      ctx.lineTo(cx - 125, cy + 95);
      ctx.closePath();
      ctx.stroke();

      ctx.strokeStyle = album.secondaryColor;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, cy + 10);
      ctx.lineTo(cx - 32, cy - 10);
      ctx.moveTo(cx + 38, cy - 6);
      ctx.lineTo(size, cy + 38);
      ctx.stroke();
      break;
    }
    case 'waves': {
      for (let i = 0; i < 8; i++) {
        ctx.strokeStyle = i % 2 === 0 ? album.accentColor : album.secondaryColor;
        ctx.globalAlpha = 0.25 + i * 0.08;
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let x = 24; x <= size - 24; x += 8) {
          const y =
            cy - 70 + i * 22 + Math.sin(x * 0.03 + i * 0.6) * 24;
          if (x === 24) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case 'circles': {
      for (let i = 5; i >= 1; i--) {
        ctx.fillStyle = i % 2 === 0 ? album.accentColor : album.secondaryColor;
        ctx.globalAlpha = 0.14 + (6 - i) * 0.08;
        ctx.beginPath();
        ctx.arc(cx, cy, i * 28, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case 'sunburst': {
      const sunGrad = ctx.createLinearGradient(0, cy - 110, 0, cy + 90);
      sunGrad.addColorStop(0, album.secondaryColor);
      sunGrad.addColorStop(1, album.accentColor);
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 105, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = album.backgroundColor;
      for (let y = cy + 10; y < cy + 105; y += 22) {
        ctx.fillRect(cx - 120, y, 240, 8);
      }
      break;
    }
    case 'stripes': {
      const colors = [album.accentColor, album.secondaryColor, '#f43f5e', '#eab308'];
      for (let i = 0; i < 10; i++) {
        ctx.fillStyle = colors[i % colors.length];
        ctx.globalAlpha = 0.65;
        ctx.fillRect(42 + i * 44, 96 + (i % 3) * 18, 26, 220);
      }
      ctx.globalAlpha = 1;
      break;
    }
    case 'minimal': {
      ctx.fillStyle = album.accentColor;
      ctx.fillRect(56, 120, size - 112, 16);
      ctx.fillStyle = album.secondaryColor;
      ctx.globalAlpha = 0.85;
      ctx.fillRect(56, 152, (size - 112) * 0.68, 10);
      ctx.globalAlpha = 0.45;
      ctx.fillRect(56, 176, (size - 112) * 0.42, 10);
      ctx.globalAlpha = 1;
      break;
    }
    case 'rings': {
      ctx.strokeStyle = album.accentColor;
      ctx.lineWidth = 4;
      for (let r = 32; r <= 128; r += 24) {
        ctx.globalAlpha = 0.85 - r / 200;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case 'grid': {
      ctx.strokeStyle = album.accentColor;
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.45;
      for (let x = 64; x <= size - 64; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 90);
        ctx.lineTo(x, size - 140);
        ctx.stroke();
      }
      for (let y = 90; y <= size - 140; y += 48) {
        ctx.beginPath();
        ctx.moveTo(64, y);
        ctx.lineTo(size - 64, y);
        ctx.stroke();
      }
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = album.secondaryColor;
      ctx.fillRect(cx - 48, cy - 48, 96, 96);
      ctx.globalAlpha = 1;
      break;
    }
  }
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates a warm walnut wood-grain texture for the 3D display shelf.
 */
export function createWoodTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#3c2618';
    ctx.fillRect(0, 0, 512, 256);

    for (let i = 0; i < 90; i++) {
      const y = (i / 90) * 256;
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(28, 16, 9, 0.32)' : 'rgba(92, 58, 36, 0.25)';
      ctx.lineWidth = 2 + (i % 3);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(160, y + (i % 5) - 2, 340, y - (i % 4) + 2, 512, y);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Generates a spinning center label texture for each vinyl disc.
 */
export function createVinylLabelTexture(album: AlbumItem): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = album.accentColor;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(0,0,0,0.35)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.42, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#111115';
    ctx.font = '700 16px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(album.artist.slice(0, 18), size / 2, size / 2 - 38);

    ctx.font = '600 13px Inter, sans-serif';
    ctx.fillText('SIDE A • 33⅓ RPM', size / 2, size / 2 + 52);

    // Spindle hole
    ctx.fillStyle = '#09090b';
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, 12, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
