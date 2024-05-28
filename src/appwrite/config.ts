import { Client, Databases, ID, Query, Storage } from "appwrite";
import conf from "../conf/conf";
import { DonatedPetType } from "@/pages/DonatePetForm/DonatePetForm";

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

  // total counts
  async getAllCounts() {
    const [
      petsRes,
      contactsRes,
      donatedPetsRes,
      visitorsRes,
      petEnquiriesRes,
      subscribersRes,
    ] = await Promise.all([
      this.getPets(),
      this.getContacts(),
      this.getDonatedPets(),
      this.getVisitors(),
      this.getPetEnquiries(),
      this.getSubscribersEmail(),
    ]);

    return {
      pets: petsRes.total,
      users: 10,
      contacts: contactsRes.total,
      donatedPets: donatedPetsRes.total,
      visitors: visitorsRes.total,
      petEnquiries: petEnquiriesRes.total,
      subscribers: subscribersRes.total,
    };
  }

  // Contact service
  async createContact({
    name,
    email,
    message,
  }: {
    name: string;
    email: string;
    message: string;
  }) {
    try {
      return await this.databases.createDocument(
        conf.appwriteDatabaseId,
        conf.appwriteContactsCollectionId,
        ID.unique(),
        {
          name,
          email,
          message,
        }
      );
    } catch (error) {
      console.log("Appwrite service :: createContact :: error", error);
    }
  }

  async getContacts() {
    try {
      return await this.databases.listDocuments(
        conf.appwriteDatabaseId,
        conf.appwriteContactsCollectionId
      );
    } catch (error) {
      console.log("Appwrite service :: getContacts :: error", error);
    }
  }

  async getContact(id: string) {
    try {
      return await this.databases.getDocument(
        conf.appwriteDatabaseId,
        conf.appwriteContactsCollectionId,
        id
      );
    } catch (error) {
      console.log("Appwrite service :: getContact :: error", error);
    }
  }

  async deleteContact(id: string) {
    try {
      await this.databases.deleteDocument(
        conf.appwriteDatabaseId,
        conf.appwriteContactsCollectionId,
        id
      );
      return true;
    } catch (error) {
      console.log("Appwrite service :: deleteContact :: error", error);
      return false;
    }
  }

  // Donate Pet service
  async addDonatePet({
    name,
    breed,
    sex,
    location,
    health,
    age,
    image1,
    image2,
    donorEmail,
    donorName,
  }: DonatedPetType) {
    try {
      const image1Res = await this.uploadFile(image1);
      const image2Res = await this.uploadFile(image2);

      return await this.databases.createDocument(
        conf.appwriteDatabaseId,
        conf.appwriteDonatedPetsCollectionId,
        ID.unique(),
        {
          name,
          breed,
          sex,
          location,
          health,
          age,
          image1: image1Res.$id,
          image2: image2Res.$id,
          status: "pending",
          donorEmail,
          donorName,
        }
      );
    } catch (error) {
      console.log("Appwrite service :: addDonatePet :: error", error);
    }
  }

  async getDonatedPets() {
    try {
      return await this.databases.listDocuments(
        conf.appwriteDatabaseId,
        conf.appwriteDonatedPetsCollectionId
      );
    } catch (error) {
      console.log("Appwrite service :: getDonatedPets :: error", error);
    }
  }

  async getDonatedPet(id: string) {
    try {
      return await this.databases.getDocument(
        conf.appwriteDatabaseId,
        conf.appwriteDonatedPetsCollectionId,
        id
      );
    } catch (error) {
      console.log("Appwrite service :: getDonatedPet :: error", error);
    }
  }

  async updateDonatedPetStatus(id: string, status: string) {
    try {
      return await this.databases.updateDocument(
        conf.appwriteDatabaseId,
        conf.appwriteDonatedPetsCollectionId,
        id,
        {
          status,
        }
      );
    } catch (error) {
      console.log("Appwrite service :: updateDonatedPetStatus :: error", error);
    }
  }

  async deleteDonatedPet(id: string) {
    try {
      await this.databases.deleteDocument(
        conf.appwriteDatabaseId,
        conf.appwriteDonatedPetsCollectionId,
        id
      );
      return true;
    } catch (error) {
      console.log("Appwrite service :: deleteDonatedPet :: error", error);
      return false;
    }
  }

  // visit service
  async createVisitor({
    name,
    email,
    phone,
    visitDate,
    visitTime,
    visitPurpose,
  }: {
    name: string;
    email: string;
    phone: string;
    visitDate: string;
    visitTime: string;
    visitPurpose: string;
  }) {
    try {
      return await this.databases.createDocument(
        conf.appwriteDatabaseId,
        conf.appwriteVisitBookCollectionId,
        ID.unique(),
        {
          name,
          email,
          phone,
          visitDate,
          visitTime,
          visitPurpose,
          status: "pending",
        }
      );
    } catch (error) {
      console.log("Appwrite service :: createVisit :: error", error);
    }
  }

  async getVisitors() {
    try {
      return await this.databases.listDocuments(
        conf.appwriteDatabaseId,
        conf.appwriteVisitBookCollectionId
      );
    } catch (error) {
      console.log("Appwrite service :: getVisitors :: error", error);
    }
  }

  async getVisitor(id: string) {
    try {
      return await this.databases.getDocument(
        conf.appwriteDatabaseId,
        conf.appwriteVisitBookCollectionId,
        id
      );
    } catch (error) {
      console.log("Appwrite service :: getVisitor :: error", error);
    }
  }

  async updateVisitorStatus(id: string, status: string) {
    try {
      return await this.databases.updateDocument(
        conf.appwriteDatabaseId,
        conf.appwriteVisitBookCollectionId,
        id,
        {
          status,
        }
      );
    } catch (error) {
      console.log("Appwrite service :: updateVisitorStatus :: error", error);
    }
  }

  async deleteVisitor(id: string) {
    try {
      await this.databases.deleteDocument(
        conf.appwriteDatabaseId,
        conf.appwriteVisitBookCollectionId,
        id
      );
      return true;
    } catch (error) {
      console.log("Appwrite service :: deleteVisitor :: error", error);
      return false;
    }
  }

  // Pet Enquiry service
  async createPetEnquiry({
    id,
    name,
    email,
    message,
  }: {
    id: string;
    name: string;
    email: string;
    message: string;
  }) {
    try {
      return await this.databases.createDocument(
        conf.appwriteDatabaseId,
        conf.appwriteEnquiryCollectionId,
        ID.unique(),
        {
          petOfInterest: id,
          name,
          email,
          message,
          status: "pending",
          submittedAt: new Date().toISOString().split("T")[0],
        }
      );
    } catch (error) {
      console.log("Appwrite service :: createPetEnquiry :: error", error);
    }
  }

  async getPetEnquiries() {
    try {
      return await this.databases.listDocuments(
        conf.appwriteDatabaseId,
        conf.appwriteEnquiryCollectionId
      );
    } catch (error) {
      console.log("Appwrite service :: getPetEnquiries :: error", error);
    }
  }

  async getPetEnquiry(id: string) {
    try {
      return await this.databases.getDocument(
        conf.appwriteDatabaseId,
        conf.appwriteEnquiryCollectionId,
        id
      );
    } catch (error) {
      console.log("Appwrite service :: getPetEnquiry :: error", error);
    }
  }

  async updatePetEnquiryStatus(id: string, status: string) {
    try {
      return await this.databases.updateDocument(
        conf.appwriteDatabaseId,
        conf.appwriteEnquiryCollectionId,
        id,
        {
          status,
        }
      );
    } catch (error) {
      console.log("Appwrite service :: updatePetEnquiryStatus :: error", error);
    }
  }

  async deletePetEnquiry(id: string) {
    try {
      await this.databases.deleteDocument(
        conf.appwriteDatabaseId,
        conf.appwriteEnquiryCollectionId,
        id
      );
      return true;
    } catch (error) {
      console.log("Appwrite service :: deletePetEnquiry :: error", error);
      return false;
    }
  }

  // subscriber service
  async createSubscriber({ email }: { email: string }) {
    try {
      return await this.databases.createDocument(
        conf.appwriteDatabaseId,
        conf.appwriteSubscriberCollectionId,
        ID.unique(),
        {
          email,
        }
      );
    } catch (error) {
      console.log(error);
    }
  }

  async getSubscribersEmail() {
    try {
      return await this.databases.listDocuments(
        conf.appwriteDatabaseId,
        conf.appwriteSubscriberCollectionId
      );
    } catch (error) {
      console.log(error);
    }
  }

  async deleteSubscriber(id: string) {
    try {
      await this.databases.deleteDocument(
        conf.appwriteDatabaseId,
        conf.appwriteSubscriberCollectionId,
        id
      );
      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  }

  // pet service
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

  async getPetName(petId: string) {
    try {
      const res = await service.getPet(petId);
      return res.name;
    } catch (error) {
      console.log("Appwrite service :: getPetName :: error", error);
    }
  }

  async getPetImage(petId: string) {
    try {
      const res = await service.getPet(petId);
      return service.getFilePreview(res.image1 as string);
    } catch (error) {
      console.log("Appwrite service :: getPetImage :: error", error);
    }
  }

  async getPets(query: string[] = []) {
    try {
      return await this.databases.listDocuments(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        query
      );
    } catch (error) {
      console.log("Appwrite service :: getPets :: error", error);
    }
  }

  async getFilteredPets({
    location,
    breed,
    age,
    sex,
  }: {
    location?: string;
    breed?: string;
    age?: string;
    sex?: string;
  }) {
    const filters = [];

    if (location) {
      filters.push(Query.equal("location", location));
    }

    if (breed) {
      filters.push(Query.equal("breed", breed));
    }

    if (age) {
      filters.push(Query.equal("age", age));
    }

    if (sex) {
      filters.push(Query.equal("sex", sex));
    }

    const response = await service.databases.listDocuments(
      conf.appwriteDatabaseId,
      conf.appwriteCollectionId,
      filters
    );

    return response.documents.map(
      (item: {
        $id: string;
        image1: string;
        name: string;
        age: string;
        location: string;
        breed: string;
        sex: string;
      }) => ({
        id: item.$id,
        img: service.getFilePreview(item.image1 as string),
        name: item.name,
        age: item.age,
        location: item.location,
        breed: item.breed,
        sex: item.sex,
        views: "100",
      })
    );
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
