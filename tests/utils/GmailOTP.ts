/// <reference types="node" />

import { ImapFlow } from 'imapflow';
import { simpleParser } from 'mailparser';
import 'dotenv/config';

export async function getGmailOTP(
    agentEmail: string,
    requestedAt: number
): Promise<string> {

    const client = new ImapFlow({
        host: 'imap.gmail.com',
        port: 993,
        secure: true,
        auth: {
            user: process.env.GMAIL_USER!,
            pass: process.env.GMAIL_APP_PASSWORD!
        },
        logger: false
    });

    await client.connect();

    try {
        await client.mailboxOpen('INBOX');

        // Wait for the new OTP email
        for (let attempt = 0; attempt < 20; attempt++) {

            const messages = await client.search({
                to: agentEmail,
                since: new Date(requestedAt)
            }, { uid: true });

            if (messages && messages.length > 0) {

                const latestMessages = messages
                    .slice(-10)
                    .reverse();

                for (const uid of latestMessages) {

                    const message = await client.fetchOne(
                        uid,
                        {
                            source: true,
                            internalDate: true
                        },
                        { uid: true }
                    );

                    if (!message || !message.source) {
                        continue;
                    }

                    if (
                        !message.internalDate ||
                        new Date(message.internalDate).getTime()
                        < requestedAt - 1000
                    ) {
                        continue;
                    }

                    const email = await simpleParser(
                        message.source
                    );

                    const content = email.text || '';

                    if (!/otp|verification code/i.test(
                        `${email.subject} ${content}`
                    )) {
                        continue;
                    }

                    const otp = content.match(/\b\d{4}\b/);

                    if (otp) {
                        console.log('New OTP received');
                        return otp[0];
                    }
                }
            }

            // Wait 3 seconds before checking again
            await new Promise(resolve =>
                setTimeout(resolve, 3000)
            );
        }

        throw new Error('OTP not found in Gmail');

    } finally {
        await client.logout();
    }
}

export async function getResetLink(
    agentEmail: string,
    requestedAt: number
): Promise<string> {

    const client = new ImapFlow({
        host: 'imap.gmail.com',
        port: 993,
        secure: true,
        auth: {
            user: process.env.GMAIL_USER!,
            pass: process.env.GMAIL_APP_PASSWORD!
        },
        logger: false
    });

    await client.connect();

    try {
        await client.mailboxOpen('INBOX');

        for (let attempt = 0; attempt < 20; attempt++) {

            const messages = await client.search({
                to: agentEmail,
                since: new Date(requestedAt)
            }, { uid: true });

            if (messages && messages.length > 0) {

                for (const uid of messages.slice(-10).reverse()) {

                    const message = await client.fetchOne(
                        uid,
                        {
                            source: true,
                            internalDate: true
                        },
                        { uid: true }
                    );

                    if (!message || !message.source) {
                        continue;
                    }

                    if (
                        !message.internalDate ||
                        new Date(message.internalDate).getTime()
                        < requestedAt - 1000
                    ) {
                        continue;
                    }

                    const email = await simpleParser(message.source);

                    const content = email.text || '';

                    const link = content.match(
                        /https:\/\/dmoneyportal\.roadtocareer\.net\/reset-password\?token=[a-fA-F0-9]+/
                    );

                    if (link) {
                        console.log('Password reset link received');
                        return link[0];
                    }
                }
            }

            await new Promise(resolve =>
                setTimeout(resolve, 3000)
            );
        }

        throw new Error('Password reset link not found');

    } finally {
        await client.logout();
    }
}