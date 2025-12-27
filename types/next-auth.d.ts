/* eslint-disable @typescript-eslint/no-unused-vars */
import { JWT } from "next-auth/jwt";
import { Session } from "next-auth";

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    otherMetadata?: {
      refreshToken?: string;
      provider?: string;
      type?: string;
      profile?: unknown; // Adjust as needed based on the shape of the profile
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    otherMetadata?: {
      refreshToken?: string;
      provider?: string;
      type?: string;
      profile?: unknown; // Adjust the profile as needed
    };
  }
}

interface Account {
  access_token?: string;
  refresh_token?: string;
  provider?: string;
  token_type?: string;
}

interface Profile {
  sub?: string;
  email?: string;
  name?: string;
  picture?: string;
  [key: string]: unknown; // Extendable for other profile properties
}
