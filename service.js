/* TizenBrew background service: relay laptop SDB connections to loopback sdbd.
 * Runs inside TizenBrew's Node service (Node 4.4.3 compatible, ES5 only).
 * Only the configured laptop IP is allowed to use the relay.
 */
(function () {
    var net = require('net');
    var LISTEN_PORT = 26102;
    var TARGET_PORT = 26101;
    var TARGET_HOST = '127.0.0.1';
    var ALLOWED = {
        '192.168.29.92': true,
        '::ffff:192.168.29.92': true
    };

    var server = net.createServer(function (client) {
        var peer = client.remoteAddress || '';
        if (!ALLOWED[peer]) {
            console.log('[sdb-proxy] rejected ' + peer);
            client.destroy();
            return;
        }
        console.log('[sdb-proxy] client connected from ' + peer);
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
        console.log('[sdb-proxy] listening on 0.0.0.0:' + LISTEN_PORT + ' -> ' + TARGET_HOST + ':' + TARGET_PORT + ' (allowlist: 192.168.29.92)');
    });
})();
