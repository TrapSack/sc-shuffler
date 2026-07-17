
export const SELECTORS = {
  trackItem: '.trackList__item, .soundList__item, li.sc-list-item',
  playerTitle: [
    '.playbackSoundBadge__titleLink',
    '.playbackSoundBadge a[title]',
    '.playerTrackName',
  ],
  playBtn: '.playControls__play',
  progressBar:
    '.playControls .playbackTimeline__progressWrapper, .playbackTimeline [role="progressbar"]',
  progressWrapper: '.playControls .playbackTimeline__progressWrapper',
  progressHandle: '.playbackTimeline__progressHandle',
  timePassed: '.playbackTimeline__timePassed',
  duration: '.playbackTimeline__duration',
  trackTitle: '.trackItem__trackTitle, .soundTitle__title, .sc-link-primary',
  trackArtist:
    '.trackItem__username, .soundTitle__username, .sc-link-secondary',
  trackLink: '.trackItem__trackTitle, .soundTitle__title, a.sc-link-primary',
  trackPlayBtn:
    'button.sc-button-play, .playButton, button[title*="Play"], .trackItem__coverArt, .sound__coverArt',
  artworkSpan: 'span.image__full, span.sc-artwork',
  artworkImg: 'img[src*="sndcdn"]',
  injectionAnchors: [
    '.sc-list-actions',
    '.listenEngagement__actions',
    '.trackList__tracksActions',
    '.userMain__content .sc-button-toolbar',
    '.soundActions',
    '.playlist__controls',
    '.userBadge__info',
    '.playlist__trackList',
    '.soundList',
    '.trackList',
  ],
} as const
