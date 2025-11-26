const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

function fitCanvas(){
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
}
fitCanvas();
window.onresize = fitCanvas;

function clearCanvas(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function cmToPx(cm){
    const pxPerCm = 37.8;
    let px = cm * pxPerCm;
    const maxPx = 250;
    if(px > maxPx){
        const scale = maxPx / px;
        px = px * scale;
    }
    return px;
}

function drawText(txt, x, y){
    ctx.font = "14px Arial";
    ctx.fillStyle = "red";
    ctx.fillText(txt, x, y);
}

function run(){
    clearCanvas();
    const text = document.getElementById("cmd").value.toLowerCase().trim();
    if(!text) return;

    if(text.includes("hình vuông")){
        const m = text.match(/\d+/);
        const cm = m ? +m[0] : 10;
        const a = cmToPx(cm);

        ctx.strokeRect(50, 50, a, a);

        drawText(cm + " cm", 50 + a/2 - 10, 50 - 5);
        drawText(cm + " cm", 50 + a + 10, 50 + a/2);
        drawText(cm + " cm", 50 + a/2 - 10, 50 + a + 15);
        drawText(cm + " cm", 50 - 50, 50 + a/2);
        return;
    }

    if(text.includes("hình chữ nhật")){
        const nums = text.match(/\d+/g);
        let wcm = 10, hcm = 5;
        if(nums?.length >= 2){
            wcm = +nums[0];
            hcm = +nums[1];
        }

        const w = cmToPx(wcm);
        const h = cmToPx(hcm);

        ctx.strokeRect(50, 50, w, h);

        drawText(wcm + " cm", 50 + w/2 - 10, 50 - 5);
        drawText(wcm + " cm", 50 + w/2 - 10, 50 + h + 15);
        drawText(hcm + " cm", 50 - 50, 50 + h/2);
        drawText(hcm + " cm", 50 + w + 10, 50 + h/2);
        return;
    }

    if(text.includes("tam giác đều")){
        const m = text.match(/\d+/);
        const cm = m ? +m[0] : 10;
        const a = cmToPx(cm);

        const x = canvas.width/2;
        const y = 100;
        const h = a * Math.sqrt(3) / 2;

        const Ax = x, Ay = y;
        const Bx = x - a/2, By = y + h;
        const Cx = x + a/2, Cy = y + h;

        ctx.beginPath();
        ctx.moveTo(Ax, Ay);
        ctx.lineTo(Bx, By);
        ctx.lineTo(Cx, Cy);
        ctx.closePath();
        ctx.stroke();

        drawText(cm + " cm", (Ax + Bx)/2 - 10, (Ay + By)/2);
        drawText(cm + " cm", (Bx + Cx)/2 - 10, (By + Cy)/2 + 5);
        drawText(cm + " cm", (Cx + Ax)/2 + 5, (Cy + Ay)/2 - 5);
        return;
    }

    if(text.includes("tam giác")){
        const nums = text.match(/\d+/g);

        if(nums && nums.length === 3){
            const acm = +nums[0];
            const bcm = +nums[1];
            const ccm = +nums[2];

            const a = cmToPx(acm);
            const b = cmToPx(bcm);
            const c = cmToPx(ccm);

            const Ax = 80, Ay = 300;
            const Bx = Ax + c, By = Ay;

            const cosA = (b*b + c*c - a*a) / (2 * b * c);
            const h = Math.sqrt(Math.max(0, b*b - (c*cosA)**2));

            const Cx = Ax + c*cosA;
            const Cy = Ay - h;

            ctx.beginPath();
            ctx.moveTo(Ax, Ay);
            ctx.lineTo(Bx, By);
            ctx.lineTo(Cx, Cy);
            ctx.closePath();
            ctx.stroke();

            drawText(ccm + " cm", (Ax + Bx)/2 - 10, (Ay + By)/2 + 5);
            drawText(acm + " cm", (Bx + Cx)/2, (By + Cy)/2 - 5);
            drawText(bcm + " cm", (Cx + Ax)/2 - 10, (Cy + Ay)/2 - 5);
            return;
        }
    }

    alert("⚠️ Không hiểu yêu cầu. VD: 'hình vuông 10 cm', 'chữ nhật 20 10 cm', 'tam giác đều 12 cm', 'tam giác 100 120 130'");
}
