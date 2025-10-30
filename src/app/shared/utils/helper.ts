export class Helper {
    static paramMapToUrl(url: string, paramMap: Map<string, string> | undefined): string {
        let paramCount = 0;
        if (paramMap != undefined) {
            paramMap.forEach((value: string, key: string) => {
                if (value !== null && value !== undefined && value !== '') {
                    url += (paramCount++) === 0 ? '?' : '&';
                    url += `${key}=${value}`;
                }
            });
        }
        return url;
    }

}