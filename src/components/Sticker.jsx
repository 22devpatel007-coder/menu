export default function Sticker({ text = 'Eat happy', rotate = -4, className = '' }) {
  return (
    <span
      aria-hidden="true"
      style={{ transform: `rotate(${rotate}deg)` }}
      className={`inline-block select-none rounded-full border-[1.5px] border-ink bg-transparent px-[14px] py-[4px] font-sans text-[12px] font-medium leading-[1.3] tracking-[0.04em] text-ink ${className}`}
    >
      {text}
    </span>
  );
}
