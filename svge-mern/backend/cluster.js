const cluster = require('cluster');
const os = require('os');

if (cluster.isMaster) {
  // Setup Master (Load Balancer)
  const numCPUs = os.cpus().length;

  // Every worker opens its own MongoDB pool, so worker count is bounded by the
  // Atlas connection limit (500 on M0), not just by CPU count. Override with
  // WEB_CONCURRENCY in production once the cluster tier can take it.
  const numWorkers = Number(process.env.WEB_CONCURRENCY) || Math.min(numCPUs, 4);

  console.log(`[Load Balancer] Master process ${process.pid} is running.`);
  console.log(`[Load Balancer] Detected ${numCPUs} CPU cores.`);
  console.log(`[Load Balancer] Forking ${numWorkers} backend worker processes...`);

  // Fork workers
  for (let i = 0; i < numWorkers; i++) {
    cluster.fork();
  }

  // Handle worker crashes
  cluster.on('exit', (worker, code, signal) => {
    console.log(`[Load Balancer Warning] Worker process ${worker.process.pid} died. Restarting a new worker to maintain capacity...`);
    cluster.fork();
  });
  
} else {
  // Workers share the TCP connection in server.js
  require('./server.js');
}
