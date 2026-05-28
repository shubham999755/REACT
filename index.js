const http = require('http');
const fs = require('fs/promises');
const mongoose = require("mongoose");

const PORT = 4005;

// 🔥 MongoDB Connection (password encoded: # → %23)
console.log("Connecting to MongoDB...");

mongoose.connect("mongodb+srv://shubham:%23abc123abc@cluster0.mxjmatp.mongodb.net/mydb?retryWrites=true&w=majority")
.then(() => console.log("MongoDB Connected ✅"))
.catch(err => console.log("Mongo Error:", err));

// 🔥 Schema
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
});

const User = mongoose.model("User", userSchema);

// 🔹 Your existing imports
const sum = require('./apiCall');
const { dataWrite, dataRead, dataDelete } = require('./usefsmodule');

// 🔥 Server
const server = http.createServer(async (req, res) => {

    // 🔹 CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === "OPTIONS") {
        res.writeHead(204);
        return res.end();
    }

    // 🔹 GET /msg
    if (req.url === "/msg" && req.method === "GET") {
        res.setHeader('Content-Type', "application/json");
        return res.end(JSON.stringify({ msg: "Server working..." }));
    }

    // 🔹 GET /data
    else if (req.url === "/data" && req.method === "GET") {
        res.setHeader('Content-Type', "application/json");
        const data = await sum();
        return res.end(JSON.stringify({ msg: data }));
    }

    // 🔹 POST /data
    else if (req.url === "/data" && req.method === "POST") {

        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {
            try {
                const parsedData = JSON.parse(body);

                res.setHeader("Content-Type", "application/json");
                return res.end(JSON.stringify({
                    msg: "Data received",
                    data: parsedData
                }));

            } catch (err) {
                res.statusCode = 400;
                return res.end(JSON.stringify({ error: "Invalid JSON" }));
            }
        });

        return;
    }

    // 🔥 REGISTER (MongoDB)
    else if (req.url === "/register" && req.method === "POST") {

        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", async () => {
            try {
                const { name, email, password } = JSON.parse(body);

                const exists = await User.findOne({ email });

                if (exists) {
                    res.setHeader("Content-Type", "application/json");
                    return res.end(JSON.stringify({ msg: "Already registered" }));
                }

                const newUser = new User({ name, email, password });
                await newUser.save();

                res.setHeader("Content-Type", "application/json");
                return res.end(JSON.stringify({ msg: "Registration successful ✅" }));

            } catch (err) {
                res.statusCode = 400;
                return res.end(JSON.stringify({ error: "Invalid data" }));
            }
        });

        return;
    }

    // 🔥 LOGIN (MongoDB)
    else if (req.url === "/login" && req.method === "POST") {

        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", async () => {
            try {
                const { email, password } = JSON.parse(body);

                const user = await User.findOne({ email, password });

                res.setHeader("Content-Type", "application/json");

                if (user) {
                    return res.end(JSON.stringify({ msg: "Login successful ✅" }));
                } else {
                    return res.end(JSON.stringify({ msg: "Invalid email or password" }));
                }

            } catch (err) {
                res.statusCode = 400;
                return res.end(JSON.stringify({ error: "Login error" }));
            }
        });

        return;
    }

    // 🔹 File Write
    else if (req.url === "/dataWrite" && req.method === "GET") {
        const result = dataWrite();
        return res.end(JSON.stringify({ msg: result }));
    }

    // 🔹 File Read
    else if (req.url === "/dataRead" && req.method === "GET") {
        const result = dataRead();
        return res.end(JSON.stringify({ msg: result }));
    }

    // 🔹 File Delete
    else if (req.url === "/dataDelete" && req.method === "GET") {
        const result = dataDelete();
        return res.end(JSON.stringify({ msg: result }));
    }

    // 🔹 Default
    else {
        res.setHeader('Content-Type', "text/html");
        return res.end("<h2>No endpoint available</h2>");
    }

});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});