interface InputFieldProps {
	placeholder: string
	value: string
	onChange: (v: string) => void
}
export function InputField({ placeholder, value, onChange }: InputFieldProps) {
	return (
		<input
			value={value}
			onChange={e => onChange(e.target.value)}
			className='w-full rounded-md bg-neutral-800 px-3 py-2 text-sm text-white placeholder-white/40 focus:outline-none'
			placeholder={placeholder}
		/>
	)
}
