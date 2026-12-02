// The pictures: every card's illustration is drawn in code with the canvas
// 2D API — bold silhouettes, two to four colours, no borrowed images. Each
// drawing fits a 232x100 box and must read at a glance when the whole stage
// is shrunk to a contact sheet, so shapes are large and outlines are thick.
// The How to Play screen reuses the crane bird and tower crane drawings.

// ---- tiny drawing helpers (g is a 2D context) ----

function circle(g, x, y, r, fill) {
  g.fillStyle = fill;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
}

function ellipse(g, x, y, rx, ry, fill) {
  g.fillStyle = fill;
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  g.fill();
}

function rect(g, x, y, w, h, fill) {
  g.fillStyle = fill;
  g.fillRect(x, y, w, h);
}

function rrect(g, x, y, w, h, r, fill) {
  g.fillStyle = fill;
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
}

function poly(g, points, fill) {
  g.fillStyle = fill;
  g.beginPath();
  g.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) g.lineTo(points[i][0], points[i][1]);
  g.closePath();
  g.fill();
}

function line(g, x1, y1, x2, y2, color, width = 3) {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.stroke();
}

function curve(g, x1, y1, cx, cy, x2, y2, color, width = 4) {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x1, y1);
  g.quadraticCurveTo(cx, cy, x2, y2);
  g.stroke();
}

function text(g, str, x, y, size, color, font = 'bold 16px Georgia, serif') {
  g.fillStyle = color;
  g.font = font.replace('16px', `${size}px`);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(str, x, y);
}

function ring(g, x, y, r, color, width) {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.stroke();
}

const INK = '#26221a';

// ---- the 48 pictures, one function each ----

