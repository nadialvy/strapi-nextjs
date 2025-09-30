const axios = require("axios");

async function enablePermissions() {
  const STRAPI_URL = "http://localhost:1337";

  try {
    console.log("🔧 Enabling API permissions for public access...");

    // First, let's check what's available
    const response = await axios.get(`${STRAPI_URL}/api/articles`);
    console.log("✅ API is already accessible!");
  } catch (error) {
    if (error.response?.status === 403) {
      console.log(
        "❌ API returns 403 - permissions need to be configured manually"
      );
      console.log("\n📋 Manual Steps:");
      console.log("1. Go to http://localhost:1337/admin");
      console.log("2. Login with your admin credentials");
      console.log("3. Settings → Users & Permissions → Roles → Public");
      console.log(
        "4. Enable: Article (find, findOne), Category (find, findOne), Author (find, findOne)"
      );
      console.log("5. Save");
    } else {
      console.log("❌ Error:", error.message);
    }
  }
}

enablePermissions();
