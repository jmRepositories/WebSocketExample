const Websocket = require("ws");

const wss = new Websocket.Server({ port: 8802 });

wss.on("connection", (ws) => {
  console.log("Connection Established");
  ws.on("close", () => {
    console.log("Client Disconnected");
  });
});
