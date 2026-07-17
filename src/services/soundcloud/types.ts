export interface TrackMeta {
  title: string
  artist: string
  artwork: string | null
  link: string | null
}

/** A track as gathered from the page: its live DOM element plus parsed metadata. */
export interface TrackRef {
  el: HTMLElement
  meta: TrackMeta
}
