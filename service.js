/* TizenBrew background service: relay laptop SDB connections to loopback sdbd.
 * Runs inside TizenBrew's Node service (Node 4.4.3 compatible, ES5 only).
 */
(function () {
    var net = require('net');
    var LISTEN_PORT = 26102;
    var TARGET_PORT = 26101;
    var TARGET_HOST = '127.0.0.1';

    var server = net.createServer(function (client) {
        console.log('[sdb-proxy] client connected');
        var upstream = net.connect(TARGET_PORT, TARGET_HOST, function () {
            client.pipe(upstream);
            upstream.pipe(client);
        });
        client.on('error', function () { upstream.destroy(); });
        upstream.on('error', function () { client.destroy(); });
        client.on('close', function () { upstream.destroy(); });
        upstream.on('close', function () { client.destroy(); });
    });

    server.on('error', function (e) {
        console.log('[sdb-proxy] server error: ' + e.message);
    });

    server.listen(LISTEN_PORT, '0.0.0.0', function () {
        console.log('[sdb-proxy] listening on 0.0.0.0:' + LISTEN_PORT + ' -> ' + TARGET_HOST + ':' + TARGET_PORT);
    });
})();
