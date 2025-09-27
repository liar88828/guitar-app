import { create } from 'zustand'

// Store for fretboard state (tuning, selection, highlights)
interface FretboardState {
	// strings: number
	frets: number
	showNoteNames: boolean
	// setStrings: (val: number) => void
	setFrets: (val: number) => void
	toggleShowNoteNames: () => void
	//
	tuning: string[]
	selected: Record<string, boolean>
	highlightedNotes: string[]
	setTuning: (tuning: string[]) => void
	toggleNote: (key: string) => void
	clearSelection: () => void
	// -------------------
	addLowString: () => void
	removeLowString: () => void
	addHighString: () => void
	removeHighString: () => void
}

export const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
export const defaultTuning = ['E', 'A', 'D', 'G', 'B', 'E']

export const useFretboardStore = create<FretboardState>((set, get) => ({
	addLowString: () =>
	{
		const { tuning } = get()
	if(tuning.length >= 12) return; // Limit to 12 strings
		const currentLow = tuning[0] // e.g. "E"
		const index = NOTES.indexOf(currentLow)
		const newIndex = (index - 5 + NOTES.length) % NOTES.length // down a fourth
		const newNote = NOTES[newIndex] // "B" if low is "E"
		set({ tuning: [newNote, ...tuning] })
	},

	addHighString: () => {
		const { tuning } = get()
		if (tuning.length >= 12) return // Limit to 12 strings
		const currentHigh = tuning[tuning.length - 1] // e.g. "E"
		const index = NOTES.indexOf(currentHigh)
		const newIndex = (index + 5) % NOTES.length // up a fourth
		const newNote = NOTES[newIndex] // "A" if high is "E"
		set({ tuning: [...tuning, newNote] })
	},

	removeLowString: () => {
		const { tuning } = get()
		if (tuning.length > 1) {
			set({ tuning: tuning.slice(1) })
		}
	},

	removeHighString: () => {
		const { tuning } = get()
		if (tuning.length > 1) {
			set({ tuning: tuning.slice(0, -1) })
		}
	},
	// ------------------
	// strings: 6,
	frets: 12,
	showNoteNames: true,
	// setStrings: (val) => set({ strings: val }),
	setFrets: (val) => set({ frets: val }),
	toggleShowNoteNames: () =>
		set((state) => ({ showNoteNames: !state.showNoteNames })),
	//
	tuning: ['E', 'A', 'D', 'G', 'B', 'E'],
	selected: {},
	highlightedNotes: [],
	setTuning: (tuning) => set({ tuning }),
	toggleNote: (key) =>
		set((state) => ({
			selected: { ...state.selected, [key]: !state.selected[key] },
		})),
	clearSelection: () => set({ selected: {} }),
}))

// Utility for notes
export function noteToIndex(note: string) {
	const idx = NOTES.indexOf(note.toUpperCase())
	return idx >= 0 ? idx : 0
}
export function indexToNote(i: number) {
	return NOTES[((i % 12) + 12) % 12]
}
