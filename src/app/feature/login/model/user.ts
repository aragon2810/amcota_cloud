export class User {
    id?: number;
    username?: string;
    name?: string;
    profileId?: number;
    profileName?: string;
    tenantId?: string;
    installationId?: number;
    deviceId?: number;
    thingId?: number;
    authList?: string[];
    privacy?: boolean;
    creationDate: any;

    constructor(
      public token: string,
      username?: string,
      userId?: number,
      tenantId?: string,
      privacy?: boolean,
      authList?: string[]
    ) {
      this.username = username;
      this.token = token;
      // Initialize other properties as needed
    }
}
