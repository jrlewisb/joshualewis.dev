//import type { Project } from './api/contract'

export type Route =
    | { page: 'home' }
    | { page: 'admin' }
    | { page: 'project', id: string }
    | { page: 'notFound' }

export function matchRoute(path: string /*, projects: Project[]*/): Route {
    const cleanPath = path.replace(/\/+$/, '') || '/'; //this is a testable unit of code so we should extract to fn and setup unit tests
    if (cleanPath === '/') return { page: 'home' };
    if (cleanPath === '/admin') return { page: 'admin' };
    
    const id = cleanPath.match(/^\/projects\/([^/]+)$/)?.[1]; //temp
    if (id) return { page: 'project', id };
    
    return { page: 'notFound' };
}