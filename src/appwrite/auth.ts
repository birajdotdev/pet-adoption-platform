import { Client, Account, ID } from "appwrite";
import conf from "../conf/conf";

export class AuthService {
  client = new Client();
  account: any;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);
    this.account = new Account(this.client);
  }

  async createAccount({
    email,
    password,
    name,
  }: {
    email: string;
    password: string;
    name: string;
  }) {
    try {
      const userAccount = await this.account.create(
        ID.unique(),
        email,
        password,
        name
      );
      if (userAccount) {
        // call another method
        return this.login({ email, password });
      } else {
        return userAccount;
      }
    } catch (error) {
      throw error;
    }
  }

  async login({ email, password }: { email: string; password: string }) {
    try {
      return await this.account.createEmailPasswordSession(email, password);
    } catch (error) {
      throw error;
    }
  }

  async loginWithGoogle() {
    try {
      return await this.account.createOAuth2Session(
        "google",
        conf.productionUrl,
        `${conf.productionUrl}/login`
      );
    } catch (error) {
      throw error;
    }
  }

  async loginWithMicrosoft() {
    try {
      return await this.account.createOAuth2Session(
        "microsoft",
        conf.productionUrl,
        `${conf.productionUrl}/login`
      );
    } catch (error) {
      throw error;
    }
  }

  async loginWithGithub() {
    try {
      return await this.account.createOAuth2Session(
        "github",
        conf.productionUrl,
        `${conf.productionUrl}/login`
      );
    } catch (error) {
      throw error;
    }
  }

  async getCurrentUser() {
    try {
      return await this.account.get();
    } catch (error) {
      throw error;
    }
    return null;
  }

  async logout() {
    try {
      return await this.account.deleteSessions();
    } catch (error) {
      throw error;
    }
  }
}

const authService = new AuthService();

export default authService;
