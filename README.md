# Midnight at the castle

A New Year's party game of secret roles for 6 to 20 people.

**Play:** https://andysanker.github.io/midnight-at-the-castle/

1. Open the page on a TV or laptop and choose **Set up a game**. Type one name per line.
2. Watch the intro, go through the rules together, and let everyone scan the QR code.
3. Leave the big screen on. It shows the QR code and counts down to the end. Pairs can only find each other in the last 10 minutes. Every screen shows a short film when 2 hours, 1 hour, 30 minutes and 10 minutes are left. It plays a film when somebody dies or a pair is found.
4. Before two people talk, one scans the other's code in the game. The camera picture never leaves the phone.
5. To play again, choose **Reset** on the big screen. Everyone gets a new role, and the phones follow by themselves. People can join or leave there too.

Everyone needs internet and should keep the sound on.

## Change the game

The characters, marks and odd tasks are lists at the top of `game.js`.

## How it works

The page has no server of its own. The QR code holds the whole game, so each phone deals the same roles. Live signals (a talk, a press, a found pair) go through two free public MQTT relays ([HiveMQ](https://www.hivemq.com/mqtt/public-mqtt-broker/) and [EMQX](https://www.emqx.com/en/mqtt/public-mqtt5-broker)) as short codes. Names are never sent there. Anyone who has the game's link can see the names in it.

## Credits

The pictures and films are original, made for this game. Role names are used only as labels among friends, and this project has no connection with the owners of those names. Moon surface: NASA, via [three.js](https://github.com/mrdoob/three.js). Narrator: [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0). QR codes: [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT) and [jsQR](https://github.com/cozmo/jsQR) (Apache 2.0). Live signals: [MQTT.js](https://github.com/mqttjs/MQTT.js) (MIT).
