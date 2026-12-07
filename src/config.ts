export interface Config {
    'apiKey': string;
    'backendUrl': URL;
    'loggingEndpoint'?: string;
    'sendCookies'?: boolean;
}

let config: Config = {
    'apiKey': '',
    'backendUrl': new URL( location.href )
};

export const updateConfig = ( updatedConfig: Config ) => {
    config = updatedConfig;
};

export const getConfig = () => {
    return config;
};

export default {
    updateConfig,
    getConfig
};
