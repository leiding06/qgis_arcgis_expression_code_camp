//src/components/Progress/ProgressProvider.tsx
'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { createEmptyProgress, getLocalProgress, saveLocalProgress } from '@/services/progress/progress.local';
import { UserProgress } from '@/types';
import { markStepCompleted } from '@/utils/progressUtils';

type ProgressPath = 'QGIS' | 'ARCGIS';

interface ProgressContextType {
    progress: UserProgress | null;
    completeStep: (path: ProgressPath, module: string, level: number, stepId: number) => void;
    completeTest: (path: ProgressPath, module: string, level: number, passed: boolean) => void;
}

const ProgressContext = createContext<ProgressContextType>({
    progress: null,
    completeStep: () => {},
    completeTest: () => {},
});

export function ProgressProvider({ children }: { children: React.ReactNode }) {
    const [progress, setProgress] = useState<UserProgress | null>(null);

    // localStorage only exists in the browser, so read it after the first render
    useEffect(() => {
        setProgress(getLocalProgress());
    }, []);

    // Start from what is saved now, so progress made in another tab is not overwritten
    const getBaseProgress = (): UserProgress =>
        getLocalProgress() ?? progress ?? createEmptyProgress();

    const save = (newProgress: UserProgress) => {
        setProgress(newProgress);
        saveLocalProgress(newProgress);
    };

    // Mark a step as completed
    const completeStep = (path: ProgressPath, module: string, level: number, stepId: number) => {
        save(markStepCompleted(getBaseProgress(), path, module, level, stepId));
    };

    // Unlock the next level when a test is passed
    const completeTest = (path: ProgressPath, module: string, level: number, passed: boolean) => {
        if (!passed) return;

        const baseProgress = getBaseProgress();
        const pathKey = path.toLowerCase() as 'qgis' | 'arcgis';
        const levelKey = `level${level}`;

        save({
            ...baseProgress,
            [pathKey]: {
                ...baseProgress[pathKey],
                [module]: {
                    ...baseProgress[pathKey][module],
                    [levelKey]: {
                        ...baseProgress[pathKey][module]?.[levelKey],
                        testPassed: true,
                    },
                },
            },
            lastUpdated: new Date().toISOString(),
        });
    };

    return (
        <ProgressContext.Provider value={{ progress, completeStep, completeTest }}>
            {children}
        </ProgressContext.Provider>
    );
}

export const useProgress = () => useContext(ProgressContext);
