import { Client, Databases, ID, Storage } from "appwrite";
import conf from "../conf/conf";

interface Pet {
  name: string;
  breed: string;
  sex: string;
  location: string;
  health: string;
  age: string;
  image1: string;
  image2: string;
}

export class Service {
  client = new Client();
  databases: any;
  bucket: any;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);
    this.databases = new Databases(this.client);
    this.bucket = new Storage(this.client);
  }

  async createSubscriber({ email }: { email: string }) {
    try {
      return await this.databases.createDocument(conf.appwriteDatabaseId, conf.appwriteSubscriberCollectionId, ID.unique(), {
        email,
      });
    } catch (error) {
      console.log(error);
    }
  }

  async getSubscribersEmail(){
    try {
      return await this.databases.listDocuments(conf.appwriteDatabaseId, conf.appwriteSubscriberCollectionId)
    } catch (error) {
      console.log(error);
    }
  }

  async createPet({
    name,
    breed,
    sex,
    location,
    health,
    age,
    image1,
    image2,
  }: Pet) {
    try {
      return await this.databases.createDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        ID.unique(),
        {
          name,
          breed,
          sex,
          location,
          health,
          age,
          image1,
          image2,
        }
      );
    } catch (error) {
      console.log("Appwrite service :: createPet :: error", error);
    }
  }

  async updatePet(
    id: string,
    { name, breed, sex, location, health, age, image1, image2 }: Pet
  ) {
    try {
      return await this.databases.updateDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        id,
        {
          name,
          breed,
          sex,
          location,
          health,
          age,
          image1,
          image2,
        }
      );
    } catch (error) {
      console.log("Appwrite service :: updatePet :: error", error);
    }
  }

async deleteSubscriber(id: string) {
  try {
    await this.databases.deleteDocument(conf.appwriteDatabaseId, conf.appwriteSubscriberCollectionId, id);
    return true;
  } catch (error) {
    console.log(error)
    return false;
  }
}

  async deletePet(id: string) {
    try {
      await this.databases.deleteDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        id
      );
      return true;
    } catch (error) {
      console.log("Appwrite service :: deletePet :: error", error);
      return false;
    }
  }

  async getPet(id: string) {
    try {
      return await this.databases.getDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        id
      );
    } catch (error) {
      console.log("Appwrite service :: getPet :: error", error);
    }
  }


  async getPets() {
    try {
      return await this.databases.listDocuments(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId
      );
    } catch (error) {
      console.log("Appwrite service :: getPets :: error", error);
    }
  }

  // file upload service
  async uploadFile(file: File) {
    try {
      return await this.bucket.createFile(
        conf.appwriteBucketId,
        ID.unique(),
        file
      );
    } catch (error) {
      console.log("Appwrite service :: uploadFile :: error", error);
      return false;
    }
  }

  async deleteFile(fileId: string) {
    try {
      await this.bucket.deleteFile(conf.appwriteBucketId, fileId);
      return true;
    } catch (error) {
      console.log("Appwrite service :: deleteFile :: error", error);
      return false;
    }
  }

  getFilePreview(fileId: string) {
    return this.bucket.getFilePreview(conf.appwriteBucketId, fileId);
  }

  async getImage(fileId: string) {
    return await this.bucket.getFile(conf.appwriteBucketId, fileId);
  }

  async getFileUrl(fileId: string) {
    return await this.bucket.getFileView(conf.appwriteBucketId, fileId);
  }
}

const service = new Service();

export default service;