const ART = {
  brass(g) {
    rect(g, 0, 78, 232, 22, '#e8dcc0');
    // Three players: heads above three gold trumpets.
    for (let i = 0; i < 3; i += 1) {
      const x = 38 + i * 72;
      circle(g, x + 22, 26, 13, '#e8b48c');
      poly(g, [[x + 10, 40], [x + 34, 40], [x + 30, 52], [x + 14, 52]], '#3d5a80');
      line(g, x + 4, 62, x + 44, 62, '#c9971f', 7);
      poly(g, [[x + 44, 52], [x + 68, 44], [x + 68, 80], [x + 44, 72]], '#e9b949');
      rect(g, x + 18, 52, 4, 8, '#8a6d2b');
      rect(g, x + 26, 52, 4, 8, '#8a6d2b');
    }
  },

  jewelry(g) {
    circle(g, 116, 30, 9, '#bfe3f0');
    poly(g, [[116, 12], [132, 30], [116, 48], [100, 30]], '#d8f0fa');
    line(g, 116, 12, 116, 2, '#7fb6c9', 2);
    line(g, 88, 26, 80, 18, '#7fb6c9', 2);
    line(g, 144, 26, 152, 18, '#7fb6c9', 2);
    ring(g, 116, 62, 30, '#d4a017', 11);
    ring(g, 116, 62, 30, '#f2c94c', 5);
  },

  boxing(g) {
    rect(g, 14, 72, 204, 26, '#c9b18a');
    line(g, 14, 72, 218, 72, '#8a6d2b', 3);
    rect(g, 30, 22, 8, 54, INK);
    rect(g, 194, 22, 8, 54, INK);
    line(g, 34, 30, 198, 30, '#b3402a', 4);
    line(g, 34, 46, 198, 46, '#b3402a', 4);
    line(g, 34, 62, 198, 62, '#b3402a', 4);
    circle(g, 34, 20, 5, '#b3402a');
    circle(g, 198, 20, 5, '#b3402a');
    // Two gloves meeting in the middle.
    circle(g, 102, 52, 11, '#b3402a');
    circle(g, 130, 52, 11, '#2b5ea7');
  },

  radio(g) {
    rrect(g, 34, 24, 164, 56, 10, '#7a4a21');
    rrect(g, 46, 34, 96, 20, 4, '#f6efdd');
    line(g, 52, 44, 136, 44, INK, 2);
    for (let i = 0; i <= 8; i += 1) line(g, 54 + i * 10, 38, 54 + i * 10, 42, INK, 2);
    line(g, 118, 36, 118, 52, '#b3402a', 3);
    text(g, 'FM 88–108', 94, 66, 13, '#f6efdd');
    circle(g, 158, 44, 10, '#d8cdb4');
    circle(g, 158, 66, 10, '#d8cdb4');
    circle(g, 158, 44, 4, INK);
    circle(g, 158, 66, 4, INK);
    line(g, 190, 24, 206, 8, INK, 3);
    circle(g, 207, 7, 3, '#b3402a');
  },

  boot(g) {
    poly(g, [[66, 22], [96, 22], [96, 62], [150, 62], [158, 78], [66, 78]], '#7a4a21');
    rect(g, 62, 78, 100, 10, '#4a2f16');
    line(g, 74, 30, 88, 30, '#f6efdd', 3);
    line(g, 74, 42, 88, 42, '#f6efdd', 3);
    line(g, 74, 54, 88, 54, '#f6efdd', 3);
    poly(g, [[96, 22], [118, 22], [118, 40], [96, 40]], '#8a5a2b');
  },

  booting(g) {
    rrect(g, 48, 14, 136, 62, 6, INK);
    rrect(g, 56, 22, 120, 40, 3, '#123f3a');
    text(g, 'BOOTING…', 116, 34, 13, '#7fe0c3');
    rect(g, 66, 48, 100, 7, '#2b5ea7');
    rect(g, 66, 48, 58, 7, '#7fe0c3');
    line(g, 116, 76, 116, 88, INK, 5);
    line(g, 96, 88, 136, 88, INK, 5);
  },

  cartrunk(g) {
    rrect(g, 36, 34, 160, 40, 12, '#b3402a');
    poly(g, [[56, 34], [76, 18], [156, 18], [176, 34]], '#b3402a');
    rrect(g, 82, 22, 68, 12, '#bfe3f0');
    line(g, 60, 44, 172, 44, '#7e2a1c', 3);
    rect(g, 42, 50, 18, 9, '#f2c94c');
    rect(g, 172, 50, 18, 9, '#f2c94c');
    rrect(g, 102, 56, 28, 12, 2, '#fffaf0');
    text(g, 'DB-1', 116, 62, 9, INK);
    circle(g, 66, 76, 11, INK);
    circle(g, 166, 76, 11, INK);
    circle(g, 66, 76, 5, '#d8cdb4');
    circle(g, 166, 76, 5, '#d8cdb4');
  },

  elephant(g) {
    ellipse(g, 108, 62, 58, 30, '#8b93a3');
    ellipse(g, 78, 46, 22, 26, '#7a8194');
    circle(g, 162, 48, 22, '#8b93a3');
    curve(g, 178, 58, 196, 66, 188, 88, '#8b93a3', 9);
    poly(g, [[182, 44], [196, 52], [182, 56]], '#fffaf0');
    circle(g, 168, 42, 3, INK);
    rect(g, 76, 82, 12, 14, '#7a8194');
    rect(g, 132, 82, 12, 14, '#7a8194');
    curve(g, 56, 66, 44, 62, 46, 52, '#8b93a3', 4);
  },

  matchstick(g) {
    g.save();
    g.translate(116, 54);
    g.rotate(-0.6);
    rect(g, -8, -34, 16, 68, '#c98f4e');
    circle(g, 0, -40, 12, '#b3402a');
    g.restore();
    poly(g, [[116, 6], [128, 26], [116, 34], [104, 26]], '#f2a541');
    poly(g, [[116, 12], [123, 26], [116, 30], [109, 26]], '#f2c94c');
  },

  socks(g) {
    // Two socks, one striped, leaning together.
    g.save();
    g.translate(96, 50);
    g.rotate(0.12);
    poly(g, [[-16, -34], [16, -34], [16, 8], [34, 20], [28, 34], [-16, 34]], '#b3402a');
    rect(g, -16, -34, 32, 10, '#fffaf0');
    rect(g, -16, -12, 32, 6, '#fffaf0');
    g.restore();
    g.save();
    g.translate(146, 52);
    g.rotate(-0.14);
    poly(g, [[-16, -34], [16, -34], [16, 8], [34, 20], [28, 34], [-16, 34]], '#2b5ea7');
    rect(g, -16, -34, 32, 10, '#f2c94c');
    g.restore();
  },

  football(g) {
    rect(g, 20, 14, 192, 72, '#3f8f4f');
    g.strokeStyle = '#fffaf0';
    g.lineWidth = 2;
    g.strokeRect(26, 20, 180, 60);
    line(g, 116, 20, 116, 80, '#fffaf0', 2);
    circle(g, 116, 50, 6, '#fffaf0');
    ring(g, 116, 50, 14, '#fffaf0', 2);
    circle(g, 116, 50, 12, '#fffaf0');
    poly(g, [[116, 42], [123, 47], [121, 55], [111, 55], [109, 47]], INK);
    circle(g, 116, 50, 2, INK);
  },

  videogame(g) {
    rrect(g, 52, 30, 128, 44, 18, INK);
    poly(g, [[84, 40], [92, 40], [92, 48], [100, 48], [100, 56], [92, 56], [92, 64], [84, 64], [84, 56], [76, 56], [76, 48], [84, 48]], '#f6efdd');
    circle(g, 138, 46, 6, '#f2c94c');
    circle(g, 154, 46, 6, '#b3402a');
    circle(g, 138, 62, 6, '#2e7d32');
    circle(g, 154, 62, 6, '#2b5ea7');
    line(g, 116, 30, 116, 40, '#6f675a', 3);
  },

  cranebird(g) {
    ellipse(g, 96, 66, 42, 24, '#eef1f5');
    curve(g, 128, 56, 148, 30, 150, 22, '#eef1f5', 10);
    circle(g, 152, 18, 10, '#eef1f5');
    poly(g, [[160, 16], [182, 21], [160, 23]], '#e9a13b');
    circle(g, 155, 15, 2, INK);
    poly(g, [[76, 52], [104, 44], [118, 58], [84, 66]], '#c9cfd8');
    line(g, 84, 88, 82, 98, INK, 3);
    line(g, 104, 88, 106, 98, INK, 3);
    poly(g, [[150, 8], [156, 2], [162, 8]], '#b3402a');
  },

  neck(g) {
    // A head craning up over a crowd to see.
    circle(g, 74, 30, 8, '#26221a');
    circle(g, 116, 26, 8, '#26221a');
    circle(g, 158, 30, 8, '#26221a');
    rect(g, 60, 40, 28, 58, '#3d5a80');
    rect(g, 102, 38, 28, 60, '#7a4a21');
    rect(g, 144, 40, 28, 58, '#2e7d32');
    // The craner, neck stretched, head above the crowd.
    line(g, 196, 88, 196, 52, '#e8b48c', 10);
    circle(g, 196, 40, 13, '#e8b48c');
    poly(g, [[183, 40], [196, 24], [209, 40], [204, 30], [188, 30]], '#26221a');
    circle(g, 200, 38, 2, INK);
    poly(g, [[182, 88], [210, 88], [206, 66], [186, 66]], '#b3402a');
    line(g, 196, 52, 214, 34, '#e8b48c', 5);
  },

  towercrane(g) {
    line(g, 60, 92, 60, 14, INK, 5);
    line(g, 72, 92, 72, 14, INK, 5);
    for (let y = 20; y < 88; y += 12) line(g, 60, y, 72, y + 10, INK, 2);
    line(g, 66, 14, 200, 14, '#b3402a', 5);
    poly(g, [[66, 14], [120, 14], [66, 34]], '#b3402a');
    line(g, 66, 14, 30, 14, '#b3402a', 5);
    rect(g, 22, 8, 18, 12, INK);
    line(g, 176, 14, 176, 52, INK, 2);
    rect(g, 168, 52, 16, 10, '#e9b949');
    rect(g, 40, 92, 60, 8, INK);
  },

  elevator(g) {
    rect(g, 84, 8, 64, 84, '#d8cdb4');
    rect(g, 90, 14, 52, 72, '#2b5ea7');
    line(g, 116, 14, 116, 86, '#f6efdd', 3);
    poly(g, [[156, 30], [166, 42], [156, 42]], '#2e7d32');
    poly(g, [[166, 62], [156, 50], [156, 62]], '#b3402a');
    text(g, '3', 178, 26, 20, INK);
    circle(g, 178, 52, 9, '#f2c94c');
    text(g, '▲', 178, 52, 10, INK);
  },

  waterspring(g) {
    poly(g, [[20, 92], [80, 62], [140, 92]], '#8b93a3');
    poly(g, [[120, 92], [180, 58], [220, 92]], '#7a8194');
    ellipse(g, 116, 84, 70, 10, '#2b5ea7');
    ellipse(g, 116, 84, 52, 7, '#7fb6c9');
    circle(g, 100, 52, 6, '#7fb6c9');
    circle(g, 116, 40, 7, '#7fb6c9');
    circle(g, 134, 52, 6, '#7fb6c9');
    poly(g, [[116, 18], [122, 30], [116, 36], [110, 30]], '#7fb6c9');
  },

  springflowers(g) {
    circle(g, 196, 22, 12, '#f2c94c');
    line(g, 60, 92, 60, 44, '#2e7d32', 4);
    line(g, 116, 92, 116, 40, '#2e7d32', 4);
    line(g, 168, 92, 168, 48, '#2e7d32', 4);
    for (const [x, y, c] of [[60, 36, '#e58bb1'], [116, 32, '#f2c94c'], [168, 40, '#fffaf0']]) {
      for (let k = 0; k < 5; k += 1) {
        const a = (k / 5) * Math.PI * 2;
        circle(g, x + Math.cos(a) * 10, y + Math.sin(a) * 10, 7, c);
      }
      circle(g, x, y, 6, '#e9a13b');
    }
    line(g, 20, 92, 212, 92, '#2e7d32', 4);
  },

  metalspring(g) {
    rect(g, 56, 12, 120, 10, INK);
    rect(g, 56, 78, 120, 10, INK);
    g.strokeStyle = '#8b93a3';
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(66, 22);
    for (let i = 0; i < 6; i += 1) {
      g.lineTo(i % 2 === 0 ? 166 : 66, 22 + ((i + 1) * 56) / 6);
    }
    g.stroke();
  },

  rope(g) {
    ring(g, 116, 52, 34, '#a9803e', 8);
    ring(g, 116, 52, 22, '#a9803e', 8);
    ring(g, 116, 52, 10, '#a9803e', 8);
    line(g, 150, 52, 178, 30, '#a9803e', 8);
    circle(g, 180, 28, 6, '#8a6d2b');
    line(g, 60, 92, 172, 92, '#d8cdb4', 4);
  },

  musicnote(g) {
    for (let i = 0; i < 5; i += 1) line(g, 24, 26 + i * 9, 208, 26 + i * 9, INK, 1);
    ellipse(g, 84, 62, 11, 8, INK);
    line(g, 94, 62, 94, 22, INK, 3);
    curve(g, 94, 22, 112, 26, 112, 42, INK, 3);
    ellipse(g, 150, 54, 9, 7, '#b3402a');
    line(g, 158, 54, 158, 22, '#b3402a', 3);
    circle(g, 158, 22, 3, '#b3402a');
  },

  sticky(g) {
    g.save();
    g.translate(116, 50);
    g.rotate(-0.08);
    rect(g, -42, -32, 84, 68, '#f2c94c');
    poly(g, [[42, -32], [42, -14], [24, -32]], '#d4a017');
    line(g, -30, -12, 30, -12, INK, 2);
    line(g, -30, 2, 30, 2, INK, 2);
    line(g, -30, 16, 12, 16, INK, 2);
    g.restore();
  },

  money(g) {
    rrect(g, 30, 26, 172, 48, 6, '#3f8f4f');
    rrect(g, 38, 32, 156, 36, 4, '#5aa86b');
    circle(g, 116, 50, 16, '#f6efdd');
    text(g, '$', 116, 51, 22, '#3f8f4f');
    circle(g, 52, 50, 7, '#f6efdd');
    circle(g, 180, 50, 7, '#f6efdd');
  },

  restaurant(g) {
    poly(g, [[76, 12], [156, 12], [156, 84], [148, 78], [140, 84], [132, 78], [124, 84], [116, 78], [108, 84], [100, 78], [92, 84], [84, 78], [76, 84]], '#fffaf0');
    line(g, 86, 26, 146, 26, INK, 2);
    line(g, 86, 38, 146, 38, '#6f675a', 2);
    line(g, 86, 48, 130, 48, '#6f675a', 2);
    line(g, 86, 58, 146, 58, '#6f675a', 2);
    text(g, 'TOTAL $42', 116, 72, 12, INK);
    circle(g, 186, 66, 12, '#f2c94c');
    text(g, '$', 186, 67, 14, '#8a6d2b');
  },
  fingernail(g) {
    rrect(g, 96, 18, 40, 66, 18, '#e8b48c');
    ellipse(g, 116, 34, 15, 13, '#f2a5b1');
    line(g, 100, 58, 132, 58, '#c98f7a', 2);
    line(g, 100, 70, 132, 70, '#c98f7a', 2);
    rrect(g, 96, 84, 40, 10, 14, '#e8b48c');
  },

  singer(g) {
    circle(g, 84, 40, 14, '#2b5ea7');
    rect(g, 80, 52, 8, 30, '#2b5ea7');
    line(g, 84, 82, 84, 94, INK, 3);
    line(g, 72, 94, 96, 94, INK, 3);
    poly(g, [[150, 18], [156, 30], [169, 31], [159, 40], [163, 53], [150, 46], [137, 53], [141, 40], [131, 31], [144, 30]], '#f2c94c');
    ellipse(g, 178, 66, 8, 6, INK);
    line(g, 184, 66, 184, 38, INK, 3);
    ellipse(g, 202, 58, 6, 5, '#b3402a');
    line(g, 207, 58, 207, 34, '#b3402a', 3);
  },

  metalnail(g) {
    rect(g, 30, 76, 172, 12, '#a9803e');
    g.save();
    g.translate(116, 50);
    g.rotate(-0.5);
    rect(g, -7, -34, 14, 68, '#8b93a3');
    rect(g, -14, -42, 28, 12, '#6f7686');
    poly(g, [[-7, 34], [7, 34], [0, 48]], '#6f7686');
    g.restore();
    line(g, 170, 20, 178, 12, '#f2c94c', 3);
    line(g, 184, 26, 194, 22, '#f2c94c', 3);
  },

  saddle(g) {
    curve(g, 30, 78, 90, 46, 202, 78, '#5a3a1e', 10);
    poly(g, [[78, 44], [154, 44], [146, 66], [86, 66]], '#7a4a21');
    poly(g, [[78, 44], [96, 30], [136, 30], [154, 44]], '#8a5a2b');
    line(g, 116, 66, 116, 88, '#3d5a80', 3);
    ellipse(g, 116, 90, 8, 5, '#3d5a80');
    line(g, 86, 66, 146, 66, '#4a2f16', 2);
  },

  prow(g) {
    poly(g, [[40, 46], [150, 46], [120, 84], [60, 84]], '#2b5ea7');
    rect(g, 40, 40, 110, 8, '#7a4a21');
    line(g, 150, 46, 150, 12, INK, 3);
    poly(g, [[150, 12], [178, 20], [150, 28]], '#b3402a');
    curve(g, 30, 88, 70, 80, 110, 88, '#7fb6c9', 4);
    curve(g, 120, 88, 160, 80, 200, 88, '#7fb6c9', 4);
    circle(g, 96, 62, 4, '#f6efdd');
  },

  curtain(g) {
    poly(g, [[0, 0], [52, 0], [40, 92], [0, 92]], '#b3402a');
    poly(g, [[232, 0], [180, 0], [192, 92], [232, 92]], '#b3402a');
    line(g, 52, 0, 40, 92, '#7e2a1c', 3);
    line(g, 180, 0, 192, 92, '#7e2a1c', 3);
    // A performer taking a bow: head down, back arched, coat tails.
    circle(g, 116, 44, 12, '#e8b48c');
    curve(g, 96, 62, 116, 48, 136, 62, INK, 12);
    poly(g, [[96, 62], [116, 52], [136, 62], [142, 92], [90, 92]], INK);
    line(g, 100, 92, 96, 98, INK, 3);
    line(g, 132, 92, 136, 98, INK, 3);
  },

  ribbon(g) {
    poly(g, [[110, 50], [52, 22], [52, 78]], '#e58bb1');
    poly(g, [[122, 50], [180, 22], [180, 78]], '#e58bb1');
    circle(g, 116, 50, 12, '#c95f8b');
    poly(g, [[108, 58], [96, 92], [110, 92]], '#e58bb1');
    poly(g, [[124, 58], [136, 92], [122, 92]], '#e58bb1');
    circle(g, 76, 50, 4, '#fffaf0');
    circle(g, 156, 50, 4, '#fffaf0');
  },

  shoelace(g) {
    poly(g, [[52, 62], [52, 44], [84, 36], [150, 44], [180, 62], [180, 76], [52, 76]], '#fffaf0');
    rect(g, 52, 76, 128, 8, '#b3402a');
    ellipse(g, 100, 32, 14, 8, '#f2c94c');
    ellipse(g, 128, 32, 14, 8, '#f2c94c');
    circle(g, 114, 36, 6, '#e9a13b');
    line(g, 92, 40, 78, 52, '#e9a13b', 3);
    line(g, 136, 40, 150, 52, '#e9a13b', 3);
    line(g, 60, 44, 60, 62, '#d8cdb4', 2);
  },

  lamp(g) {
    ellipse(g, 78, 88, 26, 7, INK);
    line(g, 78, 88, 108, 44, INK, 5);
    line(g, 108, 44, 138, 50, INK, 5);
    poly(g, [[128, 34], [168, 34], [158, 62], [138, 62]], '#e9a13b');
    circle(g, 148, 62, 8, '#f2c94c');
    line(g, 168, 40, 186, 28, '#f2c94c', 3);
    line(g, 172, 52, 192, 52, '#f2c94c', 3);
    line(g, 168, 64, 186, 76, '#f2c94c', 3);
    rect(g, 40, 88, 40, 6, '#d8cdb4');
  },

  candle(g) {
    circle(g, 116, 34, 22, 'rgba(242, 201, 76, 0.35)');
    poly(g, [[116, 8], [126, 26], [116, 34], [106, 26]], '#f2a541');
    poly(g, [[116, 16], [121, 28], [116, 32], [111, 28]], '#f2c94c');
    line(g, 116, 34, 116, 40, INK, 2);
    rect(g, 102, 40, 28, 46, '#fffaf0');
    line(g, 102, 40, 130, 40, '#d8cdb4', 2);
    line(g, 102, 58, 130, 58, '#d8cdb4', 2);
    ellipse(g, 116, 90, 34, 6, '#c9b18a');
  },

  torchfire(g) {
    g.save();
    g.translate(116, 56);
    g.rotate(0.25);
    rect(g, -6, 0, 12, 44, '#7a4a21');
    rect(g, -10, -14, 20, 16, '#4a2f16');
    g.restore();
    poly(g, [[122, 6], [140, 34], [122, 50], [104, 34]], '#e07840');
    poly(g, [[122, 16], [133, 34], [122, 44], [111, 34]], '#f2c94c');
    circle(g, 70, 24, 3, '#f2a541');
    circle(g, 170, 18, 3, '#f2a541');
    circle(g, 186, 40, 2, '#f2a541');
  },

  flashlight(g) {
    g.save();
    g.translate(116, 52);
    g.rotate(-0.15);
    poly(g, [[-84, -14], [-40, -14], [-40, 14], [-84, 14]], INK);
    poly(g, [[-40, -20], [-8, -26], [-8, 26], [-40, 20]], '#3d444f');
    circle(g, -4, 0, 12, '#f2c94c');
    circle(g, -62, -8, 5, '#b3402a');
    g.restore();
    poly(g, [[124, 32], [208, 12], [208, 72], [124, 72]], 'rgba(242, 201, 76, 0.45)');
  },

  fountainpen(g) {
    g.save();
    g.translate(116, 50);
    g.rotate(-0.6);
    poly(g, [[-8, -44], [8, -44], [0, -18]], '#e9b949');
    rect(g, -8, -18, 16, 44, INK);
    rect(g, -8, 26, 16, 8, '#e9b949');
    line(g, 0, -44, 0, -26, INK, 2);
    g.restore();
    poly(g, [[176, 78], [182, 88], [176, 94], [170, 88]], '#2b5ea7');
  },

  playpen(g) {
    for (let x = 48; x <= 184; x += 17) line(g, x, 18, x, 82, '#8a6d2b', 4);
    line(g, 40, 18, 192, 18, '#8a6d2b', 5);
    line(g, 40, 82, 192, 82, '#8a6d2b', 5);
    circle(g, 116, 58, 16, '#e8b48c');
    poly(g, [[100, 48], [116, 34], [132, 48], [128, 38], [104, 38]], '#b3402a');
    circle(g, 110, 56, 2, INK);
    circle(g, 122, 56, 2, INK);
    curve(g, 110, 64, 116, 68, 122, 64, INK, 2);
    ellipse(g, 116, 88, 22, 8, '#2b5ea7');
  },

  pigpen(g) {
    rect(g, 28, 30, 176, 8, '#8a6d2b');
    rect(g, 28, 58, 176, 8, '#8a6d2b');
    rect(g, 32, 22, 8, 66, '#8a6d2b');
    rect(g, 192, 22, 8, 66, '#8a6d2b');
    ellipse(g, 116, 62, 40, 22, '#f2a5b1');
    circle(g, 156, 56, 14, '#f2a5b1');
    ellipse(g, 168, 56, 8, 6, '#e58bb1');
    circle(g, 160, 52, 2, INK);
    poly(g, [[150, 44], [156, 34], [160, 44]], '#e58bb1');
    line(g, 92, 82, 92, 92, '#e58bb1', 4);
    line(g, 140, 82, 140, 92, '#e58bb1', 4);
    curve(g, 76, 60, 66, 56, 68, 48, '#e58bb1', 3);
  },

  eyelid(g) {
    // An open eye with a sore red bump on the upper lid.
    g.strokeStyle = INK;
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(52, 56);
    g.quadraticCurveTo(116, 20, 180, 56);
    g.quadraticCurveTo(116, 86, 52, 56);
    g.stroke();
    circle(g, 116, 54, 18, '#7a4a21');
    circle(g, 116, 54, 8, INK);
    circle(g, 122, 48, 3, '#fffaf0');
    circle(g, 150, 32, 7, '#b3402a');
    line(g, 150, 32, 150, 22, '#b3402a', 2);
    line(g, 88, 30, 84, 20, INK, 2);
    line(g, 116, 24, 116, 14, INK, 2);
    line(g, 144, 30, 148, 20, INK, 2);
  },

  sketch(g) {
    g.save();
    g.translate(188, 30);
    g.rotate(0.7);
    poly(g, [[-6, -26], [6, -26], [0, -36]], '#e8b48c');
    rect(g, -6, -26, 12, 40, '#f2c94c');
    rect(g, -6, 14, 12, 8, '#2b5ea7');
    g.restore();
    g.strokeStyle = INK;
    g.lineWidth = 3;
    g.strokeRect(52, 44, 56, 40);
    poly(g, [[46, 46], [80, 18], [114, 46]], INK);
    line(g, 74, 62, 74, 84, INK, 2);
    line(g, 60, 52, 100, 52, '#6f675a', 2);
  },

  draught(g) {
    rect(g, 56, 12, 96, 76, '#7fb6c9');
    rect(g, 64, 20, 38, 28, '#bfe3f0');
    rect(g, 106, 20, 38, 28, '#bfe3f0');
    rect(g, 64, 52, 38, 28, '#bfe3f0');
    rect(g, 106, 52, 38, 28, '#bfe3f0');
    line(g, 56, 12, 152, 12, INK, 4);
    line(g, 56, 88, 152, 88, INK, 4);
    curve(g, 164, 30, 186, 38, 200, 28, '#e58bb1', 6);
    curve(g, 164, 52, 188, 60, 202, 50, '#e58bb1', 6);
    curve(g, 164, 74, 186, 82, 200, 72, '#e58bb1', 6);
    line(g, 44, 20, 44, 84, '#e58bb1', 5);
  },

  bankdraft(g) {
    rrect(g, 48, 16, 136, 68, 4, '#fffaf0');
    g.strokeStyle = INK;
    g.lineWidth = 2;
    g.strokeRect(48, 16, 136, 68);
    text(g, 'DRAFT', 116, 30, 15, INK);
    line(g, 60, 42, 172, 42, '#6f675a', 2);
    line(g, 60, 54, 150, 54, '#6f675a', 2);
    line(g, 60, 66, 130, 66, '#6f675a', 2);
    circle(g, 160, 68, 11, '#b3402a');
    text(g, '★', 160, 69, 13, '#fffaf0');
    curve(g, 62, 78, 74, 72, 86, 78, INK, 2);
  },

  cheque(g) {
    rrect(g, 40, 18, 152, 64, 4, '#d9efe9');
    g.strokeStyle = INK;
    g.lineWidth = 2;
    g.strokeRect(40, 18, 152, 64);
    line(g, 52, 36, 130, 36, '#6f675a', 2);
    line(g, 52, 50, 150, 50, '#6f675a', 2);
    rrect(g, 136, 58, 44, 16, 2, '#fffaf0');
    text(g, '$120', 158, 66, 11, INK);
    curve(g, 56, 72, 68, 66, 80, 72, INK, 2);
    text(g, 'PAY TO THE BEARER', 116, 27, 8, '#6f675a');
  },

  skyline(g) {
    rect(g, 28, 44, 28, 48, '#3d444f');
    rect(g, 62, 30, 32, 62, '#2b3542');
    rect(g, 138, 38, 30, 54, '#3d444f');
    rect(g, 174, 50, 28, 42, '#2b3542');
    for (const [x, y] of [[34, 52], [46, 66], [70, 40], [82, 56], [146, 48], [158, 64], [182, 58]]) {
      rect(g, x, y, 6, 8, '#f2c94c');
    }
    // The capitol dome in the middle.
    rect(g, 100, 58, 32, 34, '#e8dcc0');
    g.fillStyle = '#e8dcc0';
    g.beginPath();
    g.arc(116, 58, 16, Math.PI, 0);
    g.fill();
    line(g, 116, 42, 116, 32, INK, 2);
    circle(g, 116, 30, 3, '#b3402a');
    for (let x = 104; x <= 124; x += 7) line(g, x, 66, x, 86, INK, 2);
  },

  lettera(g) {
    text(g, 'A', 108, 52, 72, INK, 'bold 72px Georgia, serif');
    text(g, 'a', 168, 66, 30, '#6f675a', 'bold 30px Georgia, serif');
    line(g, 62, 88, 154, 88, '#b3402a', 4);
    line(g, 154, 88, 146, 82, '#b3402a', 4);
    line(g, 154, 88, 146, 94, '#b3402a', 4);
  },

  vault(g) {
    rrect(g, 52, 16, 128, 72, 8, '#6f7686');
    rrect(g, 60, 24, 112, 56, 5, '#8b93a3');
    circle(g, 116, 52, 20, '#d8cdb4');
    ring(g, 116, 52, 20, INK, 3);
    circle(g, 116, 52, 6, INK);
    for (let k = 0; k < 4; k += 1) {
      const a = (k / 4) * Math.PI * 2;
      line(g, 116 + Math.cos(a) * 8, 52 + Math.sin(a) * 8, 116 + Math.cos(a) * 16, 52 + Math.sin(a) * 16, INK, 3);
    }
    rect(g, 66, 88, 28, 8, '#f2c94c');
    rect(g, 102, 88, 28, 8, '#f2c94c');
    rect(g, 138, 88, 28, 8, '#f2c94c');
    line(g, 60, 24, 60, 80, INK, 2);
  },

  charity(g) {
    rrect(g, 78, 40, 76, 48, 6, '#b3402a');
    rect(g, 104, 34, 24, 8, INK);
    circle(g, 92, 24, 8, '#f2c94c');
    circle(g, 116, 14, 8, '#f2c94c');
    circle(g, 140, 24, 8, '#f2c94c');
    text(g, '$', 92, 25, 11, '#8a6d2b');
    text(g, '$', 116, 15, 11, '#8a6d2b');
    text(g, '$', 140, 25, 11, '#8a6d2b');
    // A heart on the box.
    g.fillStyle = '#fffaf0';
    g.beginPath();
    g.moveTo(116, 80);
    g.bezierCurveTo(96, 62, 100, 48, 116, 58);
    g.bezierCurveTo(132, 48, 136, 62, 116, 80);
    g.fill();
  },
};

/** All picture ids the game can draw. */
export const ART_IDS = Object.keys(ART);

/** Draw one picture into a canvas sized 232x100. */
export function drawArt(canvas, artId) {
  const g = canvas.getContext('2d');
  const draw = ART[artId];
  if (!draw) throw new Error(`unknown picture: ${artId}`);
  g.clearRect(0, 0, canvas.width, canvas.height);
  draw(g);
}
