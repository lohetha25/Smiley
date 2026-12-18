# Ex07 Smiley Drawing using HTML5 Canvas
## Date:19/12/2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM

```html
{% load static %}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SketchSpace | Drawing Studio</title>

    <link rel="stylesheet" href="{% static 'drawing/css/style.css' %}">
</head>

<body>
<main class="app-shell">

    <header class="topbar">
        <a class="brand" href="/">
            <span class="brand-mark">✦</span>
            sketch<span>space</span>
        </a>
        <button id="downloadBtn" type="button">
            ↓ Export PNG
        </button>
    </header>

    <section class="intro">
        <p>YOUR CREATIVE PLAYGROUND</p>
        <h1>Make something <span>beautiful.</span></h1>
        <p>A blank canvas, a few tools, and your imagination.</p>
    </section>

    <section class="workspace">

        <!-- Drawing Tools -->
        <aside class="tool-panel">
            <h3>TOOLS</h3>

            <div class="tool-grid">
                <button class="tool-btn active" data-tool="freehand">〰 Draw</button>
                <button class="tool-btn" data-tool="line">／ Line</button>
                <button class="tool-btn" data-tool="rectangle">▭ Rectangle</button>
                <button class="tool-btn" data-tool="circle">◯ Circle</button>
                <button class="tool-btn" data-tool="eraser">▱ Eraser</button>
            </div>

            <hr>

            <!-- Colour Selection -->
            <h3>CUSTOMIZE</h3>
            <label for="colorPicker">Brush Colour</label>

            <input type="color" id="colorPicker" value="#7657e8">

            <div class="preset-colors">
                <button data-color="#7657e8" style="background:#7657e8"></button>
                <button data-color="#f16b85" style="background:#f16b85"></button>
                <button data-color="#ffad5c" style="background:#ffad5c"></button>
                <button data-color="#36a989" style="background:#36a989"></button>
                <button data-color="#34445f" style="background:#34445f"></button>
                <button data-color="#222222" style="background:#222222"></button>
            </div>

            <!-- Brush Width -->
            <label for="lineWidth">Brush Size</label>
            <input type="range" id="lineWidth" min="1" max="30" value="5">
            <output id="widthValue">5 px</output>

            <hr>

            <!-- Actions -->
            <h3>ACTIONS</h3>

            <button class="action-btn" id="undoBtn">
                ↶ Undo Last Action
            </button>

            <button class="action-btn" id="clearBtn">
                ⌫ Clear Canvas
            </button>
        </aside>

        <!-- HTML Canvas Area -->
        <section class="canvas-section">

            <div class="canvas-toolbar">
                <span>ARTBOARD · 900 × 560</span>
                <span>UNTITLED CREATION</span>
            </div>

            <div class="canvas-wrap">
                <canvas id="drawingCanvas" width="900" height="560">
                </canvas>

                <div class="canvas-empty" id="emptyHint">
                    <strong>Your canvas is waiting</strong>
                    <small>Start drawing something wonderful</small>
                </div>
            </div>

            <div class="canvas-footer">
                <span>Mouse or Touch to draw</span>
                <span>All changes happen locally</span>
            </div>

        </section>
    </section>

    <footer class="footer">
        MADE FOR YOUR IMAGINATION ✦
    </footer>

</main>

<script src="{% static 'drawing/js/drawing.js' %}"></script>
</body>
</html>
```



## OUTPUT
<img width="1877" height="952" alt="Screenshot 2026-12-19 011650" src="https://github.com/user-attachments/assets/4a42c925-e071-4a8b-a278-c49531cb1078" />
<img width="1887" height="957" alt="Screenshot 2026-12-19 011709" src="https://github.com/user-attachments/assets/fe884e9d-8b18-4e18-a335-e36a5af1f4b8" />



## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.



