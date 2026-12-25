const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const USERS_FILE = path.join(__dirname, "js", "users.json");

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
};

const server = http.createServer((req, res) => {
  // 1. API nhận dữ liệu đăng ký mới và GHI TRỰC TIẾP VÀO FILE users.json
  if (req.method === "POST" && req.url === "/api/register") {
    let body = "";
    req.on("data", (chunk) => (body += chunk.toString()));
    req.on("end", () => {
      try {
        const newUser = JSON.parse(body);

        // Đọc file users.json hiện tại
        fs.readFile(USERS_FILE, "utf8", (err, data) => {
          let users = [];
          try {
            if (!err && data.trim()) {
              users = JSON.parse(data);
            }
          } catch (e) {
            users = [];
          }

          // Thêm người dùng mới và GHI ĐÈ LẠI FILE users.json
          users.push(newUser);
          fs.writeFile(
            USERS_FILE,
            JSON.stringify(users, null, 2),
            (writeErr) => {
              if (writeErr) {
                res.writeHead(500, { "Content-Type": "application/json" });
                return res.end(JSON.stringify({ message: "Lỗi ghi file!" }));
              }
              res.writeHead(200, { "Content-Type": "application/json" });
              res.end(JSON.stringify({ message: "Đã ghi vào users.json!" }));
            },
          );
        });
      } catch (parseErr) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Dữ liệu gửi lên không hợp lệ!" }));
      }
    });
    return;
  }

  // 2. Phục vụ các file HTML, CSS, JS, JSON của trang web
  let filePath = req.url === "/" ? "/index.html" : req.url;
  let fullPath = path.join(
    __dirname,
    decodeURIComponent(filePath.split("?")[0]),
  );
  let ext = path.extname(fullPath);

  fs.readFile(fullPath, (err, content) => {
    if (err) {
      res.writeHead(404);
      return res.end("404 Not Found");
    }
    res.writeHead(200, { "Content-Type": mimeTypes[ext] || "text/plain" });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`Web đang chạy tại: http://localhost:${PORT}`);
});
