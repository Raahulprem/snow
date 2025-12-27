/**
 * Cleans the email content by removing HTML tags and converting it to a multiline string.
 * @param {string} content - The HTML content to clean.
 * @returns {string} - Cleaned content as a multiline string.
 */
export const cleanEmailContent = (content: string): string => {
    // Replace <p> tags with newline characters
    const contentWithNewlines = content
    .replace(/<p>/g, "")           // Remove opening <p> tags
      .replace(/<\/p>/g, "\n")      // Replace closing <p> tags with newlines
      .replace(/<br\s*\/?>/g, "\n") // Handle <br> tags as newlines
      .replace(/<[^>]*>/g, "");
    
    // Normalize whitespace
    return contentWithNewlines
  };

import Papa from "papaparse";

export const handleCsvUpload = (
  files: FileList | null,
  emailRegex: RegExp,
  setCsvError: React.Dispatch<React.SetStateAction<string | null>>,
  setCsvHeaders: React.Dispatch<React.SetStateAction<string[]>>,
  setCsvData: React.Dispatch<React.SetStateAction<object[]>>
) => {
  if (files && files[0]) {
    const file = files[0];

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        const data = result.data as Record<string, string>[]; // CSV data as an array of objects (rows)
        const headers = result.meta.fields || []; // Extract headers
        
        // Check if the "email" column exists
        if (!headers.includes("Email")) {
          setCsvError("The CSV file must contain an 'email' column.");
          return;
        }

        // Check if at least one valid email exists in the "email" column
        const hasValidEmail = data.some((row) => emailRegex.test(row["Email"]));
        if (!hasValidEmail) {
          setCsvError("The CSV must contain at least one valid email.");
          return;
        }

        // Clear error and set headers if everything is fine
        setCsvError(null);

        // Transform headers: replace spaces with underscores and convert to lowercase
        const transformedHeaders = headers.map(header => 
          header.replace(/\s+/g, '_').toLowerCase()
        );

         // Transform the data to have keys in lowercase as well
        const transformedData = data.map(row => {
          return Object.fromEntries(
            Object.entries(row).map(([key, value]) => [
              key.replace(/\s+/g, '_').toLowerCase(), value
            ])
          );
        });

        setCsvHeaders(transformedHeaders);
        setCsvData(transformedData);
        
      },
      error: (error) => {
        setCsvError(`Error parsing CSV: ${error.message}`);
      },
    });
  } else {
    setCsvError("No file provided.");
  }
};

  