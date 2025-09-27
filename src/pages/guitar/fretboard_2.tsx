import { useMemo } from 'react'
import {
	defaultTuning,
	indexToNote,
	NOTES,
	noteToIndex,
	useFretboardStore,
} from './useFretboardStore'

// Main Fretboard component
export default function Fretboard() {
	const { tuning, frets, showNoteNames } = useFretboardStore()

	const clearSelection = useFretboardStore((s) => s.clearSelection)

	return (
		<div className='p-4 max-w-full overflow-auto'>
			<div className='inline-block bg-gray-700 p-3 rounded-lg shadow-lg w-full'>
				<div className='flex flex-col md:flex-row md:items-center md:justify-between mb-3 gap-2'>
					<div className='flex gap-2 items-center'>
						<div className='text-sm font-medium'>Fretboard (Horizontal)</div>
						<div className='text-xs text-muted-foreground'>
							{tuning.length} strings • {frets} frets
						</div>
					</div>
				</div>

				<FretboardSettingsForm />

				<FretboardGrid
					frets={frets}
					showNoteNames={showNoteNames}
				/>

				<div className='mt-3 flex gap-2 items-center'>
					<div className='text-xs text-muted-foreground'>
						Click a cell to toggle selection.
					</div>
					<button
						className='ml-auto px-3 py-1 rounded-md border text-sm hover:bg-gray-100'
						onClick={clearSelection}>
						Clear
					</button>
				</div>
			</div>
		</div>
	)
}

// ---------------- Components ----------------

// --- Settings Form ---
export function FretboardSettingsForm() {
	const {
		// strings,
		frets,
		showNoteNames,
		setFrets,
		toggleShowNoteNames,
		tuning,
		addLowString,
		removeLowString,
		addHighString,
		removeHighString,
	} = useFretboardStore()

	return (
		<form className='flex gap-4 mb-4 '>
			<div className='flex gap-8 h-28'>
				{/* Low Strings */}
				<label className='flex items-center gap-2 flex-col'>
					Strings: low
					<div className='flex items-center gap-2'>
						<button
							type='button'
							onClick={removeLowString}
							className='btn btn-square'>
							-
						</button>
						<span className='w-6 text-center'>{tuning.length}</span>
						<button
							type='button'
							onClick={addLowString}
							className='btn btn-square'>
							+
						</button>
					</div>
				</label>

				<TuningForm />
				{/* High Strings */}
				<label className='flex items-center gap-2 flex-col'>
					Strings: high
					<div className='flex items-center gap-2'>
						<button
							type='button'
							onClick={removeHighString}
							className='btn btn-square'>
							-
						</button>
						<span className='w-6 text-center'>{tuning.length}</span>
						<button
							type='button'
							onClick={addHighString}
							className='btn btn-square'>
							+
						</button>
					</div>
				</label>
			</div>
			<div className=''>
				<label>
					Frets:
					<input
						type='number'
						min={6}
						max={24}
						value={frets}
						onChange={(e) => setFrets(Number(e.target.value))}
						className='input'
					/>
				</label>
				<label className='flex items-center gap-2'>
					<input
						type='checkbox'
						checked={showNoteNames}
						onChange={toggleShowNoteNames}
					/>
					Show Note Names
				</label>
			</div>
		</form>
	)
}

// TuningForm: input fields to update tuning
export function TuningForm() {
	const tuning = useFretboardStore((s) => s.tuning)
	const setTuning = useFretboardStore((s) => s.setTuning)

	function updateTuningValue(index: number, value: string) {
		const copy = [...tuning]
		copy[index] = value.toUpperCase()
		setTuning(copy)
	}
	const strings = tuning.length
	return (
		<form
			onSubmit={(e) => e.preventDefault()}
			className=' items-center justify-center flex'>
			<div className='flex gap-2 flex-wrap  w-[33rem]'>
				{Array.from({ length: strings }).map((_, si) => (
					<select
						key={si}
						value={tuning[si] || ''}
						onChange={(e) => updateTuningValue(si, e.target.value)}
						className='select w-20'>
						<option
							value=''
							disabled>
							{defaultTuning[si % defaultTuning.length]}
						</option>
						{NOTES.map((note) => (
							<option
								key={note}
								value={note}>
								{note}
							</option>
						))}
					</select>
				))}
			</div>
		</form>
	)
}

// FretboardGrid: the main fretboard rendering
export function FretboardGrid({
	frets,
	showNoteNames,
}: {
	frets: number
	showNoteNames: boolean
}) {
	const { tuning, selected, toggleNote, highlightedNotes } = useFretboardStore()

	const highlightedSet = useMemo(
		() => new Set(highlightedNotes.map((n) => n.toUpperCase())),
		[highlightedNotes],
	)
	const strings = tuning.length
	return (
		<div className='border rounded-md overflow-auto'>
			<div className='flex'>
				<div className='w-16 p-2 text-sm font-semibold border-r'>Fret</div>
				{Array.from({ length: strings }).map((_, si) => (
					<div
						key={si}
						className='w-20 p-2 text-center text-sm font-medium border-r'>
						String {strings - si}
						<br />
						{tuning[si]}
					</div>
				))}
			</div>

			{Array.from({ length: frets + 1 }).map((_, fi) => (
				<div
					key={fi}
					className='flex border-t'>
					<div className='w-16 p-2 text-sm font-medium border-r'>{fi}</div>
					{Array.from({ length: strings }).map((__, si) => {
						const openNoteName =
							tuning[si] ?? defaultTuning[si % defaultTuning.length]
						const openIdx = noteToIndex(openNoteName)
						const note = indexToNote(openIdx + fi)
						const key = `${si}:${fi}`
						const isSelected = !!selected[key]
						const isHighlighted = highlightedSet.has(note.toUpperCase())

						return (
							<button
								key={si}
								onClick={() => toggleNote(key)}
								className={`w-20 h-16 md:h-14 flex flex-col items-center justify-center border-r transition-shadow outline-none focus:ring-2 focus:ring-offset-1 focus:ring-indigo-300
											${isSelected ? 'bg-indigo-600 text-white' : 'bg-gray-500'}
											${isHighlighted && !isSelected ? 'ring-2 ring-offset-1 ring-yellow-300' : ''}`}
								aria-pressed={isSelected}
								title={`String ${strings - si} — Fret ${fi} — ${note}`}>
								{showNoteNames ? (
									<div className='text-sm font-semibold select-none'>
										{note}
									</div>
								) : (
									<div className='w-3 h-3 rounded-full' />
								)}
							</button>
						)
					})}
				</div>
			))}
		</div>
	)
}
