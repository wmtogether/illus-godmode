// TuckEndBox.jsx
// Illustrator Script: Auto dieline for tuck end box
// เวอร์ชันปัดค่าไม่ให้เหลือเศษ .9999

// --- แปลง cm → pt แบบปัดค่าจริง ๆ ---
function cmToPt(cm) { 
    var pt = cm * 28.3464567;
    return parseFloat(pt.toFixed(3)); // ปัดเหลือ 3 ตำแหน่ง
}

// ---------- Dialog ----------
var dlg = new Window('dialog', 'AgapeNhangnhang');
dlg.alignChildren = "left";

function addInput(label, def){
    dlg.add('statictext', undefined, label);
    var box = dlg.add('edittext', undefined, def);
    box.characters = 6;
    return box;
}

var wInput = addInput('Width (W) cm:', '5');     
var hInput = addInput('Height (H) cm:', '7');    
var dInput = addInput('Depth (D) cm:', '3');     
var gInput = addInput('Glue Flap cm:', '1.5');   
var tInput = addInput('Tuck Flap cm:', '1.5');   

var btnGroup = dlg.add('group');
btnGroup.alignment = 'center';
btnGroup.add('button', undefined, 'OK');
btnGroup.add('button', undefined, 'Cancel');

if (dlg.show() != 1) exit();

// ---------- ค่าที่กรอก ----------
var W = cmToPt(parseFloat(wInput.text));
var H = cmToPt(parseFloat(hInput.text));
var D = cmToPt(parseFloat(dInput.text));
var G = cmToPt(parseFloat(gInput.text));
var T = cmToPt(parseFloat(tInput.text));

// ---------- Document ----------
var doc = app.activeDocument;

// ---------- Layers ----------
var dielineLayer = doc.layers.add();
dielineLayer.name = "agapesudjaab";

// ---------- Panel หลัก (แนวนอน) ----------
var x = 0, y = 0;

// ฟังก์ชันช่วยสร้างสี่เหลี่ยมแบบปัดทุกค่า
function rect(y, x, w, h) {
    y = parseFloat(y.toFixed(3));
    x = parseFloat(x.toFixed(3));
    w = parseFloat(w.toFixed(3));
    h = parseFloat(h.toFixed(3));
    dielineLayer.pathItems.rectangle(y, x, w, h);
}

// Glue flap
rect(y, x, G, H);

// Back panel
x += G;
rect(y, x, W, H);

// Side left (depth)
x += W;
rect(y, x, D, H);

// Front panel
x += D;
rect(y, x, W, H);

// Side right (depth)
x += W;
rect(y, x, D, H);

// Extra Front panels
x += D; // เว้นจาก depth ก่อนหน้า
rect(y, x, W, H);

// Extra Front panels 2
x += W; // เว้นจาก depth ก่อนหน้า
rect(y, x, W, H);

// ---------- Flaps ด้านบน ----------
var yTop = D;
rect(yTop + T, G, W, T); // back top

// ---------- Flaps ด้านล่าง ----------
var yBottom = -(H + D);
// ให้ฝาล่างตรงกับฝาบน → ใช้ค่า x เดียวกับฝาบน (คือ G)
rect(yBottom, G, W, T); // bottom flap aligned with top flap

// ฝาบน
var bottomY = D;
var middleX = G;
var middleW = W;
var middleH = D;
rect(bottomY, middleX, middleW, middleH);

// ปีกบน
var flapHeight = D / 2;
var leftX = G + W;
var leftY = D - flapHeight;
var leftW = D;
rect(leftY, leftX, leftW, flapHeight);

var rightX = G + W + D + W;
var rightY = D - flapHeight;
var rightW = D;
rect(rightY, rightX, rightW, flapHeight);

// ฝาล่าง
var TopY_front = -H;
var frontX = G;
var frontW = W;
rect(TopY_front, frontX, frontW, middleH);

// ปีกล่าง
flapHeight = D / 2;
var leftY_top = -H;
rect(leftY_top, leftX, leftW, flapHeight);

var rightY_top = -H;
rect(rightY_top, rightX, rightW, flapHeight);
