# Get My IP

一個用 Node.js（Express）寫的小型服務，會告訴你目前連線所使用的 IP 位址，並使用 Swagger 產生 API 文件。

本專案**刻意不提供 `Dockerfile`**——你的練習就是自己寫一個。

## 畫面截圖

**首頁（`/`）**

![首頁：顯示你的 IP 與連線資訊](screenshots/home.png)

**API 文件（`/docs`）**

![Swagger UI API 文件](screenshots/docs.png)

## 功能

| 路徑                 | 說明                                          |
| -------------------- | --------------------------------------------- |
| `/`                  | 網頁，顯示你的 IP 與連線資訊                  |
| `/api/ip`            | 以 JSON 回傳你的 IP：`{ "ip": "203.0.113.42" }` |
| `/api/health`        | 健康檢查：`{ "status": "ok", ... }`           |
| `/api/info`          | IP、IP 版本、User-Agent、標頭、時間等資訊     |
| `/docs`              | 互動式 API 文件（Swagger UI）                 |
| `/docs/openapi.json` | 由 Swagger 產生的 OpenAPI 3 規格              |

## 在本機執行

需要 Node.js 18 或以上版本。

```bash
npm install
npm start
```

接著開啟 http://localhost:3000 。

### 設定（環境變數）

| 變數          | 預設值    | 說明                                                         |
| ------------- | --------- | ------------------------------------------------------------ |
| `PORT`        | `3000`    | 監聽的連接埠                                                 |
| `HOST`        | `0.0.0.0` | 綁定的網路介面                                               |
| `TRUST_PROXY` | `true`    | 在反向代理後方時，從 `X-Forwarded-For` 讀取用戶端 IP。設為 `false` 可停用。 |

## 專案結構

```
.
├── package.json
├── public/
│   └── index.html     # 在 / 提供的網頁
├── screenshots/       # README 使用的截圖
└── src/
    ├── server.js      # Express 應用程式：網頁、API、Swagger UI
    ├── swagger.js     # swagger-jsdoc 設定（產生 OpenAPI 規格）
    └── routes/
        └── ip.js      # API 路由，以 @openapi 註解撰寫文件
```

## API 文件

API 文件由 Swagger 產生：

- [`swagger-jsdoc`](https://www.npmjs.com/package/swagger-jsdoc) 會讀取
  `src/routes/*.js` 中每個路由上方的 `@openapi` 註解，並產生 OpenAPI 3 規格。
- [`swagger-ui-express`](https://www.npmjs.com/package/swagger-ui-express)
  會在 `/docs` 將該規格呈現為互動式的 Swagger UI。

若要為新的端點撰寫文件，只要在它上方加上 `@openapi` 註解，然後重新啟動伺服器即可。

## 練習：將專案容器化

為這個專案撰寫 `Dockerfile`（以及 `.dockerignore`）。請思考以下問題：

1. 應該使用哪個基底映像檔？（提示：查看 `package.json` 中的 `engines`。）
2. 要如何安裝相依套件，才能善用 Docker 的層快取（layer caching）？
3. 哪些檔案**不應該**被複製進映像檔？
4. 應用程式監聽哪個連接埠？要如何公開（expose）它？
5. 要用什麼指令啟動應用程式？
6. 加分題：以非 root 使用者執行容器、縮小映像檔大小，並加入呼叫 `/api/health` 的 `HEALTHCHECK`。

完成後，以下指令應該可以正常運作：

```bash
docker build -t get-my-ip .
docker run -p 3000:3000 get-my-ip
curl http://localhost:3000/api/health
```

> 注意：在自己電腦上的 Docker 中執行時，你通常會看到 Docker bridge 閘道的 IP
> （例如 `172.17.0.1`），而不是你的公開 IP。這是正常的——那是容器所看到的請求來源位址。
