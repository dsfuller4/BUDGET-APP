const http = require("http");

async function check(url) {
  return new Promise((resolve) => {
    const req = http.get(url, (res) => {
      resolve({ ok: true, status: res.statusCode });
    });
    req.on("error", (err) => resolve({ ok: false, err: err.message }));
    req.setTimeout(3000, () => {
      req.abort();
      resolve({ ok: false, err: "timeout" });
    });
  });
}

(async () => {
  for (const url of [
    "http://localhost:5173/",
    "http://127.0.0.1:5173/",
    "http://192.168.1.230:5173/",
  ]) {
    const r = await check(url);
    if (r.ok) {
      console.log(`${url} => ${r.status}`);
    } else {
      console.log(`${url} => ERROR (${r.err})`);
    }
  }
})();
