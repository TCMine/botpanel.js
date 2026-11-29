export declare const BP_VERSION = "1.3.0";
export declare enum OperationCodes {
    /** Request to authenticate */
    AUTHENTICATE = 0,
    /** Authentication successful */
    AUTH_SUCCESS = 1,
    /** Error received from the WebSocket */
    ERROR = 2,
    APPLICATION_STATUS = 3,// reserved for browser clients
    /** Guild is being accessed from the dashboard */
    GUILD_INTERACTION = 4,
    /** Response to GUILD_INTERACTION with guild data and info */
    REQUEST_GUILD_DATA = 5,
    /** Guild data modified by user */
    MODIFY_GUILD_DATA = 6,
    /** Acknowledges MODIFY_GUILD_DATA */
    ACKNOWLEDGE_INTERACTION = 7,
    HEARTBEAT = 8,
    /** Uploads an HTML transcript; the response contains its URL */
    TRANSCRIPT_UPLOAD = 9,
    TRANSCRIPT_DELETE = 10
}
export declare enum ComponentType {
    Text = "Text",
    Number = "Number",
    Color = "Color",
    Checkbox = "Checkbox",
    Select = "Select",
    TextChannelSelect = "Text Channel Select",
    VoiceChannelSelect = "Voice Channel Select",
    CategorySelect = "Category Select",
    RoleSelect = "Role Select"
}
export declare enum ElementType {
    TextChannel = "textChannels",
    VoiceChannel = "voiceChannels",
    Category = "categories",
    Role = "roles"
}
export type GuildData = number | string | Array<string>;
export interface ServerMessage {
    op: number;
    d: object;
}
export interface ServerResponseError {
    error: string;
}
export interface ServerResponseAuthSuccess {
    name: string;
    heartbeatInterval: number;
}
export interface ServerResponseTranscriptUpload {
    id: string;
    url: string;
    nonce?: string;
}
export interface InteractionInfo {
    interactionId: string;
    guildId: string;
    userId: string;
}
export interface GuildRequestResponse {
    interactionId?: string;
    /** Optional app-supplied guild name. Overrides WSS guildName in the analytics log. */
    guildName?: string;
    /** Object of guild data for the dashboard. */
    data?: {
        [key: string]: GuildData;
    };
    /** Bot is in the guild? */
    inGuild: boolean;
    /** Formatted list of the guild's text channels */
    textChannels?: Array<GuildElement>;
    /** Formatted list of the guild's voice channels */
    voiceChannels?: Array<GuildElement>;
    /** Formatted list of the guild's category channels */
    categories?: Array<GuildElement>;
    /** Formatted list of the guild's roles */
    roles?: Array<GuildElement>;
    /** Variable object for use in the client dashboard */
    variables?: {
        [key: string]: DynamicSelectOption[] | number | string;
    };
}
export interface InteractionResponse {
    interactionId: string;
    success: boolean;
    key: GuildDataChangeInfo['varname'];
    value: GuildDataChangeInfo['data'];
}
export interface GuildRequestInfo extends InteractionInfo {
    /** Optional guild display name supplied by WSS for developer-dashboard analytics. */
    guildName?: string;
    include: Array<'categories' | 'textChannels' | 'voiceChannels' | 'roles'>;
}
export interface GuildDataChangeInfo extends InteractionInfo {
    varname: string;
    data: GuildData;
    inputType: ComponentType.Text | ComponentType.Number | ComponentType.Color | ComponentType.Checkbox | ComponentType.Select;
    sectionHeader: string;
}
export interface GuildElement {
    id: string;
    name: string;
    position?: number;
    managed?: boolean;
}
export interface DynamicSelectOption {
    icon?: string;
    name: string;
    value: string;
}
export interface AuthenticationData {
    /** Client ID */
    id: string;
    /** Client Secret (do not share this) */
    secret: string;
    /** Custom WebSocket server URL (you should only use a trusted server) */
    wss?: string;
    /** (Using this option may cause errors; not supported) */
    wssVersionOverride?: string;
    connectAs?: 'application';
}
export interface ClientDebugOptions {
    logHeartbeat?: boolean;
    disableAutoReconnect?: boolean;
}
export interface AcknowledgementData {
    success?: boolean;
    message?: string | undefined;
    newValue?: string | number | Array<string>;
}
