const zmq = require("zeromq");

(async () => {
  const sock = new zmq.Reply();
  await sock.bind("tcp://127.0.0.1:5555");
  console.log("Готов к игре...");

  let min, max, guess;

  for await (const [msg] of sock) {
    const data = JSON.parse(msg.toString());

    if (data.range) {
      [min, max] = data.range.split("-").map(Number);
      guess = Math.floor((min + max) / 2);
      console.log("Диапазон:", min, max);
      await sock.send(JSON.stringify({ answer: guess }));
    } else if (data.hint) {
      console.log("Подсказка:", data.hint);
      if (data.hint === "more") min = guess + 1;
      if (data.hint === "less") max = guess - 1;
      guess = Math.floor((min + max) / 2);
      await sock.send(JSON.stringify({ answer: guess }));
    }
  }
})();
