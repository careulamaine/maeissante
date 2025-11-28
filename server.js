const http = require("http");
const fs = require("fs");
const path = require("path");

const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Carlamaine</title>

    <style>

        /* Global Reset + Base */
        body {
            margin: 0;
            padding: 0;
            font-family: "Poppins", sans-serif;
            background: #f8f6f6;
            overflow: hidden;
        }

        .page {
            position: relative;
            width: 100%;
            height: 100vh;
        }

        /* Halftone red corners */
        .halftone {
            position: absolute;
            width: 350px;
            height: 350px;
            background: radial-gradient(circle at top left, #c40000 0%, transparent 70%);
            opacity: 0.4;
        }

        .halftone.left {
            top: 0;
            left: 0;
        }

        .halftone.right {
            bottom: 0;
            right: 0;
            transform: rotate(180deg);
        }

        /* Student Info */
        .info {
            position: absolute;
            top: 32%;
            left: 33%;
            font-size: 16px;
            text-align: center;
        }

        /* Image */
        .photo-container {
            position: absolute;
            bottom: -1%;
            left: 50%;
            transform: translateX(-50%);
        }

        .photo {
            width: 1500px;
            filter: grayscale(100%);
        }

        /* Quote */
        .quote {
            position: absolute;
            top: 38%;
            right: 22%;
            font-size: 18px;
            text-align: right;
        }

        /* "I'm" */
        .intro {
            position: absolute;
            bottom: 30%;
            left: 27%;
            font-size: 90px;
            font-weight: 700;
            color: #3b0000;
            margin: 0;
        }

        /* Name Outline */
        .name {
            position: absolute;
            bottom: 12%;
            left: 27%;
            font-size: 130px;
            font-weight: 600;
            margin: 0;
            color: transparent;
            -webkit-text-stroke: 4px #a10000;
        }

    </style>
</head>
<body>

    <div class="page">
        <div class="halftone left"></div>
        <div class="halftone right"></div>

        <div class="info">
            <p>BSIT<br>BA-4101</p>
        </div>

        <div class="photo-container">
            <img src="carlamaine.png" class="photo">
        </div>

        <div class="quote">
            <p>Fall seven times,<br><i>stand up eight.</i></p>
        </div>

        <h1 class="intro">I'm</h1>
        <h1 class="name">Carlamaine</h1>
    </div>

</body>
</html>
`;

http.createServer((req, res) => {
    if (req.url === "/" || req.url === "/index.html") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(html);
    } else {
        const filePath = path.join(__dirname, req.url);
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(404);
                res.end("Not Found");
                return;
            }
            const ext = path.extname(filePath);
            const mimeTypes = {
                ".png": "image/png",
                ".jpg": "image/jpeg",
                ".jpeg": "image/jpeg",
                ".gif": "image/gif",
                ".css": "text/css",
                ".js": "application/javascript"
            };
            res.writeHead(200, { "Content-Type": mimeTypes[ext] || "application/octet-stream" });
            res.end(data);
        });
    }
}).listen(3000, () => console.log("Server running → http://localhost:3000"));
