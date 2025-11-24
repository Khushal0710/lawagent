class LegalEyecatchAnimation {
  constructor() {
    this.canvas = document.getElementById("eyecatch-canvas");
    this.ctx = this.canvas.getContext("2d");
    this.animationId = null;
    this.startTime = null;
    this.phase = "particles"; // particles -> scan -> pulse -> reveal -> loop
    this.particles = [];
    this.legalIcons = [];
    this.scanPosition = 0;
    this.pulseIntensity = 0;
    this.revealProgress = 0;
    this.loopDelay = 0;
    this.animationComplete = false;

    this.setupCanvas();
    this.initializeParticles();
    this.initializeLegalIcons();
    this.startAnimation();
    this.setupNavigation();
  }

  setupCanvas() {
    const rect = this.canvas.getBoundingClientRect();
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.centerX = this.canvas.width / 2;
    this.centerY = this.canvas.height / 2;
    this.eyeRadius = Math.min(this.canvas.width, this.canvas.height) * 0.15;
    this.irisRadius = this.eyeRadius * 0.6;
  }

  setupNavigation() {
    // Add click handler to navigate to home page after animation completes
    document.addEventListener("click", () => {
      if (this.animationComplete) {
        this.navigateToHome();
      } else {
        // Restart animation if clicked during animation
        this.phase = "particles";
        this.startTime = null;
        this.revealProgress = 0;
        this.animationComplete = false;
        this.initializeParticles();
      }
    });

    // Add keyboard navigation
    document.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (this.animationComplete) {
          this.navigateToHome();
        }
      }
    });

    // Auto-navigate after animation completes and holds for 3 seconds
    setTimeout(() => {
      if (this.animationComplete) {
        this.showNavigationHint();
      }
    }, 8000); // Total animation time + hold time
  }

  navigateToHome() {
    // Smooth fade transition to home page
    document.body.style.transition = "opacity 0.5s ease";
    document.body.style.opacity = "0";

    setTimeout(() => {
      window.location.href = "home.html";
    }, 500);
  }

  showNavigationHint() {
    // Create navigation hint overlay
    const hint = document.createElement("div");
    hint.innerHTML = `
            <div style="
                position: fixed;
                bottom: 50px;
                left: 50%;
                transform: translateX(-50%);
                background: rgba(255, 255, 255, 0.1);
                border: 1px solid rgba(255, 255, 255, 0.3);
                border-radius: 8px;
                padding: 1rem 2rem;
                color: white;
                font-family: Arial, sans-serif;
                backdrop-filter: blur(10px);
                animation: fadeInUp 0.5s ease;
                z-index: 1000;
            ">
                Click anywhere or press Enter to continue
            </div>
        `;

    // Add fadeInUp animation
    const style = document.createElement("style");
    style.textContent = `
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateX(-50%) translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateX(-50%) translateY(0);
                }
            }
        `;
    document.head.appendChild(style);
    document.body.appendChild(hint);

    // Auto-navigate after 5 seconds if no interaction
    setTimeout(() => {
      this.navigateToHome();
    }, 5000);
  }

  initializeParticles() {
    this.particles = [];
    const particleCount = 120;

    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount;
      const distance = this.eyeRadius * (2 + Math.random() * 2);

      this.particles.push({
        startX: this.centerX + Math.cos(angle) * distance,
        startY: this.centerY + Math.sin(angle) * distance,
        targetX:
          this.centerX +
          Math.cos(angle) * this.irisRadius * (0.3 + Math.random() * 0.7),
        targetY:
          this.centerY +
          Math.sin(angle) * this.irisRadius * (0.3 + Math.random() * 0.7),
        currentX: 0,
        currentY: 0,
        size: 1 + Math.random() * 2,
        delay: Math.random() * 0.5,
      });
    }
  }

  initializeLegalIcons() {
    this.legalIcons = [];
    const iconCount = 24;

    for (let i = 0; i < iconCount; i++) {
      const angle = (Math.PI * 2 * i) / iconCount;
      const radius = this.irisRadius * (0.4 + Math.random() * 0.4);

      this.legalIcons.push({
        x: this.centerX + Math.cos(angle) * radius,
        y: this.centerY + Math.sin(angle) * radius,
        type: ["scales", "document", "gavel", "courthouse"][i % 4],
        size: 8 + Math.random() * 4,
        rotation: angle,
        opacity: 0,
      });
    }
  }

  easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  easeOutElastic(t) {
    const c4 = (2 * Math.PI) / 3;
    return t === 0
      ? 0
      : t === 1
      ? 1
      : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
  }

  drawEyeOutline() {
    this.ctx.strokeStyle = "#ffffff";
    this.ctx.lineWidth = 2;
    this.ctx.globalAlpha = 0.8;

    // Main eye shape
    this.ctx.beginPath();
    this.ctx.ellipse(
      this.centerX,
      this.centerY,
      this.eyeRadius * 1.2,
      this.eyeRadius * 0.8,
      0,
      0,
      Math.PI * 2
    );
    this.ctx.stroke();

    // Inner iris circle
    this.ctx.beginPath();
    this.ctx.arc(this.centerX, this.centerY, this.irisRadius, 0, Math.PI * 2);
    this.ctx.stroke();

    this.ctx.globalAlpha = 1;
  }

  drawLegalIcon(icon) {
    const { x, y, type, size, rotation, opacity } = icon;

    this.ctx.save();
    this.ctx.translate(x, y);
    this.ctx.rotate(rotation);
    this.ctx.strokeStyle = "#ffffff";
    this.ctx.lineWidth = 1;
    this.ctx.globalAlpha = opacity;

    const s = size / 2;

    switch (type) {
      case "scales":
        // Scales of justice
        this.ctx.beginPath();
        this.ctx.moveTo(0, -s);
        this.ctx.lineTo(0, s);
        this.ctx.moveTo(-s, -s / 2);
        this.ctx.lineTo(s, -s / 2);
        this.ctx.arc(-s / 2, -s / 2, s / 3, 0, Math.PI * 2);
        this.ctx.moveTo(s / 2 + s / 3, -s / 2);
        this.ctx.arc(s / 2, -s / 2, s / 3, 0, Math.PI * 2);
        this.ctx.stroke();
        break;

      case "document":
        // Document
        this.ctx.strokeRect(-s / 2, -s, s, s * 1.5);
        this.ctx.beginPath();
        this.ctx.moveTo(-s / 3, -s / 2);
        this.ctx.lineTo(s / 3, -s / 2);
        this.ctx.moveTo(-s / 3, 0);
        this.ctx.lineTo(s / 3, 0);
        this.ctx.stroke();
        break;

      case "gavel":
        // Gavel
        this.ctx.beginPath();
        this.ctx.rect(-s, -s / 3, s * 2, s / 2);
        this.ctx.moveTo(0, s / 3);
        this.ctx.lineTo(0, s);
        this.ctx.stroke();
        break;

      case "courthouse":
        // Courthouse
        this.ctx.beginPath();
        this.ctx.moveTo(0, -s);
        this.ctx.lineTo(-s, 0);
        this.ctx.lineTo(s, 0);
        this.ctx.closePath();
        this.ctx.stroke();
        this.ctx.strokeRect(-s / 2, 0, s, s / 2);
        break;
    }

    this.ctx.restore();
  }

  drawParticles(progress) {
    this.particles.forEach((particle) => {
      const adjustedProgress = Math.max(
        0,
        Math.min(1, (progress - particle.delay) / (1 - particle.delay))
      );
      const easedProgress = this.easeInOutCubic(adjustedProgress);

      particle.currentX =
        particle.startX + (particle.targetX - particle.startX) * easedProgress;
      particle.currentY =
        particle.startY + (particle.targetY - particle.startY) * easedProgress;

      this.ctx.fillStyle = "#ffffff";
      this.ctx.globalAlpha = easedProgress * 0.8;
      this.ctx.beginPath();
      this.ctx.arc(
        particle.currentX,
        particle.currentY,
        particle.size,
        0,
        Math.PI * 2
      );
      this.ctx.fill();
    });

    this.ctx.globalAlpha = 1;
  }

  drawScanLine(progress) {
    const scanY = this.centerY - this.eyeRadius + this.eyeRadius * 2 * progress;

    // Main scan line
    this.ctx.strokeStyle = "#ffffff";
    this.ctx.lineWidth = 3;
    this.ctx.globalAlpha = 0.9;
    this.ctx.beginPath();
    this.ctx.moveTo(this.centerX - this.eyeRadius * 1.2, scanY);
    this.ctx.lineTo(this.centerX + this.eyeRadius * 1.2, scanY);
    this.ctx.stroke();

    // Glow effect
    this.ctx.lineWidth = 8;
    this.ctx.globalAlpha = 0.3;
    this.ctx.stroke();

    this.ctx.globalAlpha = 1;
  }

  drawText() {
    const fontSize = Math.min(this.canvas.width, this.canvas.height) * 0.04;
    this.ctx.font = `${fontSize}px Arial, sans-serif`;
    this.ctx.fillStyle = "#ffffff";
    this.ctx.textAlign = "center";
    this.ctx.textBaseline = "middle";

    const text = "TezNyaya — Legal AI Platform";
    const textY = this.centerY + this.eyeRadius * 1.8;

    this.ctx.globalAlpha = this.revealProgress;
    this.ctx.fillText(text, this.centerX, textY);
    this.ctx.globalAlpha = 1;
  }

  animate(currentTime) {
    if (!this.startTime) this.startTime = currentTime;
    const elapsed = (currentTime - this.startTime) / 1000;

    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Always draw eye outline
    this.drawEyeOutline();

    // Phase management
    if (this.phase === "particles" && elapsed < 2.5) {
      const progress = elapsed / 2.5;
      this.drawParticles(progress);

      // Fade in legal icons as particles assemble
      this.legalIcons.forEach((icon) => {
        icon.opacity = Math.min(1, progress * 2);
        this.drawLegalIcon(icon);
      });
    } else if (this.phase === "particles") {
      this.phase = "scan";
      this.startTime = currentTime;
    } else if (this.phase === "scan" && elapsed < 1.0) {
      // Draw assembled particles and icons
      this.drawParticles(1);
      this.legalIcons.forEach((icon) => {
        icon.opacity = 1;
        this.drawLegalIcon(icon);
      });

      // Draw scanning line
      this.drawScanLine(elapsed);
    } else if (this.phase === "scan") {
      this.phase = "pulse";
      this.startTime = currentTime;
    } else if (this.phase === "pulse" && elapsed < 0.8) {
      // Draw everything
      this.drawParticles(1);
      this.legalIcons.forEach((icon) => {
        icon.opacity = 1;
        this.drawLegalIcon(icon);
      });

      // Pulse effect
      const pulseProgress = elapsed / 0.8;
      this.pulseIntensity = Math.sin(pulseProgress * Math.PI) * 0.3;

      this.ctx.strokeStyle = "#ffffff";
      this.ctx.lineWidth = 2 + this.pulseIntensity * 4;
      this.ctx.globalAlpha = 0.5 + this.pulseIntensity;
      this.ctx.beginPath();
      this.ctx.arc(
        this.centerX,
        this.centerY,
        this.irisRadius * (1 + this.pulseIntensity * 0.2),
        0,
        Math.PI * 2
      );
      this.ctx.stroke();
      this.ctx.globalAlpha = 1;
    } else if (this.phase === "pulse") {
      this.phase = "reveal";
      this.startTime = currentTime;
    } else if (this.phase === "reveal" && elapsed < 1.5) {
      // Draw everything
      this.drawParticles(1);
      this.legalIcons.forEach((icon) => {
        icon.opacity = 1;
        this.drawLegalIcon(icon);
      });

      // Reveal text
      this.revealProgress = this.easeInOutCubic(elapsed / 1.5);
      this.drawText();
    } else if (this.phase === "reveal") {
      this.phase = "hold";
      this.startTime = currentTime;
    } else if (this.phase === "hold" && elapsed < 2.0) {
      // Hold final state
      this.drawParticles(1);
      this.legalIcons.forEach((icon) => {
        icon.opacity = 1;
        this.drawLegalIcon(icon);
      });
      this.drawText();

      // Mark animation as complete
      if (!this.animationComplete) {
        this.animationComplete = true;
      }
    } else if (this.phase === "hold") {
      // Keep showing final state instead of restarting
      this.drawParticles(1);
      this.legalIcons.forEach((icon) => {
        icon.opacity = 1;
        this.drawLegalIcon(icon);
      });
      this.drawText();
    }

    this.animationId = requestAnimationFrame((time) => this.animate(time));
  }

  startAnimation() {
    this.animationId = requestAnimationFrame((time) => this.animate(time));
  }

  stopAnimation() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }
}

// Initialize animation when page loads
document.addEventListener("DOMContentLoaded", () => {
  const animation = new LegalEyecatchAnimation();

  // Handle window resize
  window.addEventListener("resize", () => {
    animation.setupCanvas();
  });
});
