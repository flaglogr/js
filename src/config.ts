export interface Config {
    'apiKey': string;
    'backendUrl': URL;
    'loggingEndpoint'?: string;
    'sendCookies'?: boolean;
    'storeWhenUninitialized'?: boolean;
}

let config: Config = {
    'apiKey': '',
    'backendUrl': new URL( location.href )
};
let initialized = false;

export const updateConfig = ( updatedConfig: Config ) => {
    initialized = true;
    config = updatedConfig;
};

export const getConfig = () => {
    return config;
};

export const isInitialized = (): boolean => {
    return initialized || ( config.storeWhenUninitialized ?? false );
};

export default {
    updateConfig,
    getConfig,
    isInitialized
};
