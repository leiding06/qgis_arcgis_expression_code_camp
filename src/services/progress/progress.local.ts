// src/services/progress/progress.local.ts
// Progress is stored in this browser only (no account, no server).
import { UserProgress } from '@/types';

const STORAGE_KEY = 'gis_expression_camp_progress';

function isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function createEmptyProgress(): UserProgress {
    return {
        currentPath: null,
        currentModule: null,
        currentLevel: 1,
        qgis: {},
        arcgis: {},
        achievements: [],
        lastUpdated: new Date().toISOString(),
    };
}

// Returns null when nothing is saved, or when the saved data can't be read
export function getLocalProgress(): UserProgress | null {
    try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (!saved) return null;

        const parsed: unknown = JSON.parse(saved);
        if (!isObject(parsed) || !isObject(parsed.qgis) || !isObject(parsed.arcgis)) return null;

        return { ...createEmptyProgress(), ...parsed } as UserProgress;
    } catch (error) {
        console.error('getLocalProgress error:', error);
        return null;
    }
}

// Saving can fail (storage blocked or full). The app then keeps working,
// but progress only lasts until the page is closed.
export function saveLocalProgress(progress: UserProgress): void {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
        console.error('saveLocalProgress error:', error);
    }
}
