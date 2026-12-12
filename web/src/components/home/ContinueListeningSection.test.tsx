// @vitest-environment jsdom
import { beforeEach, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ContinueListeningSection } from './ContinueListeningSection';
import { usePlayerStore } from '../../store/player';
import { useToastStore } from '../../store/toast';
import * as subsonic from '../../api/subsonic';
import type { Song } from '../../api/types';

vi.mock('../CoverArt', () => ({ CoverArt: () => null }));

beforeEach(() => {
  vi.restoreAllMocks();
  useToastStore.getState().dismiss();
});

it('shows feedback and does not start a queue if the resume album request fails', async () => {
  const playQueue = vi.fn();
  usePlayerStore.setState({ playQueue });
  vi.spyOn(subsonic, 'getLastPlayed').mockResolvedValue({
    id: 's1', albumId: 'a1', title: 'Last track', artist: 'Artist', album: 'Album',
  } as Song);
  vi.spyOn(subsonic, 'getAlbumList').mockResolvedValue([]);
  const getAlbum = vi.spyOn(subsonic, 'getAlbum').mockRejectedValue(new Error('offline'));
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(<QueryClientProvider client={client}><ContinueListeningSection /></QueryClientProvider>);

  await userEvent.click(await screen.findByRole('button', { name: /jump back in/i }));
  await waitFor(() => expect(useToastStore.getState().message).toBe("Couldn't resume playback"));
  expect(getAlbum).toHaveBeenCalledWith('a1');
  expect(playQueue).not.toHaveBeenCalled();
});
