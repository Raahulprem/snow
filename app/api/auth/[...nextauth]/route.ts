// app/api/auth/[...nextauth]/route.ts
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      authorization: {
        params: {
          scope: [
            "openid", // Add the openid scope to get the id_token
            "https://mail.google.com",
            "https://www.googleapis.com/auth/gmail.readonly",
            "https://www.googleapis.com/auth/gmail.addons.current.message.action",
            "https://www.googleapis.com/auth/gmail.addons.current.message.metadata",
            "https://www.googleapis.com/auth/gmail.modify",
          ].join(" "),
          access_type: "offline",
          prompt: "consent",
        },
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, account, profile }) {
      // First-time sign-in: store access_token and other metadata
      if (account) {
        token.accessToken = account.access_token; // Save access token
        token.otherMetadata = {
          refreshToken: account.refresh_token, // Save refresh token
          provider: account.provider, // Save provider information
          type: account.token_type, // Save token type (usually 'Bearer')
          profile, // Optionally store profile info if you need it
        };
      }
      return token;
    },
    async session({ session, token }) {
      // Attach the accessToken and otherMetadata to the session
      session.accessToken = token.accessToken;
      session.otherMetadata = token.otherMetadata; // Pass other metadata to the client session
      return session;
    },
  },
  debug: true,
});

export { handler as GET, handler as POST };
