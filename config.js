// Configure ONE free cloud database below so all users can log in with their
// User ID & Password from ANY device when hosted on Netlify or Vercel:
window.APP_CONFIG = {
  // Option 1: Firebase Firestore (Recommended - Free Spark Plan)
  FIREBASE_PROJECT_ID: "finance-tracker-12739",
  FIREBASE_API_KEY: "AIzaSyAKq-FHihgPEPdQYaSd2BPPIBqtD59HSYo",

  // Option 2: Supabase
  SUPABASE_URL: "",
  SUPABASE_ANON_KEY: ""
};
