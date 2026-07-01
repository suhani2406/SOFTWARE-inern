const si = require("systeminformation");

async function getSystemMetrics() {
  try {
    // Get CPU usage
    const cpuLoad = await si.currentLoad();

    // Get memory usage
    const memory = await si.mem();

    // Get disk usage
    const disk = await si.fsSize();

    // Get network stats
    const network = await si.networkStats();

    // Get system uptime
    const uptime = si.time().uptime;

    return {
      cpu: {
        usage: cpuLoad.currentLoad.toFixed(2) + "%",
      },
      memory: {
        total: (memory.total / 1024 / 1024 / 1024).toFixed(2) + " GB",
        used: (memory.used / 1024 / 1024 / 1024).toFixed(2) + " GB",
      },
      disk: {
        total: (disk[0].size / 1024 / 1024 / 1024).toFixed(2) + " GB",
        used: (disk[0].used / 1024 / 1024 / 1024).toFixed(2) + " GB",
      },
      network: {
        bytesSent: network[0].tx_bytes,
        bytesReceived: network[0].rx_bytes,
      },
      uptime: uptime,
      timestamp: new Date(),
    };
  } catch (err) {
    console.error(err);
    throw err;
  }
}

module.exports = getSystemMetrics;