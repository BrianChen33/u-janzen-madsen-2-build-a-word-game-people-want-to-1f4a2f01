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

// ---- the pictures, one function each ----

const ART = {
  brass(g) {
    rect(g, 0, 78, 232, 22, '#e8dcc0');
    // Three players: heads above three gold trumpets.
    for (let i = 0; i < 3; i += 1) {
      const x = 26 + i * 62;
      circle(g, x + 22, 26, 13, '#e8b48c');
      poly(g, [[x + 10, 40], [x + 34, 40], [x + 30, 52], [x + 14, 52]], '#3d5a80');
      line(g, x + 4, 62, x + 44, 62, '#c9971f', 7);
      poly(g, [[x + 44, 52], [x + 68, 44], [x + 68, 80], [x + 44, 72]], '#e9b949');
      rect(g, x + 18, 52, 4, 8, '#8a6d2b');
      rect(g, x + 26, 52, 4, 8, '#8a6d2b');
    }
  },

  jewelry(g) {
    // A plain gold band: no stone, so the BAND reading is a fair call.
    ring(g, 116, 56, 34, '#d4a017', 13);
    ring(g, 116, 56, 34, '#f2c94c', 6);
    ring(g, 116, 56, 26, '#b8860b', 2);
    line(g, 60, 90, 172, 90, '#d8cdb4', 3);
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

  cartrunk(g) {
    // Rear view of a car with the trunk lid open, luggage inside.
    rrect(g, 36, 40, 160, 34, 12, '#b3402a');
    poly(g, [[56, 40], [76, 20], [156, 20], [176, 40]], '#b3402a');
    rrect(g, 82, 24, 68, 12, '#bfe3f0');
    // The open lid, swung up above the rear.
    poly(g, [[44, 34], [64, 6], [168, 6], [188, 34]], '#7e2a1c');
    line(g, 44, 34, 188, 34, '#7e2a1c', 3);
    // A suitcase sitting in the open trunk.
    rrect(g, 96, 44, 40, 24, 6, '#2b5ea7');
    line(g, 96, 52, 136, 52, '#1d426f', 2);
    rect(g, 108, 38, 16, 6, '#1d426f');
    rect(g, 42, 56, 18, 9, '#f2c94c');
    rect(g, 172, 56, 18, 9, '#f2c94c');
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

  towercrane(g) {
    line(g, 60, 92, 60, 14, INK, 5);
    line(g, 72, 92, 72, 14, INK, 5);
    for (let y = 20; y < 88; y += 12) line(g, 60, y, 72, y + 10, INK, 2);
    line(g, 66, 14, 200, 14, '#b3402a', 5);
    poly(g, [[66, 14], [120, 14], [66, 34]], '#b3402a');
    line(g, 66, 14, 30, 14, '#b3402a', 5);
    rect(g, 22, 8, 18, 12, INK);
    line(g, 176, 14, 176, 52, INK, 2);
    // A steel beam hanging from the hook, visibly being raised.
    line(g, 172, 14, 172, 52, INK, 2);
    line(g, 180, 14, 180, 52, INK, 2);
    rect(g, 148, 52, 56, 9, '#e9b949');
    line(g, 176, 46, 176, 52, INK, 2);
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

  musicnote(g) {
    for (let i = 0; i < 5; i += 1) line(g, 24, 26 + i * 9, 208, 26 + i * 9, INK, 1);
    ellipse(g, 84, 62, 11, 8, INK);
    line(g, 94, 62, 94, 22, INK, 3);
    curve(g, 94, 22, 112, 26, 112, 42, INK, 3);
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

  metalnail(g) {
    rect(g, 30, 76, 172, 12, '#a9803e');
    g.save();
    g.translate(116, 56);
    g.rotate(-0.35);
    // A short, broad-headed upholstery tack, not a long nail.
    rect(g, -6, -16, 12, 32, '#8b93a3');
    rect(g, -18, -26, 36, 12, '#6f7686');
    poly(g, [[-6, 16], [6, 16], [0, 26]], '#6f7686');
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

  ribbon(g) {
    poly(g, [[110, 50], [52, 22], [52, 78]], '#e58bb1');
    poly(g, [[122, 50], [180, 22], [180, 78]], '#e58bb1');
    circle(g, 116, 50, 12, '#c95f8b');
    poly(g, [[108, 58], [96, 92], [110, 92]], '#e58bb1');
    poly(g, [[124, 58], [136, 92], [122, 92]], '#e58bb1');
    circle(g, 76, 50, 4, '#fffaf0');
    circle(g, 156, 50, 4, '#fffaf0');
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
    // The sore bump sits on the lower lid, clear of the stamp corner.
    circle(g, 150, 74, 7, '#b3402a');
    line(g, 150, 74, 150, 84, '#b3402a', 2);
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

  vault(g) {
    rrect(g, 52, 16, 128, 72, 8, '#6f7686');
    rrect(g, 60, 24, 112, 56, 5, '#8b93a3');
    text(g, 'RESERVE', 116, 32, 9, INK);
    circle(g, 116, 54, 20, '#d8cdb4');
    ring(g, 116, 54, 20, INK, 3);
    circle(g, 116, 54, 6, INK);
    for (let k = 0; k < 4; k += 1) {
      const a = (k / 4) * Math.PI * 2;
      line(g, 116 + Math.cos(a) * 8, 54 + Math.sin(a) * 8, 116 + Math.cos(a) * 16, 54 + Math.sin(a) * 16, INK, 3);
    }
    rect(g, 66, 88, 28, 8, '#f2c94c');
    rect(g, 102, 88, 28, 8, '#f2c94c');
    rect(g, 138, 88, 28, 8, '#f2c94c');
    line(g, 60, 24, 60, 80, INK, 2);
  },

  suitcase(g) {
    rrect(g, 66, 24, 100, 62, 8, '#7a4a21');
    line(g, 100, 24, 100, 86, '#4a2f16', 4);
    line(g, 132, 24, 132, 86, '#4a2f16', 4);
    rect(g, 104, 14, 24, 10, '#4a2f16');
    rrect(g, 66, 48, 100, 12, 2, '#8a5a2b');
    rect(g, 66, 86, 100, 6, '#4a2f16');
    circle(g, 82, 92, 5, INK);
    circle(g, 150, 92, 5, INK);
  },

  boardgame(g) {
    rrect(g, 46, 16, 140, 68, 6, '#7a4a21');
    for (let r = 0; r < 4; r += 1) {
      for (let c = 0; c < 7; c += 1) {
        if ((r + c) % 2 === 0) rect(g, 54 + c * 18, 24 + r * 14, 18, 14, '#f6efdd');
      }
    }
    circle(g, 72, 31, 7, '#b3402a');
    circle(g, 126, 45, 7, '#2b5ea7');
    circle(g, 162, 59, 7, '#2e7d32');
    rrect(g, 188, 60, 20, 20, 3, '#fffaf0');
    circle(g, 193, 65, 2, INK);
    circle(g, 203, 65, 2, INK);
    circle(g, 198, 70, 2, INK);
    circle(g, 193, 75, 2, INK);
    circle(g, 203, 75, 2, INK);
  },

  deer(g) {
    ellipse(g, 108, 64, 48, 24, '#a9803e');
    line(g, 88, 84, 84, 98, '#a9803e', 5);
    line(g, 128, 84, 132, 98, '#a9803e', 5);
    curve(g, 148, 52, 164, 34, 168, 22, '#a9803e', 9);
    ellipse(g, 172, 16, 14, 9, '#a9803e');
    poly(g, [[180, 12], [192, 18], [180, 22]], '#a9803e');
    // Antlers.
    line(g, 164, 8, 156, -2, '#7a4a21', 3);
    line(g, 168, 6, 176, -4, '#7a4a21', 3);
    line(g, 156, -2, 148, 2, '#7a4a21', 2);
    circle(g, 176, 14, 2, INK);
    curve(g, 66, 70, 54, 64, 56, 54, '#fffaf0', 4);
  },

  skilift(g) {
    line(g, 16, 22, 216, 14, INK, 3);
    line(g, 60, 21, 60, 40, INK, 3);
    line(g, 150, 18, 150, 40, INK, 3);
    // Two chairs on the cable.
    rrect(g, 44, 40, 32, 26, 4, '#2b5ea7');
    rrect(g, 44, 40, 32, 8, 4, '#1d426f');
    rrect(g, 134, 40, 32, 26, 4, '#b3402a');
    rrect(g, 134, 40, 32, 8, 4, '#7e2a1c');
    line(g, 60, 66, 60, 84, INK, 3);
    line(g, 150, 66, 150, 84, INK, 3);
    poly(g, [[20, 96], [60, 82], [100, 96]], '#eef1f5');
    poly(g, [[130, 96], [170, 82], [210, 96]], '#eef1f5');
  },

  hose(g) {
    ring(g, 104, 52, 32, '#2e7d32', 9);
    ring(g, 104, 52, 20, '#2e7d32', 9);
    ring(g, 104, 52, 8, '#2e7d32', 9);
    line(g, 136, 52, 168, 34, '#2e7d32', 9);
    rect(g, 166, 22, 22, 12, '#8b93a3');
    circle(g, 192, 28, 4, '#6f7686');
    line(g, 56, 92, 152, 92, '#d8cdb4', 4);
  },

  coppercoil(g) {
    rect(g, 52, 34, 128, 34, '#8a6d2b');
    for (let x = 60; x <= 172; x += 12) line(g, x, 34, x, 68, '#e9a13b', 6);
    rect(g, 40, 30, 14, 42, '#6f7686');
    rect(g, 178, 30, 14, 42, '#6f7686');
    curve(g, 40, 40, 24, 30, 24, 52, '#e9a13b', 4);
    curve(g, 192, 60, 208, 70, 208, 48, '#e9a13b', 4);
  },

  playbill(g) {
    rrect(g, 72, 8, 88, 84, 4, '#fffaf0');
    g.strokeStyle = '#b3402a';
    g.lineWidth = 3;
    g.strokeRect(72, 8, 88, 84);
    poly(g, [[116, 16], [119, 24], [127, 25], [121, 31], [123, 39], [116, 35], [109, 39], [111, 31], [105, 25], [113, 24]], '#f2c94c');
    line(g, 84, 52, 148, 52, INK, 2);
    line(g, 84, 62, 148, 62, '#6f675a', 2);
    line(g, 84, 72, 128, 72, '#6f675a', 2);
    line(g, 84, 82, 148, 82, '#6f675a', 2);
  },

  sailboat(g) {
    line(g, 116, 12, 116, 66, INK, 4);
    poly(g, [[116, 16], [116, 56], [152, 56]], '#fffaf0');
    poly(g, [[112, 20], [112, 52], [82, 52]], '#e58bb1');
    poly(g, [[92, 66], [140, 66], [128, 82], [104, 82]], '#7a4a21');
    curve(g, 60, 88, 90, 82, 120, 88, '#7fb6c9', 4);
    curve(g, 130, 88, 160, 82, 196, 88, '#7fb6c9', 4);
    poly(g, [[116, 12], [132, 16], [116, 20]], '#b3402a');
  },

  speedometer(g) {
    circle(g, 116, 54, 40, '#fffaf0');
    ring(g, 116, 54, 40, INK, 4);
    for (let k = 0; k <= 8; k += 1) {
      const a = Math.PI * (1 + (k / 8));
      line(g, 116 + Math.cos(a) * 32, 54 + Math.sin(a) * 32, 116 + Math.cos(a) * 38, 54 + Math.sin(a) * 38, INK, 2);
    }
    line(g, 116, 54, 88, 34, '#b3402a', 4);
    circle(g, 116, 54, 5, INK);
    text(g, 'kn', 116, 76, 11, INK);
  },

  woodknot(g) {
    rrect(g, 28, 22, 176, 56, 6, '#c98f4e');
    line(g, 28, 34, 204, 34, '#a9803e', 2);
    line(g, 28, 66, 204, 66, '#a9803e', 2);
    ellipse(g, 116, 50, 22, 14, '#7a4a21');
    ellipse(g, 116, 50, 14, 9, '#5a3a1e');
    ellipse(g, 116, 50, 6, 4, '#3d2a12');
    line(g, 40, 44, 88, 44, '#a9803e', 2);
    line(g, 144, 56, 196, 56, '#a9803e', 2);
  },

  torchsong(g) {
    circle(g, 84, 40, 14, '#2b5ea7');
    rect(g, 80, 52, 8, 30, '#2b5ea7');
    line(g, 84, 82, 84, 94, INK, 3);
    line(g, 72, 94, 96, 94, INK, 3);
    // A heart and a note: a torch song.
    g.fillStyle = '#b3402a';
    g.beginPath();
    g.moveTo(160, 62);
    g.bezierCurveTo(142, 46, 146, 32, 160, 40);
    g.bezierCurveTo(174, 32, 178, 46, 160, 62);
    g.fill();
    ellipse(g, 196, 40, 7, 5, INK);
    line(g, 202, 40, 202, 14, INK, 3);
    line(g, 128, 20, 140, 8, '#f2c94c', 3);
    line(g, 128, 32, 142, 24, '#f2c94c', 3);
  },

  welding(g) {
    g.save();
    g.translate(92, 60);
    g.rotate(-0.5);
    rect(g, -8, -30, 16, 52, '#3d444f');
    rect(g, -12, -38, 24, 10, '#6f7686');
    g.restore();
    poly(g, [[84, 22], [96, 8], [108, 22], [96, 30]], '#bfe3f0');
    poly(g, [[90, 18], [96, 10], [102, 18], [96, 24]], '#fffaf0');
    circle(g, 60, 18, 3, '#f2a541');
    circle(g, 130, 12, 3, '#f2a541');
    circle(g, 150, 28, 2, '#f2a541');
    line(g, 150, 84, 190, 84, '#d8cdb4', 4);
    line(g, 156, 78, 184, 78, '#d8cdb4', 3);
  },

  messyroom(g) {
    rrect(g, 36, 56, 110, 30, 6, '#3d5a80');
    rect(g, 36, 48, 34, 12, '#fffaf0');
    rect(g, 146, 56, 50, 30, 6, '#7a4a21');
    circle(g, 60, 30, 9, '#b3402a');
    circle(g, 176, 24, 9, '#2e7d32');
    rrect(g, 120, 26, 34, 18, 3, '#f2c94c');
    line(g, 124, 34, 150, 34, INK, 2);
    poly(g, [[196, 44], [204, 60], [196, 76], [188, 60]], '#e58bb1');
    line(g, 40, 92, 192, 92, '#d8cdb4', 3);
  },

  checklist(g) {
    rrect(g, 76, 10, 80, 80, 6, '#fffaf0');
    g.strokeStyle = INK;
    g.lineWidth = 2;
    g.strokeRect(76, 10, 80, 80);
    rect(g, 104, 6, 24, 12, '#8b93a3');
    for (const [y, done] of [[30, true], [50, true], [70, false]]) {
      rect(g, 86, y - 6, 12, 12, done ? '#2e7d32' : '#d8cdb4');
      if (done) {
        line(g, 88, y, 92, y + 4, '#fffaf0', 2);
        line(g, 92, y + 4, 97, y - 5, '#fffaf0', 2);
      }
      line(g, 106, y, 146, y, '#6f675a', 2);
    }
  },

  chessking(g) {
    for (let r = 0; r < 4; r += 1) {
      for (let c = 0; c < 4; c += 1) {
        rect(g, 40 + c * 18, 28 + r * 18, 18, 18, (r + c) % 2 === 0 ? '#f6efdd' : INK);
      }
    }
    g.strokeStyle = INK;
    g.lineWidth = 2;
    g.strokeRect(40, 28, 72, 72);
    // The king, standing on the board's edge.
    ellipse(g, 168, 84, 24, 8, '#f2c94c');
    rect(g, 156, 46, 24, 38, '#f2c94c');
    line(g, 168, 40, 168, 26, '#f2c94c', 5);
    line(g, 160, 33, 176, 33, '#f2c94c', 5);
    circle(g, 168, 46, 12, '#e9a13b');
  },

  bankcheck(g) {
    rrect(g, 40, 18, 152, 64, 4, '#fffaf0');
    g.strokeStyle = INK;
    g.lineWidth = 2;
    g.strokeRect(40, 18, 152, 64);
    text(g, 'PAY TO', 76, 30, 9, '#6f675a');
    line(g, 96, 30, 176, 30, '#6f675a', 2);
    line(g, 52, 46, 150, 46, '#6f675a', 2);
    rrect(g, 140, 56, 40, 16, 2, '#d9efe9');
    text(g, '$120', 160, 64, 11, INK);
    circle(g, 62, 66, 10, '#b3402a');
    text(g, '$', 62, 67, 11, '#fffaf0');
    curve(g, 52, 76, 64, 70, 76, 76, INK, 2);
  },

  fundchart(g) {
    line(g, 40, 88, 196, 88, INK, 3);
    line(g, 40, 88, 40, 14, INK, 3);
    line(g, 48, 78, 88, 66, '#2e7d32', 4);
    line(g, 88, 66, 124, 46, '#2e7d32', 4);
    line(g, 124, 46, 168, 26, '#2e7d32', 4);
    circle(g, 168, 26, 6, '#2e7d32');
    circle(g, 176, 66, 9, '#f2c94c');
    text(g, '$', 176, 67, 11, '#8a6d2b');
    circle(g, 192, 74, 9, '#f2c94c');
    text(g, '$', 192, 75, 11, '#8a6d2b');
  },

  project(g) {
    // A jar being filled with coins: a project getting funded.
    rrect(g, 82, 40, 68, 50, 8, '#bfe3f0');
    g.strokeStyle = INK;
    g.lineWidth = 2;
    g.strokeRect(82, 40, 68, 50);
    circle(g, 104, 22, 8, '#f2c94c');
    circle(g, 128, 14, 8, '#f2c94c');
    circle(g, 150, 24, 8, '#f2c94c');
    text(g, '$', 104, 23, 10, '#8a6d2b');
    text(g, '$', 128, 15, 10, '#8a6d2b');
    text(g, '$', 150, 25, 10, '#8a6d2b');
    // A sprout growing out of the jar.
    line(g, 116, 40, 116, 22, '#2e7d32', 3);
    ellipse(g, 106, 26, 8, 4, '#2e7d32');
    ellipse(g, 126, 22, 8, 4, '#2e7d32');
    ellipse(g, 116, 78, 30, 8, '#f2c94c');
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
