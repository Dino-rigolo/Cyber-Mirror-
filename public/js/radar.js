// Radar Chart Module
class RadarChart {
  constructor(canvas, ctx) {
    this.canvas = canvas;
    this.ctx = ctx;
    this.centerX = canvas.width / 2;
    this.centerY = canvas.height / 2;
    this.radius = Math.min(canvas.width, canvas.height) / 2 - 80;
  }

  // Draw radar chart
  draw(data, scores = null) {
    const themes = ['passwords', 'navigation', 'emails', 'social'];
    const values = themes.map(theme => data[theme] || 0);
    const labels = ['Mots de passe', 'Navigation', 'Phishing', 'Réseaux sociaux'];
    const maxScores = { passwords: 40, navigation: 30, emails: 20, social: 10 };
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A'];

    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Fond blanc
    this.ctx.fillStyle = '#ffffff';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Charger l'image de fond (toile d'araignée)
    const img = new Image();
    img.src = '/img/radar-background.png';
    img.onload = () => {
      this.ctx.globalAlpha = 0.08;
      this.ctx.drawImage(img, 0, 0, this.canvas.width, this.canvas.height);
      this.ctx.globalAlpha = 1;
      this.drawGrid(themes.length);
      this.drawPolygon(values, '#e52a1d', 'rgba(229, 42, 29, 0.15)');
      this.drawLabels(labels, themes.length);
      this.drawDataPoints(values, colors, labels, maxScores, themes);
    };
    img.onerror = () => {
      this.drawGrid(themes.length);
      this.drawPolygon(values, '#e52a1d', 'rgba(229, 42, 29, 0.15)');
      this.drawLabels(labels, themes.length);
      this.drawDataPoints(values, colors, labels, maxScores, themes);
    };
  }

  // Draw grid lines with spider web effect
  drawGrid(numAxes) {
    const levels = 5;
    const angleSlice = (Math.PI * 2) / numAxes;

    // === ÉTAPE 1: Dessiner les cercles concentriques (toile) ===
    this.ctx.strokeStyle = '#e0e0e0';
    this.ctx.lineWidth = 1;
    this.ctx.globalAlpha = 0.8;

    for (let level = 1; level <= levels; level++) {
      const levelRadius = (this.radius / levels) * level;

      this.ctx.beginPath();
      this.ctx.arc(this.centerX, this.centerY, levelRadius, 0, Math.PI * 2);
      this.ctx.stroke();
    }

    // === ÉTAPE 2: Dessiner les axes radiaux (rayons de la toile) ===
    this.ctx.strokeStyle = '#d0d0d0';
    this.ctx.lineWidth = 1.5;
    
    for (let i = 0; i < numAxes; i++) {
      const angle = angleSlice * i - Math.PI / 2;
      const x = this.centerX + this.radius * Math.cos(angle);
      const y = this.centerY + this.radius * Math.sin(angle);
      
      this.ctx.beginPath();
      this.ctx.moveTo(this.centerX, this.centerY);
      this.ctx.lineTo(x, y);
      this.ctx.stroke();
    }

    // === ÉTAPE 3: Dessiner le cercle central (nœud de la toile) ===
    this.ctx.fillStyle = '#d0d0d0';
    this.ctx.beginPath();
    this.ctx.arc(this.centerX, this.centerY, 4, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.globalAlpha = 1;
  }

  // Draw data polygon
  drawPolygon(values, lineColor, fillColor) {
    const numAxes = values.length;
    const angleSlice = (Math.PI * 2) / numAxes;

    this.ctx.fillStyle = fillColor;
    this.ctx.strokeStyle = lineColor;
    this.ctx.lineWidth = 2;
    this.ctx.globalAlpha = 0.6;

    this.ctx.beginPath();
    for (let i = 0; i < numAxes; i++) {
      const angle = angleSlice * i - Math.PI / 2;
      const r = (values[i] || 0) * this.radius;
      const x = this.centerX + r * Math.cos(angle);
      const y = this.centerY + r * Math.sin(angle);
      i === 0 ? this.ctx.moveTo(x, y) : this.ctx.lineTo(x, y);
    }
    this.ctx.closePath();
    this.ctx.fill();

    this.ctx.globalAlpha = 1;
    this.ctx.stroke();
  }

  // Calculate color based on risk level (0 = green/low risk, 1 = red/high risk)
  getRiskColor(value) {
    // value is between 0 and 1
    if (value < 0.33) {
      // Green (low risk): #2D4F48
      return '#2D4F48';
    } else if (value < 0.66) {
      // Orange (medium risk): #FFA500
      return '#FFA500';
    } else {
      // Red (high risk): #e52a1d
      return '#e52a1d';
    }
  }

  // Draw data points with scores
  drawDataPoints(values, colors, labels, maxScores, themes) {
    const numAxes = values.length;
    const angleSlice = (Math.PI * 2) / numAxes;

    values.forEach((value, i) => {
      const angle = angleSlice * i - Math.PI / 2;
      const r = value * this.radius;
      const x = this.centerX + r * Math.cos(angle);
      const y = this.centerY + r * Math.sin(angle);

      // Get color based on risk level
      const pointColor = this.getRiskColor(value);

      // Draw point
      this.ctx.fillStyle = pointColor;
      this.ctx.beginPath();
      this.ctx.arc(x, y, 5, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.strokeStyle = '#fff';
      this.ctx.lineWidth = 2;
      this.ctx.stroke();
      
      // Draw score next to point
      const maxScore = maxScores[themes[i]] || 0;
      const actualScore = Math.round(value * maxScore);
      const scoreText = `${actualScore}/${maxScore}`;
      
      this.ctx.font = 'bold 12px "Poppins", sans-serif';
      this.ctx.textAlign = 'center';
      this.ctx.textBaseline = 'middle';
      this.ctx.fillStyle = pointColor;
      
      // Position score text slightly offset from the point
      const offsetDistance = 25;
      const scoreX = this.centerX + (r + offsetDistance) * Math.cos(angle);
      const scoreY = this.centerY + (r + offsetDistance) * Math.sin(angle);
      
      this.ctx.fillText(scoreText, scoreX, scoreY);
    });
  }

  // Draw labels with proper font
  drawLabels(labels, numAxes) {
    const angleSlice = (Math.PI * 2) / numAxes;

    this.ctx.font = 'bold 14px "Medula One", cursive';
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillStyle = '#2D4F48';

    labels.forEach((label, i) => {
      const angle = angleSlice * i - Math.PI / 2;
      const x = this.centerX + (this.radius + 60) * Math.cos(angle);
      const y = this.centerY + (this.radius + 60) * Math.sin(angle);

      this.ctx.save();
      this.ctx.translate(x, y);
      this.ctx.fillText(label, 0, 0);
      this.ctx.restore();
    });
  }
}

