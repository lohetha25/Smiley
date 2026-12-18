(() => {
    const canvas = document.getElementById("drawingCanvas");
    const ctx = canvas.getContext("2d");
    const colorPicker = document.getElementById("colorPicker");
    const colorValue = document.getElementById("colorValue");
    const widthSlider = document.getElementById("lineWidth");
    const widthValue = document.getElementById("widthValue");
    const emptyHint = document.getElementById("emptyHint");

    let tool = "freehand";
    let color = colorPicker.value;
    let lineWidth = Number(widthSlider.value);
    let drawing = false;
    let start = null;
    let snapshot = null;
    let hasArtwork = false;
    const history = [];

    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    function point(event) {
        const rect = canvas.getBoundingClientRect();
        return {
            x: (event.clientX - rect.left) * canvas.width / rect.width,
            y: (event.clientY - rect.top) * canvas.height / rect.height
        };
    }
    function saveHistory() {
        history.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
        if (history.length > 30) history.shift();
    }
    function markArtwork() {
        hasArtwork = true;
        emptyHint.classList.add("hidden");
    }
    function applyBrush() {
        ctx.strokeStyle = tool === "eraser" ? "#ffffff" : color;
        ctx.fillStyle = ctx.strokeStyle;
        ctx.lineWidth = tool === "eraser" ? Math.max(lineWidth * 3, 18) : lineWidth;
    }
    function drawShape(end) {
        ctx.beginPath();
        if (tool === "freehand" || tool === "eraser") {
            ctx.moveTo(start.x, start.y);
            ctx.lineTo(end.x, end.y);
            ctx.stroke();
        } else if (tool === "line") {
            ctx.moveTo(start.x, start.y);
            ctx.lineTo(end.x, end.y);
            ctx.stroke();
        } else if (tool === "rectangle") {
            ctx.strokeRect(start.x, start.y, end.x - start.x, end.y - start.y);
        } else if (tool === "circle") {
            const dx = end.x - start.x;
            const dy = end.y - start.y;
            ctx.ellipse(start.x + dx / 2, start.y + dy / 2, Math.abs(dx / 2), Math.abs(dy / 2), 0, 0, Math.PI * 2);
            ctx.stroke();
        }
    }

    canvas.addEventListener("pointerdown", event => {
        event.preventDefault();
        drawing = true;
        start = point(event);
        snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
        applyBrush();
        canvas.setPointerCapture(event.pointerId);
        if (tool === "freehand" || tool === "eraser") {
            ctx.beginPath();
            ctx.moveTo(start.x, start.y);
            ctx.lineTo(start.x + 0.01, start.y + 0.01);
            ctx.stroke();
            markArtwork();
        }
    });
    canvas.addEventListener("pointermove", event => {
        if (!drawing) return;
        const current = point(event);
        if (tool === "freehand" || tool === "eraser") {
            applyBrush();
            ctx.lineTo(current.x, current.y);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(current.x, current.y);
        } else {
            ctx.putImageData(snapshot, 0, 0);
            applyBrush();
            drawShape(current);
        }
        markArtwork();
    });
    function finishDrawing(event) {
        if (!drawing) return;
        drawing = false;
        if (tool !== "freehand" && tool !== "eraser") {
            const end = point(event);
            ctx.putImageData(snapshot, 0, 0);
            applyBrush();
            drawShape(end);
            markArtwork();
        }
        history.push(snapshot);
        if (history.length > 30) history.shift();
        snapshot = null;
    }
    canvas.addEventListener("pointerup", finishDrawing);
    canvas.addEventListener("pointercancel", finishDrawing);
    canvas.addEventListener("lostpointercapture", () => { drawing = false; });

    document.querySelectorAll(".tool-btn").forEach(button => {
        button.addEventListener("click", () => {
            tool = button.dataset.tool;
            document.querySelectorAll(".tool-btn").forEach(item => item.classList.remove("active"));
            button.classList.add("active");
            canvas.style.cursor = tool === "eraser" ? "cell" : "crosshair";
        });
    });
    colorPicker.addEventListener("input", () => {
        color = colorPicker.value;
        colorValue.textContent = color.toUpperCase();
    });
    document.querySelectorAll(".preset-colors button").forEach(button => {
        button.addEventListener("click", () => {
            color = button.dataset.color;
            colorPicker.value = color;
            colorValue.textContent = color.toUpperCase();
        });
    });
    widthSlider.addEventListener("input", () => {
        lineWidth = Number(widthSlider.value);
        widthValue.textContent = `${lineWidth} px`;
    });
    document.getElementById("undoBtn").addEventListener("click", () => {
        const previous = history.pop();
        if (previous) {
            ctx.putImageData(previous, 0, 0);
            const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
            let found = false;
            for (let i = 0; i < pixels.length; i += 4) {
                if (pixels[i] !== 255 || pixels[i + 1] !== 255 || pixels[i + 2] !== 255) {
                    found = true; break;
                }
            }
            hasArtwork = found;
            emptyHint.classList.toggle("hidden", found);
        }
    });
    document.getElementById("clearBtn").addEventListener("click", () => {
        if (!hasArtwork) return;
        saveHistory();
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        hasArtwork = false;
        emptyHint.classList.remove("hidden");
    });
    document.getElementById("downloadBtn").addEventListener("click", () => {
        const link = document.createElement("a");
        link.download = "my-sketch.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
    });
})();
