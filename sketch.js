// 使用全新的變數命名，營造不同風格
let gapX = 60; 
let gapY = 60;
let circleD = 42; // 圓形的直徑

function setup() {
  createCanvas(windowWidth, windowHeight);
  // HSB 模式：360 為色相, 100 為飽和度, 100 為亮度
  colorMode(HSB, 360, 100, 100);
  noStroke();
}

function draw() {
  // 每一幀重新繪製前先清除發光效果
  drawingContext.shadowBlur = 0;
  background(220, 100, 5); // 極深藍色背景，比純黑更有層次感

  for (let i = 0; i <= width; i += gapX) {
    for (let j = 0; j <= height; j += gapY) {
      
      // --- 藍色漸層邏輯 ---
      // 將色相鎖定在 190 (青色) 到 240 (深藍) 之間
      // 使用 sin 函數只為了讓顏色「在藍色區間內」平滑來回切換，而不是改變明暗
      let blueShift = sin(frameCount * 0.02 + i * 0.01 + j * 0.01);
      let targetHue = map(blueShift, -1, 1, 190, 240); 
      
      // 飽和度設為 80，亮度固定在 100 確保不會變暗
      let blueColor = color(targetHue, 80, 100); 

      // --- 穩定的霓虹光暈 ---
      drawingContext.shadowBlur = 15;
      drawingContext.shadowColor = blueColor;

      fill(blueColor);
      
      // 呼叫自定義的圓形繪製工具
      drawNeonUnit(i + gapX / 2, j + gapY / 2, circleD);
    }
  }
}

// 更改自定義函式的名稱與參數寫法
function drawNeonUnit(xPos, yPos, diameter) {
  ellipse(xPos, yPos, diameter, diameter);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}