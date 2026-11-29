"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";

export const input = "block w-full rounded-[8px] border border-[#cbd5e1] bg-white px-[11px] py-[8px] text-[14px] leading-[20px] text-[#0f172a] outline-none focus:border-[#01aef1] focus:shadow-[0_0_0_3px_#01aef126] disabled:bg-[#f1f5f9] disabled:text-[#64748b]";
export const primary = "h-[40px] cursor-pointer rounded-[8px] bg-[#01aef1] px-[18px] text-[13px] font-bold text-white hover:bg-[#0189bc]";
export const ghost = "h-[40px] cursor-pointer rounded-[8px] border border-[#cbd5e1] bg-white px-[14px] text-[13px] font-bold text-[#0f172a] hover:border-[#01aef1] hover:text-[#0189bc]";
export const small = "flex h-[32px] min-w-[32px] flex-none cursor-pointer items-center justify-center rounded-[6px] border border-[#cbd5e1] bg-white px-[8px] text-[13px] font-bold text-[#334155] hover:border-[#01aef1] disabled:cursor-default disabled:opacity-40";

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-[4px] block text-[13px] leading-[18px] font-bold text-[#334155]">{label}</span>
      {children}
      {hint && <span className="mt-[3px] block text-[12px] leading-[17px] font-normal text-[#64748b]">{hint}</span>}
    </label>
  );
}

export function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-[8px] text-[13px] leading-[20px] font-bold text-[#334155]">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="size-[16px] accent-[#01aef1]" />
      {label}
    </label>
  );
}

export function Section({ title, note, open = false, children }: { title: string; note?: string; open?: boolean; children: React.ReactNode }) {
  const [shown, setShown] = useState(open);
  return (
    <section className="rounded-[10px] border border-[#e2e8f0] bg-white">
      <button type="button" aria-expanded={shown} onClick={() => setShown(!shown)} className="flex w-full cursor-pointer items-center justify-between gap-[10px] px-[14px] py-[11px] text-left">
        <span>
          <b className="block text-[14px] leading-[20px] text-[#0f172a]">{title}</b>
          {note && <span className="block text-[12px] leading-[17px] font-normal text-[#64748b]">{note}</span>}
        </span>
        <span className="text-[18px] text-[#01aef1]">{shown ? "−" : "+"}</span>
      </button>
      {shown && <div className="flex flex-col gap-[12px] border-t border-[#e2e8f0] p-[14px]">{children}</div>}
    </section>
  );
}

// moves item i of a list one place up or down
export function moved<T>(list: T[], i: number, step: -1 | 1) {
  const copy = [...list];
  [copy[i], copy[i + step]] = [copy[i + step], copy[i]];
  return copy;
}

export function Order({ i, count, move, remove }: { i: number; count: number; move: (step: -1 | 1) => void; remove?: () => void }) {
  return (
    <div className="flex flex-none gap-[4px]">
      <button type="button" aria-label="Move up" disabled={i === 0} onClick={() => move(-1)} className={small}>
        ↑
      </button>
      <button type="button" aria-label="Move down" disabled={i === count - 1} onClick={() => move(1)} className={small}>
        ↓
      </button>
      {remove && (
        <button type="button" aria-label="Remove" onClick={remove} className={`${small} !text-[#dc2626]`}>
          ×
        </button>
      )}
    </div>
  );
}

// The picture is made smaller before it is kept, because the browser gives little room.
async function shrink(file: File, side: number) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/webp", 0.82);
}

export function ImageField({ label, hint, value, side, onChange }: { label: string; hint?: string; value: string; side: number; onChange: (v: string) => void }) {
  const [error, setError] = useState("");
  const uploaded = value.startsWith("data:");
  return (
    <div>
      <span className="mb-[4px] block text-[13px] leading-[18px] font-bold text-[#334155]">{label}</span>
      <div className="flex gap-[12px]">
        <span className="flex size-[86px] flex-none items-center justify-center overflow-hidden rounded-[8px] border border-dashed border-[#94a3b8] bg-[repeating-conic-gradient(#e2e8f0_0_25%,#ffffff_0_50%)] bg-[size:14px_14px] text-[11px] text-[#64748b]">
          {value ? <img src={value} alt="" className="max-h-full max-w-full object-contain" /> : "No image"}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
          <input
            type="file"
            accept="image/*"
            aria-label={`${label}: upload`}
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (!file) return;
              try {
                onChange(await shrink(file, side));
                setError("");
              } catch {
                setError("This file could not be read as an image.");
              }
            }}
            className="block w-full text-[13px] file:mr-[10px] file:cursor-pointer file:rounded-[6px] file:border-0 file:bg-[#e0f4fe] file:px-[12px] file:py-[7px] file:font-bold file:text-[#0369a1]"
          />
          <input aria-label={`${label}: address`} value={uploaded ? "" : value} placeholder={uploaded ? "Uploaded image" : "or an image address, e.g. /image/…"} onChange={(e) => onChange(e.target.value)} className={input} />
          {value && (
            <button type="button" onClick={() => onChange("")} className="w-fit cursor-pointer text-[12px] font-bold text-[#dc2626] hover:underline">
              Remove image
            </button>
          )}
        </div>
      </div>
      {(error || hint) && <span className={`mt-[3px] block text-[12px] leading-[17px] ${error ? "text-[#dc2626]" : "text-[#64748b]"}`}>{error || hint}</span>}
    </div>
  );
}

// The panel sliding in from the right. `dirty` asks before unsaved changes are thrown away.
export function Drawer({ title, dirty, error, onSave, onClose, children }: { title: string; dirty: boolean; error: string; onSave: () => void; onClose: () => void; children: React.ReactNode }) {
  const close = () => {
    if (!dirty || window.confirm("Close without saving the changes?")) onClose();
  };
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", esc);
    };
  });
  return (
    <div className="fixed inset-0 z-[100] flex justify-end bg-[#0f172a99]" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <form
        role="dialog"
        aria-modal="true"
        aria-label={title}
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          onSave();
        }}
        className="d2-drawer flex h-full w-[640px] max-w-full flex-col bg-[#f8fafc] text-left shadow-[-20px_0_50px_-20px_#000000]"
      >
        <header className="flex flex-none items-center justify-between gap-[10px] bg-[#04243a] px-[18px] py-[13px] text-white">
          <b className="truncate text-[16px] leading-[24px]">{title}</b>
          <button type="button" aria-label="Close" onClick={close} className="cursor-pointer text-[26px] leading-[26px]">
            ×
          </button>
        </header>
        <div className="d2-scroll flex min-h-0 flex-1 flex-col gap-[10px] overflow-y-auto p-[14px] [&>*]:flex-none">{children}</div>
        <footer className="flex-none border-t border-[#e2e8f0] bg-white px-[16px] py-[12px]">
          {error && (
            <p role="alert" className="mb-[8px] rounded-[6px] bg-[#fef2f2] px-[10px] py-[6px] text-[13px] font-bold text-[#b91c1c]">
              {error}
            </p>
          )}
          <div className="flex justify-end gap-[8px]">
            <button type="button" onClick={close} className={ghost}>
              Cancel
            </button>
            <button type="submit" className={primary}>
              Save
            </button>
          </div>
        </footer>
      </form>
    </div>
  );
}
