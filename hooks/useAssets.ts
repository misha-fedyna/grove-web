import { useQuery } from '@tanstack/react-query';

import { AssetsService } from '@/clients';
import { entities } from '@/lib/entities';

export const useAssets = () => useQuery({ queryKey: [entities.assets], queryFn: () => AssetsService.getAssets() });
