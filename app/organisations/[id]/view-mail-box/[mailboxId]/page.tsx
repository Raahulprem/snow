"use client";

import FormHeader from "@/components/molecules/FormHeader";
import ViewMailBox from "@/components/organisms/ViewMailBox";
import PageTemplate from "@/components/templates/PageTemplate";
import { useParams, useRouter, usePathname } from "next/navigation"; // Import usePathname
import { signIn, getSession } from "next-auth/react";
import { useState, useEffect } from "react";

const Page = () => {
  const router = useRouter();
  const pathname = usePathname(); // Get the current page path
  const Params = useParams();
  const id = Number(Params["mailboxId"]);
  // const [mailBoxDetails, setMailBoxDetails] = useState();
  // const mailBoxDetails = mailBoxTestData[id];
  console.log(id);

  const [accessToken, setAccessToken] = useState<string | null>(null); // Store the access token

  const connectAuth = async () => {
    try {
      const result = await signIn("google", {
        redirect: false, // Do not automatically redirect
        callbackUrl: pathname, // Use the correct variable
      });

      if (result?.error) {
        console.error("OAuth failed:", result.error);
      } else {
        // Wait for session to be populated
        const session = await getSession();
        if (session?.accessToken) {
          setAccessToken(session.accessToken); // Store the access token
          console.log("Authorization token:", session.accessToken);
        } else {
          console.log("No access token in session");
        }
        // Redirect to the same page after successful OAuth
        router.push(pathname);
      }
    } catch (error) {
      console.error("Error during OAuth:", error);
    }
  };

  const [otherMetadata, setOtherMetadata] = useState<unknown | null>(null);

  useEffect(() => {
    const fetchSessionData = async () => {
      const session = await getSession();
      if (session) {
        setAccessToken(session.accessToken || null); // Access token
        setOtherMetadata(session.otherMetadata); // Other metadata
        // console.log("Access Token:", session.accessToken);
        // console.log("Other Metadata:", session.otherMetadata);
      } else {
        console.log("No session found");
      }
    };

    fetchSessionData();
  }, []);

  console.log(otherMetadata, accessToken);

  //   const [message, setMessage] = useState(null);
  //   const [error, setError] = useState(null);

  //   const fetchGmailMessage = async (accessToken: string | null) => {
  //     const userEmail = "krthkeyanlee@gmail.com"; // Your Gmail account
  //     const messageId = "1929705871c17010"; // The specific message ID

  //     const url = `https://gmail.googleapis.com/gmail/v1/users/${userEmail}/messages/${messageId}`;

  //     try {
  //       const response = await fetch(url, {
  //         method: "GET",
  //         headers: {
  //           Authorization: `Bearer ${accessToken}`, // Pass the access token in the Authorization header
  //           "Content-Type": "application/json", // Optional for GET requests
  //         },
  //       });

  //       if (!response.ok) {
  //         throw new Error(`Error fetching message: ${response.statusText}`);
  //       }

  //       const data = await response.json();
  //       setMessage(data);
  //       console.log("Gmail message data:", data);
  //     } catch (error) {
  //       console.error("Error fetching Gmail message:", error);
  //       setError(error.message);
  //     }
  //   };

  //   useEffect(() => {
  //     // Fetch the session and then the access token from the session
  //     const fetchAccessToken = async () => {
  //       const session = await getSession();
  //       if (session?.accessToken) {
  //         fetchGmailMessage(session.accessToken); // Call the API with the access token
  //       } else {
  //         console.error("Access token not found in session");
  //       }
  //     };

  //     fetchAccessToken();
  //   }, [accessToken]);

  const handleBack = () => {
    router.push("../");
  };

  return (
    <PageTemplate>
      <FormHeader
        subheaderprops={{
          subHeaderTitle: "",
          buttonTitle: "Connect to OAuth",
          buttonClick: connectAuth, // Call connectAuth when clicked
        }}
        handleBack={handleBack}
      />
      {/* <div>
        <span className="font-bold text-xl">Access Token:</span> {accessToken}
      </div>
      <div>
        <span className="font-bold text-xl">Other MetaData:</span>
        {JSON.stringify(otherMetadata)}
      </div> */}
      <ViewMailBox />
    </PageTemplate>
  );
};

export default Page;
