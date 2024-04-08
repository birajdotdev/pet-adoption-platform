const conf = {
  appwriteUrl: String(import.meta.env.VITE_APPWRITE_URL),
  appwriteProjectId: String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
  productionUrl: String(import.meta.env.VITE_PRODUCTION_URL),
};

export default conf;
