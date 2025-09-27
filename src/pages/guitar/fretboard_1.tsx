 
import { useMemo, useState } from 'react'

// Fretboard.tsx
// A reusable, single-file React + TypeScript component that renders an interactive guitar
// fretboard. Uses Tailwind utility classes for styling (no CSS files required).
// Default: 6 strings (standard tuning E A D G B E), 12 frets.

export type FretboardProps = {
	strings?: number // number of strings (default 6)
	frets?: number // number of frets to display (default 12)
	tuning?: string[] // array of open-string note names, low-to-high (default standard)
	showNoteNames?: boolean // show note names on each fret
	highlightedNotes?: string[] // note names to highlight (C, F#, etc.)
	onNoteToggle?: (
		note: string,
		stringIndex: number,
		fret: number,
		selected: boolean,
	) => void
}

const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

const defaultTuning = ['E', 'A', 'D', 'G', 'B', 'E'] // low -> high (string 6 -> 1)

function noteToIndex(note: string) {
	const idx = NOTES.indexOf(note.toUpperCase())
	return idx >= 0 ? idx : 0
}

function indexToNote(i: number) {
	return NOTES[((i % 12) + 12) % 12]
}

export function Fretboard_1({
	strings = 6,
	frets = 12,
	tuning = defaultTuning,
	showNoteNames = true,
	highlightedNotes = [],
	onNoteToggle,
}: FretboardProps) {
	// Ensure tuning length matches strings if provided, otherwise use default top slice
	const tuningUsed = useMemo(() => {
		if (tuning && tuning.length >= strings) return tuning.slice(0, strings)
		// if shorter, pad from default tuning (taking from top of default)
		const pad = [...defaultTuning]
			.slice(0, strings - (tuning?.length ?? 0))
			.reverse()
		const merged = [...(tuning ?? []), ...pad].slice(0, strings)
		// Ensure low -> high order. We'll store strings low-to-high (string index 0 = top / low)
		return merged
	}, [tuning, strings])

	// store selected notes as a Set of keys "stringIndex:fret"
	const [selected, setSelected] = useState<Record<string, boolean>>({})

	const highlightedSet = useMemo(
		() => new Set(highlightedNotes.map((n) => n.toUpperCase())),
		[highlightedNotes],
	)

	function toggle(stringIndex: number, fret: number, label: string) {
		const key = `${stringIndex}:${fret}`
		const willBe = !selected[key]
		setSelected((s) => ({ ...s, [key]: willBe }))
		onNoteToggle?.(label, stringIndex, fret, willBe)
	}

	// Render rows: strings (low -> high). We will render visually with string 1 (high E) at the bottom
	return (
		<div className='p-4 max-w-full overflow-auto'>
			<div className='inline-block  bg-gray-600  p-3 rounded-lg shadow-lg'>
				<div className='flex gap-2 items-center mb-3'>
					<div className='text-sm font-medium'>Fretboard</div>
					<div className='text-xs text-muted-foreground'>
						{strings} strings • {frets} frets
					</div>
				</div>

				<div className='border rounded-md overflow-hidden'>
					{/* Header: fret numbers */}
					<div className='grid grid-cols-[6rem_repeat(auto-fill,minmax(60px,1fr))]  border-b'>
						<div className='p-2 text-sm font-semibold'>String \ Fret</div>
						{Array.from({ length: frets + 1 }).map((_, fi) => (
							<div
								key={fi}
								className='p-2 text-center text-sm font-medium border-l'>
								{fi}
							</div>
						))}
					</div>

					{/* Strings rows - we render strings low->high but visually place high at bottom by reversing in CSS */}
					<div className='flex flex-col-reverse'>
						{Array.from({ length: strings }).map((_, si) => {
							const openNoteName =
								tuningUsed[si] ?? defaultTuning[si % defaultTuning.length]
							const openIdx = noteToIndex(openNoteName)

							return (
								<div
									key={si}
									className='grid grid-cols-[6rem_repeat(auto-fill,minmax(60px,1fr))] items-stretch border-t'>
									<div className='p-2 flex flex-col justify-center gap-1'>
										<div className='text-sm font-medium'>
											String {strings - si}
										</div>
										<div className='text-xs text-muted-foreground'>
											{openNoteName} (open)
										</div>
									</div>

									{/* frets including 0 (open) */}
									{Array.from({ length: frets + 1 }).map((__, fi) => {
										const note = indexToNote(openIdx + fi)
										const key = `${si}:${fi}`
										const isSelected = !!selected[key]
										const isHighlighted = highlightedSet.has(note.toUpperCase())

										return (
											<button
												key={fi}
												onClick={() => toggle(si, fi, note)}
												className={`p-2 h-16 md:h-14 flex flex-col items-center justify-center border-l transition-shadow outline-none focus:ring-2 focus:ring-offset-1 focus:ring-indigo-300
                          ${isSelected ? 'bg-primary ' : 'bg-base-100'}
                          ${
														isHighlighted && !isSelected
															? 'ring-2 ring-offset-1 ring-yellow-300'
															: ''
													}`}
												aria-pressed={isSelected}
												title={`String ${strings - si} — Fret ${fi} — ${note}`}>
												{showNoteNames ? (
													<div className='text-sm font-semibold select-none'>
														{note}
													</div>
												) : (
													<div className='w-3 h-3 rounded-full' />
												)}
												<div className='text-xs opacity-60 select-none'>
													{fi === 0 ? 'open' : `fret ${fi}`}
												</div>
											</button>
										)
									})}
								</div>
							)
						})}
					</div>
				</div>

				{/* small legend / controls */}
				<div className='mt-3 flex gap-2 items-center'>
					<div className='text-xs '>Click a cell to toggle selection.</div>
					<button
						className='btn'
						onClick={() => setSelected({})}>
						Clear
					</button>
				</div>
			</div>
		</div>
	)
} 