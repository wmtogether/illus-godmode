// TuckEndBox.jsx
// Illustrator Script: Auto dieline for tuck end box
// เวอร์ชันปัดค่าไม่ให้เหลือเศษ .9999

// --- แปลง cm → pt แบบปัดค่าจริง ๆ ---
function cmToPt(cm) {
    var pt = cm * 28.3464567;
    return parseFloat(pt.toFixed(3)); // ปัดเหลือ 3 ตำแหน่ง
}

// ---------- Dialog ----------
var dlg = new Window('dialog', 'arm arm arm kankluay');
dlg.alignChildren = "left";

function addInput(label, def) {
    dlg.add('statictext', undefined, label);
    var box = dlg.add('edittext', undefined, def);
    box.characters = 6;
    return box;
}

var wInput = addInput('Width (W) cm:', '5');
var hInput = addInput('Height (H) cm:', '7');
var dInput = addInput('Depth (D) cm:', '3');
var kInput = addInput('KaarYan (K) cm:', '1.5');

var btnGroup = dlg.add('group');
btnGroup.alignment = 'center';
btnGroup.add('button', undefined, 'OK');
btnGroup.add('button', undefined, 'Cancel');

if (dlg.show() != 1) exit();

// ---------- ค่าที่กรอก ----------
var W = cmToPt(parseFloat(wInput.text));
var H = cmToPt(parseFloat(hInput.text));
var D = cmToPt(parseFloat(dInput.text));
var K = cmToPt(parseFloat(kInput.text));

// ---------- Document ----------
var doc = app.activeDocument;

// ---------- Layers ----------
var dielineLayer = doc.layers.add();
dielineLayer.name = "agapesudjaab";

// ---------- ฟังก์ชันสร้างสี่เหลี่ยม ----------
function rect(x, y, w, h) {
    x = parseFloat(x.toFixed(3));
    y = parseFloat(y.toFixed(3));
    w = parseFloat(w.toFixed(3));
    h = parseFloat(h.toFixed(3));
    dielineLayer.pathItems.rectangle(-y, x, w, h);
}

// ---------- สร้าง Box Template ตามแบบ ----------
var baseX = 0;
var baseY = 0;

// คำนวณตำแหน่งกลาง - center column starts at K+D+D
var centerX = K + D + D;

// ========== แถวที่ 2: แถวบน 3 ช่อง ==========
var row2Y = baseY;
// ซ้าย: D x D
rect(K + D, row2Y, D, D);
// กลาง: W x D
rect(centerX, row2Y, W, D);
// ขวา: D x D
rect(centerX + W, row2Y, D, D);

// ========== แถวที่ 3: แถวกลาง 3 ช่อง (L C R) ==========
var row3Y = row2Y + D;
// ซ้าย: D x H
rect(K + D, row3Y, D, H);
// กลาง: W x H
rect(centerX, row3Y, W, H);
// ขวา: D x H
rect(centerX + W, row3Y, D, H);

// ========== แถวที่ 4: แถวล่าง 3 ช่อง ==========
var row4Y = row3Y + H;
// ซ้าย: D x D
rect(K + D, row4Y, D, D);
// กลาง: W x D
rect(centerX, row4Y, W, D);
// ขวา: D x D
rect(centerX + W, row4Y, D, D);

// ========== แถวที่ 5: แถวล่างสุด 7 ช่อง ==========
var row5Y = row4Y + D;
// K ซ้าย
rect(0, row5Y, K, H);
// D
rect(K, row5Y, D, H);
// D
rect(K + D, row5Y, D, H);
// W (center)
rect(K + D + D, row5Y, W, H);
// D
rect(K + D + D + W, row5Y, D, H);
// D
rect(K + D + D + W + D, row5Y, D, H);
// K ขวา
rect(K + D + D + W + D + D, row5Y, K, H);

// ========== แถวที่ 6: ฝาล่าง 3 ช่อง ==========
var row6Y = row5Y + H;
// ซ้าย: D x D
rect(K + D, row6Y, D, D);
// กลาง: W x D
rect(centerX, row6Y, W, D);
// ขวา: D x D
rect(K + D + D + W, row6Y, D, D);

// ========== แถวที่ 7: ฝาล่าง (W x D) ==========
var row7Y = row6Y + D;
rect(centerX, row7Y, W, D);

// ========== แถวที่ 8: ฝาล่างสุด (W x K) ==========
var row8Y = row7Y + D;
rect(centerX, row8Y, W, K);