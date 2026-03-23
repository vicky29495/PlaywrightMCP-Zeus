import * as imaps from 'imap-simple';
import * as dotenv from 'dotenv';
dotenv.config();

interface ImapMessagePart {
  which: string;
  body: any; // imap-simple's body can be complex, but we'll try to type it where possible
}

interface ImapMessage {
  attributes: {
    date: string;
  };
  parts: ImapMessagePart[];
}

export class EmailHelper {
  static async getToken(user: string, pass: string): Promise<string> {
    const config: imaps.ImapSimpleOptions = {
      imap: {
        user: user,
        password: pass,
        host: 'imap.gmail.com',
        port: 993,
        tls: true,
        authTimeout: 10000,
        tlsOptions: { rejectUnauthorized: false }
      }
    };

    console.log(`Connecting to IMAP for: ${user}...`);
    let connection: imaps.ImapSimple;
    try {
      connection = await imaps.connect(config);
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error(`IMAP connection failed: ${errorMessage}`);
      throw new Error(`Failed to connect to IMAP: ${errorMessage}`);
    }

    try {
      await connection.openBox('INBOX');

      const searchCriteria = ['ALL'];
      const fetchOptions = {
        bodies: ['HEADER', 'TEXT'],
        markSeen: true
      };

      const messages = await connection.search(searchCriteria, fetchOptions);
      const fiveMinutesAgo = Date.now() - 5 * 60 * 1000;

      if (messages && messages.length > 0) {
        // Sort messages by date in descending order (newest first)
        messages.sort((a, b) => {
          const dateA = new Date(a.attributes.date).getTime();
          const dateB = new Date(b.attributes.date).getTime();
          return dateB - dateA;
        });

        console.log(`Found ${messages.length} message(s). Checking for recent RallyHub token...`);
        for (const message of messages) {
          const messageDate = new Date(message.attributes.date);
          const messageTime = messageDate.getTime();
          
          // Only process emails from the last 5 minutes
          if (messageTime < fiveMinutesAgo) {
            console.log(`Skipping old email from: ${messageDate.toISOString()}`);
            continue;
          }

          const bodyPart = message.parts.find((part) => part.which === 'TEXT');
          const body = (bodyPart?.body as string) || '';
          
          const headerPart = message.parts.find((part) => part.which === 'HEADER');
          const subject = (headerPart?.body?.subject?.[0] as string) || '';
          
          console.log(`Processing email from ${messageDate.toISOString()} with subject: ${subject}`);

          if (subject.toLowerCase().includes('rallyhub') || body.toLowerCase().includes('rallyhub')) {
            const match = body.match(/\b\d{6}\b/);
            if (match) {
              connection.end();
              console.log(`Email found! [EXTRACTED TOKEN] Token found: ${match[0]}`);
              return match[0];
            } else {
              connection.end();
              throw new Error(`RallyHub email found (Date: ${messageDate.toISOString()}) but no 6-digit OTP code was present in the body.`);
            }
          }
        }
      }

      connection.end();
      throw new Error('RallyHub token not found in recent emails.');
    } catch (error: unknown) {
      connection.end();
      throw error;
    }
  }
}
