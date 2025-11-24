// const { createClient }  = require('redis');

// const redisClient = createClient({
//     username: 'default',
//     password: process.env.REDIS_PASS,
//     socket: {
//         host: 'redis-12384.c9.us-east-1-2.ec2.cloud.redislabs.com',
//         port: 3984
//     }
// });

// redisClient.on('error', err => console.log("Redis Error:", err));

// module.exports = redisClient;

const { createClient } = require("redis");

const redisClient = createClient({
  username: "default",
  password: "OdTAFOnN7azrx8BhJ6hLg46WHt2V4XWd",
  socket: {
    host: "redis-11898.c283.us-east-1-4.ec2.cloud.redislabs.com",
    port: 11898
  }
});

redisClient.on("error", err => console.log("Redis Error:", err));

module.exports = redisClient;
