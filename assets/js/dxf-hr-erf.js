/**
 * Pure-Frontend DXF Parser, Polygon HR/ERF Engine & Interactive Stope Viewer
 *
 * Zero external dependencies, zero CDN, 100% client-side browser parsing.
 * Extends calculators/hr-erf/ alongside calculator-hr-erf.js without modifying
 * any manual rectangle formulas or default values.
 */
(function (root) {
  "use strict";

  /* ========================================================================
     1. Bilingual i18n Dictionary (EN + Simplified Chinese)
     ======================================================================== */
  var DXF_I18N = {
    en: {
      "calc.mode.manual": "Manual Rectangle",
      "calc.mode.dxf": "DXF Stope Import (Local)",
      "dxf.section.kicker": "Local CAD Import · Arbitrary Stope Geometry",
      "dxf.section.title": "DXF Stope Face HR / ERF Analyzer",
      "dxf.section.lead": "Upload an ASCII DXF stope outline to inspect real irregular faces, pick any closed contour, and calculate Hydraulic Radius (HR) and 5° ray-casting ERF / Radius Factor (RF) directly beside manual rectangle mode.",
      "dxf.privacy": "100% browser-local parsing — your DXF file never leaves your device. Schematic educational tool only — not for design.",

      "dxf.upload.header": "DXF File Input (Local Only)",
      "dxf.upload.badge": "ASCII .DXF",
      "dxf.upload.dropTitle": "Drop a .dxf file here, or choose from device",
      "dxf.upload.dropSub": "Supports LWPOLYLINE, POLYLINE (2D/3D/Polyface), LINE, ARC, CIRCLE, and 3DFACE. Unsupported entities are skipped safely.",
      "dxf.upload.chooseBtn": "Choose DXF File",
      "dxf.upload.sampleBtn": "Load Sample DXF",
      "dxf.upload.downloadSample": "Download sample-stope.dxf",
      "dxf.upload.clearBtn": "Clear",
      "dxf.upload.unitsLabel": "DXF Units",
      "dxf.upload.unitM": "Metres (1×)",
      "dxf.upload.unitMM": "Millimetres → m (0.001×)",
      "dxf.upload.unitCM": "Centimetres → m (0.01×)",
      "dxf.upload.unitFT": "Feet → m (0.3048×)",

      "dxf.faces.header": "Detected Closed Faces",
      "dxf.faces.empty": "Upload a DXF file or load the built-in sample stope to select a closed face.",
      "dxf.faces.selectHint": "Click any face chip below or click directly inside a closed contour on the canvas.",

      "dxf.viewer.title": "DXF Stope Viewer — 1:1 Scale",
      "dxf.viewer.zoomInAria": "Zoom in",
      "dxf.viewer.zoomOutAria": "Zoom out",
      "dxf.viewer.fitBtn": "Fit All",
      "dxf.viewer.focusBtn": "Focus Face",
      "dxf.viewer.peakBtn": "Peak RF",
      "dxf.viewer.heatmapLabel": "Heatmap",
      "dxf.viewer.planeLabel": "View",
      "dxf.viewer.planeXY": "Plan XY",
      "dxf.viewer.planeXZ": "Section XZ",
      "dxf.viewer.planeYZ": "Section YZ",
      "dxf.viewer.planeTrue": "True Face",
      "dxf.viewer.canvasAria": "Interactive DXF stope viewer. Click a closed contour to select it, scroll to zoom, drag background to pan, or drag the gold probe inside the selected face.",
      "dxf.viewer.hint": "Click any closed face to compute HR & RF · Drag background to pan · Scroll or +/− to zoom · Click or drag the gold probe inside the selected face (Home resets to peak RF).",
      "dxf.viewer.emptyCanvas": "Load a .dxf file or click \"Load Sample DXF\" to inspect stope geometry.",

      "dxf.results.header": "Selected DXF Face Results",
      "dxf.results.hrLabel": "Hydraulic Radius (HR)",
      "dxf.results.hrSub": "Area / Perimeter",
      "dxf.results.rfLabel": "Radius Factor (RF)",
      "dxf.results.rfSub": "Peak 5° ERF inside face",
      "dxf.results.pointErf": "Probe Point ERF (n = 72, Δθ = 5°)",
      "dxf.results.probeCoords": "Probe Coordinates",
      "dxf.results.area": "Area (A)",
      "dxf.results.perimeter": "Perimeter (P)",
      "dxf.results.bounds": "Face Span (Δu × Δv)",
      "dxf.results.meta": "Layer / Source / Vertices",

      "dxf.compare.header": "Side-by-Side Comparison: Manual Rectangle vs. Selected DXF Face",
      "dxf.compare.metricCol": "Metric",
      "dxf.compare.manualCol": "Manual Rectangle Mode",
      "dxf.compare.dxfCol": "Selected DXF Face",
      "dxf.compare.deltaCol": "Difference (DXF − Manual)",
      "dxf.compare.metricHR": "Hydraulic Radius (HR)",
      "dxf.compare.metricRF": "Radius Factor (RF = max ERF)",
      "dxf.compare.metricArea": "Surface Area (A)",
      "dxf.compare.metricPerim": "Perimeter (P)",
      "dxf.compare.waiting": "Select a DXF face to compare live against your current manual rectangle settings.",
      "dxf.compare.formulaNote": "Identical formulas in both modes: HR = A / P and ERF = 0.5 / [(1/72) Σ (1/rθ)] at 5° ray intervals. Schematic educational tool only — not for design."
    },

    "zh-Hans": {
      "calc.mode.manual": "手动矩形模式",
      "calc.mode.dxf": "DXF 采场导入（本地解析）",
      "dxf.section.kicker": "本地 CAD 导入 · 任意采场暴露面",
      "dxf.section.title": "DXF 采场暴露面 HR / ERF 分析",
      "dxf.section.lead": "上传 ASCII DXF 采场轮廓，在浏览器本地解析并等比例显示各闭合面；点击选取任意一面即可按完全一致的公式计算水力半径（HR）与每 5° 射线法 ERF / 半径系数（RF），并与手动矩形模式并列对比。",
      "dxf.privacy": "100% 浏览器本地解析，DXF 文件绝不上传服务器。本工具仅为教学示意，不得用于工程设计。",

      "dxf.upload.header": "DXF 文件导入（仅本地处理）",
      "dxf.upload.badge": "ASCII .DXF",
      "dxf.upload.dropTitle": "拖拽 .dxf 文件至此处，或点击选择本地文件",
      "dxf.upload.dropSub": "支持 LWPOLYLINE、POLYLINE（2D/3D/多面网格）、LINE、ARC、CIRCLE 与 3DFACE；遇到暂不支持的实体会自动跳过并提示，不会崩溃。",
      "dxf.upload.chooseBtn": "选择 DXF 文件",
      "dxf.upload.sampleBtn": "加载示例 DXF",
      "dxf.upload.downloadSample": "下载 sample-stope.dxf",
      "dxf.upload.clearBtn": "清空",
      "dxf.upload.unitsLabel": "DXF 单位",
      "dxf.upload.unitM": "米 m（1×）",
      "dxf.upload.unitMM": "毫米 mm → m（0.001×）",
      "dxf.upload.unitCM": "厘米 cm → m（0.01×）",
      "dxf.upload.unitFT": "英尺 ft → m（0.3048×）",

      "dxf.faces.header": "识别到的闭合暴露面",
      "dxf.faces.empty": "请上传 DXF 文件或点击「加载示例 DXF」，随后点击任意闭合轮廓查看计算结果。",
      "dxf.faces.selectHint": "点击下方列表中的任意面，或在右侧画布上直接点击闭合轮廓即可切换。",

      "dxf.viewer.title": "DXF 采场视图 — 1:1 等比例",
      "dxf.viewer.zoomInAria": "放大视图",
      "dxf.viewer.zoomOutAria": "缩小视图",
      "dxf.viewer.fitBtn": "全局适配",
      "dxf.viewer.focusBtn": "居中当前面",
      "dxf.viewer.peakBtn": "最大 RF 点",
      "dxf.viewer.heatmapLabel": "热力图",
      "dxf.viewer.planeLabel": "投影",
      "dxf.viewer.planeXY": "平面 XY",
      "dxf.viewer.planeXZ": "剖面 XZ",
      "dxf.viewer.planeYZ": "剖面 YZ",
      "dxf.viewer.planeTrue": "当前面真平面",
      "dxf.viewer.canvasAria": "DXF 采场交互视图。点击闭合轮廓可选取暴露面，滚轮缩放，拖拽空白平移，拖动当前面内金色测点查看局部 ERF。",
      "dxf.viewer.hint": "点击任意闭合面计算 HR 与 RF · 拖拽背景平移 · 滚轮或 +/− 缩放 · 点击或拖动当前面内金色测点（Home 键回到最大 RF 点）。",
      "dxf.viewer.emptyCanvas": "请上传 .dxf 文件，或点击「加载示例 DXF」预览采场几何。",

      "dxf.results.header": "当前所选 DXF 暴露面结果",
      "dxf.results.hrLabel": "水力半径（HR）",
      "dxf.results.hrSub": "面积 / 周长",
      "dxf.results.rfLabel": "半径系数（RF）",
      "dxf.results.rfSub": "面内每 5° ERF 最大值",
      "dxf.results.pointErf": "测点 ERF（n = 72，每 5°）",
      "dxf.results.probeCoords": "测点坐标",
      "dxf.results.area": "面积 (A)",
      "dxf.results.perimeter": "周长 (P)",
      "dxf.results.bounds": "包络尺寸 (Δu × Δv)",
      "dxf.results.meta": "图层 / 来源 / 顶点数",

      "dxf.compare.header": "并列对比：手动矩形模式 vs. 当前 DXF 暴露面",
      "dxf.compare.metricCol": "指标",
      "dxf.compare.manualCol": "手动矩形模式",
      "dxf.compare.dxfCol": "当前 DXF 暴露面",
      "dxf.compare.deltaCol": "差值（DXF − 手动）",
      "dxf.compare.metricHR": "水力半径（HR）",
      "dxf.compare.metricRF": "半径系数（RF = max ERF）",
      "dxf.compare.metricArea": "暴露面积 (A)",
      "dxf.compare.metricPerim": "暴露周长 (P)",
      "dxf.compare.waiting": "加载并选取任意 DXF 闭合面后，此处将实时与上方手动矩形模式结果并列对比。",
      "dxf.compare.formulaNote": "两种模式采用完全相同的计算口径：HR = A / P，ERF = 0.5 / [(1/72) Σ (1/rθ)]（每 5° 发射射线）。本工具仅为教学示意，不得用于工程设计。"
    }
  };

  if (typeof window !== "undefined" && window.I18N) {
    Object.keys(DXF_I18N.en).forEach(function (k) {
      window.I18N.en[k] = DXF_I18N.en[k];
    });
    if (window.I18N["zh-Hans"]) {
      Object.keys(DXF_I18N["zh-Hans"]).forEach(function (k) {
        window.I18N["zh-Hans"][k] = DXF_I18N["zh-Hans"][k];
      });
    }
  }

  /* ========================================================================
     2. Embedded Sample DXF Fallback (Identical to calculators/hr-erf/sample-stope.dxf)
     ======================================================================== */
  var SAMPLE_DXF_TEXT = [
    "0", "SECTION", "2", "HEADER",
    "9", "$ACADVER", "1", "AC1015",
    "9", "$INSUNITS", "70", "6",
    "0", "ENDSEC",
    "0", "SECTION", "2", "ENTITIES",
    "0", "LWPOLYLINE", "8", "STOPE_RECT_30x20", "90", "4", "70", "1",
    "10", "0.0", "20", "0.0",
    "10", "30.0", "20", "0.0",
    "10", "30.0", "20", "20.0",
    "10", "0.0", "20", "20.0",
    "0", "LWPOLYLINE", "8", "STOPE_L_IRREGULAR", "90", "6", "70", "1",
    "10", "45.0", "20", "0.0",
    "10", "85.0", "20", "0.0",
    "10", "85.0", "20", "15.0",
    "10", "65.0", "20", "15.0",
    "10", "65.0", "20", "30.0",
    "10", "45.0", "20", "30.0",
    "0", "LINE", "8", "STOPE_CHAMFER_LINES", "10", "100.0", "20", "0.0", "30", "0.0", "11", "130.0", "21", "0.0", "31", "0.0",
    "0", "LINE", "8", "STOPE_CHAMFER_LINES", "10", "130.0", "20", "0.0", "30", "0.0", "11", "130.0", "21", "15.0", "31", "0.0",
    "0", "LINE", "8", "STOPE_CHAMFER_LINES", "10", "130.0", "20", "15.0", "30", "0.0", "11", "120.0", "21", "25.0", "31", "0.0",
    "0", "LINE", "8", "STOPE_CHAMFER_LINES", "10", "120.0", "20", "25.0", "30", "0.0", "11", "100.0", "21", "25.0", "31", "0.0",
    "0", "LINE", "8", "STOPE_CHAMFER_LINES", "10", "100.0", "20", "25.0", "30", "0.0", "11", "100.0", "21", "0.0", "31", "0.0",
    "0", "LINE", "8", "REF_DRIFT", "10", "-8.0", "20", "-6.0", "30", "0.0", "11", "138.0", "21", "-6.0", "31", "0.0",
    "0", "LINE", "8", "REF_DRIFT", "10", "-8.0", "20", "36.0", "30", "0.0", "11", "138.0", "21", "36.0", "31", "0.0",
    "0", "ENDSEC", "0", "EOF"
  ].join("\n");

  /* ========================================================================
     3. Math & Polygon ERF Engine (Exact 72 Rays at 5° Increments, 0°..355°)
     ======================================================================== */
  var NUM_RAYS = 72;
  var EPS = 1e-9;
  var RAY_COS = new Float64Array(NUM_RAYS);
  var RAY_SIN = new Float64Array(NUM_RAYS);
  for (var ri = 0; ri < NUM_RAYS; ri++) {
    var rad = (ri * 5 * Math.PI) / 180;
    RAY_COS[ri] = Math.cos(rad);
    RAY_SIN[ri] = Math.sin(rad);
  }

  var COLOR_STOPS = [
    { t: 0.00, r: 17,  g: 21,  b: 28  },
    { t: 0.25, r: 45,  g: 38,  b: 28  },
    { t: 0.50, r: 110, g: 76,  b: 22  },
    { t: 0.75, r: 201, g: 135, b: 21  },
    { t: 0.92, r: 232, g: 163, b: 23  },
    { t: 1.00, r: 255, g: 224, b: 138 }
  ];

  function sampleHeatmapColor(t) {
    var clamped = t <= 0 ? 0 : t >= 1 ? 1 : t;
    for (var i = 0; i < COLOR_STOPS.length - 1; i++) {
      var a = COLOR_STOPS[i];
      var b = COLOR_STOPS[i + 1];
      if (clamped >= a.t && clamped <= b.t) {
        var f = (clamped - a.t) / (b.t - a.t);
        return [
          Math.round(a.r + (b.r - a.r) * f),
          Math.round(a.g + (b.g - a.g) * f),
          Math.round(a.b + (b.b - a.b) * f)
        ];
      }
    }
    var last = COLOR_STOPS[COLOR_STOPS.length - 1];
    return [last.r, last.g, last.b];
  }

  function signedArea2D(pts) {
    var n = pts.length;
    if (n < 3) return 0;
    var sum = 0;
    for (var i = 0; i < n; i++) {
      var a = pts[i];
      var b = pts[(i + 1) % n];
      sum += a.x * b.y - b.x * a.y;
    }
    return 0.5 * sum;
  }

  function polygonPerimeter2D(pts) {
    var n = pts.length;
    if (n < 2) return 0;
    var p = 0;
    for (var i = 0; i < n; i++) {
      var a = pts[i];
      var b = pts[(i + 1) % n];
      p += Math.hypot(b.x - a.x, b.y - a.y);
    }
    return p;
  }

  function polygonCentroid2D(pts) {
    var n = pts.length;
    var a2 = 0;
    var cx = 0;
    var cy = 0;
    for (var i = 0; i < n; i++) {
      var p1 = pts[i];
      var p2 = pts[(i + 1) % n];
      var cross = p1.x * p2.y - p2.x * p1.y;
      a2 += cross;
      cx += (p1.x + p2.x) * cross;
      cy += (p1.y + p2.y) * cross;
    }
    if (Math.abs(a2) < 1e-12) {
      var sx = 0, sy = 0;
      for (var j = 0; j < n; j++) {
        sx += pts[j].x;
        sy += pts[j].y;
      }
      return { x: sx / n, y: sy / n };
    }
    return { x: cx / (3 * a2), y: cy / (3 * a2) };
  }

  function bbox2D(pts) {
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }
    return {
      minX: minX,
      maxX: maxX,
      minY: minY,
      maxY: maxY,
      width: maxX - minX,
      height: maxY - minY
    };
  }

  function distToSegmentSq(px, py, ax, ay, bx, by) {
    var vx = bx - ax;
    var vy = by - ay;
    var wx = px - ax;
    var wy = py - ay;
    var c1 = vx * wx + vy * wy;
    if (c1 <= 0) return wx * wx + wy * wy;
    var c2 = vx * vx + vy * vy;
    if (c2 <= c1) {
      var dx = px - bx;
      var dy = py - by;
      return dx * dx + dy * dy;
    }
    var t = c1 / c2;
    var projX = ax + t * vx;
    var projY = ay + t * vy;
    var ex = px - projX;
    var ey = py - projY;
    return ex * ex + ey * ey;
  }

  function minDistToBoundary(pts, px, py) {
    var bestSq = Infinity;
    var n = pts.length;
    for (var i = 0; i < n; i++) {
      var a = pts[i];
      var b = pts[(i + 1) % n];
      var dSq = distToSegmentSq(px, py, a.x, a.y, b.x, b.y);
      if (dSq < bestSq) bestSq = dSq;
    }
    return Math.sqrt(bestSq);
  }

  function pointInPolygon(pts, px, py) {
    var inside = false;
    var n = pts.length;
    for (var i = 0, j = n - 1; i < n; j = i++) {
      var xi = pts[i].x, yi = pts[i].y;
      var xj = pts[j].x, yj = pts[j].y;
      var intersect = ((yi > py) !== (yj > py)) &&
        (px < ((xj - xi) * (py - yi)) / (yj - yi) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  /**
   * Compute distance from interior point (px, py) along unit ray (dx, dy)
   * to the nearest boundary edge of closed polygon pts.
   */
  function rayPolygonDistance(pts, px, py, dx, dy) {
    var minT = Infinity;
    var n = pts.length;
    for (var i = 0; i < n; i++) {
      var a = pts[i];
      var b = pts[(i + 1) % n];
      var sx = b.x - a.x;
      var sy = b.y - a.y;
      var cross = dx * sy - dy * sx;
      var qpx = a.x - px;
      var qpy = a.y - py;

      if (Math.abs(cross) > 1e-12) {
        var t = (qpx * sy - qpy * sx) / cross;
        if (t > 1e-9 && t < minT) {
          var u = (qpx * dy - qpy * dx) / cross;
          if (u >= -1e-7 && u <= 1 + 1e-7) {
            minT = t;
          }
        }
      } else {
        // Collinear segment check
        var perp = Math.abs(qpx * dy - qpy * dx);
        if (perp < 1e-9) {
          var ta = qpx * dx + qpy * dy;
          var tb = (b.x - px) * dx + (b.y - py) * dy;
          if (ta > 1e-9 && ta < minT) minT = ta;
          if (tb > 1e-9 && tb < minT) minT = tb;
        }
      }
    }
    return minT;
  }

  function computePolygonERF(pts, px, py, wantRays) {
    var sumInv = 0;
    var rays = wantRays ? new Array(NUM_RAYS) : null;
    for (var k = 0; k < NUM_RAYS; k++) {
      var c = RAY_COS[k];
      var s = RAY_SIN[k];
      var r = rayPolygonDistance(pts, px, py, c, s);
      if (!isFinite(r) || r <= 1e-9) {
        if (wantRays) {
          for (var m = k; m < NUM_RAYS; m++) {
            rays[m] = { x2: px, y2: py, r: 0 };
          }
          return { erf: 0, rays: rays };
        }
        return 0;
      }
      sumInv += 1 / r;
      if (wantRays) {
        rays[k] = {
          x2: px + r * c,
          y2: py + r * s,
          r: r
        };
      }
    }
    var erfVal = 0.5 / (sumInv / NUM_RAYS);
    if (wantRays) {
      return { erf: erfVal, rays: rays };
    }
    return erfVal;
  }

  /**
   * Find peak ERF (RF = max ERF) and build a coarse heatmap grid for an arbitrary polygon.
   * Uses a 44x44 interior grid + multi-stage 5x5 local refinement around top candidates.
   */
  function analyzeFaceERF(face) {
    if (face.erfAnalyzed) return face;
    var pts = face.planePts;
    var bb = face.bbox2D;
    var minDim = Math.max(1e-6, Math.min(bb.width, bb.height));
    var bndTol = Math.min(0.02, minDim * 1e-4);

    var ratio = bb.width > 0 && bb.height > 0 ? bb.width / bb.height : 1;
    var cols, rows;
    if (ratio >= 1) {
      cols = Math.min(56, Math.max(32, Math.round(38 * Math.sqrt(Math.min(ratio, 3)))));
      rows = Math.max(24, Math.min(48, Math.round(cols / Math.min(ratio, 2.5))));
    } else {
      rows = Math.min(56, Math.max(32, Math.round(38 * Math.sqrt(Math.min(1 / ratio, 3)))));
      cols = Math.max(24, Math.min(48, Math.round(rows / Math.min(1 / ratio, 2.5))));
    }

    var gridVals = new Float32Array(cols * rows);
    var candidates = [];

    for (var j = 0; j < rows; j++) {
      var y = bb.minY + ((j + 0.5) / rows) * bb.height;
      for (var i = 0; i < cols; i++) {
        var x = bb.minX + ((i + 0.5) / cols) * bb.width;
        var idx = j * cols + i;
        if (pointInPolygon(pts, x, y) && minDistToBoundary(pts, x, y) > bndTol) {
          var v = computePolygonERF(pts, x, y, false);
          gridVals[idx] = v;
          if (v > 0) {
            candidates.push({ x: x, y: y, v: v });
          }
        } else {
          gridVals[idx] = -1;
        }
      }
    }

    // Add centroid & bounding-box center if strictly inside
    var extras = [
      polygonCentroid2D(pts),
      { x: (bb.minX + bb.maxX) * 0.5, y: (bb.minY + bb.maxY) * 0.5 }
    ];

    // If very slender shape missed grid centers, sample inward along every edge normal
    if (candidates.length < 4) {
      var n = pts.length;
      for (var e = 0; e < n; e++) {
        var a = pts[e];
        var b = pts[(e + 1) % n];
        var mx = (a.x + b.x) * 0.5;
        var my = (a.y + b.y) * 0.5;
        var ex = b.x - a.x;
        var ey = b.y - a.y;
        var len = Math.hypot(ex, ey);
        if (len < 1e-9) continue;
        // Left normal for CCW polygon points inward
        var nx = -ey / len;
        var ny = ex / len;
        var stepList = [0.02, 0.08, 0.2, 0.5, 1.0];
        for (var si = 0; si < stepList.length; si++) {
          var d = minDim * stepList[si];
          extras.push({ x: mx + nx * d, y: my + ny * d });
        }
      }
    }

    for (var k = 0; k < extras.length; k++) {
      var ep = extras[k];
      if (pointInPolygon(pts, ep.x, ep.y) && minDistToBoundary(pts, ep.x, ep.y) > bndTol) {
        var ev = computePolygonERF(pts, ep.x, ep.y, false);
        if (ev > 0) {
          candidates.push({ x: ep.x, y: ep.y, v: ev });
        }
      }
    }

    if (candidates.length === 0) {
      var fallback = polygonCentroid2D(pts);
      face.rf = 0;
      face.rfPoint = fallback;
      face.heatmapGrid = { cols: cols, rows: rows, values: gridVals, maxVal: 0 };
      face.erfAnalyzed = true;
      return face;
    }

    // Pick up to 6 spatially separated top seeds for multi-scale refinement
    candidates.sort(function (a, b) { return b.v - a.v; });
    var seeds = [];
    var minSeedSep = Math.max(bb.width / cols, bb.height / rows) * 1.6;
    for (var ci = 0; ci < candidates.length && seeds.length < 6; ci++) {
      var cand = candidates[ci];
      var tooClose = false;
      for (var sj = 0; sj < seeds.length; sj++) {
        if (Math.hypot(cand.x - seeds[sj].x, cand.y - seeds[sj].y) < minSeedSep) {
          tooClose = true;
          break;
        }
      }
      if (!tooClose) seeds.push(cand);
    }

    var best = seeds[0];
    var initStepX = bb.width / cols;
    var initStepY = bb.height / rows;

    for (var sIdx = 0; sIdx < seeds.length; sIdx++) {
      var cur = { x: seeds[sIdx].x, y: seeds[sIdx].y, v: seeds[sIdx].v };
      var sx = initStepX;
      var sy = initStepY;
      for (var iter = 0; iter < 5; iter++) {
        var localBest = cur;
        for (var oy = -2; oy <= 2; oy++) {
          for (var ox = -2; ox <= 2; ox++) {
            if (ox === 0 && oy === 0) continue;
            var tx = cur.x + ox * sx * 0.5;
            var ty = cur.y + oy * sy * 0.5;
            if (pointInPolygon(pts, tx, ty) && minDistToBoundary(pts, tx, ty) > bndTol) {
              var tv = computePolygonERF(pts, tx, ty, false);
              if (tv > localBest.v) {
                localBest = { x: tx, y: ty, v: tv };
              }
            }
          }
        }
        cur = localBest;
        sx /= 3;
        sy /= 3;
      }
      if (cur.v > best.v) {
        best = cur;
      }
    }

    face.rf = best.v;
    face.rfPoint = { x: best.x, y: best.y };
    face.heatmapGrid = {
      cols: cols,
      rows: rows,
      values: gridVals,
      maxVal: best.v
    };
    face.heatmapCanvas = null;
    face.erfAnalyzed = true;
    return face;
  }

  /* ========================================================================
     4. ASCII DXF Parser + Bulge / Arc / Loop Stitching + 3D Plane Projection
     ======================================================================== */
  var PROPRIETARY_EXTS = {
    ".des": true,
    ".duf": true,
    ".dm": true,
    ".dtm": true,
    ".str": true,
    ".dwg": true,
    ".dgn": true,
    ".step": true,
    ".stp": true,
    ".iges": true,
    ".igs": true
  };

  function getFileExt(name) {
    if (!name) return "";
    var idx = name.lastIndexOf(".");
    return idx >= 0 ? name.slice(idx).toLowerCase() : "";
  }

  function tessellateBulge(p1, p2, bulge) {
    if (!bulge || Math.abs(bulge) < 1e-9) return [];
    var dx = p2.x - p1.x;
    var dy = p2.y - p1.y;
    var chord = Math.hypot(dx, dy);
    if (chord < 1e-9) return [];

    var theta = 4 * Math.atan(bulge); // signed included angle
    var absTheta = Math.abs(theta);
    var sinHalf = Math.sin(absTheta / 2);
    if (sinHalf < 1e-9) return [];

    var radius = chord / (2 * sinHalf);
    var mx = (p1.x + p2.x) * 0.5;
    var my = (p1.y + p2.y) * 0.5;
    var ux = dx / chord;
    var uy = dy / chord;
    // Left perpendicular unit vector
    var nx = -uy;
    var ny = ux;
    // Distance from chord midpoint to arc center
    var sagittaOffset = (chord * 0.5) / Math.tan(theta * 0.5);
    var cx = mx + nx * sagittaOffset;
    var cy = my + ny * sagittaOffset;

    var startAng = Math.atan2(p1.y - cy, p1.x - cx);
    var steps = Math.max(4, Math.min(72, Math.ceil((absTheta * 180) / (Math.PI * 5))));
    var z1 = p1.z || 0;
    var z2 = p2.z || 0;
    var pts = [];
    for (var i = 1; i < steps; i++) {
      var frac = i / steps;
      var ang = startAng + theta * frac;
      pts.push({
        x: cx + radius * Math.cos(ang),
        y: cy + radius * Math.sin(ang),
        z: z1 + (z2 - z1) * frac
      });
    }
    return pts;
  }

  function tessellateArc(cx, cy, cz, r, startDeg, endDeg) {
    if (r <= 1e-9) return [];
    var s = startDeg;
    var e = endDeg;
    while (e <= s) e += 360;
    var sweep = e - s;
    if (sweep > 360) sweep = 360;
    var steps = Math.max(4, Math.min(72, Math.ceil(sweep / 5)));
    var pts = [];
    for (var i = 0; i <= steps; i++) {
      var deg = s + (sweep * i) / steps;
      var rad = (deg * Math.PI) / 180;
      pts.push({
        x: cx + r * Math.cos(rad),
        y: cy + r * Math.sin(rad),
        z: cz || 0
      });
    }
    return pts;
  }

  function expandPolylineVertices(verts, isClosed) {
    var out = [];
    var n = verts.length;
    if (n < 2) return out;
    var count = isClosed ? n : n - 1;
    for (var i = 0; i < count; i++) {
      var a = verts[i];
      var b = verts[(i + 1) % n];
      out.push({ x: a.x, y: a.y, z: a.z || 0 });
      if (a.bulge && Math.abs(a.bulge) > 1e-9) {
        var arcPts = tessellateBulge(a, b, a.bulge);
        for (var k = 0; k < arcPts.length; k++) out.push(arcPts[k]);
      }
    }
    if (!isClosed) {
      var last = verts[n - 1];
      out.push({ x: last.x, y: last.y, z: last.z || 0 });
    }
    return out;
  }

  function cleanRing3D(pts, tol) {
    var t = tol || 1e-5;
    var out = [];
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      if (out.length === 0) {
        out.push(p);
      } else {
        var prev = out[out.length - 1];
        if (Math.hypot(p.x - prev.x, p.y - prev.y, (p.z || 0) - (prev.z || 0)) > t) {
          out.push(p);
        }
      }
    }
    while (
      out.length > 1 &&
      Math.hypot(
        out[0].x - out[out.length - 1].x,
        out[0].y - out[out.length - 1].y,
        (out[0].z || 0) - (out[out.length - 1].z || 0)
      ) <= t
    ) {
      out.pop();
    }
    return out;
  }

  /**
   * Stitch unconnected LINE / ARC / open polyline segments into closed loops.
   * Uses planar half-edge minimal face traversal (after pruning degree-1 spurs)
   * so both standalone loops and adjacent stopes sharing walls extract cleanly.
   */
  function stitchSegmentsGroup(segments, layer, tol) {
    var closedRings = [];
    var remainingOpen = [];
    if (!segments || segments.length === 0) {
      return { rings: closedRings, open: remainingOpen };
    }

    var nodes = [];
    var cellMap = Object.create(null);

    function getNodeIndex(p) {
      var gx = Math.round(p.x / tol);
      var gy = Math.round(p.y / tol);
      var gz = Math.round((p.z || 0) / tol);
      // Check 3x3x3 neighbor cells to avoid boundary-quantization splits
      for (var dx = -1; dx <= 1; dx++) {
        for (var dy = -1; dy <= 1; dy++) {
          for (var dz = -1; dz <= 1; dz++) {
            var key = (gx + dx) + "," + (gy + dy) + "," + (gz + dz);
            var bucket = cellMap[key];
            if (!bucket) continue;
            for (var bi = 0; bi < bucket.length; bi++) {
              var idx = bucket[bi];
              var nd = nodes[idx];
              if (Math.hypot(nd.x - p.x, nd.y - p.y, nd.z - (p.z || 0)) <= tol * 1.5) {
                return idx;
              }
            }
          }
        }
      }
      var newIdx = nodes.length;
      nodes.push({ x: p.x, y: p.y, z: p.z || 0, adj: [] });
      var cKey = gx + "," + gy + "," + gz;
      if (!cellMap[cKey]) cellMap[cKey] = [];
      cellMap[cKey].push(newIdx);
      return newIdx;
    }

    var edgeSet = Object.create(null);
    var edges = [];
    for (var i = 0; i < segments.length; i++) {
      var seg = segments[i];
      var u = getNodeIndex(seg.a);
      var v = getNodeIndex(seg.b);
      if (u === v) continue;
      var ek = u < v ? u + "_" + v : v + "_" + u;
      if (edgeSet[ek]) continue;
      edgeSet[ek] = true;
      var eIdx = edges.length;
      edges.push({ u: u, v: v, raw: seg, alive: true, usedInLoop: false });
      nodes[u].adj.push({ to: v, eIdx: eIdx });
      nodes[v].adj.push({ to: u, eIdx: eIdx });
    }

    // Iteratively prune degree-1 dangling spurs (open lines / reference ticks)
    var deg = new Int32Array(nodes.length);
    for (var ei = 0; ei < edges.length; ei++) {
      deg[edges[ei].u]++;
      deg[edges[ei].v]++;
    }
    var queue = [];
    for (var ni = 0; ni < nodes.length; ni++) {
      if (deg[ni] === 1) queue.push(ni);
    }
    while (queue.length > 0) {
      var curr = queue.pop();
      if (deg[curr] !== 1) continue;
      var list = nodes[curr].adj;
      for (var ai = 0; ai < list.length; ai++) {
        var edge = edges[list[ai].eIdx];
        if (!edge.alive) continue;
        edge.alive = false;
        deg[edge.u]--;
        deg[edge.v]--;
        if (deg[list[ai].to] === 1) queue.push(list[ai].to);
      }
    }

    // Build directed half-edges on surviving biconnected/cyclic subgraph
    var aliveNodes = new Array(nodes.length);
    for (var n2 = 0; n2 < nodes.length; n2++) aliveNodes[n2] = [];

    // Check if surviving edges are essentially 2D planar or 3D
    var minZ = Infinity, maxZ = -Infinity;
    var aliveCount = 0;
    for (var e2 = 0; e2 < edges.length; e2++) {
      var ed = edges[e2];
      if (!ed.alive) continue;
      aliveCount++;
      var nu = nodes[ed.u];
      var nv = nodes[ed.v];
      if (nu.z < minZ) minZ = nu.z;
      if (nu.z > maxZ) maxZ = nu.z;
      if (nv.z < minZ) minZ = nv.z;
      if (nv.z > maxZ) maxZ = nv.z;
      aliveNodes[ed.u].push({ to: ed.v, eIdx: e2, ang: Math.atan2(nv.y - nu.y, nv.x - nu.x) });
      aliveNodes[ed.v].push({ to: ed.u, eIdx: e2, ang: Math.atan2(nu.y - nv.y, nu.x - nv.x) });
    }

    if (aliveCount >= 3) {
      // Sort outgoing half-edges CCW by angle
      for (var n3 = 0; n3 < nodes.length; n3++) {
        if (aliveNodes[n3].length > 1) {
          aliveNodes[n3].sort(function (a, b) { return a.ang - b.ang; });
        }
      }

      var visitedDir = Object.create(null);
      var isPlanarXY = (maxZ - minZ) <= Math.max(1e-3, tol * 2);

      // Step A: Trace simple degree-2 cycles first (works identically in 2D and 3D!)
      var visitedEdge = new Uint8Array(edges.length);
      for (var e3 = 0; e3 < edges.length; e3++) {
        var se = edges[e3];
        if (!se.alive || visitedEdge[e3]) continue;
        if (aliveNodes[se.u].length !== 2 || aliveNodes[se.v].length !== 2) continue;

        var ringNodes = [se.u, se.v];
        var ringEdges = [e3];
        visitedEdge[e3] = 1;
        var prev = se.u;
        var cur = se.v;
        var isSimpleClosed = false;
        var guard = 0;

        while (guard++ < edges.length + 5) {
          if (aliveNodes[cur].length !== 2) break;
          var nextAdj = aliveNodes[cur][0].to === prev ? aliveNodes[cur][1] : aliveNodes[cur][0];
          if (nextAdj.to === se.u) {
            visitedEdge[nextAdj.eIdx] = 1;
            ringEdges.push(nextAdj.eIdx);
            isSimpleClosed = true;
            break;
          }
          if (visitedEdge[nextAdj.eIdx]) break;
          visitedEdge[nextAdj.eIdx] = 1;
          ringEdges.push(nextAdj.eIdx);
          ringNodes.push(nextAdj.to);
          prev = cur;
          cur = nextAdj.to;
        }

        if (isSimpleClosed && ringNodes.length >= 3) {
          var pts3 = ringNodes.map(function (idx) {
            var nd = nodes[idx];
            return { x: nd.x, y: nd.y, z: nd.z };
          });
          closedRings.push({
            pts: pts3,
            layer: layer,
            source: "LINE/ARC"
          });
          for (var re = 0; re < ringEdges.length; re++) {
            edges[ringEdges[re]].usedInLoop = true;
            visitedDir[edges[ringEdges[re]].u + "->" + edges[ringEdges[re]].v] = true;
            visitedDir[edges[ringEdges[re]].v + "->" + edges[ringEdges[re]].u] = true;
          }
        }
      }

      // Step B: For remaining planar junction subgraphs, extract minimal CCW faces
      if (isPlanarXY) {
        for (var uNode = 0; uNode < nodes.length; uNode++) {
          var outList = aliveNodes[uNode];
          for (var oi = 0; oi < outList.length; oi++) {
            var firstTo = outList[oi].to;
            var startKey = uNode + "->" + firstTo;
            if (visitedDir[startKey]) continue;

            var faceNodes = [uNode];
            var faceEdges = [outList[oi].eIdx];
            var aNode = uNode;
            var bNode = firstTo;
            visitedDir[startKey] = true;
            var closed = false;
            var steps = 0;

            while (steps++ < edges.length + 5) {
              if (bNode === uNode) {
                closed = true;
                break;
              }
              faceNodes.push(bNode);
              var bAdj = aliveNodes[bNode];
              if (bAdj.length === 0) break;
              // Find incoming direction (bNode -> aNode) and pick previous CCW neighbor (tightest left turn)
              var backIdx = -1;
              for (var bi = 0; bi < bAdj.length; bi++) {
                if (bAdj[bi].to === aNode) {
                  backIdx = bi;
                  break;
                }
              }
              if (backIdx === -1) break;
              var nextIdx = (backIdx - 1 + bAdj.length) % bAdj.length;
              var nextEdge = bAdj[nextIdx];
              var dk = bNode + "->" + nextEdge.to;
              if (visitedDir[dk]) break;
              visitedDir[dk] = true;
              faceEdges.push(nextEdge.eIdx);
              aNode = bNode;
              bNode = nextEdge.to;
            }

            if (closed && faceNodes.length >= 3) {
              var fPts2 = faceNodes.map(function (idx) {
                var nd = nodes[idx];
                return { x: nd.x, y: nd.y, z: nd.z };
              });
              // Discard outer unbounded face (signedArea <= 0)
              if (signedArea2D(fPts2) > tol * tol) {
                closedRings.push({
                  pts: fPts2,
                  layer: layer,
                  source: "LINE/ARC"
                });
                for (var fe = 0; fe < faceEdges.length; fe++) {
                  edges[faceEdges[fe]].usedInLoop = true;
                }
              }
            }
          }
        }
      }
    }

    for (var er = 0; er < edges.length; er++) {
      if (!edges[er].usedInLoop) {
        remainingOpen.push(edges[er].raw);
      }
    }

    return { rings: closedRings, open: remainingOpen };
  }

  /**
   * Project a 3D closed polygon onto its true local 2D plane (metres) using Newell's normal.
   * For flat 2D XY polygons, preserves exact world (X, Y) coordinates directly.
   */
  function buildFaceFromRing(ring, index, unitScale) {
    var scale = unitScale || 1;
    var pts3 = [];
    for (var i = 0; i < ring.pts.length; i++) {
      pts3.push({
        x: ring.pts[i].x * scale,
        y: ring.pts[i].y * scale,
        z: (ring.pts[i].z || 0) * scale
      });
    }
    pts3 = cleanRing3D(pts3, 1e-5);
    if (pts3.length < 3) return null;

    var minZ = Infinity, maxZ = -Infinity;
    for (var zi = 0; zi < pts3.length; zi++) {
      if (pts3[zi].z < minZ) minZ = pts3[zi].z;
      if (pts3[zi].z > maxZ) maxZ = pts3[zi].z;
    }
    var is3DPlane = (maxZ - minZ) > 1e-4;
    var planePts;
    var basis = null;
    var dipDeg = 0;

    if (!is3DPlane) {
      planePts = pts3.map(function (p) { return { x: p.x, y: p.y }; });
    } else {
      // Newell's method normal
      var nx = 0, ny = 0, nz = 0;
      var n = pts3.length;
      for (var k = 0; k < n; k++) {
        var c = pts3[k];
        var nxt = pts3[(k + 1) % n];
        nx += (c.y - nxt.y) * (c.z + nxt.z);
        ny += (c.z - nxt.z) * (c.x + nxt.x);
        nz += (c.x - nxt.x) * (c.y + nxt.y);
      }
      var nLen = Math.hypot(nx, ny, nz);
      if (nLen < 1e-9) return null;
      nx /= nLen; ny /= nLen; nz /= nLen;

      // Dip angle from horizontal (0° = flat back, 90° = vertical wall)
      var cosDip = Math.min(1, Math.max(0, Math.abs(nz)));
      dipDeg = (Math.acos(cosDip) * 180) / Math.PI;

      // Choose horizontal strike axis e1 perpendicular to normal and Z-up
      var e1x, e1y, e1z;
      var horizLen = Math.hypot(nx, ny);
      if (horizLen > 1e-6) {
        e1x = -ny / horizLen;
        e1y = nx / horizLen;
        e1z = 0;
      } else {
        e1x = 1; e1y = 0; e1z = 0;
      }
      // e2 = n × e1 (up-dip direction if nz >= 0, flip so e2.z >= 0)
      var e2x = ny * e1z - nz * e1y;
      var e2y = nz * e1x - nx * e1z;
      var e2z = nx * e1y - ny * e1x;
      if (e2z < 0) {
        e2x = -e2x; e2y = -e2y; e2z = -e2z;
      }
      var e2Len = Math.hypot(e2x, e2y, e2z) || 1;
      e2x /= e2Len; e2y /= e2Len; e2z /= e2Len;

      var origin = pts3[0];
      planePts = pts3.map(function (p) {
        var dx = p.x - origin.x;
        var dy = p.y - origin.y;
        var dz = p.z - origin.z;
        return {
          x: dx * e1x + dy * e1y + dz * e1z,
          y: dx * e2x + dy * e2y + dz * e2z
        };
      });
      basis = {
        origin: origin,
        e1: { x: e1x, y: e1y, z: e1z },
        e2: { x: e2x, y: e2y, z: e2z },
        normal: { x: nx, y: ny, z: nz }
      };
    }

    var sa = signedArea2D(planePts);
    var area = Math.abs(sa);
    if (area < 1e-4) return null;

    // Normalize winding to CCW in local 2D plane
    if (sa < 0) {
      planePts.reverse();
      pts3.reverse();
    }

    var perimeter = polygonPerimeter2D(planePts);
    if (perimeter < 1e-5) return null;
    var hr = area / perimeter;
    var bb2 = bbox2D(planePts);

    return {
      id: "F" + (index + 1),
      index: index,
      layer: ring.layer || "0",
      source: ring.source || "LWPOLYLINE",
      pts3D: pts3,
      planePts: planePts,
      is3DPlane: is3DPlane,
      dipDeg: dipDeg,
      basis: basis,
      area: area,
      perimeter: perimeter,
      hr: hr,
      bbox2D: bb2,
      centroid2D: polygonCentroid2D(planePts),
      vertexCount: planePts.length,
      erfAnalyzed: false,
      rf: null,
      rfPoint: null,
      heatmapGrid: null,
      heatmapCanvas: null
    };
  }

  function parseDxfText(text, fileName, unitScaleOverride) {
    var ext = getFileExt(fileName);
    if (ext && PROPRIETARY_EXTS[ext]) {
      return {
        ok: false,
        errorCode: (ext === ".des" || ext === ".duf") ? "deswik_unsupported" : "non_dxf_ext",
        ext: ext,
        fileName: fileName || ""
      };
    }

    if (typeof text !== "string" || text.trim().length === 0) {
      return { ok: false, errorCode: "empty_file", fileName: fileName || "" };
    }

    if (text.indexOf("AutoCAD Binary DXF") === 0 || text.indexOf("\u0000") !== -1) {
      return { ok: false, errorCode: "binary_dxf", fileName: fileName || "" };
    }

    var lines = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
    var pairs = [];
    for (var li = 0; li + 1 < lines.length; li += 2) {
      var codeStr = lines[li].trim();
      if (codeStr === "" && li + 2 < lines.length) {
        // Guard against stray leading blank lines
        li -= 1;
        continue;
      }
      var code = parseInt(codeStr, 10);
      if (isNaN(code)) continue;
      pairs.push({ code: code, val: lines[li + 1].trim() });
    }

    if (pairs.length < 4) {
      return { ok: false, errorCode: "invalid_dxf", fileName: fileName || "" };
    }

    var insUnits = 0;
    var acadVer = "";
    var hasEntitiesSec = false;
    var section = "";
    var headerVar = "";

    var rawClosedRings = [];
    var rawSegments = [];
    var entityCounts = Object.create(null);
    var unsupportedCounts = Object.create(null);

    function bump(map, key) {
      map[key] = (map[key] || 0) + 1;
    }

    var idx = 0;
    var total = pairs.length;

    while (idx < total) {
      var p = pairs[idx];
      if (p.code === 0 && p.val === "SECTION") {
        if (idx + 1 < total && pairs[idx + 1].code === 2) {
          section = pairs[idx + 1].val.toUpperCase();
          if (section === "ENTITIES") hasEntitiesSec = true;
          idx += 2;
          continue;
        }
      } else if (p.code === 0 && p.val === "ENDSEC") {
        section = "";
        headerVar = "";
        idx++;
        continue;
      } else if (p.code === 0 && p.val === "EOF") {
        break;
      }

      if (section === "HEADER") {
        if (p.code === 9) {
          headerVar = p.val.toUpperCase();
        } else if (headerVar === "$INSUNITS" && p.code === 70) {
          var uNum = parseInt(p.val, 10);
          if (!isNaN(uNum)) insUnits = uNum;
        } else if (headerVar === "$ACADVER" && p.code === 1) {
          acadVer = p.val;
        }
        idx++;
        continue;
      }

      if (section !== "ENTITIES") {
        idx++;
        continue;
      }

      if (p.code !== 0) {
        idx++;
        continue;
      }

      var entType = p.val.toUpperCase();
      idx++;

      // Gather pairs belonging to this single entity until next code === 0
      var entPairs = [];
      while (idx < total && pairs[idx].code !== 0) {
        entPairs.push(pairs[idx]);
        idx++;
      }

      if (entType === "LWPOLYLINE") {
        bump(entityCounts, "LWPOLYLINE");
        var lwLayer = "0";
        var lwFlags = 0;
        var lwElev = 0;
        var lwVerts = [];
        var curV = null;
        for (var k = 0; k < entPairs.length; k++) {
          var ep = entPairs[k];
          if (ep.code === 8) lwLayer = ep.val || "0";
          else if (ep.code === 70) lwFlags = parseInt(ep.val, 10) || 0;
          else if (ep.code === 38) lwElev = parseFloat(ep.val) || 0;
          else if (ep.code === 10) {
            curV = { x: parseFloat(ep.val) || 0, y: 0, z: lwElev, bulge: 0 };
            lwVerts.push(curV);
          } else if (ep.code === 20 && curV) {
            curV.y = parseFloat(ep.val) || 0;
          } else if (ep.code === 42 && curV) {
            curV.bulge = parseFloat(ep.val) || 0;
          }
        }
        for (var wi = 0; wi < lwVerts.length; wi++) lwVerts[wi].z = lwElev;
        if (lwVerts.length >= 2) {
          var isClosedFlag = (lwFlags & 1) !== 0;
          var firstV = lwVerts[0];
          var lastV = lwVerts[lwVerts.length - 1];
          var closeDist = Math.hypot(firstV.x - lastV.x, firstV.y - lastV.y);
          var isGeomClosed = lwVerts.length >= 3 && closeDist < 1e-3;
          if (isClosedFlag || isGeomClosed) {
            var expanded = expandPolylineVertices(lwVerts, isClosedFlag);
            rawClosedRings.push({ pts: expanded, layer: lwLayer, source: "LWPOLYLINE" });
          } else {
            var openPts = expandPolylineVertices(lwVerts, false);
            for (var oi = 0; oi < openPts.length - 1; oi++) {
              rawSegments.push({ a: openPts[oi], b: openPts[oi + 1], layer: lwLayer, source: "LWPOLYLINE" });
            }
          }
        }
      } else if (entType === "POLYLINE") {
        bump(entityCounts, "POLYLINE");
        var plLayer = "0";
        var plFlags = 0;
        var plElev = 0;
        for (var pk = 0; pk < entPairs.length; pk++) {
          var pep = entPairs[pk];
          if (pep.code === 8) plLayer = pep.val || "0";
          else if (pep.code === 70) plFlags = parseInt(pep.val, 10) || 0;
          else if (pep.code === 30) plElev = parseFloat(pep.val) || 0;
        }
        var isPolyface = (plFlags & 64) !== 0;
        var isPolygonMesh = (plFlags & 16) !== 0;
        var meshVerts = [];
        var meshFaces = [];
        var plVerts = [];

        // Read following VERTEX records until SEQEND
        while (idx < total) {
          if (pairs[idx].code === 0 && pairs[idx].val.toUpperCase() === "VERTEX") {
            idx++;
            var vx = 0, vy = 0, vz = plElev, vBulge = 0, vFlags = 0;
            var fi1 = 0, fi2 = 0, fi3 = 0, fi4 = 0;
            while (idx < total && pairs[idx].code !== 0) {
              var vp = pairs[idx];
              if (vp.code === 10) vx = parseFloat(vp.val) || 0;
              else if (vp.code === 20) vy = parseFloat(vp.val) || 0;
              else if (vp.code === 30) vz = parseFloat(vp.val) || 0;
              else if (vp.code === 42) vBulge = parseFloat(vp.val) || 0;
              else if (vp.code === 70) vFlags = parseInt(vp.val, 10) || 0;
              else if (vp.code === 71) fi1 = parseInt(vp.val, 10) || 0;
              else if (vp.code === 72) fi2 = parseInt(vp.val, 10) || 0;
              else if (vp.code === 73) fi3 = parseInt(vp.val, 10) || 0;
              else if (vp.code === 74) fi4 = parseInt(vp.val, 10) || 0;
              idx++;
            }
            if (isPolyface) {
              if ((vFlags & 128) !== 0 && (vFlags & 64) === 0) {
                var fIdxs = [fi1, fi2, fi3, fi4].map(Math.abs).filter(function (v) { return v > 0; });
                if (fIdxs.length >= 3) meshFaces.push(fIdxs);
              } else {
                meshVerts.push({ x: vx, y: vy, z: vz });
              }
            } else {
              plVerts.push({ x: vx, y: vy, z: vz, bulge: vBulge });
            }
          } else if (pairs[idx].code === 0 && pairs[idx].val.toUpperCase() === "SEQEND") {
            idx++;
            while (idx < total && pairs[idx].code !== 0) idx++;
            break;
          } else {
            break;
          }
        }

        if (isPolyface) {
          for (var mfi = 0; mfi < meshFaces.length; mfi++) {
            var idxs = meshFaces[mfi];
            var fPts = [];
            for (var mvi = 0; mvi < idxs.length; mvi++) {
              var mv = meshVerts[idxs[mvi] - 1];
              if (mv) fPts.push(mv);
            }
            if (fPts.length >= 3) {
              rawClosedRings.push({ pts: fPts, layer: plLayer, source: "POLYFACE" });
            }
          }
        } else if (isPolygonMesh) {
          bump(unsupportedCounts, "POLYLINE_MESH");
        } else if (plVerts.length >= 2) {
          var plClosed = (plFlags & 1) !== 0;
          var pf = plVerts[0];
          var pl = plVerts[plVerts.length - 1];
          var pDist = Math.hypot(pf.x - pl.x, pf.y - pl.y, (pf.z || 0) - (pl.z || 0));
          var pGeomClosed = plVerts.length >= 3 && pDist < 1e-3;
          if (plClosed || pGeomClosed) {
            var pExp = expandPolylineVertices(plVerts, plClosed);
            rawClosedRings.push({ pts: pExp, layer: plLayer, source: "POLYLINE" });
          } else {
            var pOpen = expandPolylineVertices(plVerts, false);
            for (var poi = 0; poi < pOpen.length - 1; poi++) {
              rawSegments.push({ a: pOpen[poi], b: pOpen[poi + 1], layer: plLayer, source: "POLYLINE" });
            }
          }
        }
      } else if (entType === "LINE") {
        bump(entityCounts, "LINE");
        var lnLayer = "0";
        var x1 = 0, y1 = 0, z1 = 0, x2 = 0, y2 = 0, z2 = 0;
        for (var lk = 0; lk < entPairs.length; lk++) {
          var lp = entPairs[lk];
          if (lp.code === 8) lnLayer = lp.val || "0";
          else if (lp.code === 10) x1 = parseFloat(lp.val) || 0;
          else if (lp.code === 20) y1 = parseFloat(lp.val) || 0;
          else if (lp.code === 30) z1 = parseFloat(lp.val) || 0;
          else if (lp.code === 11) x2 = parseFloat(lp.val) || 0;
          else if (lp.code === 21) y2 = parseFloat(lp.val) || 0;
          else if (lp.code === 31) z2 = parseFloat(lp.val) || 0;
        }
        if (Math.hypot(x2 - x1, y2 - y1, z2 - z1) > 1e-7) {
          rawSegments.push({
            a: { x: x1, y: y1, z: z1 },
            b: { x: x2, y: y2, z: z2 },
            layer: lnLayer,
            source: "LINE"
          });
        }
      } else if (entType === "ARC") {
        bump(entityCounts, "ARC");
        var arLayer = "0";
        var acx = 0, acy = 0, acz = 0, ar = 0, aStart = 0, aEnd = 0;
        for (var ak = 0; ak < entPairs.length; ak++) {
          var ap = entPairs[ak];
          if (ap.code === 8) arLayer = ap.val || "0";
          else if (ap.code === 10) acx = parseFloat(ap.val) || 0;
          else if (ap.code === 20) acy = parseFloat(ap.val) || 0;
          else if (ap.code === 30) acz = parseFloat(ap.val) || 0;
          else if (ap.code === 40) ar = parseFloat(ap.val) || 0;
          else if (ap.code === 50) aStart = parseFloat(ap.val) || 0;
          else if (ap.code === 51) aEnd = parseFloat(ap.val) || 0;
        }
        var aPts = tessellateArc(acx, acy, acz, ar, aStart, aEnd);
        for (var ai = 0; ai < aPts.length - 1; ai++) {
          rawSegments.push({ a: aPts[ai], b: aPts[ai + 1], layer: arLayer, source: "ARC" });
        }
      } else if (entType === "CIRCLE") {
        bump(entityCounts, "CIRCLE");
        var ciLayer = "0";
        var ccx = 0, ccy = 0, ccz = 0, cr = 0;
        for (var ck = 0; ck < entPairs.length; ck++) {
          var cp = entPairs[ck];
          if (cp.code === 8) ciLayer = cp.val || "0";
          else if (cp.code === 10) ccx = parseFloat(cp.val) || 0;
          else if (cp.code === 20) ccy = parseFloat(cp.val) || 0;
          else if (cp.code === 30) ccz = parseFloat(cp.val) || 0;
          else if (cp.code === 40) cr = parseFloat(cp.val) || 0;
        }
        if (cr > 1e-6) {
          var cPts = [];
          for (var csi = 0; csi < 72; csi++) {
            var cAng = (csi * 5 * Math.PI) / 180;
            cPts.push({
              x: ccx + cr * Math.cos(cAng),
              y: ccy + cr * Math.sin(cAng),
              z: ccz
            });
          }
          rawClosedRings.push({ pts: cPts, layer: ciLayer, source: "CIRCLE" });
        }
      } else if (entType === "3DFACE") {
        bump(entityCounts, "3DFACE");
        var fLayer = "0";
        var fVerts = [
          { x: 0, y: 0, z: 0 },
          { x: 0, y: 0, z: 0 },
          { x: 0, y: 0, z: 0 },
          { x: 0, y: 0, z: 0 }
        ];
        var has4th = false;
        for (var fk = 0; fk < entPairs.length; fk++) {
          var fp = entPairs[fk];
          if (fp.code === 8) fLayer = fp.val || "0";
          else if (fp.code === 10) fVerts[0].x = parseFloat(fp.val) || 0;
          else if (fp.code === 20) fVerts[0].y = parseFloat(fp.val) || 0;
          else if (fp.code === 30) fVerts[0].z = parseFloat(fp.val) || 0;
          else if (fp.code === 11) fVerts[1].x = parseFloat(fp.val) || 0;
          else if (fp.code === 21) fVerts[1].y = parseFloat(fp.val) || 0;
          else if (fp.code === 31) fVerts[1].z = parseFloat(fp.val) || 0;
          else if (fp.code === 12) fVerts[2].x = parseFloat(fp.val) || 0;
          else if (fp.code === 22) fVerts[2].y = parseFloat(fp.val) || 0;
          else if (fp.code === 32) fVerts[2].z = parseFloat(fp.val) || 0;
          else if (fp.code === 13) { fVerts[3].x = parseFloat(fp.val) || 0; has4th = true; }
          else if (fp.code === 23) { fVerts[3].y = parseFloat(fp.val) || 0; has4th = true; }
          else if (fp.code === 33) { fVerts[3].z = parseFloat(fp.val) || 0; has4th = true; }
        }
        var fList = has4th ? fVerts : fVerts.slice(0, 3);
        rawClosedRings.push({ pts: fList, layer: fLayer, source: "3DFACE" });
      } else if (entType !== "VERTEX" && entType !== "SEQEND") {
        bump(unsupportedCounts, entType);
      }
    }

    if (!hasEntitiesSec) {
      return { ok: false, errorCode: "no_entities_section", fileName: fileName || "" };
    }

    // Compute rough extent for segment-stitching tolerance
    var minE = Infinity, maxE = -Infinity;
    function trackCoord(p) {
      if (p.x < minE) minE = p.x;
      if (p.x > maxE) maxE = p.x;
      if (p.y < minE) minE = p.y;
      if (p.y > maxE) maxE = p.y;
    }
    for (var s1 = 0; s1 < rawSegments.length; s1++) {
      trackCoord(rawSegments[s1].a);
      trackCoord(rawSegments[s1].b);
    }
    var segExtent = isFinite(maxE - minE) ? (maxE - minE) : 100;
    var stitchTol = Math.min(0.05, Math.max(1e-3, segExtent * 1e-5));

    // Group rawSegments by layer and stitch closed loops per layer first
    var byLayer = Object.create(null);
    for (var s2 = 0; s2 < rawSegments.length; s2++) {
      var seg = rawSegments[s2];
      if (!byLayer[seg.layer]) byLayer[seg.layer] = [];
      byLayer[seg.layer].push(seg);
    }

    var leftoverOpen = [];
    Object.keys(byLayer).forEach(function (layerName) {
      var res = stitchSegmentsGroup(byLayer[layerName], layerName, stitchTol);
      for (var ri2 = 0; ri2 < res.rings.length; ri2++) rawClosedRings.push(res.rings[ri2]);
      for (var oi2 = 0; oi2 < res.open.length; oi2++) leftoverOpen.push(res.open[oi2]);
    });

    // Cross-layer stitching fallback if multiple layers contributed open segments
    var finalOpen = leftoverOpen;
    if (leftoverOpen.length >= 3 && Object.keys(byLayer).length > 1) {
      var crossRes = stitchSegmentsGroup(leftoverOpen, "MIXED", stitchTol);
      for (var cr2 = 0; cr2 < crossRes.rings.length; cr2++) rawClosedRings.push(crossRes.rings[cr2]);
      finalOpen = crossRes.open;
    }

    // Default unit scale from $INSUNITS unless user overrode it
    var detectedUnitScale = 1;
    var detectedUnitName = "m";
    if (insUnits === 4) { detectedUnitScale = 0.001; detectedUnitName = "mm"; }
    else if (insUnits === 5) { detectedUnitScale = 0.01; detectedUnitName = "cm"; }
    else if (insUnits === 2) { detectedUnitScale = 0.3048; detectedUnitName = "ft"; }
    else if (insUnits === 1) { detectedUnitScale = 0.0254; detectedUnitName = "in"; }
    else if (insUnits === 6) { detectedUnitScale = 1; detectedUnitName = "m"; }
    else { detectedUnitScale = 1; detectedUnitName = "unitless"; }

    var unitScale = (typeof unitScaleOverride === "number" && unitScaleOverride > 0)
      ? unitScaleOverride
      : detectedUnitScale;

    // Build face records and deduplicate near-identical overlapping loops
    var faces = [];
    var seenKeys = Object.create(null);
    for (var fr = 0; fr < rawClosedRings.length; fr++) {
      var face = buildFaceFromRing(rawClosedRings[fr], faces.length, unitScale);
      if (!face) continue;
      var c3x = 0, c3y = 0, c3z = 0;
      for (var p3i = 0; p3i < face.pts3D.length; p3i++) {
        c3x += face.pts3D[p3i].x;
        c3y += face.pts3D[p3i].y;
        c3z += face.pts3D[p3i].z;
      }
      c3x /= face.pts3D.length;
      c3y /= face.pts3D.length;
      c3z /= face.pts3D.length;
      var dedupKey = [
        Math.round(c3x * 10),
        Math.round(c3y * 10),
        Math.round(c3z * 10),
        Math.round(face.area * 10)
      ].join("|");
      if (seenKeys[dedupKey]) continue;
      seenKeys[dedupKey] = true;
      faces.push(face);
    }

    // Sort faces predictably left-to-right (minX, then minY) and re-index F1..Fn
    faces.sort(function (a, b) {
      var ax = a.pts3D[0] ? a.pts3D[0].x : 0;
      var bx = b.pts3D[0] ? b.pts3D[0].x : 0;
      for (var i1 = 0; i1 < a.pts3D.length; i1++) if (a.pts3D[i1].x < ax) ax = a.pts3D[i1].x;
      for (var i2 = 0; i2 < b.pts3D.length; i2++) if (b.pts3D[i2].x < bx) bx = b.pts3D[i2].x;
      if (Math.abs(ax - bx) > 1e-3) return ax - bx;
      var ay = a.pts3D[0] ? a.pts3D[0].y : 0;
      var by = b.pts3D[0] ? b.pts3D[0].y : 0;
      for (var j1 = 0; j1 < a.pts3D.length; j1++) if (a.pts3D[j1].y < ay) ay = a.pts3D[j1].y;
      for (var j2 = 0; j2 < b.pts3D.length; j2++) if (b.pts3D[j2].y < by) by = b.pts3D[j2].y;
      return ay - by;
    });
    for (var fi = 0; fi < faces.length; fi++) {
      faces[fi].index = fi;
      faces[fi].id = "F" + (fi + 1);
    }

    // Scale open segments for reference rendering
    var openSegmentsScaled = finalOpen.map(function (s) {
      return {
        a: { x: s.a.x * unitScale, y: s.a.y * unitScale, z: (s.a.z || 0) * unitScale },
        b: { x: s.b.x * unitScale, y: s.b.y * unitScale, z: (s.b.z || 0) * unitScale },
        layer: s.layer
      };
    });

    var has3D = false;
    var zMinAll = Infinity, zMaxAll = -Infinity;
    for (var fz = 0; fz < faces.length; fz++) {
      if (faces[fz].is3DPlane) has3D = true;
      for (var pz = 0; pz < faces[fz].pts3D.length; pz++) {
        var zv = faces[fz].pts3D[pz].z;
        if (zv < zMinAll) zMinAll = zv;
        if (zv > zMaxAll) zMaxAll = zv;
      }
    }
    if (isFinite(zMaxAll - zMinAll) && (zMaxAll - zMinAll) > 1e-4) has3D = true;

    return {
      ok: true,
      fileName: fileName || "stope.dxf",
      acadVer: acadVer,
      insUnits: insUnits,
      detectedUnitName: detectedUnitName,
      detectedUnitScale: detectedUnitScale,
      unitScale: unitScale,
      has3D: has3D,
      faces: faces,
      openSegments: openSegmentsScaled,
      entityCounts: entityCounts,
      unsupportedCounts: unsupportedCounts
    };
  }

  var Engine = {
    SAMPLE_DXF_TEXT: SAMPLE_DXF_TEXT,
    parseDxfText: parseDxfText,
    analyzeFaceERF: analyzeFaceERF,
    computePolygonERF: computePolygonERF,
    pointInPolygon: pointInPolygon,
    signedArea2D: signedArea2D,
    polygonPerimeter2D: polygonPerimeter2D
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = Engine;
  }
  if (root) {
    root.DxfHrErfEngine = Engine;
  }

  if (typeof document === "undefined") return;

  /* ========================================================================
     5. Browser UI Controller & Proportion-Preserving Interactive Canvas
     ======================================================================== */
  var MAX_FILE_BYTES = 25 * 1024 * 1024;

  function isZh() {
    return document.documentElement.lang === "zh-Hans";
  }

  function niceGridStep(worldSpan, targetDivs) {
    if (!isFinite(worldSpan) || worldSpan <= 0) return 10;
    var raw = worldSpan / (targetDivs || 6);
    var pow10 = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10));
    var norm = raw / pow10;
    var mult = norm <= 1.5 ? 1 : norm <= 3.5 ? 2 : norm <= 7.5 ? 5 : 10;
    return mult * pow10;
  }

  function formatCoord(v) {
    if (!isFinite(v)) return "0";
    if (Math.abs(v) < 1e-6) return "0";
    if (Math.abs(v - Math.round(v)) < 1e-4) return String(Math.round(v));
    return v.toFixed(1);
  }

  function formatErrorText(res) {
    var zh = isZh();
    if (!res) return "";
    if (res.errorCode === "deswik_unsupported") {
      return zh
        ? "检测到 Deswik 专有格式文件（" + res.ext + "）。此类二进制/专有格式无法在浏览器直接读取，请在 Deswik 中将采场轮廓导出为 ASCII DXF 后再上传。"
        : "Deswik proprietary file (" + res.ext + ") detected. Proprietary binary formats cannot be parsed directly in the browser — please export your stope outline from Deswik to ASCII .dxf first.";
    }
    if (res.errorCode === "non_dxf_ext") {
      return zh
        ? "不支持的文件扩展名（" + res.ext + "）。请上传 ASCII 文本格式的 .dxf 文件。"
        : "Unsupported file format (" + res.ext + "). Please upload an ASCII .dxf file.";
    }
    if (res.errorCode === "binary_dxf") {
      return zh
        ? "该文件为二进制 DXF（Binary DXF）。请在 CAD / 矿业软件中另存为 ASCII 文本格式 DXF（如 AutoCAD R12 / 2000 ASCII DXF）后再试。"
        : "This appears to be a Binary DXF file. Please re-save or export as an ASCII DXF (e.g., AutoCAD R12 / 2000 ASCII DXF) and upload again.";
    }
    if (res.errorCode === "file_too_large") {
      return zh
        ? "文件体积超过 25 MB 上限。建议仅导出目标采场所在图层的简化轮廓。"
        : "File exceeds the 25 MB browser limit. Export only the target stope layer(s) to a smaller DXF.";
    }
    if (res.errorCode === "empty_file" || res.errorCode === "invalid_dxf" || res.errorCode === "no_entities_section") {
      return zh
        ? "未能识别有效的 ASCII DXF ENTITIES 结构，请确认文件完整且包含模型空间图元。"
        : "Could not find a valid ASCII DXF ENTITIES section. Please check that the file is a valid ASCII DXF containing modelspace geometry.";
    }
    return zh
      ? "DXF 解析失败，请检查文件格式是否为标准 ASCII DXF。"
      : "Failed to parse DXF file. Please verify it is a valid ASCII DXF.";
  }

  function initDxfModule() {
    var dropzone = document.getElementById("dxf-dropzone");
    var fileInput = document.getElementById("dxf-file-input");
    var btnChoose = document.getElementById("dxf-choose-btn");
    var btnSample = document.getElementById("dxf-sample-btn");
    var btnClear = document.getElementById("dxf-clear-btn");
    var unitSelect = document.getElementById("dxf-unit-select");
    var statusBanner = document.getElementById("dxf-status-banner");
    var warnBanner = document.getElementById("dxf-warn-banner");
    var faceListEl = document.getElementById("dxf-face-list");
    var faceCountBadge = document.getElementById("dxf-face-count");

    var canvas = document.getElementById("dxf-canvas");
    if (!canvas || !dropzone || !fileInput) return;
    var ctx = canvas.getContext("2d");

    var btnZoomIn = document.getElementById("dxf-zoom-in");
    var btnZoomOut = document.getElementById("dxf-zoom-out");
    var btnFit = document.getElementById("dxf-fit-btn");
    var btnFocus = document.getElementById("dxf-focus-btn");
    var btnPeak = document.getElementById("dxf-peak-btn");
    var heatmapToggle = document.getElementById("dxf-heatmap-toggle");
    var planeWrap = document.getElementById("dxf-plane-wrap");
    var planeSelect = document.getElementById("dxf-plane-select");
    var dxfLegend = document.getElementById("dxf-heatmap-legend");
    var dxfLegendMin = document.getElementById("dxf-legend-min");
    var dxfLegendMid = document.getElementById("dxf-legend-mid");
    var dxfLegendMax = document.getElementById("dxf-legend-max");

    // Selected Face Outputs
    var outFaceTag = document.getElementById("dxf-out-face-tag");
    var outHR = document.getElementById("dxf-out-hr");
    var outRF = document.getElementById("dxf-out-rf");
    var outPointERF = document.getElementById("dxf-out-point-erf");
    var outProbeCoords = document.getElementById("dxf-out-probe-coords");
    var outArea = document.getElementById("dxf-out-area");
    var outPerimeter = document.getElementById("dxf-out-perimeter");
    var outBounds = document.getElementById("dxf-out-bounds");
    var outMeta = document.getElementById("dxf-out-meta");

    // Side-by-side comparison outputs (Manual vs DXF)
    var cmpManualSub = document.getElementById("cmp-manual-sub");
    var cmpDxfSub = document.getElementById("cmp-dxf-sub");
    var cmpManualHR = document.getElementById("cmp-manual-hr");
    var cmpDxfHR = document.getElementById("cmp-dxf-hr");
    var cmpDeltaHR = document.getElementById("cmp-delta-hr");
    var cmpManualRF = document.getElementById("cmp-manual-rf");
    var cmpDxfRF = document.getElementById("cmp-dxf-rf");
    var cmpDeltaRF = document.getElementById("cmp-delta-rf");
    var cmpManualArea = document.getElementById("cmp-manual-area");
    var cmpDxfArea = document.getElementById("cmp-dxf-area");
    var cmpDeltaArea = document.getElementById("cmp-delta-area");
    var cmpManualPerim = document.getElementById("cmp-manual-perim");
    var cmpDxfPerim = document.getElementById("cmp-dxf-perim");
    var cmpDeltaPerim = document.getElementById("cmp-delta-perim");
    var cmpWaitingNote = document.getElementById("cmp-waiting-note");

    // Mode jump buttons
    var jumpManualBtn = document.getElementById("mode-jump-manual");
    var jumpDxfBtn = document.getElementById("mode-jump-dxf");

    var state = {
      rawText: null,
      fileName: "",
      unitOverride: null,
      parsed: null,
      lastError: null,
      selectedIndex: -1,
      hoverIndex: -1,
      probeLocal: null, // {x, y} in selected face's planePts coordinates
      heatmap: false,
      viewPlane: "xy", // "xy" | "xz" | "yz" | "true"
      camera: {
        cx: 0,
        cy: 0,
        scale: 5 // CSS px per world metre
      },
      pointerMode: null, // "pan" | "probe" | "maybe-click"
      pointerId: null,
      downX: 0,
      downY: 0,
      lastX: 0,
      lastY: 0,
      downCameraCx: 0,
      downCameraCy: 0,
      movedPx: 0
    };

    function getSelectedFace() {
      if (!state.parsed || state.selectedIndex < 0 || state.selectedIndex >= state.parsed.faces.length) {
        return null;
      }
      return state.parsed.faces[state.selectedIndex];
    }

    // Project a 3D point to current 2D viewer coordinates
    function project3DToView(p3) {
      if (state.viewPlane === "xz") return { x: p3.x, y: p3.z };
      if (state.viewPlane === "yz") return { x: p3.y, y: p3.z };
      return { x: p3.x, y: p3.y };
    }

    // Get polygon coordinates in the active 2D canvas coordinate space
    function getFaceViewPoints(face) {
      if (state.viewPlane === "true") {
        return face.planePts;
      }
      if (!face.is3DPlane && state.viewPlane === "xy") {
        return face.planePts;
      }
      return face.pts3D.map(project3DToView);
    }

    // Convert a point in face.planePts to active view space
    function faceLocalToView(face, pt2) {
      if (state.viewPlane === "true" || (!face.is3DPlane && state.viewPlane === "xy")) {
        return pt2;
      }
      if (face.basis) {
        var o = face.basis.origin;
        var e1 = face.basis.e1;
        var e2 = face.basis.e2;
        var p3 = {
          x: o.x + pt2.x * e1.x + pt2.y * e2.x,
          y: o.y + pt2.x * e1.y + pt2.y * e2.y,
          z: o.z + pt2.x * e1.z + pt2.y * e2.z
        };
        return project3DToView(p3);
      }
      return pt2;
    }

    function worldToScreen(wx, wy, cssW, cssH) {
      var sx = cssW * 0.5 + (wx - state.camera.cx) * state.camera.scale;
      var sy = cssH * 0.5 - (wy - state.camera.cy) * state.camera.scale;
      return { x: sx, y: sy };
    }

    function screenToWorld(sx, sy, cssW, cssH) {
      var wx = state.camera.cx + (sx - cssW * 0.5) / state.camera.scale;
      var wy = state.camera.cy - (sy - cssH * 0.5) / state.camera.scale;
      return { x: wx, y: wy };
    }

    function fitBounds(minX, maxX, minY, maxY, paddingFactor) {
      var cssW = canvas.clientWidth || 640;
      var cssH = canvas.clientHeight || 420;
      var pad = paddingFactor || 0.76;
      var spanX = Math.max(1e-3, maxX - minX);
      var spanY = Math.max(1e-3, maxY - minY);
      // Reserve space for left Y ruler (52px), bottom X ruler + edge labels (52px), and top margin
      var availW = Math.max(120, cssW - 84);
      var availH = Math.max(120, cssH - 86);
      var sc = Math.min((availW * pad) / spanX, (availH * pad) / spanY);
      state.camera.scale = Math.max(0.05, Math.min(200, sc));
      state.camera.cx = (minX + maxX) * 0.5 - (18 / state.camera.scale);
      state.camera.cy = (minY + maxY) * 0.5 - (14 / state.camera.scale);
    }

    function fitAll() {
      if (!state.parsed) return;
      var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      function include(pt) {
        if (pt.x < minX) minX = pt.x;
        if (pt.x > maxX) maxX = pt.x;
        if (pt.y < minY) minY = pt.y;
        if (pt.y > maxY) maxY = pt.y;
      }

      if (state.viewPlane === "true") {
        var sf = getSelectedFace();
        if (sf) {
          for (var ti = 0; ti < sf.planePts.length; ti++) include(sf.planePts[ti]);
        }
      } else {
        for (var fi = 0; fi < state.parsed.faces.length; fi++) {
          var vpts = getFaceViewPoints(state.parsed.faces[fi]);
          for (var vi = 0; vi < vpts.length; vi++) include(vpts[vi]);
        }
        for (var oi = 0; oi < state.parsed.openSegments.length; oi++) {
          include(project3DToView(state.parsed.openSegments[oi].a));
          include(project3DToView(state.parsed.openSegments[oi].b));
        }
      }

      if (!isFinite(minX)) {
        fitBounds(0, 40, 0, 30, 0.8);
        return;
      }
      fitBounds(minX, maxX, minY, maxY, 0.8);
      drawViewer();
    }

    function focusSelectedFace() {
      var face = getSelectedFace();
      if (!face) {
        fitAll();
        return;
      }
      var vpts = getFaceViewPoints(face);
      var bb = bbox2D(vpts);
      fitBounds(bb.minX, bb.maxX, bb.minY, bb.maxY, 0.68);
      drawViewer();
    }

    function buildFaceHeatmapCanvas(face) {
      if (face.heatmapCanvas) return face.heatmapCanvas;
      analyzeFaceERF(face);
      var hg = face.heatmapGrid;
      if (!hg || hg.maxVal <= 0) return null;
      var off = document.createElement("canvas");
      off.width = hg.cols;
      off.height = hg.rows;
      var octx = off.getContext("2d");
      var img = octx.createImageData(hg.cols, hg.rows);
      var data = img.data;
      for (var j = 0; j < hg.rows; j++) {
        // Flip Y for canvas top-down coordinates
        var srcRow = hg.rows - 1 - j;
        for (var i = 0; i < hg.cols; i++) {
          var val = hg.values[srcRow * hg.cols + i];
          var p = (j * hg.cols + i) * 4;
          if (val < 0) {
            data[p] = 17; data[p + 1] = 21; data[p + 2] = 28; data[p + 3] = 0;
          } else {
            var rgb = sampleHeatmapColor(val / hg.maxVal);
            data[p] = rgb[0];
            data[p + 1] = rgb[1];
            data[p + 2] = rgb[2];
            data[p + 3] = 240;
          }
        }
      }
      octx.putImageData(img, 0, 0);
      face.heatmapCanvas = off;
      return off;
    }

    function selectFace(index, shouldFocus) {
      if (!state.parsed || index < 0 || index >= state.parsed.faces.length) {
        state.selectedIndex = -1;
        state.probeLocal = null;
        renderUI();
        return;
      }
      state.selectedIndex = index;
      var face = state.parsed.faces[index];
      analyzeFaceERF(face);
      state.probeLocal = { x: face.rfPoint.x, y: face.rfPoint.y };

      // If this face is vertical/inclined 3D and currently viewed in XY where it collapses, auto-switch to True Face
      if (face.is3DPlane && state.viewPlane === "xy") {
        var xyArea = Math.abs(signedArea2D(face.pts3D.map(function (p) { return { x: p.x, y: p.y }; })));
        if (xyArea < face.area * 0.15) {
          state.viewPlane = "true";
          if (planeSelect) planeSelect.value = "true";
        }
      }

      renderUI();
      if (shouldFocus) {
        focusSelectedFace();
      } else {
        drawViewer();
      }
    }

    function readManualMetrics() {
      var elL = document.getElementById("input-length");
      var elW = document.getElementById("input-width");
      var elHR = document.getElementById("out-hr");
      var elRF = document.getElementById("out-compare-rf");
      var elArea = document.getElementById("out-area");
      var elPerim = document.getElementById("out-perimeter");

      function parseNum(el, fallback) {
        if (!el) return fallback;
        var txt = el.value !== undefined && el.tagName === "INPUT" ? el.value : el.textContent;
        var m = String(txt || "").match(/-?\d+(\.\d+)?/);
        return m ? parseFloat(m[0]) : fallback;
      }

      var L = parseNum(elL, 30);
      var W = parseNum(elW, 20);
      // Use exact full-precision values when L and W are valid (1–200 m) to avoid 0.1% rounding drift vs DXF
      if (isFinite(L) && isFinite(W) && L >= 1 && L <= 200 && W >= 1 && W <= 200) {
        var exactArea = L * W;
        var exactPerim = 2 * (L + W);
        var exactHR = exactArea / exactPerim;
        var rectPoly = [
          { x: 0, y: 0 },
          { x: L, y: 0 },
          { x: L, y: W },
          { x: 0, y: W }
        ];
        var exactRF = computePolygonERF(rectPoly, L * 0.5, W * 0.5, false);
        return { L: L, W: W, hr: exactHR, rf: exactRF, area: exactArea, perim: exactPerim };
      }

      var hr = parseNum(elHR, (L * W) / (2 * (L + W)));
      var rf = parseNum(elRF, 6.53);
      var area = parseNum(elArea, L * W);
      var perim = parseNum(elPerim, 2 * (L + W));
      return { L: L, W: W, hr: hr, rf: rf, area: area, perim: perim };
    }

    function formatDelta(dxfVal, manualVal, unit) {
      if (!isFinite(dxfVal) || !isFinite(manualVal)) return "—";
      var diff = dxfVal - manualVal;
      var pct = manualVal > 0 ? (diff / manualVal) * 100 : 0;
      var sign = diff >= 0 ? "+" : "−";
      return sign + Math.abs(diff).toFixed(2) + " " + unit + " (" + sign + Math.abs(pct).toFixed(1) + "%)";
    }

    function renderComparison() {
      var m = readManualMetrics();
      var face = getSelectedFace();
      var zh = isZh();

      if (cmpManualSub) {
        cmpManualSub.textContent = formatCoord(m.L) + " × " + formatCoord(m.W) + " m";
      }
      if (cmpManualHR) cmpManualHR.textContent = m.hr.toFixed(2) + " m";
      if (cmpManualRF) cmpManualRF.textContent = m.rf.toFixed(2) + " m";
      if (cmpManualArea) cmpManualArea.textContent = m.area.toFixed(2) + " m²";
      if (cmpManualPerim) cmpManualPerim.textContent = m.perim.toFixed(2) + " m";

      if (!face) {
        if (cmpDxfSub) cmpDxfSub.textContent = "—";
        if (cmpDxfHR) cmpDxfHR.textContent = "—";
        if (cmpDeltaHR) cmpDeltaHR.textContent = "—";
        if (cmpDxfRF) cmpDxfRF.textContent = "—";
        if (cmpDeltaRF) cmpDeltaRF.textContent = "—";
        if (cmpDxfArea) cmpDxfArea.textContent = "—";
        if (cmpDeltaArea) cmpDeltaArea.textContent = "—";
        if (cmpDxfPerim) cmpDxfPerim.textContent = "—";
        if (cmpDeltaPerim) cmpDeltaPerim.textContent = "—";
        if (cmpWaitingNote) cmpWaitingNote.hidden = false;
        return;
      }

      analyzeFaceERF(face);
      if (cmpWaitingNote) cmpWaitingNote.hidden = true;
      if (cmpDxfSub) {
        cmpDxfSub.textContent = face.id + " · " + face.layer + (face.is3DPlane ? (zh ? "（真平面）" : " (True Plane)") : "");
      }
      if (cmpDxfHR) cmpDxfHR.textContent = face.hr.toFixed(2) + " m";
      if (cmpDeltaHR) cmpDeltaHR.textContent = formatDelta(face.hr, m.hr, "m");
      if (cmpDxfRF) cmpDxfRF.textContent = face.rf.toFixed(2) + " m";
      if (cmpDeltaRF) cmpDeltaRF.textContent = formatDelta(face.rf, m.rf, "m");
      if (cmpDxfArea) cmpDxfArea.textContent = face.area.toFixed(2) + " m²";
      if (cmpDeltaArea) cmpDeltaArea.textContent = formatDelta(face.area, m.area, "m²");
      if (cmpDxfPerim) cmpDxfPerim.textContent = face.perimeter.toFixed(2) + " m";
      if (cmpDeltaPerim) cmpDeltaPerim.textContent = formatDelta(face.perimeter, m.perim, "m");
    }

    function renderBanners() {
      var zh = isZh();
      if (state.lastError) {
        statusBanner.className = "dxf-notice dxf-notice-error";
        statusBanner.textContent = formatErrorText(state.lastError);
        statusBanner.hidden = false;
        warnBanner.hidden = true;
        return;
      }

      if (!state.parsed) {
        statusBanner.hidden = true;
        warnBanner.hidden = true;
        return;
      }

      var p = state.parsed;
      var supportedParts = Object.keys(p.entityCounts).map(function (k) {
        return k + " (" + p.entityCounts[k] + ")";
      });
      var unitLabel = p.detectedUnitName === "unitless"
        ? (zh ? "无单位（默认按米 m）" : "unitless (assumed m)")
        : p.detectedUnitName;

      if (p.faces.length === 0) {
        statusBanner.className = "dxf-notice dxf-notice-warn";
        statusBanner.textContent = zh
          ? "已解析「" + p.fileName + "」，但未检测到有效闭合暴露面（共识别到 " + p.openSegments.length + " 条开放线段）。请确认采场轮廓在 CAD/Deswik 中已闭合，或将块（INSERT）炸开（EXPLODE）后再导出 DXF。"
          : "Parsed \"" + p.fileName + "\", but no closed stope contours were found (" + p.openSegments.length + " open segments). Ensure stope outlines are closed polylines/loops and explode any INSERT blocks before exporting DXF.";
        statusBanner.hidden = false;
      } else {
        statusBanner.className = "dxf-notice dxf-notice-ok";
        statusBanner.textContent = zh
          ? "已本地加载「" + p.fileName + "」· 识别到 " + p.faces.length + " 个闭合暴露面" +
            (p.openSegments.length ? "、" + p.openSegments.length + " 条参考开放线段" : "") +
            " · 源文件单位：" + unitLabel +
            (supportedParts.length ? " · 实体：" + supportedParts.join(" / ") : "")
          : "Loaded locally: \"" + p.fileName + "\" · " + p.faces.length + " closed face" + (p.faces.length === 1 ? "" : "s") +
            (p.openSegments.length ? ", " + p.openSegments.length + " open reference segment" + (p.openSegments.length === 1 ? "" : "s") : "") +
            " · File units: " + unitLabel +
            (supportedParts.length ? " · Entities: " + supportedParts.join(", ") : "");
        statusBanner.hidden = false;
      }

      var unsupKeys = Object.keys(p.unsupportedCounts);
      if (unsupKeys.length > 0) {
        var unsupList = unsupKeys.map(function (k) { return k + " (" + p.unsupportedCounts[k] + ")"; });
        var hasInsert = Boolean(p.unsupportedCounts.INSERT);
        warnBanner.textContent = zh
          ? "已安全跳过暂不支持的 DXF 实体：" + unsupList.join("、") + "。" +
            (hasInsert ? "（提示：若轮廓位于 INSERT 块引用内，请先在 CAD 中执行 EXPLODE 炸开后再导出。）" : "")
          : "Safely skipped unsupported DXF entities: " + unsupList.join(", ") + "." +
            (hasInsert ? " (Tip: explode INSERT blocks in CAD/Deswik before exporting if your stope contours live inside blocks.)" : "");
        warnBanner.hidden = false;
      } else {
        warnBanner.hidden = true;
      }
    }

    function renderFaceList() {
      var zh = isZh();
      faceListEl.innerHTML = "";

      if (!state.parsed || state.parsed.faces.length === 0) {
        if (faceCountBadge) faceCountBadge.textContent = "0";
        var emptyP = document.createElement("p");
        emptyP.className = "dxf-faces-empty";
        emptyP.textContent = zh ? DXF_I18N["zh-Hans"]["dxf.faces.empty"] : DXF_I18N.en["dxf.faces.empty"];
        faceListEl.appendChild(emptyP);
        return;
      }

      var faces = state.parsed.faces;
      if (faceCountBadge) faceCountBadge.textContent = String(faces.length);

      for (var i = 0; i < faces.length; i++) {
        (function (face, idx) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "dxf-face-chip" + (idx === state.selectedIndex ? " is-active" : "");
          btn.setAttribute("aria-pressed", idx === state.selectedIndex ? "true" : "false");
          btn.setAttribute("data-face-index", String(idx));

          var top = document.createElement("span");
          top.className = "dxf-face-chip-top";

          var idSpan = document.createElement("span");
          idSpan.className = "dxf-face-id";
          idSpan.textContent = face.id;

          var layerSpan = document.createElement("span");
          layerSpan.className = "dxf-face-layer";
          layerSpan.textContent = face.layer;

          top.appendChild(idSpan);
          top.appendChild(layerSpan);

          var meta = document.createElement("span");
          meta.className = "dxf-face-chip-meta";
          meta.textContent = "HR " + face.hr.toFixed(2) + " m · A " + face.area.toFixed(0) + " m²";

          btn.appendChild(top);
          btn.appendChild(meta);

          btn.addEventListener("click", function () {
            selectFace(idx, false);
          });
          faceListEl.appendChild(btn);
        })(faces[i], i);
      }
    }

    function renderSelectedMetrics() {
      var face = getSelectedFace();
      var zh = isZh();

      if (heatmapToggle) {
        heatmapToggle.setAttribute("aria-checked", state.heatmap ? "true" : "false");
      }

      if (!face) {
        if (outFaceTag) outFaceTag.textContent = zh ? "未选择面" : "No face selected";
        if (outHR) outHR.textContent = "—";
        if (outRF) outRF.textContent = "—";
        if (outPointERF) outPointERF.textContent = "—";
        if (outProbeCoords) outProbeCoords.textContent = "—";
        if (outArea) outArea.textContent = "—";
        if (outPerimeter) outPerimeter.textContent = "—";
        if (outBounds) outBounds.textContent = "—";
        if (outMeta) outMeta.textContent = "—";
        if (dxfLegend) dxfLegend.classList.add("is-hidden");
        return;
      }

      analyzeFaceERF(face);
      var probe = state.probeLocal || face.rfPoint;
      var pErf = computePolygonERF(face.planePts, probe.x, probe.y, false);

      if (outFaceTag) {
        outFaceTag.textContent = face.id + " · " + face.layer +
          (face.is3DPlane ? " (" + face.dipDeg.toFixed(0) + "°)" : "");
      }
      if (outHR) outHR.textContent = face.hr.toFixed(2) + " m";
      if (outRF) outRF.textContent = face.rf.toFixed(2) + " m";
      if (outPointERF) outPointERF.textContent = pErf.toFixed(2) + " m";
      if (outProbeCoords) {
        var axisA = face.is3DPlane ? "u" : "x";
        var axisB = face.is3DPlane ? "v" : "y";
        outProbeCoords.textContent = axisA + " = " + probe.x.toFixed(2) + " m, " + axisB + " = " + probe.y.toFixed(2) + " m";
      }
      if (outArea) outArea.textContent = face.area.toFixed(2) + " m²";
      if (outPerimeter) outPerimeter.textContent = face.perimeter.toFixed(2) + " m";
      if (outBounds) {
        outBounds.textContent = face.bbox2D.width.toFixed(2) + " × " + face.bbox2D.height.toFixed(2) + " m";
      }
      if (outMeta) {
        outMeta.textContent = face.layer + " · " + face.source + " · " + face.vertexCount + (zh ? " 顶点" : " pts");
      }

      if (dxfLegend) {
        dxfLegend.classList.toggle("is-hidden", !state.heatmap);
        if (dxfLegendMin) dxfLegendMin.textContent = (zh ? "最小：" : "Min: ") + "0.00 m";
        if (dxfLegendMid) dxfLegendMid.textContent = (face.rf * 0.5).toFixed(2) + " m";
        if (dxfLegendMax) dxfLegendMax.textContent = (zh ? "最大：" : "Max: ") + face.rf.toFixed(2) + " m (RF)";
      }
    }

    function renderUI() {
      if (planeWrap) {
        planeWrap.hidden = !(state.parsed && state.parsed.has3D);
      }
      if (btnClear) {
        btnClear.disabled = !state.parsed && !state.lastError;
      }
      renderBanners();
      renderFaceList();
      renderSelectedMetrics();
      renderComparison();
      drawViewer();
    }

    /* ====================================================================
       6. High-DPI Proportion-Preserving DXF Canvas Renderer
       ==================================================================== */
    function drawViewer() {
      var cssW = canvas.clientWidth;
      var cssH = canvas.clientHeight;
      if (cssW <= 0 || cssH <= 0) return;

      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var targetW = Math.round(cssW * dpr);
      var targetH = Math.round(cssH * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Dark basalt engineering backdrop
      ctx.fillStyle = "#0B0D10";
      ctx.fillRect(0, 0, cssW, cssH);

      if (!state.parsed) {
        // Subtle idle grid + empty hint
        ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (var gx0 = 28; gx0 < cssW; gx0 += 28) {
          ctx.moveTo(gx0 + 0.5, 0); ctx.lineTo(gx0 + 0.5, cssH);
        }
        for (var gy0 = 28; gy0 < cssH; gy0 += 28) {
          ctx.moveTo(0, gy0 + 0.5); ctx.lineTo(cssW, gy0 + 0.5);
        }
        ctx.stroke();

        ctx.font = "500 13px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
        ctx.fillStyle = "#8C96A6";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        var emptyTxt = isZh() ? DXF_I18N["zh-Hans"]["dxf.viewer.emptyCanvas"] : DXF_I18N.en["dxf.viewer.emptyCanvas"];
        ctx.fillText(emptyTxt, cssW * 0.5, cssH * 0.5);
        ctx.restore();
        return;
      }

      // World-space adaptive grid & axes
      var topLeftW = screenToWorld(0, 0, cssW, cssH);
      var botRightW = screenToWorld(cssW, cssH, cssW, cssH);
      var wMinX = topLeftW.x;
      var wMaxX = botRightW.x;
      var wMinY = botRightW.y;
      var wMaxY = topLeftW.y;
      var gridStep = niceGridStep(wMaxX - wMinX, Math.max(4, Math.floor(cssW / 95)));

      var startX = Math.floor(wMinX / gridStep) * gridStep;
      var startY = Math.floor(wMinY / gridStep) * gridStep;

      // Grid lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.045)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (var gx = startX; gx <= wMaxX + gridStep; gx += gridStep) {
        var spX = Math.round(worldToScreen(gx, 0, cssW, cssH).x) + 0.5;
        ctx.moveTo(spX, 0);
        ctx.lineTo(spX, cssH);
      }
      for (var gy = startY; gy <= wMaxY + gridStep; gy += gridStep) {
        var spY = Math.round(worldToScreen(0, gy, cssW, cssH).y) + 0.5;
        ctx.moveTo(0, spY);
        ctx.lineTo(cssW, spY);
      }
      ctx.stroke();

      // Origin axes (x=0, y=0) if visible
      var origS = worldToScreen(0, 0, cssW, cssH);
      ctx.strokeStyle = "rgba(148, 158, 173, 0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (origS.x >= 0 && origS.x <= cssW) {
        ctx.moveTo(Math.round(origS.x) + 0.5, 0);
        ctx.lineTo(Math.round(origS.x) + 0.5, cssH);
      }
      if (origS.y >= 0 && origS.y <= cssH) {
        ctx.moveTo(0, Math.round(origS.y) + 0.5);
        ctx.lineTo(cssW, Math.round(origS.y) + 0.5);
      }
      ctx.stroke();

      // Open reference segments (dashed subtle slate)
      if (state.viewPlane !== "true" && state.parsed.openSegments.length > 0) {
        ctx.save();
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = "rgba(130, 145, 165, 0.38)";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        for (var os = 0; os < state.parsed.openSegments.length; os++) {
          var seg = state.parsed.openSegments[os];
          var pa = worldToScreen(project3DToView(seg.a).x, project3DToView(seg.a).y, cssW, cssH);
          var pb = worldToScreen(project3DToView(seg.b).x, project3DToView(seg.b).y, cssW, cssH);
          ctx.moveTo(pa.x, pa.y);
          ctx.lineTo(pb.x, pb.y);
        }
        ctx.stroke();
        ctx.restore();
      }

      // Draw faces (unselected first, then selected face on top)
      var faces = state.parsed.faces;
      var selectedFace = getSelectedFace();

      function tracePoly(vpts) {
        ctx.beginPath();
        for (var i = 0; i < vpts.length; i++) {
          var sp = worldToScreen(vpts[i].x, vpts[i].y, cssW, cssH);
          if (i === 0) ctx.moveTo(sp.x, sp.y);
          else ctx.lineTo(sp.x, sp.y);
        }
        ctx.closePath();
      }

      for (var fi = 0; fi < faces.length; fi++) {
        if (fi === state.selectedIndex) continue;
        if (state.viewPlane === "true") continue;
        var f = faces[fi];
        var vpts = getFaceViewPoints(f);
        if (vpts.length < 3) continue;

        var isHover = fi === state.hoverIndex;
        tracePoly(vpts);
        ctx.fillStyle = isHover ? "rgba(232, 163, 23, 0.14)" : "rgba(148, 158, 173, 0.08)";
        ctx.fill();
        ctx.strokeStyle = isHover ? "rgba(232, 163, 23, 0.8)" : "#6E7B8C";
        ctx.lineWidth = isHover ? 1.8 : 1.3;
        ctx.stroke();

        // Face ID label at centroid
        var cView = faceLocalToView(f, f.centroid2D);
        var cScr = worldToScreen(cView.x, cView.y, cssW, cssH);
        ctx.font = "600 11px Consolas, 'Cascadia Mono', monospace";
        ctx.fillStyle = isHover ? "#FFE08A" : "#A6B1C2";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(f.id, cScr.x, cScr.y);
      }

      // Draw selected face (with heatmap or 72-ray visualization, probe, dimensions)
      if (selectedFace) {
        analyzeFaceERF(selectedFace);
        var svpts = getFaceViewPoints(selectedFace);
        var probeLocal = state.probeLocal || selectedFace.rfPoint;
        var rayRes = computePolygonERF(selectedFace.planePts, probeLocal.x, probeLocal.y, true);

        // Interior fill or ERF heatmap
        ctx.save();
        tracePoly(svpts);
        ctx.clip();

        var canDrawTrueHeatmap = state.heatmap && (state.viewPlane === "true" || (!selectedFace.is3DPlane && state.viewPlane === "xy"));
        if (canDrawTrueHeatmap) {
          var hmCanvas = buildFaceHeatmapCanvas(selectedFace);
          if (hmCanvas) {
            var bb = selectedFace.bbox2D;
            var tl = worldToScreen(bb.minX, bb.maxY, cssW, cssH);
            var br = worldToScreen(bb.maxX, bb.minY, cssW, cssH);
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = "high";
            ctx.drawImage(hmCanvas, tl.x, tl.y, br.x - tl.x, br.y - tl.y);
          } else {
            ctx.fillStyle = "#151A22";
            ctx.fill();
          }
        } else {
          ctx.fillStyle = "#141922";
          ctx.fill();
        }

        // 72 rays (every 5°) when Heatmap is OFF
        var probeView = faceLocalToView(selectedFace, probeLocal);
        var pScr = worldToScreen(probeView.x, probeView.y, cssW, cssH);
        if (!canDrawTrueHeatmap && rayRes && rayRes.rays) {
          ctx.strokeStyle = "rgba(232, 163, 23, 0.28)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (var rk = 0; rk < rayRes.rays.length; rk++) {
            var rEndView = faceLocalToView(selectedFace, { x: rayRes.rays[rk].x2, y: rayRes.rays[rk].y2 });
            var rEndScr = worldToScreen(rEndView.x, rEndView.y, cssW, cssH);
            ctx.moveTo(pScr.x, pScr.y);
            ctx.lineTo(rEndScr.x, rEndScr.y);
          }
          ctx.stroke();

          ctx.strokeStyle = "rgba(232, 163, 23, 0.48)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (var rm = 0; rm < rayRes.rays.length; rm += 9) {
            var cEndView = faceLocalToView(selectedFace, { x: rayRes.rays[rm].x2, y: rayRes.rays[rm].y2 });
            var cEndScr = worldToScreen(cEndView.x, cEndView.y, cssW, cssH);
            ctx.moveTo(pScr.x, pScr.y);
            ctx.lineTo(cEndScr.x, cEndScr.y);
          }
          ctx.stroke();
        }
        ctx.restore();

        // Selected face boundary stroke
        tracePoly(svpts);
        ctx.strokeStyle = canDrawTrueHeatmap ? "#F2F4F7" : "#E8A317";
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Edge length annotations (for edges >= 46px on screen, max 16 edges so curves stay tidy)
        if (svpts.length <= 24) {
          ctx.font = "600 10px Consolas, 'Cascadia Mono', monospace";
          for (var ei = 0; ei < svpts.length; ei++) {
            var a2 = svpts[ei];
            var b2 = svpts[(ei + 1) % svpts.length];
            var sa = worldToScreen(a2.x, a2.y, cssW, cssH);
            var sb = worldToScreen(b2.x, b2.y, cssW, cssH);
            var pxLen = Math.hypot(sb.x - sa.x, sb.y - sa.y);
            if (pxLen < 46) continue;
            var paL = selectedFace.planePts[ei];
            var pbL = selectedFace.planePts[(ei + 1) % selectedFace.planePts.length];
            var realLen = Math.hypot(pbL.x - paL.x, pbL.y - paL.y);
            var mx = (sa.x + sb.x) * 0.5;
            var my = (sa.y + sb.y) * 0.5;
            // Outward normal offset (CCW polygon -> right normal in screen coords is outward)
            var edx = sb.x - sa.x;
            var edy = sb.y - sa.y;
            var onx = -edy / pxLen;
            var ony = edx / pxLen;
            var lx = mx + onx * 12;
            var ly = my + ony * 12;
            var lbl = formatCoord(realLen) + " m";
            var tw = ctx.measureText(lbl).width + 8;
            ctx.fillStyle = "rgba(11, 13, 16, 0.82)";
            ctx.fillRect(lx - tw * 0.5, ly - 7.5, tw, 15);
            ctx.fillStyle = "#D5DCE6";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(lbl, lx, ly);
          }
        }

        // Peak RF marker (+) if probe moved away from RF
        var rfView = faceLocalToView(selectedFace, selectedFace.rfPoint);
        var rfScr = worldToScreen(rfView.x, rfView.y, cssW, cssH);
        if (Math.hypot(rfScr.x - pScr.x, rfScr.y - pScr.y) > 8) {
          ctx.save();
          ctx.strokeStyle = canDrawTrueHeatmap ? "rgba(14, 16, 18, 0.85)" : "rgba(242, 244, 247, 0.72)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(rfScr.x - 5, rfScr.y); ctx.lineTo(rfScr.x + 5, rfScr.y);
          ctx.moveTo(rfScr.x, rfScr.y - 5); ctx.lineTo(rfScr.x, rfScr.y + 5);
          ctx.stroke();
          ctx.font = "600 10px Consolas, monospace";
          ctx.fillStyle = canDrawTrueHeatmap ? "#0E1012" : "#D5DCE6";
          ctx.textAlign = "left";
          ctx.textBaseline = "bottom";
          ctx.fillText("RF", rfScr.x + 7, rfScr.y - 3);
          ctx.restore();
        }

        // Draggable Gold Probe Point
        ctx.save();
        ctx.beginPath();
        ctx.arc(pScr.x, pScr.y, state.pointerMode === "probe" ? 14 : 11, 0, Math.PI * 2);
        ctx.fillStyle = canDrawTrueHeatmap ? "rgba(14, 16, 18, 0.35)" : "rgba(232, 163, 23, 0.22)";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(pScr.x, pScr.y, 7, 0, Math.PI * 2);
        ctx.fillStyle = "#0E1012";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(pScr.x, pScr.y, 4.8, 0, Math.PI * 2);
        ctx.fillStyle = "#E8A317";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(pScr.x, pScr.y, 1.7, 0, Math.PI * 2);
        ctx.fillStyle = "#FFF7DF";
        ctx.fill();
        ctx.restore();
      }

      // Coordinate Rulers (Left Y ticks + Bottom X ticks)
      ctx.save();
      ctx.fillStyle = "rgba(11, 13, 16, 0.84)";
      ctx.fillRect(0, 0, 48, cssH - 24);
      ctx.fillRect(0, cssH - 24, cssW, 24);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(48.5, 0); ctx.lineTo(48.5, cssH - 24);
      ctx.moveTo(48, cssH - 24.5); ctx.lineTo(cssW, cssH - 24.5);
      ctx.stroke();

      ctx.font = "500 10px Consolas, 'Cascadia Mono', monospace";
      ctx.fillStyle = "#949EAD";

      // X ticks along bottom
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (var tx = startX; tx <= wMaxX + gridStep; tx += gridStep) {
        var sxTick = worldToScreen(tx, 0, cssW, cssH).x;
        if (sxTick < 58 || sxTick > cssW - 96) continue;
        ctx.fillText(formatCoord(tx), sxTick, cssH - 12);
      }

      // Y ticks along left
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      for (var ty = startY; ty <= wMaxY + gridStep; ty += gridStep) {
        var syTick = worldToScreen(0, ty, cssW, cssH).y;
        if (syTick < 14 || syTick > cssH - 32) continue;
        ctx.fillText(formatCoord(ty), 43, syTick);
      }

      // Axis label badges
      var xAxisName = state.viewPlane === "yz" ? "Y (m)" : state.viewPlane === "true" ? "u (m)" : "X (m)";
      var yAxisName = state.viewPlane === "xy" ? "Y (m)" : state.viewPlane === "true" ? "v (m)" : "Z (m)";
      ctx.fillStyle = "#E8A317";
      ctx.textAlign = "left";
      ctx.fillText(yAxisName, 6, 12);
      ctx.textAlign = "left";
      ctx.fillText(xAxisName, 6, cssH - 12);

      // Graphic scale bar (bottom-right)
      var barWorld = niceGridStep(85 / state.camera.scale, 1);
      var barPx = barWorld * state.camera.scale;
      if (barPx > 110) { barWorld /= 2; barPx /= 2; }
      if (barPx < 28) { barWorld *= 2; barPx *= 2; }
      var sbRight = cssW - 14;
      var sbLeft = sbRight - barPx;
      var sbY = cssH - 12;
      ctx.strokeStyle = "#E8A317";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sbLeft, sbY - 4); ctx.lineTo(sbLeft, sbY);
      ctx.lineTo(sbRight, sbY); ctx.lineTo(sbRight, sbY - 4);
      ctx.stroke();
      ctx.fillStyle = "#D5DCE6";
      ctx.textAlign = "right";
      ctx.textBaseline = "bottom";
      ctx.fillText(formatCoord(barWorld) + " m (1:1)", sbRight, sbY - 6);

      // Top-right view mode badge
      var modeBadge = state.viewPlane === "true"
        ? (isZh() ? "真平面 1:1" : "TRUE PLANE 1:1")
        : state.viewPlane.toUpperCase() + " · 1:1";
      ctx.font = "600 10px Consolas, 'Cascadia Mono', monospace";
      ctx.fillStyle = "#949EAD";
      ctx.textAlign = "right";
      ctx.textBaseline = "top";
      ctx.fillText(modeBadge, cssW - 12, 10);
      ctx.restore();

      ctx.restore();
    }

    /* ====================================================================
       7. Pointer (Pan, Zoom, Face Picking, Probe Dragging) & Keyboard
       ==================================================================== */
    function hitTestFace(wx, wy) {
      if (!state.parsed) return -1;
      if (state.viewPlane === "true") {
        var sf = getSelectedFace();
        return (sf && pointInPolygon(sf.planePts, wx, wy)) ? state.selectedIndex : -1;
      }
      // Prefer smallest enclosing face if overlapping
      var bestIdx = -1;
      var bestArea = Infinity;
      for (var i = 0; i < state.parsed.faces.length; i++) {
        var vpts = getFaceViewPoints(state.parsed.faces[i]);
        if (vpts.length < 3) continue;
        if (pointInPolygon(vpts, wx, wy)) {
          var a = Math.abs(signedArea2D(vpts));
          if (a < bestArea) {
            bestArea = a;
            bestIdx = i;
          }
        }
      }
      return bestIdx;
    }

    function tryMoveProbe(wx, wy) {
      var face = getSelectedFace();
      if (!face) return false;
      // Only allow direct 2D plane probe positioning when view matches face plane
      var matchesPlane = state.viewPlane === "true" || (!face.is3DPlane && state.viewPlane === "xy");
      if (!matchesPlane) return false;
      var bndTol = Math.min(0.02, Math.max(1e-6, Math.min(face.bbox2D.width, face.bbox2D.height) * 1e-4));
      if (pointInPolygon(face.planePts, wx, wy) && minDistToBoundary(face.planePts, wx, wy) > bndTol) {
        state.probeLocal = { x: wx, y: wy };
        renderSelectedMetrics();
        drawViewer();
        return true;
      }
      return false;
    }

    function zoomAt(factor, clientX, clientY) {
      var bounds = canvas.getBoundingClientRect();
      var sx = typeof clientX === "number" ? (clientX - bounds.left) : bounds.width * 0.5;
      var sy = typeof clientY === "number" ? (clientY - bounds.top) : bounds.height * 0.5;
      var before = screenToWorld(sx, sy, bounds.width, bounds.height);
      state.camera.scale = Math.max(0.05, Math.min(250, state.camera.scale * factor));
      var after = screenToWorld(sx, sy, bounds.width, bounds.height);
      state.camera.cx += (before.x - after.x);
      state.camera.cy += (before.y - after.y);
      drawViewer();
    }

    canvas.addEventListener("wheel", function (ev) {
      if (!state.parsed) return;
      ev.preventDefault();
      var factor = ev.deltaY < 0 ? 1.18 : 1 / 1.18;
      zoomAt(factor, ev.clientX, ev.clientY);
    }, { passive: false });

    canvas.addEventListener("pointerdown", function (ev) {
      if (!state.parsed) return;
      if (ev.button !== 0 && ev.pointerType === "mouse") return;
      ev.preventDefault();
      var bounds = canvas.getBoundingClientRect();
      var sx = ev.clientX - bounds.left;
      var sy = ev.clientY - bounds.top;

      state.pointerId = ev.pointerId;
      state.downX = sx;
      state.downY = sy;
      state.lastX = sx;
      state.lastY = sy;
      state.downCameraCx = state.camera.cx;
      state.downCameraCy = state.camera.cy;
      state.movedPx = 0;

      // Check if grabbing the probe marker on the selected face
      var sf = getSelectedFace();
      if (sf && (state.viewPlane === "true" || (!sf.is3DPlane && state.viewPlane === "xy"))) {
        var pv = faceLocalToView(sf, state.probeLocal || sf.rfPoint);
        var pScr = worldToScreen(pv.x, pv.y, bounds.width, bounds.height);
        if (Math.hypot(sx - pScr.x, sy - pScr.y) <= 18) {
          state.pointerMode = "probe";
        } else {
          state.pointerMode = "pan";
        }
      } else {
        state.pointerMode = "pan";
      }

      canvas.classList.add("is-dragging");
      if (canvas.setPointerCapture) {
        try { canvas.setPointerCapture(ev.pointerId); } catch (e) {}
      }
      canvas.focus({ preventScroll: true });
    });

    canvas.addEventListener("pointermove", function (ev) {
      if (!state.parsed) return;
      var bounds = canvas.getBoundingClientRect();
      var sx = ev.clientX - bounds.left;
      var sy = ev.clientY - bounds.top;

      if (!state.pointerMode) {
        var wHover = screenToWorld(sx, sy, bounds.width, bounds.height);
        var hi = hitTestFace(wHover.x, wHover.y);
        if (hi !== state.hoverIndex) {
          state.hoverIndex = hi;
          canvas.style.cursor = hi >= 0 ? "pointer" : "grab";
          drawViewer();
        }
        return;
      }

      if (state.pointerId !== null && ev.pointerId !== state.pointerId) return;
      ev.preventDefault();
      var dx = sx - state.downX;
      var dy = sy - state.downY;
      state.movedPx = Math.max(state.movedPx, Math.hypot(dx, dy));

      if (state.pointerMode === "probe") {
        var wpt = screenToWorld(sx, sy, bounds.width, bounds.height);
        tryMoveProbe(wpt.x, wpt.y);
      } else if (state.pointerMode === "pan") {
        state.camera.cx = state.downCameraCx - dx / state.camera.scale;
        state.camera.cy = state.downCameraCy + dy / state.camera.scale;
        drawViewer();
      }
    });

    function finishPointer(ev, cancelled) {
      if (!state.pointerMode) return;
      if (ev && state.pointerId !== null && ev.pointerId !== state.pointerId) return;

      var wasMode = state.pointerMode;
      var moved = state.movedPx;
      state.pointerMode = null;
      state.pointerId = null;
      canvas.classList.remove("is-dragging");

      if (!cancelled && wasMode === "pan" && moved < 6 && ev) {
        var bounds = canvas.getBoundingClientRect();
        var sx = ev.clientX - bounds.left;
        var sy = ev.clientY - bounds.top;
        var wClick = screenToWorld(sx, sy, bounds.width, bounds.height);
        var hitIdx = hitTestFace(wClick.x, wClick.y);
        if (hitIdx >= 0) {
          if (hitIdx !== state.selectedIndex) {
            selectFace(hitIdx, false);
          } else {
            tryMoveProbe(wClick.x, wClick.y);
          }
        }
      }
      drawViewer();
    }

    canvas.addEventListener("pointerup", function (ev) { finishPointer(ev, false); });
    canvas.addEventListener("pointercancel", function (ev) { finishPointer(ev, true); });
    canvas.addEventListener("pointerleave", function () {
      if (!state.pointerMode && state.hoverIndex !== -1) {
        state.hoverIndex = -1;
        drawViewer();
      }
    });

    // Keyboard support on DXF canvas (+/-/0/Home/Arrow keys)
    canvas.addEventListener("keydown", function (ev) {
      if (!state.parsed) return;
      var k = ev.key;
      if (k === "+" || k === "=") {
        ev.preventDefault(); zoomAt(1.22);
      } else if (k === "-" || k === "_") {
        ev.preventDefault(); zoomAt(1 / 1.22);
      } else if (k === "0") {
        ev.preventDefault(); fitAll();
      } else if (k === "Home") {
        var sf = getSelectedFace();
        if (sf && sf.rfPoint) {
          ev.preventDefault();
          state.probeLocal = { x: sf.rfPoint.x, y: sf.rfPoint.y };
          renderSelectedMetrics();
          drawViewer();
        }
      } else if (k === "ArrowLeft" || k === "ArrowRight" || k === "ArrowUp" || k === "ArrowDown") {
        var f = getSelectedFace();
        if (!f || !state.probeLocal) return;
        ev.preventDefault();
        var step = Math.max(0.1, Math.min(f.bbox2D.width, f.bbox2D.height) * (ev.shiftKey ? 0.01 : 0.04));
        var nx = state.probeLocal.x + (k === "ArrowRight" ? step : k === "ArrowLeft" ? -step : 0);
        var ny = state.probeLocal.y + (k === "ArrowUp" ? step : k === "ArrowDown" ? -step : 0);
        tryMoveProbe(nx, ny);
      }
    });

    /* ====================================================================
       8. File Loading, Drag-and-Drop, Sample Loader & Toolbar Events
       ==================================================================== */
    function loadDxfContent(text, fileName) {
      state.rawText = text;
      state.fileName = fileName;
      var res = parseDxfText(text, fileName, state.unitOverride);
      if (!res.ok) {
        state.parsed = null;
        state.selectedIndex = -1;
        state.probeLocal = null;
        state.lastError = res;
        renderUI();
        return;
      }

      state.lastError = null;
      state.parsed = res;
      state.viewPlane = "xy";
      if (planeSelect) planeSelect.value = "xy";

      // Sync unit dropdown with detected unit if no manual override was picked
      if (unitSelect && state.unitOverride === null) {
        unitSelect.value = String(res.detectedUnitScale);
      }

      if (res.faces.length > 0) {
        state.selectedIndex = 0;
        analyzeFaceERF(res.faces[0]);
        state.probeLocal = { x: res.faces[0].rfPoint.x, y: res.faces[0].rfPoint.y };
      } else {
        state.selectedIndex = -1;
        state.probeLocal = null;
      }

      renderUI();
      fitAll();
    }

    function handleFile(file) {
      if (!file) return;
      state.unitOverride = null;
      var ext = getFileExt(file.name);
      if (ext && PROPRIETARY_EXTS[ext]) {
        state.rawText = null;
        state.parsed = null;
        state.selectedIndex = -1;
        state.probeLocal = null;
        state.lastError = {
          ok: false,
          errorCode: (ext === ".des" || ext === ".duf") ? "deswik_unsupported" : "non_dxf_ext",
          ext: ext,
          fileName: file.name
        };
        renderUI();
        return;
      }
      if (file.size > MAX_FILE_BYTES) {
        state.rawText = null;
        state.parsed = null;
        state.selectedIndex = -1;
        state.probeLocal = null;
        state.lastError = { ok: false, errorCode: "file_too_large", fileName: file.name };
        renderUI();
        return;
      }

      var reader = new FileReader();
      reader.onload = function (ev) {
        loadDxfContent(String(ev.target.result || ""), file.name);
      };
      reader.onerror = function () {
        state.parsed = null;
        state.lastError = { ok: false, errorCode: "invalid_dxf", fileName: file.name };
        renderUI();
      };
      reader.readAsText(file);
    }

    if (btnChoose) {
      btnChoose.addEventListener("click", function () {
        fileInput.value = "";
        fileInput.click();
      });
    }

    fileInput.addEventListener("change", function (ev) {
      var f = ev.target.files && ev.target.files[0];
      if (f) handleFile(f);
    });

    dropzone.addEventListener("dragover", function (ev) {
      ev.preventDefault();
      dropzone.classList.add("is-dragover");
    });

    dropzone.addEventListener("dragleave", function (ev) {
      if (!dropzone.contains(ev.relatedTarget)) {
        dropzone.classList.remove("is-dragover");
      }
    });

    dropzone.addEventListener("drop", function (ev) {
      ev.preventDefault();
      dropzone.classList.remove("is-dragover");
      var f = ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
      if (f) handleFile(f);
    });

    if (btnSample) {
      btnSample.addEventListener("click", function () {
        state.unitOverride = null;
        loadDxfContent(SAMPLE_DXF_TEXT, "sample-stope.dxf");
      });
    }

    if (btnClear) {
      btnClear.addEventListener("click", function () {
        state.rawText = null;
        state.fileName = "";
        state.unitOverride = null;
        state.parsed = null;
        state.lastError = null;
        state.selectedIndex = -1;
        state.probeLocal = null;
        fileInput.value = "";
        renderUI();
      });
    }

    if (unitSelect) {
      unitSelect.addEventListener("change", function () {
        var val = parseFloat(unitSelect.value);
        if (!isFinite(val) || val <= 0) return;
        state.unitOverride = val;
        if (state.rawText) {
          var prevIdx = state.selectedIndex;
          loadDxfContent(state.rawText, state.fileName);
          if (state.parsed && prevIdx >= 0 && prevIdx < state.parsed.faces.length) {
            selectFace(prevIdx, false);
          }
        }
      });
    }

    if (btnZoomIn) btnZoomIn.addEventListener("click", function () { if (state.parsed) zoomAt(1.25); });
    if (btnZoomOut) btnZoomOut.addEventListener("click", function () { if (state.parsed) zoomAt(1 / 1.25); });
    if (btnFit) btnFit.addEventListener("click", function () { fitAll(); });
    if (btnFocus) btnFocus.addEventListener("click", function () { focusSelectedFace(); });
    if (btnPeak) {
      btnPeak.addEventListener("click", function () {
        var sf = getSelectedFace();
        if (!sf) return;
        analyzeFaceERF(sf);
        state.probeLocal = { x: sf.rfPoint.x, y: sf.rfPoint.y };
        renderSelectedMetrics();
        drawViewer();
      });
    }
    if (heatmapToggle) {
      heatmapToggle.addEventListener("click", function () {
        state.heatmap = !state.heatmap;
        renderSelectedMetrics();
        drawViewer();
      });
    }
    if (planeSelect) {
      planeSelect.addEventListener("change", function () {
        state.viewPlane = planeSelect.value || "xy";
        fitAll();
      });
    }

    if (jumpManualBtn) {
      jumpManualBtn.addEventListener("click", function () {
        var sec = document.getElementById("manual-workspace");
        if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    if (jumpDxfBtn) {
      jumpDxfBtn.addEventListener("click", function () {
        var sec = document.getElementById("dxf-workspace-section");
        if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    // Observe manual rectangle outputs so side-by-side comparison stays live-synced
    if (typeof MutationObserver !== "undefined") {
      var manualTargets = [
        document.getElementById("out-hr"),
        document.getElementById("out-compare-rf"),
        document.getElementById("out-area"),
        document.getElementById("out-perimeter")
      ];
      var manualObs = new MutationObserver(function () {
        renderComparison();
      });
      for (var mi = 0; mi < manualTargets.length; mi++) {
        if (manualTargets[mi]) {
          manualObs.observe(manualTargets[mi], { childList: true, characterData: true, subtree: true });
        }
      }

      // Observe <html lang="..."> changes to update dynamic DXF text & canvas labels
      var langObs = new MutationObserver(function () {
        renderUI();
      });
      langObs.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"]
      });
    }

    if (typeof ResizeObserver !== "undefined") {
      var ro = new ResizeObserver(function () {
        drawViewer();
      });
      ro.observe(canvas);
    } else {
      window.addEventListener("resize", drawViewer);
    }

    setTimeout(renderUI, 0);
    renderUI();
  }

  document.addEventListener("DOMContentLoaded", initDxfModule);
})(typeof window !== "undefined" ? window : globalThis);
