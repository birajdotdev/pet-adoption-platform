const conf = {
  appwriteUrl: String(import.meta.env.VITE_APPWRITE_URL),
  appwriteProjectId: String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
  productionUrl: String(import.meta.env.VITE_PRODUCTION_URL),
  appwriteDatabaseId: String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
  appwriteCollectionId: String(import.meta.env.VITE_APPWRITE_COLLECTION_ID),
  appwriteBucketId: String(import.meta.env.VITE_APPWRITE_BUCKET_ID),
  appwriteSubscriberCollectionId: String(
    import.meta.env.VITE_APPWRITE_SUBSCRIBER_COLLECTION_ID
  ),
  appwriteEnquiryCollectionId: String(
    import.meta.env.VITE_APPWRITE_ENQUIRIES_COLLECTION_ID
  ),
  appwriteVisitBookCollectionId: String(
    import.meta.env.VITE_APPWRITE_VISIT_BOOK_COLLECTION_ID
  ),
  appwriteDonatedPetsCollectionId: String(
    import.meta.env.VITE_APPWRITE_DONATED_PETS_COLLECTION_ID
  ),
  appwriteContactsCollectionId: String(
    import.meta.env.VITE_APPWRITE_CONTACTS_COLLECTION_ID
  ),
};

export default conf;
