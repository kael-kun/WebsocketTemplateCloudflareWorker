# Cloudflare WebSocket + Durable Object + Webhook Integration

This project sets up a **WebSocket server using Cloudflare Durable Objects** and a **Webhook integration** to notify connected clients in real time.

## 🚀 Features

- **WebSocket Server**: Clients can connect to receive real-time updates.
- **Durable Object**: Manages WebSocket connections for reliable message broadcasting.
- **Webhook Listener**: Sends updates to all connected WebSocket clients when an external event occurs.

---

## 📌 Setup Instructions

### **1️⃣ Prerequisites**

- Install **[Cloudflare Wrangler](https://developers.cloudflare.com/workers/wrangler/get-started/)**
  ```sh
  npm install -g wrangler
  ```

## to deploy

- wrangler deploy
