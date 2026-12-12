import {
    getConfig
} from './config.js';

export class AuthError extends Error {}

export const post = async ( endpoint: string, payload: string, mime?: string ) => {
    try {
        return await wrapper( endpoint, {
            'body': payload,
            'method': 'POST',
            'headers': {
                'Content-Type': mime ?? 'application/json'
            }
        } );
    } catch ( e ) {
        throw await e;
    }
};

export const put = async ( endpoint: string, payload: string, mime?: string ) => {
    try {
        return await wrapper( endpoint, {
            'body': payload,
            'method': 'PUT',
            'headers': {
                'Content-Type': mime ?? 'application/json'
            }
        } );
    } catch ( e ) {
        throw await e;
    }
};

export const get = async ( endpoint: string ) => {
    try {
        return await wrapper( endpoint, {} );
    } catch ( e ) {
        throw await e;
    }
};

const wrapper = async ( path: string, opts: RequestInit ): Promise<Response> => {
    const conf = getConfig();
    const url = conf.backendUrl;

    if ( path.includes( '?' ) ) {
        url.pathname = path.slice( 0, path.indexOf( '?' ) );
        url.search = path.substring( path.indexOf( '?' ) );
    } else {
        url.pathname = path;
    }

    if ( conf.sendCookies ) {
        opts.credentials = 'include';
    }

    if ( !opts.headers ) {
        opts.headers = {
            'X-Api-Key': conf.apiKey
        };
    } else {
        opts.headers = {
            ...opts.headers,
            'X-Api-Key': conf.apiKey
        };
    }

    const res = await fetch( url.toString(), opts );

    if ( res.ok )
        return res;
    else if ( res.status === 401 || res.status === 403 )
        throw new AuthError( 'ERR_USER_UNAUTHORIZED' );
    else
        throw new Error( 'ERR_' + res.status );
};

const beacon = ( path: string, method: 'PUT' | 'POSt', payload: string ) => {
    const conf = getConfig();
    const url = conf.backendUrl;

    if ( path.includes( '?' ) ) {
        url.pathname = path.slice( 0, path.indexOf( '?' ) );
        url.search = path.substring( path.indexOf( '?' ) );
    } else {
        url.pathname = path;
    }

    fetch( url, {
        'body': payload,
        'method': method,
        'credentials': 'include'
    } );
};

export default {
    post,
    put,
    get,
    beacon
};
