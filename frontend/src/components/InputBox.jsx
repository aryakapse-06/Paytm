export function InputBox({
    label,
    placeholder,
    type = "text",
    value,
    onChange
}) {
    return (
        <div className="pt-2">

            <label className="block mb-1 text-sm font-medium">
                {label}
            </label>

            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="w-full px-2 py-1 border rounded border-slate-200"
            />

        </div>
    );
}