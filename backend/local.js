// Windows development only. Keep the demo data separate from the system MongoDB service.
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const { MongoClient } = require("mongoose").mongo;

const address = "127.0.0.1:27027";
const data = path.join(__dirname, ".demo-db");
const binary = process.env.MONGOD_PATH || "C:/Program Files/MongoDB/Server/8.0/bin/mongod.exe";
fs.mkdirSync(data, { recursive: true });
const mongo = spawn(binary, ["--dbpath", data, "--bind_ip", "127.0.0.1",
    "--port", "27027", "--replSet", "paytmLocal", "--logpath", path.join(data, "mongo.log")]);
mongo.on("error", error => { throw error; });
mongo.on("exit", () => process.exit(1));
process.on("exit", () => mongo.kill());

async function start() {
    const client = new MongoClient("mongodb://" + address, {
        directConnection: true, serverSelectionTimeoutMS: 15000
    });
    try {
        await client.connect();
        const admin = client.db("admin");
        const hello = await admin.command({ hello: 1 });
        if (!hello.setName && hello.isreplicaset) {
            await admin.command({ replSetInitiate: {
                _id: "paytmLocal", members: [{ _id: 0, host: address }]
            } });
        }
    } finally {
        await client.close();
    }
    process.env.MONGO_URI = "mongodb://" + address + "/paytm?replicaSet=paytmLocal";
    process.env.PORT = "3000";
    require("./index");
}
start().catch(error => { console.error(error.message); process.exit(1); });
