const zmq = require("zeromq");

const [,, minArg, maxArg] = process.argv;
const min = Number(minArg);
const max = Number(maxArg);

const secret = Math.floor(Math.random() * (max - min + 1)) + min;
console.log("Загадано число:", secret);

(async () => {
  const sock = new zmq.Request();
  sock.connect("tcp://127.0.0.1:5555");

  await sock.send(JSON.stringify({ range: `${min}-${max}` }));

  while (true) {
    const [msg] = await sock.receive();
    const { answer } = JSON.parse(msg.toString());
    console.log("Сервер думает:", answer);

    if (answer < secret) {
      await sock.send(JSON.stringify({ hint: "more" }));
    } else if (answer > secret) {
      await sock.send(JSON.stringify({ hint: "less" }));
    } else {
      console.log("Угадано!");
      process.exit(0);
    }
  }
})();
