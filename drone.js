document.addEventListener("DOMContentLoaded", () => {
    async function fetchDroneStatus() {
        try {
            // Example API call (replace with your Raspberry Pi endpoint)
            const response = await fetch("http://<your-pi-ip>:5000/api/drone/status");
            const data = await response.json();

            // Expecting JSON like:
            // {
            //   "battery": 87.5,
            //   "speed": 12.3,
            //   "lat": 17.3850,
            //   "lon": 78.4867
            // }

            document.getElementById("battery").textContent = `🔋 Battery: ${data.battery.toFixed(1)}%`;
            document.getElementById("speed").textContent = `⚡ Speed: ${data.speed.toFixed(1)} m/s`;
            document.getElementById("location").textContent = `📍 Location: ${data.lat.toFixed(4)}° N, ${data.lon.toFixed(4)}° E`;
        } catch (error) {
            console.error("Error fetching drone status:", error);
            document.getElementById("battery").textContent = "🔋 Battery: --%";
            document.getElementById("speed").textContent = "⚡ Speed: -- m/s";
            document.getElementById("location").textContent = "📍 Location: -- , --";
        }
    }

    // Fetch every 2 seconds
    setInterval(fetchDroneStatus, 2000);

    // First call immediately
    fetchDroneStatus();
});
