import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { ModuleMetadata, DocumentationEntry } from '../backend';

export function useListModules() {
  const { actor, isFetching } = useActor();

  return useQuery<ModuleMetadata[]>({
    queryKey: ['modules'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listModules();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useListDocumentation() {
  const { actor, isFetching } = useActor();

  return useQuery<DocumentationEntry[]>({
    queryKey: ['documentation'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllDocumentation();
    },
    enabled: !!actor && !isFetching,
  });
}
