export interface ResolvedSender {
    id: string | null;
    lid: string | null;
    pn: string | null;
    number: string | null;
    username: string | null;
    displayUsername: string | null;
    hasNumber: boolean;
    isGroup: boolean;
    chat: string | null;
}
export declare const resolveSender: (msg: any, selfJid?: string) => ResolvedSender;
