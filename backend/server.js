require("dotenv").config({ path: require("path").join(__dirname, ".env") });
const mongoose = require("mongoose");
mongoose.set("bufferCommands", false);
const app = require("./app");
const debug = require("debug")("node-angular");
const http = require("http");

// Import MongoDB Memory Server for development
let mongoServer;
const isProduction = process.env.NODE_ENV === 'production';

const normalizePort = val => {
  let port = parseInt(val, 10);
  if (isNaN(port)) return val;
  if (port >= 0) return port;
  return false;
};

const onError = error => {
  if (error.syscall !== "listen") throw error;

  const bind = typeof port === "string" ? "pipe " + port : "port " + port;

  switch (error.code) {
    case "EACCES":
      console.error(bind + " requires elevated privileges");
      process.exit(1);
      break;
    case "EADDRINUSE":
      console.error(bind + " is already in use");
      process.exit(1);
      break;
    default:
      throw error;
  }
};

const onListening = () => {
  const addr = server.address();
  const bind = typeof port === "string" ? "pipe " + port : "port " + port;
  debug("Listening on " + bind);
};

const port = normalizePort(process.env.PORT || "3000");
app.set("port", port);

const server = http.createServer(app);

server.on("error", onError);
server.on("listening", onListening);

server.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});

const dbPassword = process.env.MONGO_ATLAS_PW;
const dbUser = process.env.MONGO_USER || "user_1";

// Initialize MongoDB connection
async function connectDatabase() {
  let dbUrl;
  
  if (isProduction || dbPassword) {
    // Use MongoDB Atlas in production
    dbUrl = process.env.MONGO_URI || `mongodb+srv://${dbUser}:${dbPassword}@cluster0.3evdacy.mongodb.net/?appName=Cluster0`;
  } else {
    // Use MongoDB Memory Server in development
    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      mongoServer = await MongoMemoryServer.create();
      dbUrl = mongoServer.getUri();
      console.log("Using MongoDB Memory Server for development");
    } catch (error) {
      console.warn("MongoDB Memory Server failed:", error.message);
      console.log("Falling back to local MongoDB at mongodb://localhost:27017/mean-course");
      dbUrl = "mongodb://localhost:27017/mean-course";
    }
  }

  try {
    await mongoose.connect(dbUrl);
    console.log("Connected to Database successfully!");
    if (!isProduction && !dbPassword) {
      console.log("Database URL: mongodb://memory-server");
    }
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
}

connectDatabase();
