export default function getHelloPage(req, res) {
  console.log("hello world");

  res.send(`
    <h1>Hello, World! 🌍</h1>
    <p>This comes from hello.js</p>
  `);
}