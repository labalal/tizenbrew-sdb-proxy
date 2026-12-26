# tizenbrew-sdb-proxy

TizenBrew module service. When TizenBrew is running with Host PC IP = 127.0.0.1, it listens on TV port 26102 and relays TCP bytes to 127.0.0.1:26101 (sdbd). Because the relay runs on the TV, sdbd sees the connection from 127.0.0.1 and accepts the handshake.

From the laptop:

```sh
sdb connect 192.168.29.138:26102
sdb devices
```

Only one sdbd session is allowed at a time: run `sdb disconnect 192.168.29.138:26102` before launching TizenBrew modules that need to relaunch in debug mode.
