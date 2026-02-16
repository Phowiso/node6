const WebSocket = require("ws");

const wss = new WebSocket.Server({ port: 8080 });
const users = new Map(); // socket → {name, color}

function broadcast(data, except = null) {
    wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN && client !== except) {
            client.send(JSON.stringify(data));
        }
    });
}

wss.on("connection", ws => {
    console.log("New client connected");

    ws.on("message", msg => {
        const data = JSON.parse(msg);

        if (data.type === "hello") {
            users.set(ws, { name: data.name, color: data.color });

            const userList = [...users.values()].map(u => u.name);
            if (userList.length === 1) {
                ws.send(JSON.stringify({
                    type: "system",
                    text: "Добро пожаловать. Вы первый в чате!"
                }));
            } else {
                ws.send(JSON.stringify({
                    type: "system",
                    text: `Добро пожаловать. В чате присутствуют: ${userList.join(", ")}`
                }));
            }

            broadcast({
                type: "system",
                text: `К нам присоединился ${data.name}`
            }, ws);
        }

        if (data.type === "message") {
            const user = users.get(ws);
            broadcast({
                type: "message",
                name: user.name,
                color: user.color,
                text: data.text
            });
        }
    });

    ws.on("close", () => {
        const user = users.get(ws);
        if (user) {
            broadcast({
                type: "system",
                text: `${user.name} нас покинул.`
            });
            users.delete(ws);
        }
    });
});

console.log("Server running on ws://localhost:8080");
