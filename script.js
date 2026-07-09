document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. MOBILE NAVIGATION MENU
  // ==========================================
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  // Close mobile menu when clicking nav links
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });

  // ==========================================
  // 2. LIGHT / DARK THEME TOGGLE
  // ==========================================
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('portfolio-theme');

  // Set initial theme based on local storage or system preference
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.body.classList.add('dark-theme');
  }

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    
    // Redraw canvas if active to adjust theme colors
    drawDashboard();
  });

  // ==========================================
  // 3. CUSTOM MOUSE CURSOR TRAILER
  // ==========================================
  const cursorOuter = document.getElementById('custom-cursor');
  const cursorInner = document.getElementById('custom-cursor-dot');
  let outerX = 0, outerY = 0; // Current position of outer circle
  let targetX = 0, targetY = 0; // Position of mouse
  
  if (cursorOuter && cursorInner) {
    document.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      // Immediately place the inner dot
      cursorInner.style.left = `${targetX}px`;
      cursorInner.style.top = `${targetY}px`;
    });

    // Lagged outer cursor animation (smooth interpolation)
    const animateCursor = () => {
      const ease = 0.15; // Speed of outer cursor catch-up
      outerX += (targetX - outerX) * ease;
      outerY += (targetY - outerY) * ease;
      
      cursorOuter.style.left = `${outerX}px`;
      cursorOuter.style.top = `${outerY}px`;
      
      requestAnimationFrame(animateCursor);
    };
    animateCursor();

    // Visual hover reactions
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .tab-btn, .dash-btn, canvas');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorOuter.style.transform = 'translate(-50%, -50%) scale(1.6)';
        cursorOuter.style.borderColor = 'var(--accent-light)';
        cursorOuter.style.backgroundColor = 'rgba(230, 178, 180, 0.15)';
      });
      el.addEventListener('mouseleave', () => {
        cursorOuter.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorOuter.style.borderColor = 'var(--cursor-color)';
        cursorOuter.style.backgroundColor = 'transparent';
      });
    });
  }

  // ==========================================
  // 4. SCROLL REVEAL (INTERSECTION OBSERVER)
  // ==========================================
  const reveals = document.querySelectorAll('.reveal');
  
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once revealed, no need to keep observing
        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    root: null, // Viewport
    threshold: 0.15 // 15% visible
  });

  reveals.forEach(revealEl => {
    revealObserver.observe(revealEl);
  });

  // ==========================================
  // 5. PROJECT CASE STUDIES & MODALS
  // ==========================================
  const projectDetails = {
    greenchef: {
      title: "Green Chef Operational Execution Enhancement",
      date: "Business Analytics Consulting Project (Spring 2026)",
      tags: ["Retention Modeling", "KPIs", "LLM Insights", "Executive Dashboard"],
      body: `
        <p><strong>Overview:</strong> Managed customer churn insights for a subset of 100K+ subscription customers by analyzing operational timelines, customer sentiment reviews, and transactional patterns.</p>
        <h4 class="modal-list-title">Key Accomplishments:</h4>
        <ul class="modal-list">
          <li>Mapped 5+ operational KPIs (delivery time, recipe satisfaction, box pricing, ingredient condition, delivery accuracy) into a single, unified database schema.</li>
          <li>Constructed an AI-powered insights engine using Large Language Models to read customer sentiment comments and summarize root-cause issues for weekly operations teams.</li>
          <li>Estimated the business financial impact: showing a 1% decrease in churn could retain $4.68M in gross revenues and generate $1.17M in net margins.</li>
        </ul>
        <p><strong>Technologies:</strong> Python (pandas, scikit-learn), Tableau Desktop, PostgreSQL, OpenAI API, Excel Financial Modeling.</p>
      `
    },
    studentfinancial: {
      title: "Student Financial Well-Being Analytics",
      date: "Academic Dashboard & Survey Project (2025)",
      tags: ["Tableau", "Excel Data Modeling", "Student Demographics", "Statistical Analysis"],
      body: `
        <p><strong>Overview:</strong> Analyzed financial stressors and budgeting behaviors of 127 Virginia Tech students to deliver policies addressing dining habits, employment, and student retention.</p>
        <h4 class="modal-list-title">Key Accomplishments:</h4>
        <ul class="modal-list">
          <li>Cleaned and structured raw survey data, addressing missing records and aligning demographic metrics via Excel PowerQuery.</li>
          <li>Designed 7 interactive Tableau dashboards using heatmaps, box plots, and scatter diagrams to visually compare spending categories against family income brackets.</li>
          <li>Proposed recommendations that focus on budgeting app sponsorships and dining-hall meal plan flexibility.</li>
        </ul>
        <p><strong>Technologies:</strong> Tableau, Excel Solver, Pivot Tables, Survey Data Ethics, Demographic Classification.</p>
      `
    },
    climate: {
      title: "Agricultural Adaptation Prediction & Climate Risk Analytics",
      date: "Data Science Model (2024)",
      tags: ["Python", "PCA", "K-Means Clustering", "Risk Assessment"],
      body: `
        <p><strong>Overview:</strong> Built predictive classification models using 5,000+ observations and 20 climate variables to assess agricultural adaptation needs under shifting environments.</p>
        <h4 class="modal-list-title">Key Accomplishments:</h4>
        <ul class="modal-list">
          <li>Performed Principal Component Analysis (PCA) to reduce 20 multi-collinear variables down to 4 principal components, preserving 85% of variance.</li>
          <li>Designed unsupervised K-Means Clustering algorithms to segment geographical farm regions into three distinct risk tiers.</li>
          <li>Implemented classification algorithms (Random Forest & Logistic Regression) yielding 88% predictive accuracy for climate adaptation success.</li>
        </ul>
        <p><strong>Technologies:</strong> Python (scikit-learn, numpy, matplotlib, seaborn), Jupyter Notebooks, PCA, Clustering algorithms.</p>
      `
    },
    bookmot: {
      title: "Data Science Intern at Bookmot.com",
      date: "Professional Internship (May 2023 – July 2023)",
      tags: ["Business Intelligence", "SQL Databases", "Data Quality", "Reporting Dashboard"],
      body: `
        <p><strong>Overview:</strong> Collaborated with web analytics teams to support business reporting, operational data sanity checks, and KPI tracking for executive committees.</p>
        <h4 class="modal-list-title">Key Accomplishments:</h4>
        <ul class="modal-list">
          <li>Wrote custom SQL procedures to aggregate user activity datasets, tracking page load metrics and bounce percentages.</li>
          <li>Identified and corrected key data collection discrepancies, increasing operational data reliability by 14%.</li>
          <li>Built weekly executive dashboards detailing performance trends and channel acquisition metrics.</li>
        </ul>
        <p><strong>Technologies:</strong> SQL (MySQL), Python (pandas), Microsoft Power BI, Google Analytics API.</p>
      `
    }
  };

  const modalOverlay = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-project-title');
  const modalDate = document.getElementById('modal-project-date');
  const modalTags = document.getElementById('modal-project-tags');
  const modalBody = document.getElementById('modal-project-body');

  const openProjectModal = (projectId) => {
    const data = projectDetails[projectId];
    if (!data) return;

    modalTitle.textContent = data.title;
    modalDate.textContent = data.date;
    
    // Clear & populate tags
    modalTags.innerHTML = '';
    data.tags.forEach(tag => {
      const span = document.createElement('span');
      span.className = 'project-tag';
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    // Populate body HTML
    modalBody.innerHTML = data.body;
    
    // Show modal overlay
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Disable page scrolling
  };

  const closeProjectModal = () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = ''; // Re-enable page scrolling
  };

  // Add click events to project cards
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const projId = card.getAttribute('data-project');
      openProjectModal(projId);
    });
  });

  // Close modal click triggers
  modalClose.addEventListener('click', closeProjectModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeProjectModal();
  });

  // Escape key closes modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeProjectModal();
    }
  });

  // ==========================================
  // 6. INTERACTIVE ANALYTICS HUB WIDGET
  // ==========================================
  const canvas = document.getElementById('analytics-canvas');
  const ctx = canvas.getContext('2d');
  const hintText = document.getElementById('canvas-hint');
  
  // Dashboard indicators
  const modelNameEl = document.getElementById('dashboard-model-name');
  const stat1Val = document.getElementById('stat-1');
  const stat2Val = document.getElementById('stat-2');
  const stat3Val = document.getElementById('stat-3');
  const stat1Lbl = document.getElementById('lbl-1');
  const stat2Lbl = document.getElementById('lbl-2');
  const stat3Lbl = document.getElementById('lbl-3');

  // Control buttons
  const regressionTabBtn = document.getElementById('tab-regression');
  const clusteringTabBtn = document.getElementById('tab-clustering');
  const addPointsBtn = document.getElementById('dash-random-btn');
  const clearBtn = document.getElementById('dash-clear-btn');

  // Interactive state
  let currentMode = 'regression'; // 'regression' or 'clustering'
  let dataPoints = []; // Plotted points coordinates normalized between 0.0 and 1.0

  // Pre-configured centroids for clustering (colors matching theme palette)
  const clusters = [
    { name: 'Cluster A (Pink)', color: '#e5aaa6', darkColor: '#b87c7e', x: 0.25, y: 0.35 },
    { name: 'Cluster B (Gold)', color: '#f4d068', darkColor: '#d4af37', x: 0.70, y: 0.25 },
    { name: 'Cluster C (Purple)', color: '#b9a5c9', darkColor: '#8a6fa0', x: 0.50, y: 0.75 }
  ];

  // Initialize and size the canvas for retina/high-DPI screens
  const resizeCanvas = () => {
    const rect = canvas.parentNode.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    
    // Size canvas width/height to CSS attributes
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    
    // Scale drawings accordingly
    ctx.scale(dpr, dpr);
    
    // Redraw
    drawDashboard();
  };

  // Re-size helper
  window.addEventListener('resize', resizeCanvas);

  // Normalize points on canvas click
  canvas.addEventListener('mousedown', (e) => {
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    
    // Normalize coordinates to [0, 1] range
    const normX = clickX / rect.width;
    const normY = clickY / rect.height;
    
    dataPoints.push({ x: normX, y: normY });
    
    // Hide instructions if active
    if (hintText) {
      hintText.style.opacity = '0';
    }
    
    // Recalculate and draw
    drawDashboard();
  });

  // Calculate Linear Regression variables
  const calculateRegression = () => {
    const n = dataPoints.length;
    if (n < 2) return null;
    
    let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
    
    dataPoints.forEach(p => {
      sumX += p.x;
      sumY += p.y;
      sumXY += p.x * p.y;
      sumXX += p.x * p.x;
    });
    
    // Slope (m)
    const numeratorM = (n * sumXY) - (sumX * sumY);
    const denominatorM = (n * sumXX) - (sumX * sumX);
    
    if (Math.abs(denominatorM) < 0.00001) return null; // Avoid division by zero
    
    const slope = numeratorM / denominatorM;
    
    // Intercept (c)
    const intercept = (sumY - (slope * sumX)) / n;
    
    // Calculate R-Squared (coefficient of determination)
    const meanY = sumY / n;
    let totalSumSquares = 0;
    let residualSumSquares = 0;
    
    dataPoints.forEach(p => {
      const predY = (slope * p.x) + intercept;
      totalSumSquares += Math.pow(p.y - meanY, 2);
      residualSumSquares += Math.pow(p.y - predY, 2);
    });
    
    let rSquared = 1;
    if (totalSumSquares > 0.0001) {
      rSquared = 1 - (residualSumSquares / totalSumSquares);
    }
    
    return { slope, intercept, rSquared };
  };

  // Assign data points to the closest cluster centroid
  const assignClusters = () => {
    const results = [0, 0, 0]; // Counts for A, B, C
    
    const assignments = dataPoints.map(p => {
      let minDistance = Infinity;
      let closestClusterIndex = 0;
      
      clusters.forEach((centroid, idx) => {
        const dist = Math.pow(p.x - centroid.x, 2) + Math.pow(p.y - centroid.y, 2);
        if (dist < minDistance) {
          minDistance = dist;
          closestClusterIndex = idx;
        }
      });
      
      results[closestClusterIndex]++;
      return closestClusterIndex;
    });
    
    return { results, assignments };
  };

  // Main drawing engine
  const drawDashboard = () => {
    const width = canvas.width / (window.devicePixelRatio || 1);
    const height = canvas.height / (window.devicePixelRatio || 1);
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    const isDarkTheme = document.body.classList.contains('dark-theme');
    
    // Color schemes
    const gridColor = isDarkTheme ? '#1e111a' : '#fcf0f2';
    const axisColor = isDarkTheme ? '#3b202e' : '#e3c1c3';
    const pointBorderColor = isDarkTheme ? '#e5aaa6' : '#b87c7e';
    const lineColor = isDarkTheme ? '#f4d068' : '#d4af37';
    
    // 1. Draw Grid System
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    
    const gridSpacing = 40;
    for (let x = 0; x < width; x += gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    
    for (let y = 0; y < height; y += gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    
    // 2. Draw Main Axes
    ctx.strokeStyle = axisColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(30, 0);
    ctx.lineTo(30, height - 30);
    ctx.lineTo(width, height - 30);
    ctx.stroke();

    // 3. Draw depending on selected analytics mode
    if (currentMode === 'regression') {
      // Linear Regression Mode
      const regression = calculateRegression();
      
      if (regression && dataPoints.length >= 2) {
        // Draw regression line
        ctx.strokeStyle = lineColor;
        ctx.lineWidth = 3;
        ctx.shadowColor = lineColor;
        ctx.shadowBlur = 10;
        
        ctx.beginPath();
        // Start of regression line
        const startXNorm = 0;
        const startYNorm = regression.slope * startXNorm + regression.intercept;
        // End of regression line
        const endXNorm = 1;
        const endYNorm = regression.slope * endXNorm + regression.intercept;
        
        // Map normalized coordinates back to canvas dimensions
        const startX = 30 + startXNorm * (width - 60);
        const startY = 30 + startYNorm * (height - 60);
        const endX = 30 + endXNorm * (width - 60);
        const endY = 30 + endYNorm * (height - 60);
        
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
        
        // Reset shadow
        ctx.shadowBlur = 0;
        
        // Update stats
        stat1Val.textContent = regression.slope.toFixed(2);
        stat2Val.textContent = regression.intercept.toFixed(2);
        stat3Val.textContent = regression.rSquared.toFixed(3);
      } else {
        // Not enough points
        stat1Val.textContent = '-';
        stat2Val.textContent = '-';
        stat3Val.textContent = '-';
      }
      
      // Draw standard data points
      dataPoints.forEach(p => {
        const x = 30 + p.x * (width - 60);
        const y = 30 + p.y * (height - 60);
        
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fillStyle = isDarkTheme ? '#140b10' : '#fffbfb';
        ctx.fill();
        ctx.strokeStyle = pointBorderColor;
        ctx.lineWidth = 2.5;
        ctx.stroke();
      });
      
    } else {
      // K-Means Clustering Mode
      const clustering = assignClusters();
      
      // Draw cluster centroids
      clusters.forEach((centroid, idx) => {
        const cX = 30 + centroid.x * (width - 60);
        const cY = 30 + centroid.y * (height - 60);
        const color = isDarkTheme ? centroid.color : centroid.darkColor;
        
        // Draw Centroid Marker (Crosshair + circle)
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cX, cY, 12, 0, Math.PI * 2);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(cX - 18, cY);
        ctx.lineTo(cX + 18, cY);
        ctx.moveTo(cX, cY - 18);
        ctx.lineTo(cX, cY + 18);
        ctx.stroke();
        
        // Centroid center dot
        ctx.beginPath();
        ctx.arc(cX, cY, 4, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      });
      
      // Draw cluster-colored data points
      dataPoints.forEach((p, index) => {
        const x = 30 + p.x * (width - 60);
        const y = 30 + p.y * (height - 60);
        const clusterIndex = clustering.assignments[index];
        const cluster = clusters[clusterIndex];
        const color = isDarkTheme ? cluster.color : cluster.darkColor;
        
        // Draw connection line to centroid
        ctx.strokeStyle = isDarkTheme ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(30 + cluster.x * (width - 60), 30 + cluster.y * (height - 60));
        ctx.stroke();
        ctx.setLineDash([]); // Reset dashed line
        
        // Draw point
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.strokeStyle = isDarkTheme ? '#140b10' : '#fffbfb';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });
      
      // Update cluster count stats
      stat1Val.textContent = clustering.results[0];
      stat2Val.textContent = clustering.results[1];
      stat3Val.textContent = clustering.results[2];
    }
  };

  // Tab selections
  regressionTabBtn.addEventListener('click', () => {
    if (currentMode === 'regression') return;
    
    currentMode = 'regression';
    regressionTabBtn.classList.add('active');
    clusteringTabBtn.classList.remove('active');
    
    // Update labels and title
    modelNameEl.textContent = "Linear Regression Model";
    stat1Lbl.textContent = "Slope (m)";
    stat2Lbl.textContent = "Intercept (c)";
    stat3Lbl.textContent = "R² Score";
    
    drawDashboard();
  });

  clusteringTabBtn.addEventListener('click', () => {
    if (currentMode === 'clustering') return;
    
    currentMode = 'clustering';
    clusteringTabBtn.classList.add('active');
    regressionTabBtn.classList.remove('active');
    
    // Update labels and title
    modelNameEl.textContent = "K-Means Clustering Segments";
    stat1Lbl.textContent = "Cluster A (Pink)";
    stat2Lbl.textContent = "Cluster B (Gold)";
    stat3Lbl.textContent = "Cluster C (Purple)";
    
    drawDashboard();
  });

  // Action Buttons
  clearBtn.addEventListener('click', () => {
    dataPoints = [];
    if (hintText) {
      hintText.style.opacity = '1';
    }
    drawDashboard();
  });

  addPointsBtn.addEventListener('click', () => {
    // Generate trending random points based on the selected mode
    if (currentMode === 'regression') {
      // Linear regression trend: y = 0.5x + 0.2 + noise
      for (let i = 0; i < 8; i++) {
        const x = 0.15 + Math.random() * 0.7;
        const noise = (Math.random() - 0.5) * 0.18;
        // Math coordinates: invert Y because canvas (0,0) is top-left
        // Let's create a positive mathematical slope (goes from bottom-left to top-right)
        // In canvas coordinates, that means small X has large Y, large X has small Y.
        // So Y_canvas = 0.8 - 0.5 * X + noise
        const y = Math.max(0.1, Math.min(0.9, 0.8 - (0.5 * x) + noise));
        dataPoints.push({ x, y });
      }
    } else {
      // Clustering nodes: center points around centroid distributions
      const centroidIdx = Math.floor(Math.random() * 3);
      const targetCentroid = clusters[centroidIdx];
      
      for (let i = 0; i < 5; i++) {
        const scatterRange = 0.12;
        const x = Math.max(0.08, Math.min(0.92, targetCentroid.x + (Math.random() - 0.5) * scatterRange));
        const y = Math.max(0.08, Math.min(0.92, targetCentroid.y + (Math.random() - 0.5) * scatterRange));
        dataPoints.push({ x, y });
      }
    }
    
    if (hintText) {
      hintText.style.opacity = '0';
    }
    drawDashboard();
  });

  // Setup initial layout sizing
  setTimeout(resizeCanvas, 100);
});
