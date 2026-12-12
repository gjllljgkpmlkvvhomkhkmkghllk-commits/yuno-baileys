/* YUNO DEV Baileys — sender resolver (LID / phone number / username) */
import { stripUsernamePrefix, displayUsername } from './index.js';

const isLid = (jid) => typeof jid === 'string' && jid.endsWith('@lid');
const isPn = (jid) => typeof jid === 'string' && jid.endsWith('@s.whatsapp.net');
const userPart = (jid) => (typeof jid === 'string' ? jid.split('@')[0].split(':')[0] : null);

export const resolveSender = (msg, selfJid) => {
    const key = msg?.key ?? {};
    const chat = key.remoteJid ?? null;
    const isGroup = typeof chat === 'string' && chat.endsWith('@g.us');
    const fromMe = !!key.fromMe;
    const primary = fromMe ? selfJid : isGroup ? key.participant : chat;
    const alt = fromMe ? undefined : isGroup ? key.participantAlt : key.remoteJidAlt;
    const rawUsername = fromMe ? undefined : isGroup ? key.participantUsername : key.remoteJidUsername;
    const username = rawUsername ? stripUsernamePrefix(String(rawUsername)) : null;
    const ids = [primary, alt].filter(Boolean);
    const lid = ids.find(isLid) ?? null;
    const pn = ids.find(isPn) ?? null;
    return {
        id: lid ?? pn ?? null,
        lid,
        pn,
        number: userPart(pn),
        username,
        displayUsername: username ? displayUsername(username) : null,
        hasNumber: !!pn,
        isGroup,
        chat
    };
};
