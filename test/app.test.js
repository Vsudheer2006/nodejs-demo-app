const test = require("node:test");
const assert = require("node:assert");
const { createServer } = require("../app");

test("Application should return successful response", async (t) => {
    const server = createServer();

    await new Promise(resolve => {
        server.listen(0, resolve);
    });

    t.after(() => {
        server.close();
    });

    const port = server.address().port;

    const response = await fetch(
        `http://127.0.0.1:${port}`
    );

    assert.strictEqual(response.status, 200);

    const message = await response.text();

    assert.strictEqual(
        message,
        "Hello! DevOps CI/CD Pipeline Working Successfully"
    );
});
