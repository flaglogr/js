import config, {
    getConfig
} from './config.js';
import request from './request.js';

export interface Payload {
    'event': string;
    'data': string;
    'timestamp': string;
}

let payloadCache: Payload[] = [];

export const logEvent = ( name: string, payload: number | string | object | boolean ) => {
    if ( !config.isInitialized() ) return;

    let normalizedPayload: string;

    if ( typeof payload === 'object' ) {
        normalizedPayload = JSON.stringify( payload );
    } else if ( typeof payload === 'string' ) {
        normalizedPayload = payload;
    } else {
        normalizedPayload = String( payload );
    }

    payloadCache.push( {
        'event': name,
        'data': normalizedPayload,
        'timestamp': new Date().toISOString()
    } );
};


export const discardCachedEvents = () => {
    payloadCache = [];
};

export const sendCachedEvents = ( beacon?: boolean ) => {
    if ( payloadCache.length > 0 ) {
        const serialized = JSON.stringify( payloadCache );

        payloadCache = [];

        if ( !beacon ) {
            request.put( getConfig().loggingEndpoint ?? '/api/v1/log/create', serialized );
        } else {
            request.beacon( getConfig().loggingEndpoint ?? '/api/v1/log/create', 'PUT', serialized );
        }
    }
};
