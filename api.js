const http = require('http');
const port = 4002;

const sum = require('./apiCall'); // import function

const server = http.createServer((req, res) => {

    // 🔹 GET /msg
    if (req.url === '/msg' && req.method === 'GET') {
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({
            message: 'Hello from the backend server!'
        }));
    }

    // 🔹 GET /data
    else if (req.url === '/data' && req.method === 'GET') {
        res.setHeader('Content-Type', 'application/json');

        const data = {
            num1: 5,
            num2: 10,
            sum: sum(5, 10)   // calling function
        };

        return res.end(JSON.stringify({
            message: 'Data received',
            data
        }));
    }

    // 🔹 POST /data
    else if (req.url === '/data' && req.method === 'POST') {

        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {
            try {
                const parsedData = JSON.parse(body);

                console.log("Name:", parsedData.name);
                console.log("Email:", parsedData.email);

                res.setHeader('Content-Type', 'application/json');

                return res.end(JSON.stringify({
                    message: "POST request received",
                    data: parsedData
                }));

            } catch (err) {
                res.statusCode = 400;
                return res.end(JSON.stringify({
                    error: "Invalid JSON"
                }));
            }
        });

        return;
    }

    // 🔹 Default
    res.setHeader('Content-Type', 'text/html');
    res.end('<h1>Welcome to the backend server</h1>');
});

server.listen(port, () => {
    console.log(`Server is live on port ${port}`);
});