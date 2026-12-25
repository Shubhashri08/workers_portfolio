import fs from "node:fs";
const read = (name) => fs.readFileSync("dist/" + name, "utf8");
const files = fs.readdirSync("dist/assets");
let html = read("index.html");
const js = read("assets/" + files.find((f) => f.endsWith(".js")));
const css = read("assets/" + files.find((f) => f.endsWith(".css")));
html = html
  .replace(/<script type="module".*?<\/script>/, "")
  .replace(/<link rel="stylesheet"[^>]*>/, () => "<style>" + css + "</style>")
  .replace(
    "</body>",
    () =>
      "<script>" + js.replace(/<\/script/gi, "<\\/script") + "</script></body>"
  );
for (const file of files.filter((f) => f.endsWith(".webp"))) {
  const data =
    "data:image/webp;base64," +
    fs.readFileSync("dist/assets/" + file).toString("base64");
  html = html
    .replaceAll(
      'new URL("' + file + '",import.meta.url).href',
      JSON.stringify(data)
    )
    .replaceAll("./assets/" + file, data)
    .replaceAll("./" + file, data);
}
fs.writeFileSync("PaperHarbour.html", html);
